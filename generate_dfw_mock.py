#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
从 dfw库存.xlsx 提取「大富翁(晞光奇遇园)」库存，生成接口所需格式的 mock JSON。

Excel 结构（Sheet1）：
    订单编号 | 支付时间 | 下单账号(手机号) | 下单模板信息 | 商品总件数
    其中「下单模板信息」形如："奖品:拼豆套组" 或 "奖品1:三插立牌;奖品2:透扇套组;..."

生成结果 dfw_stock_mock.json：
    { "<手机号>": { "qiyu": { "s1": 2, "a3": 5, "b10": 1, ... } }, ... }

id 规则与 config.js 的 DFW_POOLS.qiyu 一致：
    每档等级按 items 顺序编号，id = 稀有度小写 + 序号（S->s1..、A->a1..、B->b1..）。

用法：
    python3 generate_dfw_mock.py                       # 读取默认 xlsx，生成 mock json
    python3 generate_dfw_mock.py -i /path/to.xlsx -o out.json
    python3 generate_dfw_mock.py --serve 8080          # 生成后起本地 mock 接口(POST /getValue)
"""

import argparse
import json
import os
import re
import sys

# 与 config.js DFW_POOLS.qiyu.levels 保持一致（稀有度小写: [具名奖品...]）
Qiyu_LEVELS = {
    's': ['A4卡册', '冰箱贴组', '大头抱枕'],
    'a': ['三插立牌', '卡砖套组', '大头拉旗', '干发帽', '百粘布'],
    'b': [
        '便利贴组', '刘海贴组', '包挂', '吧唧套组', '大头扇子', '对错牌',
        'PVC卡套', '御守', '手机链', '拼豆套组', '挂钩套组', '收纳套组',
        '明信片组', '海报L夹', '环保袋组', '眼镜盒组', '蛋糕挂件', '透扇套组',
        '造景贴纸', '邮票套组', '钥匙扣组', '鼠标垫',
    ],
}

# 「奖品N:名称」拆分：一个模板里多个奖品以「;」分隔
PRIZE_ITEM_RE = re.compile(r'^奖品\d*[:：]\s*(.+)$')


def build_name_to_id():
    """按 levels 生成 名称 -> id 的映射。"""
    m = {}
    for rarity, items in Qiyu_LEVELS.items():
        for i, name in enumerate(items, 1):
            m[name] = rarity + str(i)
    return m


def parse_template(tpl):
    """解析「下单模板信息」，返回奖品名称列表。"""
    if not tpl:
        return []
    names = []
    for part in str(tpl).split(';'):
        part = part.strip()
        if not part:
            continue
        mm = PRIZE_ITEM_RE.match(part)
        if mm:
            names.append(mm.group(1).strip())
        else:
            # 兜底：非「奖品N:」格式也视为一个奖品名（尽量不丢数据）
            names.append(part)
    return names


def extract_stock(xlsx_path):
    """读取 xlsx，按手机号聚合每个奖品 id 的数量。"""
    import openpyxl  # 延迟导入，便于 --serve 复用
    wb = openpyxl.load_workbook(xlsx_path, data_only=True)
    ws = wb['Sheet1'] if 'Sheet1' in wb.sheetnames else wb.worksheets[0]

    name_to_id = build_name_to_id()
    stock = {}          # phone -> {id: count}
    unmapped = {}       # 名称 -> 次数（无法映射到卡片的奖品）
    empty_tpl = 0       # 模板信息为空的行数

    for r in range(2, ws.max_row + 1):
        phone = ws.cell(row=r, column=3).value
        tpl = ws.cell(row=r, column=4).value
        if phone is None:
            continue
        phone = str(phone).strip()
        if not phone:
            continue
        names = parse_template(tpl)
        if not names:
            empty_tpl += 1
            continue
        counts = stock.setdefault(phone, {})
        for name in names:
            cid = name_to_id.get(name)
            if cid is None:
                unmapped[name] = unmapped.get(name, 0) + 1
                continue
            counts[cid] = counts.get(cid, 0) + 1

    return stock, unmapped, empty_tpl


def to_interface_value(stock):
    """组装成接口返回的 value 结构：{ "<phone>": { "qiyu": {id: count} } }。"""
    out = {}
    for phone in sorted(stock.keys()):
        counts = stock[phone]
        if counts:
            out[phone] = {'qiyu': counts}
    return out


def main():
    ap = argparse.ArgumentParser(description='生成 dfw 库存 mock json')
    ap.add_argument('-i', '--input', default='/Users/ting/Desktop/dfw库存.xlsx',
                    help='xlsx 路径')
    ap.add_argument('-o', '--output', default='dfw_stock_mock.json',
                    help='输出 json 路径')
    ap.add_argument('--serve', type=int, default=0,
                    help='生成后在本机起 mock 接口，监听指定端口(如 8080)')
    args = ap.parse_args()

    stock, unmapped, empty_tpl = extract_stock(args.input)
    value = to_interface_value(stock)

    out_path = args.output
    with open(out_path, 'w', encoding='utf-8') as f:
        json.dump(value, f, ensure_ascii=False, indent=2)
    print('✅ 已生成 mock 数据:', os.path.abspath(out_path))
    print('   手机号数量:', len(value))
    print('   奖品总件数:', sum(sum(c.values()) for c in stock.values()))
    if unmapped:
        print('   ⚠️ 未映射到卡片的奖品名:', dict(unmapped))
    if empty_tpl:
        print('   ⚠️ 模板信息为空的行数(已跳过):', empty_tpl)

    if args.serve:
        serve(args.serve, value)


def serve(port, value):
    """本地 mock 接口，模拟 ccl 云函数 /getValue 的返回格式。"""
    from http.server import BaseHTTPRequestHandler, HTTPServer

    class Handler(BaseHTTPRequestHandler):
        def do_POST(self):
            length = int(self.headers.get('Content-Length', 0))
            body = self.rfile.read(length) if length else b''
            phone = None
            try:
                phone = str(json.loads(body.decode('utf-8')).get('key', ''))
            except Exception:
                phone = ''
            counts = value.get(phone)
            resp = {'code': 0, 'data': {}}
            if counts is not None:
                resp['data']['value'] = json.dumps(counts, ensure_ascii=False)
            payload = json.dumps(resp, ensure_ascii=False).encode('utf-8')
            self.send_response(200)
            self.send_header('Content-Type', 'application/json; charset=utf-8')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.send_header('Content-Length', str(len(payload)))
            self.end_headers()
            self.wfile.write(payload)

        def do_OPTIONS(self):
            self.send_response(204)
            self.send_header('Access-Control-Allow-Origin', '*')
            self.send_header('Access-Control-Allow-Headers', 'Content-Type')
            self.send_header('Access-Control-Allow-Methods', 'POST, OPTIONS')
            self.end_headers()

        def log_message(self, fmt, *args):
            sys.stderr.write('%s - %s\n' % (self.address_string(), fmt % args))

    server = HTTPServer(('127.0.0.1', port), Handler)
    print(f'🚀 mock 接口已启动: http://127.0.0.1:{port}/getValue')
    print('   POST body: {"key": "<手机号>"}  →  {"code":0,"data":{"value":"..."}}')
    print('   将 config.js 中 dfw.stockApi 指向该地址即可本地联调。')
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print('\n已停止。')


if __name__ == '__main__':
    main()

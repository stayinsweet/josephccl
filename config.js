// ==================== 活动多版本配置 ====================
// 通过 URL 参数选择版本：index.html?type=dfw （或 ?v=dfw）→ dfw；不带参数默认 ccl。
// 每个版本字段与 app.js 顶部常量一一对应；app.js 通过 window.CFG 读取。
// 新增活动：在此 VERSIONS 里加一套配置，并在 app.js 中引用，无需改动 ccl。

(function () {
  // ---------- ccl：奇妙浆果园（原 app.js 顶部常量原样搬入，保证旧版行为一致） ----------

  const CCL_POOLS = {
    xiari: {
      name: '🏖️ 夏日池',
      short: '夏日',
      imgDir: 'images/夏日池',
      ranges: [
        ['日常卡', 'r', 1, 9],
        ['日常卡', 'pr', 1, 3],
        ['音乐卡', 'sr', 1, 10],
        ['音乐卡', 'pr', 4, 8],
        ['涂鸦卡', 'ssr', 1, 5],
        ['路透卡', 'pr', 9, 18],
        ['拍立得', 'ur', 1, 4],
        ['镂空卡', 'hr', 1, 3],
        ['衣料卡', 'hr', 4, 4],
      ],
      specials: ['签名照', '晞咘咘', '泡泡玛特盲盒'],
      specialImgs: {
        签名照: '签名照',
        晞咘咘: '棉花娃娃',
        泡泡玛特盲盒: '泡泡玛特盲盒',
      },
    },
    junuan: {
      name: '🍊 橘暖池',
      short: '橘暖',
      imgDir: 'images/橘暖池',
      ranges: [
        ['角色卡', 'r', 1, 14],
        ['角色卡', 'pr', 1, 9],
        ['拼图卡', 'sr', 1, 9],
        ['月历卡', 'ssr', 1, 12],
        ['工艺卡', 'sp', 1, 3],
        ['未公开角色卡', 'ur', 1, 2],
      ],
      specials: ['未公开亲签拍立得', '阿玛尼手链', '阿玛尼墨镜', '安热沙防晒'],
      specialImgs: {
        未公开亲签拍立得: '拍立得',
        阿玛尼手链: '手链',
        阿玛尼墨镜: '眼镜',
        安热沙防晒: '防晒',
      },
    },
    xiaoka: {
      name: '🎴 小卡池',
      short: '小卡',
      imgDir: 'images/小卡池',
      ranges: [
        ['吴老狗', 'ssr', 1, 3],
        ['日常卡', 'ssr', 4, 8],
        ['吴老狗', 'pr', 1, 2],
      ],
      specials: [],
      specialImgs: {},
    },
  };

  const CCL_RARITY_INFO = {
    r: { label: 'R', icon: '🎵' },
    pr: { label: 'PR', icon: '📸' },
    sr: { label: 'SR', icon: '👗' },
    ssr: { label: 'SSR', icon: '💎' },
    ur: { label: 'UR', icon: '🏆' },
    hr: { label: 'HR', icon: '🎴' },
    sp: { label: 'SP', icon: '✨' },
    ex: { label: '特殊奖励', icon: '🎁' },
  };

  const CCL_RARITY_ORDER = ['r', 'pr', 'sr', 'ssr', 'sp', 'ur', 'hr', 'ex'];

  const CCL_PNG_IDS = {
    junuan: new Set(['r10', 'r11', 'r12', 'r13']),
    xiaoka: new Set(['ssr4', 'ssr5', 'ssr6', 'ssr7', 'ssr8']),
  };

  const CCL_PERSONAL_BONUS = [
    { draws: 10, rewards: ['TR1'], pool: 'xiari' },
    { draws: 10, rewards: ['TR2'], pool: 'junuan' },
    { draws: 20, rewards: ['TR3'] },
    { draws: 30, rewards: ['TR4'] },
    { draws: 40, rewards: ['TR5', 'TR6'] },
    { draws: 50, rewards: ['TR7'] },
    { draws: 60, rewards: ['TR8'] },
    { draws: 70, rewards: ['TR9'] },
    { draws: 80, rewards: ['TR10'] },
    { draws: 90, rewards: ['TR11'] },
    { draws: 100, rewards: ['夏日100'], pool: 'xiari' },
    { draws: 100, rewards: ['橘暖100'], pool: 'junuan' },
    { draws: 120, rewards: ['白瓷卡'] },
    { draws: 150, rewards: ['水敏卡'] },
    { draws: 150, rewards: ['夏日150'], pool: 'xiari' },
    { draws: 150, rewards: ['橘暖150'], pool: 'junuan' },
    { draws: 180, rewards: ['仿真cd'] },
    { draws: 200, rewards: ['夏日200'], pool: 'xiari' },
    { draws: 200, rewards: ['橘暖200'], pool: 'junuan' },
    { draws: 210, rewards: ['卡套'] },
    { draws: 240, rewards: ['仿真拍立得1'] },
    { draws: 270, rewards: ['仿真拍立得2'] },
    {
      draws: 300,
      rewards: ['许愿卡'],
      note: '可许愿三张，可叠加',
      stack: true,
    },
  ];

  const CCL_REWARD_FILES = {
    TR1: 'tr1',
    TR2: 'tr2',
    TR3: 'tr3',
    TR4: 'tr4',
    TR5: 'tr5',
    TR6: 'tr6',
    TR7: 'tr7',
    TR8: 'tr8',
    TR9: 'tr9',
    TR10: 'tr10',
    TR11: 'tr11',
    TR12: 'tr12',
    白瓷卡: 'tr12',
    水敏卡: '水敏卡',
    仿真cd: '仿真cd',
    卡套: '卡套',
    仿真拍立得1: '仿真拍立得',
    仿真拍立得2: '仿真拍立得2',
    许愿卡: '许愿卡',
    特典卡1: '特典1',
    特典卡2: '特典 2',
    特典卡3: '特典 3',
    特典卡4: '特典 4',
    特典卡5: '特典 5',
    特典卡6: '特典 6',
    特典卡7: '特典 7',
    特典卡8: '特典 8',
    特典卡9: '特典 9',
    限时卡1: '限时1',
    限时卡2: '限时2',
    限时卡3: '限时3',
    宣传卡: '宣传',
    小狗卡: '小狗卡',
    尖叫之夜: '尖叫之夜卡',
    蓝柚子: '蓝柚子',
    绿柚子: '绿柚子',
  };

  const CCL_YUZU = ['小狗卡', '尖叫之夜', '蓝柚子', '绿柚子'];
  const CCL_PURGE = ['消除5', '消除15'];

  function cclRewardImg(name) {
    const dir = name.startsWith('特典')
      ? '全员满赠'
      : name.startsWith('限时') ||
          name.startsWith('宣传') ||
          CCL_YUZU.includes(name) ||
          CCL_PURGE.includes(name)
        ? '额外奖励'
        : '个人满赠';
    return `images/${dir}/${CCL_REWARD_FILES[name] || name}.jpg`;
  }

  const CCL_GLOBAL_BONUS = [
    { draws: 30000, card: '特典卡1' },
    { draws: 60000, card: '特典卡2' },
    { draws: 90000, card: '特典卡3' },
    { draws: 120000, card: '特典卡4' },
    { draws: 150000, card: '特典卡5' },
    { draws: 180000, card: '特典卡6' },
    { draws: 210000, card: '特典卡7' },
    { draws: 230000, card: '特典卡8' },
    { draws: 250000, card: '特典卡9' },
  ];

  const CCL_RARITY_CARDS = {
    r: ['日常卡', '角色卡'],
    pr: ['日常卡', '音乐卡', '路透卡', '角色卡'],
    sr: ['音乐卡', '拼图卡'],
    ssr: ['涂鸦卡', '月历卡'],
    ur: ['拍立得', '未公开角色卡'],
    hr: ['镂空卡', '衣料卡'],
    sp: ['工艺卡'],
  };

  // ---------- dfw：Joseph的大富翁（晞光奇遇园） ----------

  const DFW_RARITY_INFO = {
    s: { label: 'S级', icon: '👑' },
    a: { label: 'A级', icon: '✨' },
    b: { label: 'B级', icon: '🎁' },
  };

  const DFW_POOLS = {
    qiyu: {
      name: '🎲 奇遇池',
      short: '奇遇',
      imgDir: 'images/dfw',
      levels: [
        {
          key: 'S',
          label: 'S级',
          rarity: 's',
          items: ['A4卡册', '冰箱贴组', '大头抱枕'],
        },
        {
          key: 'A',
          label: 'A级',
          rarity: 'a',
          items: ['三插立牌', '卡砖套组', '大头拉旗', '干发帽', '百粘布'],
        },
        {
          key: 'B',
          label: 'B级',
          rarity: 'b',
          items: [
            '便利贴组',
            '刘海贴组',
            '包挂',
            '吧唧套组',
            '大头扇子',
            '对错牌',
            'PVC卡套',
            '御守',
            '手机链',
            '拼豆套组',
            '挂钩套组',
            '收纳套组',
            '明信片组',
            '海报L夹',
            '环保袋组',
            '眼镜盒组',
            '蛋糕挂件',
            '透扇套组',
            '造景贴纸',
            '邮票套组',
            '钥匙扣组',
            '鼠标垫',
          ],
        },
      ],
      specials: [],
      specialImgs: {},
    },
    // 加购：仅图鉴展示，不做统计、不可录入
    jiagou: {
      name: '🎁 加购',
      short: '加购',
      imgDir: 'images/dfw',
      levels: [
        {
          key: 'J',
          label: '加购',
          rarity: 'a',
          items: ['A4卡册', '冰箱贴', '实体大富翁', '大头抱枕', '收纳框'],
        },
      ],
      specials: [],
      specialImgs: {},
    },
  };

  function dfwRewardImg(name) {
    return `images/dfw/赠礼/${name}.jpg`;
  }

  // ---------- 版本注册表 ----------

  const VERSIONS = {
    ccl: {
      type: 'ccl',
      title: 'Joseph的抽抽乐',
      subtitle: '——🍒奇妙浆果园',
      totalLabel: '双池总抽数',
      collectionLabel: '双池图鉴总进度',
      modes: ['stock', 'manual'],
      noticeIntro:
        '奇妙浆果园 ccl 抽抽活动<strong>已经结束</strong>，本应用现已切换为<strong>真实库存模式</strong>。',
      showEndNotice: true,
      pools: CCL_POOLS,
      poolOrder: ['xiari', 'junuan', 'xiaoka'],
      bonusPools: ['xiari', 'junuan'],
      entryPools: ['xiari', 'junuan'],
      displayOnlyPools: [],
      quickRarities: ['r', 'sr', 'ssr', 'pr'],
      rarityInfo: CCL_RARITY_INFO,
      rarityOrder: CCL_RARITY_ORDER,
      pngIds: CCL_PNG_IDS,
      personalBonus: CCL_PERSONAL_BONUS,
      rewardImg: cclRewardImg,
      globalBonus: CCL_GLOBAL_BONUS,
      globalTotalDraws: 252299,
      globalPersonalMin: 10,
      // 额外奖励（限时礼 / 宣传礼 / 柚子限时礼 / 一键消除）
      extras: [
        {
          key: 'limited',
          title: '限时礼',
          colorClass: 'rw-limited',
          confirmKind: 'radio',
          intro: '选择你的下单时段，解锁对应限时卡',
          tiers: [
            {
              key: '0-2',
              label: '开售 0-2 小时',
              sub: '限时卡1、2、3',
              rewards: ['限时卡1', '限时卡2', '限时卡3'],
            },
            {
              key: '3-6',
              label: '开售 3-6 小时',
              sub: '限时卡1、2',
              rewards: ['限时卡1', '限时卡2'],
            },
            {
              key: '7-24',
              label: '开售 7-24 小时',
              sub: '限时卡3',
              rewards: ['限时卡3'],
            },
          ],
          cards: ['限时卡1', '限时卡2', '限时卡3'],
          cardTier: {
            限时卡1: '0-2h/3-6h',
            限时卡2: '0-2h/3-6h',
            限时卡3: '0-2h/7-24h',
          },
        },
        {
          key: 'promo',
          title: '宣传礼',
          colorClass: 'rw-promo',
          confirmKind: 'bool',
          intro:
            '在 xhs/dy/ks 发布奇妙浆果园 ccl 相关内容并满 52👍，且需有盲盒下单记录',
          requiresRecord: true,
          tiers: [
            {
              key: '宣传达标',
              label: '宣传已达标（满 52👍）',
              sub: '宣传卡',
              rewards: ['宣传卡'],
            },
          ],
          cards: ['宣传卡'],
          cardTier: { 宣传卡: '达标+有记录' },
        },
        {
          key: 'yuzu',
          title: '柚子限时礼',
          colorClass: 'rw-yuzu',
          confirmKind: 'check',
          intro:
            '7.25-7.27是否分别在夏日池 / 橘暖池抽满对应次数？按实际情况勾选（可多选）：',
          tiers: [
            {
              key: '柚子夏日10',
              label: '攻玉杀青 夏日池满 10 抽',
              sub: '小狗卡',
              rewards: ['小狗卡'],
            },
            {
              key: '柚子夏日20',
              label: '攻玉杀青 夏日池满 20 抽',
              sub: '尖叫之夜 + 小狗卡',
              rewards: ['尖叫之夜', '小狗卡'],
            },
            {
              key: '柚子橘暖10',
              label: '攻玉杀青 橘暖池满 10 抽',
              sub: '蓝柚子',
              rewards: ['蓝柚子'],
            },
            {
              key: '柚子橘暖20',
              label: '攻玉杀青 橘暖池满 20 抽',
              sub: '蓝柚子 + 绿柚子',
              rewards: ['蓝柚子', '绿柚子'],
            },
          ],
          cards: ['小狗卡', '尖叫之夜', '蓝柚子', '绿柚子'],
          cardTier: {
            小狗卡: '夏日满10',
            尖叫之夜: '夏日满20',
            蓝柚子: '橘暖满10/20',
            绿柚子: '橘暖满20',
          },
        },
        {
          key: 'purgeBonus',
          title: '一键消除',
          colorClass: 'rw-purge-bonus',
          confirmKind: 'check',
          intro:
            '使用「一键保留」消除的卡牌张数是否达到以下档位？按实际情况勾选（可多选）：',
          tiers: [
            {
              key: '消除满5',
              label: '一键消除满 5 张',
              sub: '消除5',
              rewards: ['消除5'],
            },
            {
              key: '消除满15',
              label: '一键消除满 15 张',
              sub: '消除5 + 消除15',
              rewards: ['消除5', '消除15'],
            },
          ],
          cards: ['消除5', '消除15'],
          cardTier: { 消除5: '一键消除 ≥ 5 张', 消除15: '一键消除 ≥ 15 张' },
        },
      ],
      hasWish: true,
      hasXiaoka: true,
      purgeInManual: false,
      purgeThreshold: 80,
      purgeDefault: 1,
      purgeDraws: 'all',
      purgeLabel: '一键保留',
      purgeQuickHint:
        '仅作用于 R / SR / SSR / PR 卡面，其他稀有度（SP / UR / HR 等）保持原张数不变',
      ocr: true,
      rarityCards: CCL_RARITY_CARDS,
      detectPoolTypes: {
        xiari: [
          '日常卡',
          '音乐卡',
          '涂鸦卡',
          '路透卡',
          '拍立得',
          '镂空卡',
          '衣料卡',
        ],
        junuan: ['角色卡', '拼图卡', '月历卡', '工艺卡', '未公开角色卡'],
      },
      stockApi:
        'https://josephccl-d3go7vizze88241ba-1456400312.ap-shanghai.app.tcloudbase.com/getValue',
      registerUrls: {
        purge: 'https://s.qun100.com/link/aiDTv5yHz9b',
        wish: 'https://s.qun100.com/link/ajPn1Oneyaa',
      },
      floatHref:
        'https://weidian.com/?userid=1372238443&p=iphone&wfr=BuyercopyURL&share_relation=e6570deea04fcace_1654664813_1',
      floatImg: 'images/float.jpg',
      floatLabel: '去抽一发',
      floatShow: false,
    },

    dfw: {
      type: 'dfw',
      title: 'Joseph的大富翁',
      subtitle: '——晞光奇遇园',
      totalLabel: '奇遇池总抽数',
      collectionLabel: '奇遇池图鉴总进度',
      modes: ['stock', 'manual'],
      noticeIntro:
        '晞光奇遇园 大富翁活动<strong>已经结束</strong>，本应用现已切换为<strong>真实库存模式</strong>。',
      showEndNotice: true,
      autoRefreshStock: true, // 启动时若本地已存有绑定手机号的账号，自动刷新其远程库存
      pools: DFW_POOLS,
      poolOrder: ['qiyu'],
      bonusPools: ['qiyu'],
      entryPools: ['qiyu'],
      displayOnlyPools: [],
      // 加购：不做页签/统计，展示在奇遇池下方；满 threshold 抽解锁加购资格
      jiagou: {
        title: '加购图鉴',
        threshold: 5,
        url: 'https://k.youshop10.com/TteODBqX?a=b&p=iphone&wfr=BuyercopyURL&share_relation=f66edc0c76042889_1654664813_1',
      },
      quickRarities: ['s', 'a', 'b'],
      rarityInfo: DFW_RARITY_INFO,
      rarityOrder: ['s', 'a', 'b'],
      pngIds: {},
      personalBonus: [
        { draws: 3, rewards: ['3抽小卡'] },
        { draws: 5, rewards: ['A6索引贴'] },
        { draws: 10, rewards: ['透卡'] },
        { draws: 15, rewards: ['大头钥匙扣'] },
        { draws: 20, rewards: ['大头书签'] },
        { draws: 25, rewards: ['宝贝唤醒卡'] },
        { draws: 30, rewards: ['皮革行李牌'] },
        { draws: 40, rewards: ['立体透卡'] },
        { draws: 50, rewards: ['黑胶拍立得'] },
        { draws: 60, rewards: ['双插卡包'] },
        { draws: 70, rewards: ['亚克力票根'] },
        { draws: 80, rewards: ['镂空屏风折页'] },
        { draws: 90, rewards: ['折叠镜'] },
        { draws: 100, rewards: ['布艺小夜灯'] },
      ],
      rewardImg: dfwRewardImg,
      globalBonus: [
        { draws: 3000, card: '仿拍立得' },
        { draws: 5000, card: '硫酸纸吊牌' },
        { draws: 7000, card: '方卡' },
        { draws: 10000, card: '拍立得' },
        { draws: 12000, card: '小卡' },
        { draws: 14000, card: '明信片' },
      ],
      globalTotalDraws: 14698,
      globalPersonalMin: 0,
      extras: [
        {
          key: 'limited',
          title: '限时礼',
          colorClass: 'rw-limited',
          confirmKind: 'bool',
          intro: '是否在开售后前 12 小时下单（12.01 中午 12 点开售）？',
          tiers: [
            {
              key: '限时前12小时',
              label: '前 12 小时下单',
              sub: '限时礼',
              rewards: ['限时礼'],
            },
          ],
          cards: ['限时礼'],
          cardTier: { 限时礼: '开售前 12 小时下单' },
        },
        {
          key: 'promo',
          title: '宣传礼',
          colorClass: 'rw-promo',
          confirmKind: 'bool',
          intro:
            '11.21-12.24 在抖音/小红书发布宣传帖并集满 30 赞，且有下单记录',
          requiresRecord: true,
          tiers: [
            {
              key: '宣传达标',
              label: '宣传已达标（满 30 赞）',
              sub: '宣传礼',
              rewards: ['宣传礼'],
            },
          ],
          cards: ['宣传礼'],
          cardTier: { 宣传礼: '宣传达标 + 有下单记录' },
        },
        {
          key: 'purgeBonus',
          title: '消除礼',
          colorClass: 'rw-purge-bonus',
          confirmKind: 'check',
          intro: '消除抽数是否达到以下档位？按实际情况勾选（可多选）：',
          tiers: [
            {
              key: '消除大于5',
              label: '消除 > 5 抽',
              sub: '消除小卡',
              rewards: ['消除小卡'],
            },
            {
              key: '消除大于等于15',
              label: '消除 ≥ 15 抽',
              sub: '消除小卡 + 小航仔棉花娃娃',
              rewards: ['消除小卡', '小航仔棉花娃娃'],
            },
            {
              key: '消除大于等于30',
              label: '消除 ≥ 30 抽',
              sub: '消除小卡 + 小航仔棉花娃娃 + 棉花娃娃待定',
              rewards: ['消除小卡', '小航仔棉花娃娃', '棉花娃娃待定'],
            },
          ],
          cards: ['消除小卡', '小航仔棉花娃娃', '棉花娃娃待定'],
          cardTier: {
            消除小卡: '消除 > 5 抽',
            小航仔棉花娃娃: '消除 ≥ 15 抽',
            棉花娃娃待定: '消除 ≥ 30 抽',
          },
        },
      ],
      hasWish: false,
      hasXiaoka: false,
      purgeInManual: true,
      purgeThreshold: 30,
      purgeDefault: 1,
      purgeDraws: 'bonus',
      purgeLabel: '一键消除',
      purgeOpenAt: '2026-12-19T12:00:00+08:00',
      purgeOpenHint: '2026年12月19日中午12点',
      purgeQuickHint: '作用于 S / A / B 级奖品，每样最多保留 N 个',
      ocr: true,
      ocrNames: true, // 具名奖品识别（「奖品N:名称」按名称匹配，加购不参与）
      rarityCards: {},
      detectPoolTypes: {},
      stockSyncTime: '2026-12-26 00:00:00', // 库存数据同步时间（库存模式总统计下方展示）
      // 大富翁库存接口：与 ccl 同款云函数，POST {key: 手机号} → {code:0, data:{value: "{qiyu:{id:数量}}"}}
      // 本地联调可指向 mock 服务：python3 generate_dfw_mock.py --serve 8080 → http://127.0.0.1:8080/getValue
      // TODO: 替换为 dfw 真实库存云函数地址（数据由 generate_dfw_mock.py 从 dfw库存.xlsx 生成）
      stockApi:
        'https://josephccl-d3go7vizze88241ba-1456400312.ap-shanghai.app.tcloudbase.com/getDFWValue',
      registerUrls: {
        purge: 'https://s.qun100.com/link/am5KLzmGjea',
        wish: 'https://s.qun100.com/link/am5KLzmGjea',
      },
      floatHref:
        'https://k.weidian.com/qogMXH9p?p=iphone&wfr=BuyercopyURL&share_relation=138c89928b8f5595_1654664813_1',
      floatImg: 'images/dfw/float.jpg',
      floatLabel: '摇一骰子',
      floatShow: true,
    },
  };

  // ---------- 解析 URL 参数选择版本 ----------
  const q = new URLSearchParams(location.search);
  const raw = (q.get('type') || q.get('v') || 'ccl').toLowerCase();
  window.APP_TYPE = VERSIONS[raw] ? raw : 'ccl';
  window.VERSIONS = VERSIONS;
  window.CFG = VERSIONS[window.APP_TYPE];
})();

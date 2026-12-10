/* ==========================================================================
   Beauty Salon POS (pos-salon.com)
   Bidirectional Scroll-Scrub Engine + Real Screenshot Gallery + Full CN/EN i18n
   ========================================================================== */

(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let currentLang = "zh";

  /* ------------------------------------------------------------------------
     1. Complete Bilingual Dictionary (100% Site Coverage — Zero Technical Jargon)
     ------------------------------------------------------------------------ */
  const I18N = {
    zh: {
      page_title: "Beauty Salon POS — 美业沙龙三端智联收银与云端运营系统 | pos-salon.com",
      brand_sub: "pos-salon.com · 美业智联",
      nav_overview: "总览",
      nav_highlights: "核心亮点",
      nav_themes: "门店美学",
      nav_terminals: "三端实景",
      nav_booking: "在线预约",
      nav_security: "云端安全",
      nav_features: "全能矩阵",
      nav_hardware: "硬件生态",
      nav_compare: "效率对比",
      nav_faq: "常见问题",
      nav_contact: "立即体验",
      nav_login: "收银台登录",
      nav_demo: "预约演示",

      hero_badge: "苹果 iPhone / iPad 商家端 · 技师端 · PC 电脑收银端 · iCloud 实时云同步",
      hero_title: '美业收银，从此<span class="hero-title-gradient">稳如磐石</span>。<br /><span class="serif-accent" style="font-size: 0.7em; font-weight: 400; letter-spacing: -0.01em; color: var(--ink-secondary);">One Cloud. Three Terminals. Zero Friction.</span>',
      hero_sub: "为现代美甲、美睫、美发与 SPA 沙龙量身打造的新一代智能经营中枢。融合 iPad / iPhone 商家门店端、员工技师端与 PC 电脑收银台，让每一笔收银、每一单协作、每一次对账都安全而从容。",
      hero_cta_demo: "预约 1 对 1 实景演示",
      hero_cta_explore: "查看三端真实界面",
      hero_cta_download: "获取三端客户端",
      trust_1: "苹果 iCloud 跨设备云同步",
      trust_2: "断网离线收银保护 · 0 丢单",
      trust_3: "双轨现金立减 & PAX 刷卡直连",
      trust_4: "全界面中英双语自由切换",
      hero_cap_ipad: "iPad 商家端 · 专业四栏双轨收银",
      hero_cap_staff: "iPhone 员工技师端",
      hero_cap_phone: "iPhone 商家掌上管店",
      hero_scroll_cue: "向下滚动 · 展开三端智联全景",
      hero_unfold_h: "三端毫秒智联 · 展开美业经营新维度",
      hero_unfold_p: "商家掌店 · 技师开单 · 吧台四栏收银 · 四重云端能力实时协同",
      sat_tl_t: "苹果 iCloud 跨端同步",
      sat_tl_s: "8 套主题 · 布局偏好秒级漫游",
      sat_tr_t: "双轨现金立减定价",
      sat_tr_s: "$68.00 → 现金立减 $65.96",
      sat_bl_t: "断网离线收银保护",
      sat_bl_s: "高峰断网 0 丢单 · 自动防重同步",
      sat_br_t: "PAX 刷卡直连 · 一键日结",
      sat_br_s: "小票机与钱箱毫秒联动",

      hl_eyebrow: "先刷重点 · HIGHLIGHTS",
      hl_title: "一眼看懂，<br />为什么现代沙龙都在升级使用。",
      hl_sub: "摒弃传统美业软件的繁琐弹窗与卡顿体验，围绕前台收银、技师协作、苹果云同步与财务对账，打磨每一处真正省心增效的细节。",
      hl_s0_pill: "⚡ 极速开单 · 双轨定价",
      hl_s0_title: "刷卡价与现金立减价同屏展示，每年轻松省下高额手续费。",
      hl_s0_desc: "每项服务自动清晰呈现刷卡价与现金立减价，结账支持现金、刷卡、储值、积分、礼品卡及多卡自由拆单。",
      hl_s1_pill: "☁️ 苹果 iCloud 跨设备云同步",
      hl_s1_title: "换一台 iPad 或 iPhone，登录即可秒级还原全店工作习惯。",
      hl_s1_desc: "门店偏好、中英语言、深浅模式、8 款主题配色与下单分栏布局通过 iCloud 自动云端漫游，零重复设置。",
      hl_s2_pill: "🤝 技师端独创多技师协作流",
      hl_s2_title: "多位技师共同服务一位顾客？手机一键「批量协作加项」。",
      hl_s2_desc: "技师在「全店共享」订单中一键追加个人负责的服务项目，业绩与提成即时自动拆分归属，告别前台手改单与算账纠纷。",
      hl_s3_pill: "🛡️ 断网弱网高可用保护",
      hl_s3_title: "店内网络突发波动或断网？高峰期照常开单，一单不丢。",
      hl_s3_desc: "无网环境自动切换本地离线安全暂存，恢复联网后后台智能补传并自动防重，确保营业连续性与账目绝对精准。",
      hl_s4_pill: "🖨️ PAX 刷卡直连 · 无线打印与钱箱",
      hl_s4_title: "金额直推刷卡机防输错，小票机与钱箱毫秒联动。",
      hl_s4_desc: "无缝直连主流 PAX 刷卡终端，支持一键日结对账；无线直连主流 58/80mm 热敏小票机、施工手牌打印与苹果隔空打印。",
      hl_s5_pill: "🔐 分级权限锁与财务防漏洞",
      hl_s5_title: "前台收银丝滑顺手，敏感退款与后台设置层层守护。",
      hl_s5_desc: "退款、撤销与大额折扣必须输入店长安全密码授权，后台配置采用独立管理员账号隔离，离开吧台一键锁屏防误触。",
      hl_t0_h: "极速双轨开单与多元拆单",
      hl_t0_s: "刷卡价/现金立减价清晰对照，支持多卡拆分、储值积分与快捷小费。",
      hl_t1_h: "苹果 iCloud 跨端无感同步",
      hl_t1_s: "iPhone 与 iPad 间的门店配置、语言、布局与主题色自动云端漫游。",
      hl_t2_h: "技师端「批量协作加项」",
      hl_t2_s: "多人共服一客一键认领追加，业绩提成与小费实时透明可见。",
      hl_t3_h: "断网离线收银与自动补传",
      hl_t3_s: "无网照常开单挂单，恢复联网自动安全同步，杜绝丢单漏账。",
      hl_t4_h: "PAX 刷卡直连与智能小票打印",
      hl_t4_s: "收银金额直推刷卡机、离线刷卡暂存、钱箱自动弹开与一键日结。",
      hl_t5_h: "店长密码授权与后台权限隔离",
      hl_t5_s: "金融级登录加密、高危退款二次授权与前台一键锁屏防误触。",
      hl_hint: "六大核心特性 · 真实门店实景",
      hl_pause: "暂停轮播",
      hl_play: "继续轮播",

      th_eyebrow: "门店美学 · 8 款精选主题与液态玻璃视效",
      th_title: "每家沙龙，都有自己的格调。",
      th_sub: "所有界面均取自真实客户端实拍，内置 8 款高定沙龙主题色板与深浅护眼外观，让收银系统成为门店格调的优雅延伸。",
      chip_1_t: "iCloud 主题漫游",
      chip_1_s: "全店苹果设备秒级同步",
      chip_2_t: "深浅模式随时间切换",
      chip_2_s: "日间清透 · 夜间护眼",
      chip_3_t: "液态玻璃与气泡动效",
      chip_3_s: "可按门店喜好自由开关",
      chip_4_t: "中 / EN 即时双语",
      chip_4_s: "店长技师各选习惯语言",
      ang_front: "正面",
      ang_left: "左倾",
      ang_right: "右倾",
      ang_tilt: "立体",

      tm_eyebrow: "三端实景 · THREE-TERMINAL SYNERGY",
      tm_title: "三端各自极致，<br />合体更无懈可击。",
      tm_sub: "店长用苹果手机与 iPad 全局掌店，技师用个人手机随时开单查提成，吧台用 PC 电脑大屏高效收银与对账——全场景真实截图所见即所得。",
      tab_store: "iPhone / iPad 商家门店端",
      badge_store: "店长与吧台",
      tab_staff: "iPhone 员工技师端",
      badge_staff: "技师人手一端",
      tab_pc: "PC 电脑收银端",
      badge_pc: "前台大屏中枢",

      store_tag: "iPhone 掌上管店 · iPad 专业四栏收银 · 深度贴合苹果生态",
      store_h: "一台 iPad 就是完整吧台，<br />出门用 iPhone 也能实时掌控全店。",
      store_lead: "自动适配 iPhone 单手极速操作与 iPad 宽屏四栏收银。从前台下单、预约排班、会员资产与礼卡发售，到离线暂存队列与多门店切换，全链路装进口袋。",
      st_f1_t: "iPad 专业四栏收银 & 双轨卡现定价",
      st_f1_d: "技师、分类、服务项目与当前账单四栏同屏，点击即加购，刷卡价与现金立减价清晰并列。",
      st_f2_t: "门店经营大盘 & 多分店一键切换",
      st_f2_d: "实时汇总实收金额、账单总额、钱箱现金、提成小费、充值与税收，老板随时切店巡检。",
      st_f3_t: "iPhone 掌上下单 & 深浅双色快捷结账",
      st_f3_d: "支持顶部先选技师与双层悬浮购物车，结账一键选卡/现金/积分/礼品卡及固定或比例小费。",
      st_f4_t: "多种下单布局 & iCloud 跨设备云同步",
      st_f4_d: "手机 3 套布局 + iPad 四栏/三栏抽屉任选，搭配 8 色主题、小票机与离线队列一屏管理。",
      st_tab_0: "iPad 四栏收银",
      st_tab_1: "iPad 经营首页",
      st_tab_2: "iPhone 开单与结账",
      st_tab_3: "布局与 iCloud 设置",

      staff_tag: "人手一端 · 技师专属移动生产力工作台",
      staff_h: "技师专注做服务，<br />开单、协作与查提成 3 秒搞定。",
      staff_lead: "专为美甲师、美睫师与发型师打造。登录自动绑定个人身份杜绝错单，随时查看个人业绩钱包、实收小费、每日预约日程与全店共享工单。",
      sf_f1_t: "极速开单 · 默认绑定当前技师",
      sf_f1_d: "左侧大类纵向导航搭配悬浮购物车，支持散客与会员秒速检索绑定，开单流畅不误事。",
      sf_f2_t: "「我的在服」+「全店共享」与批量协作加项",
      sf_f2_d: "清晰区分个人工单与全店共享挂单，协助同事服务时一键批量追加服务，自动计入个人提成。",
      sf_f3_t: "实时业绩提成钱包 & 个人预约日程",
      sf_f3_d: "今日/昨日/本周/本月及自定义区间实时统计个人业绩、预计提成、实收小费与服务客数。",
      sf_f4_t: "无线打印小票 & 美甲技师施工手牌单",
      sf_f4_d: "手机直连店内局域网热敏打印机，结账自动出票，并支持一键测试打印施工手牌单。",
      sf_tab_0: "极速开单 & 个人中心",
      sf_tab_1: "订单中心 & 协作加项",
      sf_tab_2: "业绩钱包 & 预约日程",
      sf_tab_3: "打印机与手牌设置",

      pc_tag: "PC 浏览器 / 桌面客户端 · 吧台大屏全触控",
      pc_h: "前台大屏收银与财务驾驶舱，<br />一屏洞察全店经营脉搏。",
      pc_lead: "无需复杂安装，打开网页或桌面端登录即可全速营业。左侧六大清晰模块完整涵盖点单、账单、15 分钟排班预约、会员礼品卡、对账报表与管理员安全中心。",
      pc_f1_t: "三栏极速点单 · 刷卡价与现金立减自动换算",
      pc_f1_d: "分类色块一目了然，会员余额与积分抵扣实时显示，右侧账单一键直达 PAX 刷卡或现金收款。",
      pc_f2_t: "15 分钟多技师预约网格 & 账单全景检索",
      pc_f2_d: "按技师列与 15 分钟时间格直观排班，空闲时段一键点击即可新增预约并同步至技师手机。",
      pc_f3_t: "技师业绩、刷卡/现金小费与一键结现对账",
      pc_f3_d: "自动区分刷卡小费与现金小费，对接 PAX 终端日结批次报表，打烊核账几分钟轻松完成。",
      pc_f4_t: "独立管理员后台隔离 & 一键收银锁屏",
      pc_f4_d: "收银员日常操作与系统敏感配置完全隔离，前台暂时离开一键锁屏，保护门店核心数据。",
      pc_tab_0: "PC 电脑收银端 · 真实界面预览",
      pc_tab_login: "前往 pos-salon.com 登录 →",

      bk_eyebrow: "在线预约管理 · GOOGLE MAPS & H5 BOOKING",
      bk_title: "Google Maps 搜店即约，<br />一键同步到店内。",
      bk_sub: "将商家端客户预约流程封装为免下载 H5 预约页，深度对接 Google Maps 门店主页。顾客 30 秒自助选服务、选技师、选时段，提交瞬间实时同步至吧台 PC 网格、iPad 看板与技师手机日程。",
      gm_search: "Lumina Nail & Spa · 附近美甲",
      gm_open: "营业中",
      gm_reviews: "(328 条真实好评)",
      gm_addr: "888 Fifth Ave, Suite 608, New York · (888) 666-8888",
      gm_hours: "今日 09:30 – 20:00 · 支持 Google Maps 一键在线预约",
      gm_book_btn: "在线预约",
      gm_dir: "导航",
      gm_call: "致电",
      sync_title: "预约信息一键同步店内三端",
      sync_ready: "在线预约 · 实时直连",
      sync_done: "已同步至店内三端",
      sync_t1: "PC 15分钟网格",
      sync_t2: "iPad 商家看板",
      sync_t3: "技师手机日程",
      sync_s1: "实时锁位防撞单",
      sync_s2: "到店一键转开单",
      sync_s3: "即时提醒不漏客",
      sync_tip_title: "在线预约 · 实时同步",
      sync_default_msg: "预约提交后自动锁定店内 15 分钟排班空档，PC 收银台、iPad 看板与技师手机日程毫秒级同步更新，杜绝撞单与漏单。",
      h5_badge: "H5 在线预约",
      bkm_kicker: "Google Maps · H5 在线预约体验",
      bkm_title: "填写预约信息 · 一键同步店内",
      bkm_sub: "Lumina Nail & Spa · 888 Fifth Ave, Suite 608 · (888) 666-8888",
      bkm_lbl_srv: "已选服务",
      bkm_lbl_time: "预约时间",
      bkm_lbl_tech: "服务技师",
      bkm_name_l: "顾客称呼 *",
      bkm_name_p: "例如：Olivia / 林女士",
      bkm_phone_l: "手机号码（接收提醒）*",
      bkm_phone_p: "(888) 666-8888",
      bkm_note_l: "美甲款式或到店备注（选填）",
      bkm_note_p: "例如：需要卸旧甲、偏好自然裸粉色",
      bkm_notice: "温馨提示：此处为系统功能互动演示，提交后将模拟实时同步到店内三端看板，不会产生真实扣费。",
      bkm_cancel: "返回修改选项",
      bkm_submit: "确认预约 · 同步到店内",
      bkm_submit_done: "✓ 已同步至店内三端",
      h5_confirm_done: "✓ 已同步到店 · 再次预约",
      bkm_err: "请填写您的称呼与手机号码，以便接收模拟预约提醒。",
      bkm_phone_err: "请填写完整的 10 位手机号码，格式为 (888) 666-8888。",
      h5_g_tag: "Google Maps 直通",
      h5_sec_srv: "选择服务项目",
      h5_sec_srv_s: "实时同步店内菜单",
      h5_srv0_t: "法式极光猫眼甲",
      h5_srv0_d: "精致美甲 · 60 分钟",
      h5_srv1_t: "日式山茶花美睫",
      h5_srv1_d: "轻氧美睫 · 75 分钟",
      h5_srv2_t: "手足焕亮双享套餐",
      h5_srv2_d: "SPA 尊享 · 90 分钟",
      h5_sec_date: "选择预约日期",
      h5_sec_date_s: "同步店内空档",
      h5_d0: "今天",
      h5_d1: "周五",
      h5_d2: "周六",
      h5_d3: "周日",
      h5_sec_time: "选择时段",
      h5_sec_time_s: "已约时段自动置灰防撞单",
      h5_full: "11:00 已满",
      h5_sec_tech: "指定服务技师",
      h5_sec_tech_s: "查看星级与资历",
      h5_t0: "4.9★ · 6年",
      h5_t1: "4.8★ · 5年",
      h5_t2: "4.9★ · 4年",
      h5_est: "预计服务金额",
      h5_confirm: "立即预约 · 同步到店",
      bkp_1_t: "Google Maps 搜店即约",
      bkp_1_d: "顾客在 Google Maps 搜索附近美甲/美睫沙龙即可点击「在线预约」，将高意向地图流量直接转化为到店客源。",
      bkp_2_t: "免下载 H5 极速自助预约",
      bkp_2_d: "Google Maps、Instagram、短信或门店二维码一键打开 H5 预约页，30 秒完成选项目、选技师与选时段。",
      bkp_3_t: "一键同步店内 · 零撞单",
      bkp_3_d: "线上预约与门店 15 分钟排班网格共享实时库存，已占时段自动锁位，前台告别手抄记录与撞单尴尬。",
      bkp_4_t: "自动提醒 & 到店一键开单",
      bkp_4_d: "自动发送预约确认与到店提醒大幅降低爽约率，顾客到店前台一键转成收银工单，流畅衔接结账积分。",
      ft_c2_booking: "Google Maps 在线预约",

      sec_eyebrow: "云端与安全 · CLOUD & SECURITY",
      sec_title: "iCloud 原生云同步，<br />以金融级安全守护每一笔账目。",
      sec_sub: "美业收银最担心什么？高峰断网丢单、换设备重配费时、员工误触或越权退款。我们从底层架构出发，为您构筑四重安心防护。",
      sec_hud_title: "全链路门店安全守护体系",
      sec_hud_1: "iCloud 云端同步：实时就绪",
      sec_hud_2: "银行级加密传输",
      sec_hud_3: "离线防重防丢保护",
      sec_hud_4: "稳定可用率 99.98%",
      sec_pin_0: "01 · iCloud 配置云漫游",
      sec_pin_1: "02 · 断网离线安全暂存",
      sec_pin_2: "03 · 店长密码二次授权",
      sec_pin_3: "04 · 多重云端数据备份",
      sec_l0_t: "01 · 苹果 iCloud 跨设备云端同步",
      sec_l0_b: "自动漫游",
      sec_l0_d: "深度融合苹果 iCloud 云服务。您的门店选择、中英语言、深浅外观、8 大主题配色、手机/平板下单布局与窗口尺寸在多台苹果设备间自动同步，新机登录秒级还原工作习惯。",
      sec_l1_t: "02 · 断网离线收银队列与智能防重",
      sec_l1_b: "高峰 0 丢单",
      sec_l1_d: "店内网络突发中断或信号不稳时，收银台自动平滑切入本地加密暂存模式；每笔订单拥有独立防重校验凭证，联网后后台自动批量补传云端，绝不丢单、绝不重复扣款。",
      sec_l2_t: "03 · 金融级加密 + 店长高危操作二次授权",
      sec_l2_b: "分级风控",
      sec_l2_d: "账户登录与交易全程高强度加密；整单退款、撤销订单、大额折扣及提成调整强制弹出店长安全密码校验；系统设置需独立管理员登录，前台离开可一键锁屏防误触。",
      sec_l3_t: "04 · 轻量极速原生体验 + 多重云端冗余",
      sec_l3_b: "永不丢失",
      sec_l3_d: "专为苹果设备精研打磨，无臃肿插件拖累，长期高强度收银依旧丝滑稳定；门店营收账单与会员资产云端多重实时备份，换机不丢账、经营更安心。",

      ft_eyebrow: "全能业务矩阵 · ALL-IN-ONE CAPABILITIES",
      ft_title: "覆盖美业经营全链路，把复杂留给系统。",
      ft_sub: "从顾客预约进店、多技师协同服务、双轨收银结账，到会员储值、礼品卡发售与打烊财务报表，每一环都经由真实美业门店场景打磨。",
      ft_1_t: "双轨定价与全渠道组合收银",
      ft_1_d: "内置刷卡标准价与现金立减价自动换算。结账支持现金、刷卡、现金+刷卡、2–3 张信用卡自由拆单、会员储值、积分抵现、礼品卡核销与免税标记。",
      dp_card_l: "刷卡标准价 · Card Price",
      dp_card_s: "支持 2–3 卡自由拆单",
      dp_cash_l: "现金立减价 · Cash Discount",
      dp_cash_s: "自动换算 · 降低刷卡成本",
      ft_2_t: "会员资产、礼品卡与客情回访",
      ft_2_d: "手机号/姓名秒速检索会员，储值余额、消费积分抵现、次卡/季卡套餐、实体与电子礼品卡发售核销及到期回访计划一站打通。",
      chip_crm_1: "储值余额账户",
      chip_crm_2: "实体 + 电子礼卡",
      chip_crm_3: "套餐次卡扣次",
      chip_crm_4: "专属技师绑定",
      chip_crm_5: "客情满意度回访",
      ft_3_t: "15 分钟预约看板与考勤打卡",
      ft_3_d: "按日期与技师直观呈现全天忙闲时段，散客与预约客秒级转单，同步覆盖员工每周打卡工时登记与薪资估算。",
      chip_bk_1: "15 分钟精细网格",
      chip_bk_2: "预约提醒通知",
      chip_bk_3: "工时考勤统计",
      ft_4_t: "技师提成核算与可视化报表",
      ft_4_d: "自动分离刷卡小费、现金小费与净现金实收，支持一键结现对账、热门服务排行、技师人效分析与任意日期区间查询。",
      chip_rp_1: "多维经营图表",
      chip_rp_2: "一键结现对账",
      chip_rp_3: "业绩提成排行",
      ft_5_t: "中英双语 & 多门店连锁管理",
      ft_5_d: "全系三端深度支持简体中文与英文实时切换，兼顾华人店主与外籍员工习惯；连锁品牌支持一个管理账号秒切多家分店。",
      chip_ch_1: "全界面中英双语",
      chip_ch_2: "门店公告下发",
      chip_ch_3: "多分店秒切巡检",

      hw_eyebrow: "硬件直连生态 · PLUG-AND-PLAY HARDWARE",
      hw_title: "不绑死天价专用机，主流硬件即插即用。",
      hw_sub: "兼容您现有的 iPad、iPhone、PC 电脑与主流商用外设，无需高价更换专用设备，接电联网即可开单打印。",
      hw_0_t: "01 · PAX 刷卡终端深度直连",
      hw_0_b: "刷卡 / 闪付",
      hw_0_d: "结账金额自动推送至刷卡机，杜绝手动输错金额；支持刷卡小费自动回写、离线刷卡暂存及一键日结对账。",
      hw_1_t: "02 · 局域网无线热敏小票打印",
      hw_1_b: "58 / 80mm",
      hw_1_d: "兼容主流 58mm 与 80mm 商用热敏小票机；客用小票、技师施工手牌与交接班报表一键直出，并支持苹果隔空无线打印兜底。",
      hw_2_t: "03 · 现金结账自动钱箱联动",
      hw_2_b: "安全防漏",
      hw_2_d: "收银完成现金支付时自动触发弹开钱箱，非现金或未授权状态保持闭合锁定，有效规范前台现金管理。",
      hw_3_t: "04 · 实体 + 电子礼品卡与会员卡",
      hw_3_b: "礼卡 / VIP",
      hw_3_d: "支持门店定制实体礼品卡号绑定与手机号秒查核销，实时打印余额凭条，加速节假日预售现金流回笼。",

      cmp_eyebrow: "效率对比 · COMPARE & SCALE",
      cmp_title: "选个现有方式，比比看效率跃升。",
      cmp_sub: "切换您门店当前正在使用的管理方式，直观对比升级至 Beauty Salon POS 后的关键运营指标提升。",
      cmp_box_t: "门店升级效能对比",
      cmp_box_s: "基于三端协同工作流与双轨定价模型测算",
      cmp_label: "对比对象：",
      cmp_opt_paper: "传统纸质工单 / 手写记账",
      cmp_opt_legacy: "老旧单机收银软件",
      cmp_opt_closed: "高月租封闭绑硬件 POS",
      cmp_opt_chain: "多门店人工微信汇总对账",

      ed_1_tag: "精品单店版 · Essential",
      ed_1_t: "适合 1–6 位技师独立沙龙",
      ed_1_d: "轻装上阵，一台 iPad + 技师手机即刻开启零纸化收银与精准提成核算。",
      ed_1_l1: "iPhone / iPad 商家门店端完整收银",
      ed_1_l2: "员工技师端不限工单实时同步",
      ed_1_l3: "苹果 iCloud 配置漫游 & 8 款门店主题",
      ed_1_l4: "双轨现金立减定价 & 热敏机无线打印",
      ed_1_l5: "断网离线收银防丢保护",
      ed_1_cta: "咨询单店开通方案",

      ed_2_ribbon: "最受欢迎 · 成长旗舰",
      ed_2_tag: "全端旗舰版 · Pro Salon",
      ed_2_t: "适合高客流美甲美睫与 SPA 门店",
      ed_2_d: "PC 吧台大屏 + iPad + 技师手机全链路联动，打通 PAX 刷卡直连与完整会员增长体系。",
      ed_2_l1: "包含单店版全部功能 + PC 电脑收银端",
      ed_2_l2: "PAX 刷卡终端直连与一键日结对账",
      ed_2_l3: "多技师「批量协作加项」与一键结现",
      ed_2_l4: "会员储值、积分抵现、次卡与实体/电子礼卡",
      ed_2_l5: "15 分钟多技师预约看板与客情回访提醒",
      ed_2_l6: "店长安全密码二次授权 & 管理员权限隔离",
      ed_2_cta: "预约旗舰版 1 对 1 演示",

      ed_3_tag: "连锁集团版 · Multi-Store",
      ed_3_t: "适合 2 家以上连锁美业品牌",
      ed_3_d: "总部统一标准化定价与权限管控，老板手机一键切换巡检各分店实时业绩。",
      ed_3_l1: "包含旗舰版全部功能",
      ed_3_l2: "多门店数据隔离与店长/老板一键切店",
      ed_3_l3: "跨店经营报表汇总与技师人效横向对比",
      ed_3_l4: "统一公告下发、营销活动配置与专属服务",
      ed_3_l5: "旧系统会员与服务菜单迁移协助",
      ed_3_cta: "获取连锁定制报价",

      faq_eyebrow: "FAQ · 有问，就有答",
      faq_title: "上线前，店主最关心的 7 个问题。",
      faq_expand_all: "全部展开",
      faq_collapse_all: "全部收起",
      faq_q1: "店内高峰期突然断网或 Wi-Fi 波动，会影响前台收银和开单吗？",
      faq_a1: "完全不影响。商家门店端内置离线智能暂存保护，检测到断网后自动切换为本地安全挂单模式；网络恢复后后台自动批量同步至云端并自动防重。搭配 PAX 刷卡机的离线暂存功能，刷卡与现金收银都能保持 100% 顺畅不中断。",
      faq_q2: "苹果 iCloud 云端同步具体会同步哪些内容？换设备麻烦吗？",
      faq_a2: "营业订单、会员资产与财务报表全部实时加密保存在高可用云端；同时，您的当前门店偏好、中英语言、深浅外观、8 款主题配色、手机/iPad 下单布局与弹窗尺寸也会通过苹果 iCloud 自动跨设备同步。新购或更换设备登录即秒级还原，零手动重配。",
      faq_q3: "员工用自己的手机登录员工技师端，会不会看到全店总营收或篡改账单？",
      faq_a3: "不会。系统内置严格的角色权限隔离：员工技师端只能查看个人业绩钱包、个人预计提成、个人小费及个人预约日程；订单中心仅开放当前服务中的工单供协作加项，无法查看全店财务或改动已结账单。退款、撤销与后台配置必须经店长安全密码或独立管理员授权。",
      faq_q4: "系统支持北美美甲店常用的现金立减双轨定价和小费分项核算吗？",
      faq_a4: "全面支持。每个服务项目卡片都能同时清晰呈现刷卡价与现金立减价，帮门店合规降低刷卡手续费成本。结账支持预设比例或固定金额小费、多张银行卡拆单，并在报表中自动区分「刷卡小费」与「现金小费」，支持一键为技师结现对账。",
      faq_q5: "需要花大价钱重买专用收银机吗？支持哪些小票打印机和刷卡机？",
      faq_a5: "完全不需要被天价专用机绑架。您可以直接使用手头的 iPad、iPhone 或 PC 电脑。刷卡端深度兼容主流 PAX 刷卡机直连；小票机兼容主流 58mm 与 80mm 局域网无线热敏打印机并联动钱箱，现场没有小票机时还可直接调用苹果隔空无线打印。",
      faq_q6: "店里既有中文员工也有英文母语技师，系统语言可以分别设置吗？",
      faq_a6: "可以。三端全面支持简体中文与英文即时切换：PC 吧台端采用中英清晰标注，苹果手机与 iPad 端支持按每台设备独立选择中文或英文界面，同一家店内不同语言背景的员工可以毫无障碍地协同开单与结账。",
      faq_q7: "想立即体验 PC 收银台，或者请顾问协助迁移旧门店服务菜单怎么操作？",
      faq_a7: "已开通账号的商家可直接点击右上角「收银台登录」进入 pos-salon.com/login；新门店只需在下方预约表留下沙龙名称与联系方式，我们的专属顾问将在 1 个工作日内为您安排 1 对 1 实景演示，并免费协助导入现有服务菜单与会员资料。",

      cta_eyebrow: "立即启程 · GET STARTED",
      cta_title: "让收银安静隐身，<br />把时间还给美与服务。",
      cta_sub: "无论您是刚启幕的精品美甲工作室，还是拥有数十位技师的连锁美业品牌，预约一场 15 分钟实景演示，亲眼见证 iCloud 云同步、离线防丢保护与三端协同如何重塑门店效率。",
      cta_login: "已有账号 · 进入 PC 收银台 →",
      cta_download: "获取三端客户端",
      form_title: "预约免费 1 对 1 系统演示",
      form_sub: "提交后将为您准备专属沙龙演示环境及硬件适配清单",
      form_name_l: "您的称呼 *",
      form_name_p: "例如：Sophia / 陈店长",
      form_phone_l: "联系电话 *",
      form_phone_p: "(888) 666-8888",
      form_salon_l: "沙龙名称",
      form_salon_p: "例如：Lumina Nail Spa",
      form_scale_l: "门店规模",
      form_s1: "单店（1–5 名技师）",
      form_s2: "高客流单店（6–15 名技师）",
      form_s3: "大型旗舰店（15 名以上技师）",
      form_s4: "连锁品牌（2 家及以上门店）",
      form_note_l: "关注需求（选填）",
      form_note_p: "例如：PAX 刷卡直连、双轨定价、旧会员迁移、多店报表",
      form_submit: "立即预约演示 & 获取体验指南",
      form_submit_done: "✓ 已收到演示预约 · 再次提交",
      form_err: "请填写您的称呼以及联系电话，方便顾问与您联系。",
      form_phone_err: "请填写完整的 10 位北美电话号码，格式为 (888) 666-8888。",
      form_ok: (name, salon, phone) => `✓ 已收到 <strong>${name}</strong>（${salon}）的演示预约！我们将在 1 个工作日内通过 <strong>${phone}</strong> 联系您，并为您开通专属体验账号。`,

      ft_about: "面向现代美甲、美睫、美发与 SPA 沙龙的三端智联收银平台。深度融合苹果 iCloud 云端同步、断网离线收银保护、双轨现金立减与 PAX 刷卡直连。",
      ft_contact_btn: "联系部署顾问",
      ft_col1: "产品矩阵",
      ft_c1_1: "iPhone / iPad 商家门店端",
      ft_c1_2: "iPhone 员工技师端",
      ft_c1_3: "PC 电脑收银端",
      ft_c1_4: "8 款门店主题美学",
      ft_col2: "核心能力",
      ft_c2_1: "双轨现金立减定价",
      ft_c2_2: "苹果 iCloud 云端同步",
      ft_c2_3: "断网离线收银保护",
      ft_c2_4: "会员管理与礼品卡",
      ft_c2_5: "PAX 刷卡 & 无线打印",
      ft_col3: "快速入口",
      ft_c3_1: "商户 PC 收银台登录",
      ft_c3_2: "门店效率跃升对比",
      ft_c3_3: "常见问题解答",
      ft_c3_4: "预约 1 对 1 产品演示",
      ft_compat: "支持语言：简体中文 / English · 兼容 iPhone / iPad / Mac / Windows",

      mod_title: "获取 Beauty Salon POS 三端客户端",
      mod_sub: "同一门店账号体系，数据毫秒级实时互通",
      mod_c1_t: "商家门店端",
      mod_c1_s: "iPhone & iPad 通用",
      mod_c1_b: "获取安装包 / 预约",
      mod_c2_t: "员工技师端",
      mod_c2_s: "技师专属移动工作台",
      mod_c2_b: "获取安装包 / 预约",
      mod_c3_t: "PC 电脑收银端",
      mod_c3_s: "免安装 · 浏览器/桌面直达",
      mod_c3_b: "立即登录 →",
      mob_login: "PC 收银台登录",
      mob_demo: "预约 1 对 1 演示"
    },

    en: {
      page_title: "Beauty Salon POS — Three-Terminal Salon POS & Cloud Management | pos-salon.com",
      brand_sub: "pos-salon.com · Smart Salon POS",
      nav_overview: "Overview",
      nav_highlights: "Highlights",
      nav_themes: "Themes",
      nav_terminals: "Apps",
      nav_booking: "Booking",
      nav_security: "Security",
      nav_features: "Features",
      nav_hardware: "Hardware",
      nav_compare: "Compare",
      nav_faq: "FAQ",
      nav_contact: "Get Started",
      nav_login: "Login",
      nav_demo: "Book Demo",

      hero_badge: "Apple iPhone / iPad Store App · Staff App · PC Counter POS · iCloud Real-Time Sync",
      hero_title: 'Salon POS, Built <span class="hero-title-gradient">Rock-Solid</span>.<br /><span class="serif-accent" style="font-size: 0.7em; font-weight: 400; letter-spacing: -0.01em; color: var(--ink-secondary);">One Cloud. Three Terminals. Zero Friction.</span>',
      hero_sub: "Next-generation salon management engineered for nail bars, lash studios, hair salons, and spas. Uniting the Store App for iPad & iPhone, Staff App, and PC Counter POS into one serene, dependable ecosystem.",
      hero_cta_demo: "Book 1-on-1 Live Demo",
      hero_cta_explore: "Explore Real App Screens",
      hero_cta_download: "Get All 3 Apps",
      trust_1: "Apple iCloud Cross-Device Sync",
      trust_2: "Offline Order Protection · Zero Loss",
      trust_3: "Dual Cash Discount & PAX Direct",
      trust_4: "Instant Chinese / English Bilingual",
      hero_cap_ipad: "iPad Store POS · 4-Column Dual Pricing",
      hero_cap_staff: "iPhone Staff Workspace",
      hero_cap_phone: "iPhone Manager Dashboard",
      hero_scroll_cue: "Scroll down · Unfold the 3-terminal ecosystem",
      hero_unfold_h: "Three Terminals. One Unified Salon Rhythm.",
      hero_unfold_p: "Manager Mobile · Technician Ordering · 4-Column iPad Counter · Real-Time Cloud Sync",
      sat_tl_t: "Apple iCloud Sync",
      sat_tl_s: "8 themes & counter layouts roam effortlessly",
      sat_tr_t: "Dual Cash Discount",
      sat_tr_s: "$68.00 Card → $65.96 Cash Auto",
      sat_bl_t: "Offline Order Protection",
      sat_bl_s: "Zero lost tickets during Wi-Fi drops",
      sat_br_t: "Direct PAX & Cash Drawer",
      sat_br_s: "Instant card push & one-tap Batch",

      hl_eyebrow: "KEY HIGHLIGHTS",
      hl_title: "See why modern salons are switching to Beauty Salon POS.",
      hl_sub: "No cluttered popups or sluggish web wrappers — every detail from front-desk checkout and staff collaboration to Apple iCloud sync and nightly reconciliation is crafted to save time and protect revenue.",
      hl_s0_pill: "⚡ Fast Checkout · Dual Pricing",
      hl_s0_title: "Side-by-side card & cash discount pricing saves thousands in fees every year.",
      hl_s0_desc: "Every service automatically displays both card and cash prices, with flexible checkout across cash, cards, split multi-card tenders, member balance, loyalty points, and gift cards.",
      hl_s1_pill: "☁️ Seamless Apple iCloud Sync",
      hl_s1_title: "Replace or add an iPad anytime — your salon workspace restores in seconds.",
      hl_s1_desc: "Store selection, bilingual language, dark/light appearance, 8 signature themes, and custom POS layouts roam effortlessly across your Apple devices via iCloud.",
      hl_s2_pill: "🤝 Effortless Multi-Technician Co-Op",
      hl_s2_title: "Multiple technicians serving one guest? Add co-op services in one tap.",
      hl_s2_desc: "Staff can batch-add their own services directly to shared tickets from their phone — revenue and commission split automatically with zero front-desk rework.",
      hl_s3_pill: "🛡️ Offline High-Availability Protection",
      hl_s3_title: "Wi-Fi drops during Saturday rush? Keep checking out with zero lost orders.",
      hl_s3_desc: "Automatically switches to encrypted local offline queuing during outages and syncs back cleanly with built-in duplicate prevention as soon as internet returns.",
      hl_s4_pill: "🖨️ Direct PAX Terminal · Wireless Printing",
      hl_s4_title: "Push exact totals straight to PAX terminals, receipt printers, and cash drawers.",
      hl_s4_desc: "Eliminate manual card-terminal typos, run one-tap batch settlement, and drive 58/80mm thermal printers, technician slips, cash drawers, and Apple AirPrint effortlessly.",
      hl_s5_pill: "🔐 Role Permissions & Financial Safeguards",
      hl_s5_title: "Effortless front-desk checkout paired with ironclad manager protection.",
      hl_s5_desc: "Refunds, voids, and large discounts require a Manager PIN; system settings stay gated behind a separate Admin login, plus one-tap front-desk screen lock.",
      hl_t0_h: "Dual Pricing & Flexible Split Tenders",
      hl_t0_s: "Clear card vs. cash pricing with multi-card splits, gift cards, points & quick tips.",
      hl_t1_h: "Apple iCloud Cross-Device Roaming",
      hl_t1_s: "Layouts, themes, language & store preferences sync seamlessly across iPhone & iPad.",
      hl_t2_h: "One-Tap Staff Co-Op Add-Ons",
      hl_t2_s: "Shared salon tickets let assisting staff claim add-ons with instant commission tracking.",
      hl_t3_h: "Offline Checkout & Auto Recovery",
      hl_t3_s: "Continue ringing up orders offline; automatic duplicate-safe cloud sync upon reconnect.",
      hl_t4_h: "PAX Direct Integration & Smart Printing",
      hl_t4_s: "Direct terminal totals, offline card storage, auto cash drawer pop & one-tap Batch.",
      hl_t5_h: "Manager PIN Auth & Admin Isolation",
      hl_t5_s: "Bank-grade encrypted sign-in, refund authorization gates & instant screen lock.",
      hl_hint: "6 Core Highlights · Real Store Flow",
      hl_pause: "Pause",
      hl_play: "Play",

      th_eyebrow: "SALON AESTHETICS · 8 CURATED THEMES & LIQUID GLASS",
      th_title: "Every salon deserves its own signature look.",
      th_sub: "Real screenshots captured straight from our apps — featuring 8 curated salon color palettes and adaptive light/dark modes that elevate your counter.",
      chip_1_t: "iCloud Theme Sync",
      chip_1_s: "Instant consistency across iPads",
      chip_2_t: "Auto Day / Night Mode",
      chip_2_s: "Crisp daylight · soothing dark spa",
      chip_3_t: "Liquid Glass & Bubbles",
      chip_3_s: "Toggle visual effects anytime",
      chip_4_t: "Instant EN / 中文",
      chip_4_s: "Each staff member picks their language",
      ang_front: "Front",
      ang_left: "Left",
      ang_right: "Right",
      ang_tilt: "3D Tilt",

      tm_eyebrow: "REAL APP SCREENS · THREE-TERMINAL SYNERGY",
      tm_title: "Refined on every screen. Unstoppable together.",
      tm_sub: "Managers run operations on iPad & iPhone, technicians track tickets and earnings on their phone, and front desks cruise on PC — explore authentic screens from all three ends.",
      tab_store: "iPhone / iPad Store App",
      badge_store: "Manager & Counter",
      tab_staff: "iPhone Staff App",
      badge_staff: "Every Technician",
      tab_pc: "PC Counter POS",
      badge_pc: "Front-Desk Hub",

      store_tag: "iPhone Pocket Control · iPad 4-Column Counter · Crafted for Apple",
      store_h: "One iPad powers your entire counter. Your iPhone keeps every store in hand.",
      store_lead: "Thoughtfully tailored for one-handed iPhone efficiency and full-width 4-column iPad checkout — uniting orders, bookings, CRM memberships, gift cards, offline protection, and multi-store switching.",
      st_f1_t: "iPad 4-Column POS & Dual Card/Cash Pricing",
      st_f1_d: "Technicians, categories, services, and live ticket side by side with clear card vs. cash prices.",
      st_f2_t: "Live Store Dashboard & One-Tap Multi-Store Switch",
      st_f2_d: "Track net sales, gross sales, cash drawer, tips, recharges, and taxes across all locations.",
      st_f3_t: "iPhone Mobile Order & Light/Dark Express Checkout",
      st_f3_d: "Top technician selector, floating cart drawer, 4 payment modes, and custom fixed or % tips.",
      st_f4_t: "Customizable Layouts & iCloud Sync Settings",
      st_f4_d: "Choose from 3 phone layouts and 2 iPad counter layouts, synced via iCloud alongside 8 themes.",
      st_tab_0: "iPad 4-Column POS",
      st_tab_1: "iPad Home Dashboard",
      st_tab_2: "iPhone Order & Checkout",
      st_tab_3: "Layouts & iCloud Sync",

      staff_tag: "One App Per Technician · Mobile Productivity Workspace",
      staff_h: "Focus on craft. Open tickets, collaborate & check tips in 3 seconds.",
      staff_lead: "Built specifically for nail artists, lash techs, and stylists. Auto-binds the signed-in technician to prevent misassigned orders while keeping daily earnings, tips, and schedules transparent.",
      sf_f1_t: "Express Ordering · Auto-Bound Technician",
      sf_f1_d: "Clean category rail with floating cart drawer and instant walk-in or VIP member lookup.",
      sf_f2_t: "My Active Tickets + Shared Salon Queue & Co-Op",
      sf_f2_d: "Keep personal and shared tickets separate; batch-add co-op services and claim commission instantly.",
      sf_f3_t: "Live Earnings Wallet & Personal Schedule",
      sf_f3_d: "Review today, yesterday, weekly, monthly, or custom date ranges for sales, commission, and tips.",
      sf_f4_t: "Wireless Receipt & Technician Work-Slip Printing",
      sf_f4_d: "Connect directly to salon thermal printers for auto checkout receipts and one-tap nail work slips.",
      sf_tab_0: "Fast Order & Profile",
      sf_tab_1: "Order Hub & Co-Op",
      sf_tab_2: "Earnings & Schedule",
      sf_tab_3: "Printer & Work Slips",

      pc_tag: "PC Web / Desktop Counter · Full-Touch Front-Desk Command",
      pc_h: "Full-screen counter POS paired with crystal-clear HQ financial insights.",
      pc_lead: "Open pos-salon.com in your browser or desktop app and start serving right away. Six intuitive sidebar modules cover Orders, Bills, 15-Minute Reservations, Cards, Reports, and Admin Settings.",
      pc_f1_t: "3-Column Counter POS with Automatic Dual Pricing",
      pc_f1_d: "Color-coded categories, live VIP point redemption, and one-click checkout to PAX terminal or cash.",
      pc_f2_t: "15-Minute Multi-Staff Booking Grid & Full Bill Ledger",
      pc_f2_d: "Book any open 15-minute slot per technician in one tap and sync immediately to staff phones.",
      pc_f3_t: "Technician Commission, Card/Cash Tips & Cash Out",
      pc_f3_d: "Separate card tips and cash tips automatically alongside direct PAX batch settlement reports.",
      pc_f4_t: "Isolated Admin Settings & One-Tap Screen Lock",
      pc_f4_d: "Keep sensitive configuration gated behind Admin login and lock the front desk with one click.",
      pc_tab_0: "PC Counter POS · Live Interface Preview",
      pc_tab_login: "Sign In at pos-salon.com →",

      bk_eyebrow: "ONLINE BOOKING · GOOGLE MAPS & H5 SYNC",
      bk_title: "Book on Google Maps. Synced to Your Floor Instantly.",
      bk_sub: "Turn your salon's customer booking flow into a sleek zero-download H5 page linked straight from Google Maps. Guests pick a service, technician, and open slot in 30 seconds — syncing live to PC, iPad, and Staff phones.",
      gm_search: "Lumina Nail & Spa · Nail Salon",
      gm_open: "Open Now",
      gm_reviews: "(328 verified reviews)",
      gm_addr: "888 Fifth Ave, Suite 608, New York · (888) 666-8888",
      gm_hours: "Open today 09:30 – 20:00 · Book Online via Google Maps",
      gm_book_btn: "Book Online",
      gm_dir: "Directions",
      gm_call: "Call",
      sync_title: "One-Click Sync Across All 3 In-Store Terminals",
      sync_ready: "Online Booking · Live",
      sync_done: "Synced to All 3 Terminals",
      sync_t1: "PC 15-Min Grid",
      sync_t2: "iPad Front Desk",
      sync_t3: "Staff Schedule",
      sync_s1: "Auto Slot Lock",
      sync_s2: "1-Tap Check-In",
      sync_s3: "Instant Alert",
      sync_tip_title: "Online Booking · Live Sync",
      sync_default_msg: "Submitted appointments automatically lock 15-minute slots across your PC counter grid, iPad dashboard, and Staff mobile schedules in real time.",
      h5_badge: "H5 Booking",
      bkm_kicker: "Google Maps · H5 Online Booking Demo",
      bkm_title: "Complete Booking Details · Sync to Store",
      bkm_sub: "Lumina Nail & Spa · 888 Fifth Ave, Suite 608 · (888) 666-8888",
      bkm_lbl_srv: "Service",
      bkm_lbl_time: "Date & Time",
      bkm_lbl_tech: "Technician",
      bkm_name_l: "Your Name *",
      bkm_name_p: "e.g. Olivia Chen",
      bkm_phone_l: "Mobile Number (Reminders) *",
      bkm_phone_p: "(888) 666-8888",
      bkm_note_l: "Style Preference or Note (Optional)",
      bkm_note_p: "e.g. Gel removal needed, soft neutral pink",
      bkm_notice: "Friendly note: This is an interactive product demo. Submitting simulates instant sync across store terminals with zero real charges.",
      bkm_cancel: "Back to Preview",
      bkm_submit: "Confirm & Sync to Store",
      bkm_submit_done: "✓ Synced to Salon",
      h5_confirm_done: "✓ Booked · Book Again",
      bkm_err: "Please enter your name and mobile number to preview booking confirmation.",
      bkm_phone_err: "Please enter a complete 10-digit mobile number in (888) 666-8888 format.",
      h5_g_tag: "Google Maps Direct",
      h5_sec_srv: "Select Service",
      h5_sec_srv_s: "Live store menu",
      h5_srv0_t: "Aurora Cat-Eye Gel Manicure",
      h5_srv0_d: "Manicure · 60 min",
      h5_srv1_t: "Japanese Camellia Lash Set",
      h5_srv1_d: "Lash Studio · 75 min",
      h5_srv2_t: "Luxury Mani-Pedi Spa Duo",
      h5_srv2_d: "Spa Package · 90 min",
      h5_sec_date: "Select Date",
      h5_sec_date_s: "Live availability",
      h5_d0: "Today",
      h5_d1: "Fri",
      h5_d2: "Sat",
      h5_d3: "Sun",
      h5_sec_time: "Select Time",
      h5_sec_time_s: "Booked slots lock automatically",
      h5_full: "11:00 Full",
      h5_sec_tech: "Choose Technician",
      h5_sec_tech_s: "Ratings & experience",
      h5_t0: "4.9★ · 6 yrs",
      h5_t1: "4.8★ · 5 yrs",
      h5_t2: "4.9★ · 4 yrs",
      h5_est: "Estimated Total",
      h5_confirm: "Book & Sync to Store",
      bkp_1_t: "Convert Google Maps Searches",
      bkp_1_d: "Turn high-intent local Google Maps searches straight into confirmed appointments with a prominent Book Online button.",
      bkp_2_t: "30-Second Zero-Download H5",
      bkp_2_d: "Shareable on Google Maps, Instagram, SMS, or counter QR codes — always displaying your live menu and real open slots.",
      bkp_3_t: "Real-Time Slot Lock · Zero Double-Bookings",
      bkp_3_d: "Online bookings share one live 15-minute calendar with the front desk so occupied times lock instantly across all devices.",
      bkp_4_t: "Auto Reminders & One-Tap Ticket",
      bkp_4_d: "Automated confirmations cut no-shows dramatically; when guests arrive, convert any booking into a checkout ticket in one tap.",
      ft_c2_booking: "Google Maps Online Booking",

      sec_eyebrow: "CLOUD & SECURITY ARCHITECTURE",
      sec_title: "Native Apple iCloud Sync.<br />Bank-Grade Protection for Every Dollar.",
      sec_sub: "Eliminate the biggest salon POS headaches — weekend Wi-Fi drops, painful device replacements, and unauthorized refunds — with four layers of built-in protection.",
      sec_hud_title: "End-to-End Salon Protection Suite",
      sec_hud_1: "Apple iCloud Sync: Active",
      sec_hud_2: "Bank-Grade Encryption",
      sec_hud_3: "Offline Duplicate Protection",
      sec_hud_4: "99.98% Uptime",
      sec_pin_0: "01 · iCloud Preference Sync",
      sec_pin_1: "02 · Encrypted Offline Queue",
      sec_pin_2: "03 · Manager PIN & Lock",
      sec_pin_3: "04 · Multi-Cloud Backup",
      sec_l0_t: "01 · Seamless Apple iCloud Cross-Device Sync",
      sec_l0_b: "Auto Roam",
      sec_l0_d: "Deeply integrated with Apple iCloud so your store choice, language, dark/light mode, 8 themes, and iPad/iPhone layouts roam effortlessly across devices — zero manual reconfiguration.",
      sec_l1_t: "02 · Smart Offline Checkout & Duplicate Prevention",
      sec_l1_b: "Zero Lost Orders",
      sec_l1_d: "When store Wi-Fi fluctuates or goes down, orders queue securely offline with unique anti-duplicate safeguards and automatically reconcile to the cloud once connected.",
      sec_l2_t: "03 · Bank-Grade Encryption + Manager PIN Safeguards",
      sec_l2_b: "Role-Gated",
      sec_l2_d: "Encrypted sign-in and checkout from end to end. Refunds, voids, and discounts require Manager PIN authorization; Settings require separate Admin credentials, plus instant screen lock.",
      sec_l3_t: "04 · Lightweight Speed + Redundant Cloud Backups",
      sec_l3_b: "Always Safe",
      sec_l3_d: "Engineered lean and responsive for all-day salon rushes without bloated plugins. Every ticket, membership balance, and gift card ledger stays backed up safely in the cloud.",

      ft_eyebrow: "ALL-IN-ONE CAPABILITIES",
      ft_title: "Every salon workflow, streamlined in one place.",
      ft_sub: "From walk-in check-ins and 15-minute bookings to multi-staff tickets, dual pricing, gift cards, and nightly cash-out reports — built around real salon floors.",
      ft_1_t: "Dual Pricing & Multi-Tender Split Checkout",
      ft_1_d: "Automatic Card vs. Cash Discount display on every service. Accept Cash, Card, Cash + Card, 2–3 card splits, Member Balance, Loyalty Points, Gift Cards, and Tax-Exempt checkout.",
      dp_card_l: "Standard Card Price",
      dp_card_s: "Flexible 2–3 card splits",
      dp_cash_l: "Cash Discount Price",
      dp_cash_s: "Auto-calculated · lower card fees",
      ft_2_t: "Memberships, Gift Cards & Client Follow-Ups",
      ft_2_d: "Instant lookup by phone or name, prepaid balances, loyalty point redemption, session packages, physical + digital gift cards, and client retention follow-ups.",
      chip_crm_1: "Prepaid Balance",
      chip_crm_2: "Physical & E-Gift",
      chip_crm_3: "Session Packages",
      chip_crm_4: "Preferred Tech",
      chip_crm_5: "Client Follow-Ups",
      ft_3_t: "15-Minute Booking Grid & Staff Timesheets",
      ft_3_d: "Visual daily availability across every technician, one-tap conversion from booking to ticket, plus weekly staff timesheet tracking and wage estimates.",
      chip_bk_1: "15-Min Grid",
      chip_bk_2: "Booking Alerts",
      chip_bk_3: "Weekly Timesheets",
      ft_4_t: "Commission Accounting & Visual Reports",
      ft_4_d: "Automatically split card tips, cash tips, and net cash revenue with one-click staff Cash Out, top-selling service rankings, and custom date reporting.",
      chip_rp_1: "Visual Dashboards",
      chip_rp_2: "One-Click Cash Out",
      chip_rp_3: "Tech Performance",
      ft_5_t: "Bilingual EN / 中文 & Multi-Store Control",
      ft_5_d: "Switch freely between English and Simplified Chinese across all devices, and manage multiple salon branches from a single owner account.",
      chip_ch_1: "Full Bilingual UI",
      chip_ch_2: "Store Announcements",
      chip_ch_3: "One-Tap Branch Switch",

      hw_eyebrow: "PLUG-AND-PLAY HARDWARE",
      hw_title: "Zero proprietary lock-in. Works with the gear you love.",
      hw_sub: "Run on your existing iPads, iPhones, and PCs with seamless plug-and-play support for industry-standard salon payment terminals and thermal printers.",
      hw_0_t: "01 · Direct PAX Payment Terminal Integration",
      hw_0_b: "EMV / Tap",
      hw_0_d: "Push checkout totals directly to PAX terminals to prevent entry errors, with automatic tip write-back, offline Store & Forward, and one-tap batch settlement.",
      hw_1_t: "02 · Wireless 58mm & 80mm Thermal Printing",
      hw_1_b: "58 / 80mm",
      hw_1_d: "Print customer receipts, nail technician work slips, and shift summaries over store Wi-Fi, backed up automatically by Apple AirPrint.",
      hw_2_t: "03 · Automatic Cash Drawer Trigger",
      hw_2_b: "Cash Control",
      hw_2_d: "Automatically pops the cash drawer on completed cash payments while keeping it securely closed on card-only transactions.",
      hw_3_t: "04 · Physical & Digital Gift Cards",
      hw_3_b: "Gift & VIP",
      hw_3_d: "Link branded physical gift card numbers or look up balances by phone number with instant printed balance receipts.",

      cmp_eyebrow: "COMPARE & SCALE",
      cmp_title: "Compare your current setup and see the lift.",
      cmp_sub: "Select how your salon operates today to preview the operational gains of upgrading to Beauty Salon POS.",
      cmp_box_t: "Salon Efficiency Impact",
      cmp_box_s: "Modeled on three-terminal sync and dual-pricing workflows",
      cmp_label: "Compare against:",
      cmp_opt_paper: "Paper Tickets & Spreadsheets",
      cmp_opt_legacy: "Legacy Single-PC POS Software",
      cmp_opt_closed: "High-Fee Proprietary Hardware POS",
      cmp_opt_chain: "Manual Multi-Store Reconciliation",

      ed_1_tag: "Essential · Single Salon",
      ed_1_t: "Ideal for Boutique Salons (1–6 Techs)",
      ed_1_d: "Go paperless in one afternoon with an iPad at the counter and staff phones in hand.",
      ed_1_l1: "Full Store App on iPhone & iPad",
      ed_1_l2: "Unlimited tickets synced with Staff App",
      ed_1_l3: "Apple iCloud sync & 8 curated themes",
      ed_1_l4: "Dual Cash Discount pricing & thermal printing",
      ed_1_l5: "Offline order protection",
      ed_1_cta: "Inquire for Essential",

      ed_2_ribbon: "Most Popular · Pro",
      ed_2_tag: "Pro Salon · Full Ecosystem",
      ed_2_t: "Built for High-Volume Nail & Spa Studios",
      ed_2_d: "Unite PC counter screens, iPads, staff phones, direct PAX terminals, and full VIP loyalty growth.",
      ed_2_l1: "Everything in Essential + PC Counter POS",
      ed_2_l2: "Direct PAX terminal sync & batch reports",
      ed_2_l3: "Multi-tech co-op add-ons & one-click Cash Out",
      ed_2_l4: "Memberships, points, packages & gift cards",
      ed_2_l5: "15-min booking grid & client follow-ups",
      ed_2_l6: "Manager PIN safeguards & Admin isolation",
      ed_2_cta: "Book Pro 1-on-1 Demo",

      ed_3_tag: "Multi-Store · Chains",
      ed_3_t: "Designed for 2+ Salon Locations",
      ed_3_d: "Standardize menus and permissions while checking every branch live from your phone.",
      ed_3_l1: "Everything in Pro Salon",
      ed_3_l2: "Multi-branch isolation & instant store switch",
      ed_3_l3: "Cross-store analytics & technician benchmarks",
      ed_3_l4: "Central announcements & dedicated onboarding",
      ed_3_l5: "Complimentary menu & member migration",
      ed_3_cta: "Request Chain Quote",

      faq_eyebrow: "FAQ · CLEAR ANSWERS",
      faq_title: "7 key questions salon owners ask before switching.",
      faq_expand_all: "Expand All",
      faq_collapse_all: "Collapse All",
      faq_q1: "What happens if our salon Wi-Fi drops during a busy weekend rush?",
      faq_a1: "Your checkout never stops. The Store App automatically enters secure offline queuing when internet drops and syncs every ticket back to the cloud with duplicate protection as soon as Wi-Fi returns — paired seamlessly with PAX offline card acceptance.",
      faq_q2: "What does Apple iCloud sync cover, and is switching iPads easy?",
      faq_a2: "All orders, memberships, and financial records stay backed up in the cloud, while your personal store preferences — language, dark/light mode, 8 themes, iPhone/iPad checkout layouts, and window sizes — sync automatically via Apple iCloud. Sign into a new iPad and you are ready in seconds.",
      faq_q3: "Can technicians see total store revenue or edit past bills from their phone?",
      faq_a3: "Never. Staff App permissions are strictly isolated: technicians only see their own sales wallet, estimated commission, personal tips, and daily schedule, plus active tickets for co-op add-ons. Refunds, voids, and settings always require Manager PIN or separate Admin sign-in.",
      faq_q4: "Does it support Dual Pricing (Cash Discount) and separate card/cash tip tracking?",
      faq_a4: "Yes — natively built in. Every service clearly displays both Card Price and Cash Discount Price to help offset processing fees. Checkout supports preset or custom tips, multi-card splits, and clear reporting separating Card Tips, Cash Tips, and one-click Cash Out.",
      faq_q5: "Do we need to buy expensive proprietary POS hardware?",
      faq_a5: "No lock-in required. Use any modern iPad, iPhone, or PC. We integrate directly with popular PAX card terminals, mainstream 58mm/80mm wireless thermal receipt printers with cash drawers, and Apple AirPrint as a wireless fallback.",
      faq_q6: "Our team has both English and Chinese speakers — can each person choose their language?",
      faq_a6: "Absolutely. All three platforms support instant English and Simplified Chinese. The PC counter displays clean bilingual labels, while each iPhone and iPad can run independently in English or Chinese.",
      faq_q7: "How do I try the PC POS or migrate our existing salon service menu?",
      faq_a7: "Existing merchants can click POS Login above to sign in at pos-salon.com/login. New salons can book a 15-minute live walkthrough below — our onboarding specialists also help migrate your existing service menu and member list for free.",

      cta_eyebrow: "GET STARTED",
      cta_title: "Let checkout fade away.<br />Give time back to beauty.",
      cta_sub: "Whether you are opening a boutique nail studio or scaling a multi-location spa brand, schedule a 15-minute walkthrough to experience iCloud sync, offline resilience, and true three-terminal flow.",
      cta_login: "Existing Merchant · PC Login →",
      cta_download: "Get All 3 Apps",
      form_title: "Book a Free 1-on-1 Live Demo",
      form_sub: "We will prepare a tailored salon walkthrough and hardware checklist",
      form_name_l: "Your Name *",
      form_name_p: "e.g., Sophia Chen",
      form_phone_l: "Phone Number *",
      form_phone_p: "(888) 666-8888",
      form_salon_l: "Salon Name",
      form_salon_p: "e.g., Lumina Nail Spa",
      form_scale_l: "Salon Size",
      form_s1: "Single Salon (1–5 Techs)",
      form_s2: "High-Volume Salon (6–15 Techs)",
      form_s3: "Large Flagship (15+ Techs)",
      form_s4: "Multi-Location Brand (2+ Stores)",
      form_note_l: "Key Interests (Optional)",
      form_note_p: "e.g., PAX terminals, Dual Pricing, menu migration, chain reports",
      form_submit: "Schedule Demo & Get Guide",
      form_submit_done: "✓ Demo Scheduled · Submit Another",
      form_err: "Please enter your name and phone number so our team can reach you.",
      form_phone_err: "Please enter a complete 10-digit North American phone number, e.g. (888) 666-8888.",
      form_ok: (name, salon, phone) => `✓ Demo request received for <strong>${name}</strong> (${salon})! Our specialist will reach out via <strong>${phone}</strong> within 1 business day.`,

      ft_about: "A unified three-terminal POS & cloud platform crafted for modern nail bars, lash studios, hair salons, and spas — powered by Apple iCloud sync, offline protection, Dual Pricing, and direct PAX integration.",
      ft_contact_btn: "Talk to Onboarding",
      ft_col1: "Platforms",
      ft_c1_1: "iPhone / iPad Store App",
      ft_c1_2: "iPhone Staff App",
      ft_c1_3: "PC Counter POS",
      ft_c1_4: "8 Salon Themes",
      ft_col2: "Capabilities",
      ft_c2_1: "Dual Cash Discount Pricing",
      ft_c2_2: "Apple iCloud Cloud Sync",
      ft_c2_3: "Offline Order Protection",
      ft_c2_4: "Memberships & Gift Cards",
      ft_c2_5: "PAX & Wireless Printing",
      ft_col3: "Quick Links",
      ft_c3_1: "Merchant PC POS Login",
      ft_c3_2: "Efficiency Comparison",
      ft_c3_3: "FAQ",
      ft_c3_4: "Book 1-on-1 Live Demo",
      ft_compat: "Languages: English / 简体中文 · Compatible with iPhone / iPad / Mac / Windows",

      mod_title: "Get Beauty Salon POS Apps",
      mod_sub: "One unified salon account, real-time sync across every screen",
      mod_c1_t: "Store App",
      mod_c1_s: "For iPhone & iPad",
      mod_c1_b: "Get App / Book Demo",
      mod_c2_t: "Staff App",
      mod_c2_s: "Mobile Tech Workspace",
      mod_c2_b: "Get App / Book Demo",
      mod_c3_t: "PC Counter POS",
      mod_c3_s: "Instant Browser & Desktop",
      mod_c3_b: "Sign In Now →",
      mob_login: "PC POS Login",
      mob_demo: "Book Live Demo"
    }
  };

  /* ------------------------------------------------------------------------
     2. 8-Theme Real-Screenshot Fan Carousel Data (Bilingual)
     ------------------------------------------------------------------------ */
  const THEMES = [
    {
      color: "#6F5EC4",
      bg: "linear-gradient(145deg, #F3F0FF 0%, #E7E1FC 52%, #FAF8FF 100%)",
      img: "./assets/images/screen-iphone-home-violet.jpg",
      zh: { name: "鸢尾紫", tag: "暮光鸢尾紫 · 商家首页", code: "暮光鸢尾紫 · 经典主调", title: "暮光鸢尾紫 · 轻奢质感沙龙", desc: "灵感源自暮色鸢尾花瓣的层次紫罗兰渐变，门店营收、钱箱与快捷入口一目了然，尽显旗舰沙龙格调。" },
      en: { name: "Iris Violet", tag: "Twilight Iris · Store Home", code: "Twilight Iris · Signature Tone", title: "Twilight Iris · Modern Luxury Feel", desc: "Inspired by twilight iris petals with layered violet gradients that elevate sales cards and daily salon shortcuts." }
    },
    {
      color: "#27A876",
      bg: "linear-gradient(145deg, #EEFBF5 0%, #DFF5EB 52%, #F6FCF9 100%)",
      img: "./assets/images/screen-iphone-home-green-en.jpg",
      zh: { name: "清新绿", tag: "清新绿 · 英文实拍", code: "清新翡翠绿 · 自然疗愈风", title: "清新翡翠绿 · 自然疗愈沙龙", desc: "柔和薄荷翡翠渐变搭配通透液态玻璃与悬浮气泡，契合高端美甲、芳疗 SPA 与原木极简空间。" },
      en: { name: "Fresh Green", tag: "Fresh Green · EN UI", code: "Fresh Emerald · Calm Spa Tone", title: "Fresh Emerald · Serene Spa Aesthetic", desc: "Calming mint-emerald tones paired with liquid glass cards and subtle ambient bubbles — crafted for boutique nail & spa sanctuaries." }
    },
    {
      color: "#CE0E32",
      bg: "linear-gradient(145deg, #FFF0F3 0%, #FDE0E6 52%, #FFF8F9 100%)",
      img: "./assets/images/screen-iphone-home-crimson.jpg",
      zh: { name: "箫红", tag: "箫红 · 摩登玫瑰", code: "摩登箫红 · 节庆人气之选", title: "摩登箫红 · 亮眼高级氛围", desc: "明艳而不俗气的玫红丝绒质感，搭配液态玻璃悬浮气泡，让网红美甲美睫吧台自带高级感。" },
      en: { name: "Crimson", tag: "Crimson · Rose Glass", code: "Velvet Crimson · Bold & Chic", title: "Modern Crimson · Editorial Glam", desc: "Rich rose-crimson warmth with translucent glass depth — ideal for fashion-forward lash & nail studios." }
    },
    {
      color: "#37B0BA",
      bg: "linear-gradient(145deg, #ECF9FA 0%, #DAF2F4 52%, #F6FCFD 100%)",
      img: "./assets/images/screen-iphone-order.jpg",
      zh: { name: "手机下单", tag: "掌上极速开单", code: "湖水青 · 单手高效点单", title: "掌上双轨点单 · 单手流畅操作", desc: "顶部横向快选技师、左侧纵向分类、右侧卡/现双轨价清晰并列，底部悬浮购物车一触结账。" },
      en: { name: "Mobile Order", tag: "Mobile Dual-Price POS", code: "Lake Teal · One-Handed Speed", title: "Mobile Ordering · Built for Speed", desc: "Pick a technician at the top, scan categories on the left, see card vs. cash pricing clearly, and check out from the floating cart." }
    },
    {
      color: "#558DE6",
      bg: "linear-gradient(145deg, #EFF5FF 0%, #E0ECFE 52%, #F7FAFF 100%)",
      img: "./assets/images/screen-iphone-checkout-light.jpg",
      zh: { name: "浅色收银", tag: "浅色快捷结账", code: "矢车菊蓝 · 日间清透收银", title: "快捷收银结账 · 一屏完成全流程", desc: "会员关联、整单优惠、免税开关、信用卡/现金/积分/礼品卡及固定或比例小费一气呵成。" },
      en: { name: "Day Checkout", tag: "Light Express Pay", code: "Cornflower · Crisp Daylight", title: "One-Screen Express Checkout", desc: "Bind members, toggle tax-exempt or discounts, select from 4 payment modes, and pick fixed or percentage tips in seconds." }
    },
    {
      color: "#6B5CE7",
      bg: "linear-gradient(145deg, #ECEBFF 0%, #DFDEFB 52%, #F5F4FF 100%)",
      img: "./assets/images/screen-iphone-checkout-dark.jpg",
      zh: { name: "深色护眼", tag: "深色模式结账", code: "暗夜护眼 · SPA 暗光专属", title: "深色高对比模式 · 暗光不刺眼", desc: "专为晚间营业或柔光 SPA 护理间打造的深色高对比界面，夜间结账舒适护眼、重点突出。" },
      en: { name: "Dark Mode", tag: "Dark Mode Checkout", code: "Midnight Contrast · Spa Ready", title: "High-Contrast Dark Mode", desc: "Designed for evening shifts and dimly lit spa suites — soothing on the eyes while keeping key totals unmistakable." }
    },
    {
      color: "#EA6A9C",
      bg: "linear-gradient(145deg, #FFF1F6 0%, #FCE2EC 52%, #FFF9FB 100%)",
      img: "./assets/images/screen-iphone-appearance.jpg",
      zh: { name: "外观定制", tag: "深浅与动效开关", code: "樱花粉 · 个性化外观面板", title: "随时间自动切换深浅 & 动效自由控", desc: "白天浅色清透、夜间自动切入深色护眼，液态玻璃卡片与背景漂浮气泡动效皆可一键自由开关。" },
      en: { name: "Appearance", tag: "Auto Theme & Glass", code: "Sakura Pink · Custom Controls", title: "Smart Day/Night & Visual Toggles", desc: "Automatically transition between light daylight and dark evening modes, with one-tap toggles for liquid glass and ambient bubbles." }
    },
    {
      color: "#D67D0E",
      bg: "linear-gradient(145deg, #FFF7EC 0%, #FDECD5 52%, #FFFBF5 100%)",
      img: "./assets/images/screen-staff-earnings.jpg",
      zh: { name: "业绩钱包", tag: "实时业绩与提成", code: "焦糖橘 · 透明提成与小费钱包", title: "业绩与小费透明可见 · 激发团队活力", desc: "技师随时在手机端查看个人业绩、预计提成、实收小费与每笔服务明细，支持今日/本周/本月灵活切换。" },
      en: { name: "Earnings", tag: "Live Earnings Wallet", code: "Caramel Amber · Transparent Tips", title: "Live Commission & Tip Wallet", desc: "Technicians track personal sales, estimated commissions, tips, and service breakdowns right on their phone across any date range." }
    }
  ];

  /* ------------------------------------------------------------------------
     3. Bidirectional Damped Scroll-Scrub Engine (Down = Load, Up = Rollback)
     ------------------------------------------------------------------------ */
  const scrollProgressEl = document.getElementById("scrollProgress");
  const siteHeader = document.getElementById("siteHeader");
  const darkSections = Array.from(document.querySelectorAll("[data-dark-nav]"));
  const navLinks = Array.from(document.querySelectorAll("#desktopNavLinks a"));
  const drawerLinks = Array.from(document.querySelectorAll(".mobile-drawer-links a"));
  const anchorDots = Array.from(document.querySelectorAll(".anchor-rail .anchor-dot"));
  const trackedSections = Array.from(document.querySelectorAll("main section[id]"));

  const heroSection = document.getElementById("overview");
  const heroCopyLayer = document.getElementById("heroCopyLayer");
  const heroWireframe = document.getElementById("heroWireframe");
  const heroUnfoldedBanner = document.getElementById("heroUnfoldedBanner");
  const heroScrollCue = document.getElementById("heroScrollCue");
  const heroUniverseCanvas = document.getElementById("heroUniverseCanvas");
  const heroAurora = document.getElementById("heroAurora");
  const heroOrbitalRings = document.getElementById("heroOrbitalRings");
  const heroCenterDevice = document.getElementById("heroCenterDevice");
  const heroLeftFloat = document.getElementById("heroLeftFloat");
  const heroRightFloat = document.getElementById("heroRightFloat");
  const heroLines = Array.from(document.querySelectorAll("[data-hero-line]"));
  const heroDots = Array.from(document.querySelectorAll("[data-hero-dot]"));
  const satTL = document.getElementById("satTL");
  const satTR = document.getElementById("satTR");
  const satBL = document.getElementById("satBL");
  const satBR = document.getElementById("satBR");

  const scrubNodes = Array.from(document.querySelectorAll("[data-scrub]")).map((el) => ({
    el,
    p: 0,
    vp: 0
  }));

  const staggerGroups = Array.from(document.querySelectorAll("[data-scrub-stagger]")).map((group) => ({
    group,
    children: Array.from(group.children).map((child) => ({ el: child, sp: 0 }))
  }));

  const expandShells = Array.from(document.querySelectorAll("[data-scrub-expand]")).map((el) => ({
    el,
    exp: 0
  }));

  const parallaxChips = Array.from(document.querySelectorAll("[data-parallax-chip]")).map((el) => ({
    el,
    amp: Number(el.dataset.parallaxChip || 16),
    cur: 0
  }));

  const heroAnim = { unfold: 0 };
  let rafId = null;
  let syncNavLiquidLens = () => {};
  let syncSegLiquidLens = () => {};

  function clamp01(v) {
    return v < 0 ? 0 : v > 1 ? 1 : v;
  }

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 2.6);
  }

  function computeFrame(instant = false) {
    const scrollY = window.scrollY || window.pageYOffset;
    const vh = window.innerHeight || 900;
    const vw = window.innerWidth || 1280;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    const lerp = instant || prefersReducedMotion ? 1 : 0.14;
    let maxDelta = 0;

    // 1. Progress Bar
    if (scrollProgressEl) {
      scrollProgressEl.style.width = clamp01(scrollY / maxScroll) * 100 + "%";
    }

    // 2. Adaptive Glass Header & ScrollSpy
    if (siteHeader) {
      siteHeader.classList.toggle("is-scrolled", scrollY > 24);
      const navMidY = 44;
      const isOverDark = darkSections.some((sec) => {
        const r = sec.getBoundingClientRect();
        return r.top <= navMidY && r.bottom >= navMidY;
      });
      siteHeader.classList.toggle("over-dark", isOverDark);
    }

    let currentId = "overview";
    const probeY = vh * 0.34;
    for (const sec of trackedSections) {
      const r = sec.getBoundingClientRect();
      if (r.top <= probeY && r.bottom >= 100) currentId = sec.id;
    }
    navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + currentId));
    anchorDots.forEach((d) => d.classList.toggle("active", d.getAttribute("href") === "#" + currentId));
    drawerLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + currentId));
    syncNavLiquidLens(false);

    if (prefersReducedMotion) {
      rafId = null;
      return;
    }

    // 3. Pinned Bidirectional Scroll-Unfold Hero (Desktop > 960px)
    if (vw > 960 && heroSection && heroUniverseCanvas && heroCenterDevice && heroLeftFloat && heroRightFloat) {
      const hRect = heroSection.getBoundingClientRect();
      const travel = Math.max(1, hRect.height - vh);
      const targetUnfold = clamp01(-hRect.top / travel);
      heroAnim.unfold += (targetUnfold - heroAnim.unfold) * lerp;
      maxDelta = Math.max(maxDelta, Math.abs(targetUnfold - heroAnim.unfold));

      const p = heroAnim.unfold;

      // Phase A: Editorial Headline & Wireframe gracefully part upward
      const copyOut = easeOutCubic(clamp01(p / 0.44));
      if (heroCopyLayer) {
        heroCopyLayer.style.opacity = String((1 - copyOut).toFixed(4));
        heroCopyLayer.style.transform = `translate3d(0, ${(-copyOut * 92).toFixed(2)}px, 0) scale(${(1 - copyOut * 0.08).toFixed(4)})`;
        heroCopyLayer.style.pointerEvents = copyOut > 0.72 ? "none" : "auto";
      }
      if (heroWireframe) {
        heroWireframe.style.transform = `scale(${(1 + copyOut * 0.12).toFixed(4)})`;
      }
      if (heroScrollCue) {
        const cueOp = 1 - clamp01(p / 0.2);
        heroScrollCue.style.opacity = cueOp.toFixed(4);
        heroScrollCue.style.transform = `translate3d(-50%, ${(1 - cueOp) * 18}px, 0)`;
      }

      // Phase B: Unfolded Stage Banner fades in softly at top
      const bannerIn = easeOutCubic(clamp01((p - 0.34) / 0.32));
      if (heroUnfoldedBanner) {
        heroUnfoldedBanner.style.opacity = bannerIn.toFixed(4);
        heroUnfoldedBanner.style.transform = `translate3d(-50%, ${((1 - bannerIn) * -18).toFixed(2)}px, 0)`;
      }

      // Phase C: 3-Terminal Universe glides cleanly to center stage & blooms outward
      // Dynamically clear heroCopyLayer bottom so devices NEVER overlap trust strip on any screen height!
      const rise = easeOutCubic(clamp01(p / 0.62));
      const copyBottom = heroCopyLayer ? (heroCopyLayer.offsetTop + heroCopyLayer.offsetHeight) : (vh * 0.52);
      const startUniverseY = Math.max(228, (copyBottom + 36 + 188) - vh * 0.5);
      const universeY = startUniverseY * (1 - rise) + 34 * rise;
      const universeScale = 0.82 + rise * 0.18;
      heroUniverseCanvas.style.transform = `translate3d(0, ${universeY.toFixed(2)}px, 0) scale(${universeScale.toFixed(4)})`;

      const ipadPitch = (1 - rise) * 16;
      const ipadScale = 0.94 + rise * 0.08;
      heroCenterDevice.style.transform = `perspective(1400px) rotateX(${ipadPitch.toFixed(2)}deg) scale(${ipadScale.toFixed(4)})`;

      const phoneSpread = easeOutCubic(clamp01((p - 0.14) / 0.52));
      const leftX = (1 - phoneSpread) * 72 - phoneSpread * 18;
      const rightX = (1 - phoneSpread) * -72 + phoneSpread * 18;
      const phoneY = (1 - phoneSpread) * 34;
      heroLeftFloat.style.transform = `translate3d(${leftX.toFixed(2)}px, calc(-50% + ${phoneY.toFixed(2)}px), 0) rotate(${(-2 - phoneSpread * 5).toFixed(2)}deg)`;
      heroRightFloat.style.transform = `translate3d(${rightX.toFixed(2)}px, calc(-50% + ${phoneY.toFixed(2)}px), 0) rotate(${(2 + phoneSpread * 5).toFixed(2)}deg)`;

      // Phase D: SVG Blueprint Leader Lines draw forward (and retract cleanly on scroll up!)
      const lineP = easeOutCubic(clamp01((p - 0.32) / 0.44));
      const dashOff = (1 - lineP) * 340;
      heroLines.forEach((line) => { line.style.strokeDashoffset = dashOff.toFixed(1); });
      heroDots.forEach((dot) => { dot.style.opacity = lineP.toFixed(3); });

      // Phase E: 4 Capability Satellites bloom radially outward along leader lines
      const satEntries = [
        [satTL, 82, 54, 0.36],
        [satTR, -82, 54, 0.42],
        [satBL, 82, -54, 0.48],
        [satBR, -82, -54, 0.54]
      ];
      satEntries.forEach(([el, ox, oy, start]) => {
        if (!el) return;
        const sp = easeOutCubic(clamp01((p - start) / 0.36));
        el.style.opacity = sp.toFixed(4);
        el.style.transform = `translate3d(${((1 - sp) * ox).toFixed(2)}px, ${((1 - sp) * oy).toFixed(2)}px, 0) scale(${(0.78 + sp * 0.22).toFixed(4)})`;
      });

      // Ambient Orbital Rings & Aurora Halo
      if (heroOrbitalRings) {
        heroOrbitalRings.style.transform = `rotate(${(p * 26).toFixed(2)}deg) scale(${(1 + p * 0.08).toFixed(4)})`;
      }
      if (heroAurora) {
        heroAurora.style.transform = `translate(-50%, -50%) scale(${(0.92 + p * 0.26).toFixed(4)})`;
      }
    }

    // 4. Bidirectional Reversible [data-scrub] Nodes (Smooth Load Down + Smooth Rollback Up)
    const enterBottom = vh * 1.02;
    const settlePoint = vh * (vw <= 768 ? 0.68 : 0.62);
    const span = Math.max(120, enterBottom - settlePoint);

    for (const item of scrubNodes) {
      const rect = item.el.getBoundingClientRect();
      const rawP = clamp01((enterBottom - rect.top) / span);
      const targetP = easeOutCubic(rawP);
      const centerOffset = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
      const targetVp = Math.max(-1, Math.min(1, centerOffset));

      const dP = Math.abs(targetP - item.p);
      const dVp = Math.abs(targetVp - item.vp);
      maxDelta = Math.max(maxDelta, dP, dVp * 0.4);

      item.p += (targetP - item.p) * lerp;
      item.vp += (targetVp - item.vp) * lerp;

      item.el.style.setProperty("--p", item.p.toFixed(4));
      item.el.style.setProperty("--vp", item.vp.toFixed(4));
    }

    // 5. Bidirectional Cascading Stagger Waves (Down: 1→2→3→4, Up: 4→3→2→1)
    for (const grp of staggerGroups) {
      const rect = grp.group.getBoundingClientRect();
      const baseSpan = Math.max(180, vh * 0.56);
      const groupProgress = (vh * 1.0 - rect.top) / baseSpan;

      grp.children.forEach((child, idx) => {
        const phaseStart = idx * 0.14;
        const localRaw = clamp01((groupProgress - phaseStart) / 0.55);
        const targetSp = easeOutCubic(localRaw);
        const d = Math.abs(targetSp - child.sp);
        maxDelta = Math.max(maxDelta, d);
        child.sp += (targetSp - child.sp) * lerp;
        child.el.style.setProperty("--sp", child.sp.toFixed(4));
      });
    }

    // 6. Expanding Obsidian Curtain (#security)
    for (const sh of expandShells) {
      const rect = sh.el.getBoundingClientRect();
      const targetExp = easeOutCubic(clamp01((vh * 0.96 - rect.top) / (vh * 0.62)));
      const d = Math.abs(targetExp - sh.exp);
      maxDelta = Math.max(maxDelta, d);
      sh.exp += (targetExp - sh.exp) * lerp;
      sh.el.style.setProperty("--exp", sh.exp.toFixed(4));
    }

    // 7. Continuous Floating Chip Micro-Parallax
    for (const chip of parallaxChips) {
      const rect = chip.el.getBoundingClientRect();
      const norm = Math.max(-1, Math.min(1, (rect.top - vh * 0.5) / vh));
      const targetY = norm * chip.amp;
      const d = Math.abs(targetY - chip.cur);
      maxDelta = Math.max(maxDelta, d * 0.05);
      chip.cur += (targetY - chip.cur) * lerp;
      chip.el.style.transform = `translate3d(0, ${chip.cur.toFixed(2)}px, 0)`;
    }

    if (maxDelta > 0.0012 && !instant) {
      rafId = window.requestAnimationFrame(() => computeFrame(false));
    } else {
      rafId = null;
    }
  }

  function wakeScrollLoop() {
    if (!rafId) {
      rafId = window.requestAnimationFrame(() => computeFrame(false));
    }
  }

  window.addEventListener("scroll", wakeScrollLoop, { passive: true });
  window.addEventListener("resize", () => {
    if (window.innerWidth <= 960) {
      [heroCopyLayer, heroWireframe, heroUniverseCanvas, heroCenterDevice, heroLeftFloat, heroRightFloat].forEach((el) => {
        if (el) { el.style.transform = ""; el.style.opacity = ""; }
      });
    }
    computeFrame(true);
    layoutFanCards();
    syncNavLiquidLens(true);
    syncSegLiquidLens(true);
  });

  // Initial snap so above-the-fold elements render immediately crisp
  computeFrame(true);

  /* ------------------------------------------------------------------------
     4. Mobile H5 Drawer & Client Download Modal
     ------------------------------------------------------------------------ */
  const mobileDrawer = document.getElementById("mobileDrawer");
  const mobileMenuOpen = document.getElementById("mobileMenuOpen");
  const mobileMenuClose = document.getElementById("mobileMenuClose");

  function setDrawerOpen(open) {
    if (!mobileDrawer) return;
    mobileDrawer.classList.toggle("open", open);
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    if (mobileMenuOpen) mobileMenuOpen.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  }

  if (mobileMenuOpen) mobileMenuOpen.addEventListener("click", () => setDrawerOpen(true));
  if (mobileMenuClose) mobileMenuClose.addEventListener("click", () => setDrawerOpen(false));
  if (mobileDrawer) {
    mobileDrawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setDrawerOpen(false)));
  }

  const downloadModal = document.getElementById("downloadModal");
  [document.getElementById("openDownloadModal"), document.getElementById("openDownloadModal2")]
    .filter(Boolean)
    .forEach((btn) => btn.addEventListener("click", () => setDownloadModal(true)));

  function setDownloadModal(open) {
    if (!downloadModal) return;
    downloadModal.classList.toggle("open", open);
    downloadModal.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
  }

  const closeDownloadBtn = document.getElementById("closeDownloadModal");
  if (closeDownloadBtn) closeDownloadBtn.addEventListener("click", () => setDownloadModal(false));
  if (downloadModal) {
    downloadModal.addEventListener("click", (e) => {
      if (e.target === downloadModal) setDownloadModal(false);
    });
    downloadModal.querySelectorAll("[data-close-modal]").forEach((el) => {
      el.addEventListener("click", () => setDownloadModal(false));
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      setDrawerOpen(false);
      setDownloadModal(false);
    }
  });

  /* ------------------------------------------------------------------------
     5. Core Highlights (#highlights) — 6-Tab Autoplay Gallery
     ------------------------------------------------------------------------ */
  const hlModule = document.getElementById("highlightsModule");
  const hlTabs = Array.from(document.querySelectorAll("#highlightTabs .highlight-tab"));
  const hlSlides = Array.from(document.querySelectorAll("[data-hl-slide]"));
  const hlPlayPauseBtn = document.getElementById("hlPlayPause");
  const hlPlayIcon = document.getElementById("hlPlayIcon");
  const hlPlayLabel = document.getElementById("hlPlayLabel");

  let hlCurrent = 0;
  let hlPlaying = true;
  let hlInView = false;
  let hlTimer = null;

  function activateHighlight(idx, restartTimer = true) {
    hlCurrent = (idx + hlSlides.length) % hlSlides.length;
    hlSlides.forEach((s, i) => s.classList.toggle("active", i === hlCurrent));
    hlTabs.forEach((t, i) => {
      const isAct = i === hlCurrent;
      t.classList.toggle("active", isAct);
      const bar = t.querySelector(".highlight-progress");
      if (bar) {
        bar.classList.remove("running");
        void bar.offsetWidth;
        if (isAct && hlPlaying && hlInView) bar.classList.add("running");
      }
    });
    if (restartTimer) {
      clearTimeout(hlTimer);
      if (hlPlaying && hlInView && !prefersReducedMotion) {
        hlTimer = setTimeout(() => activateHighlight(hlCurrent + 1, true), 5500);
      }
    }
  }

  hlTabs.forEach((tab) => tab.addEventListener("click", () => activateHighlight(Number(tab.dataset.hlIdx || 0), true)));

  if (hlPlayPauseBtn) {
    hlPlayPauseBtn.addEventListener("click", () => {
      hlPlaying = !hlPlaying;
      if (hlPlayIcon) hlPlayIcon.textContent = hlPlaying ? "⏸" : "▶";
      if (hlPlayLabel) hlPlayLabel.textContent = hlPlaying ? I18N[currentLang].hl_pause : I18N[currentLang].hl_play;
      activateHighlight(hlCurrent, true);
    });
  }

  if (hlModule && "IntersectionObserver" in window) {
    new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          hlInView = entry.isIntersecting;
          if (hlInView) activateHighlight(hlCurrent, true);
          else clearTimeout(hlTimer);
        });
      },
      { threshold: 0.2 }
    ).observe(hlModule);
  }

  /* ------------------------------------------------------------------------
     6. Real-Screenshot 8-Theme Fan Carousel + Water Ripple + 3D Angles
     ------------------------------------------------------------------------ */
  const strideSection = document.getElementById("themes");
  const rippleLayer = document.getElementById("rippleLayer");
  const strideSwatchBar = document.getElementById("strideSwatchBar");
  const fanDeck = document.getElementById("fanDeck");
  const strideTitle = document.getElementById("strideTitle");
  const strideDesc = document.getElementById("strideDesc");
  const strideThemeCode = document.getElementById("strideThemeCode");
  const strideCounter = document.getElementById("strideCounter");
  const stridePrev = document.getElementById("stridePrev");
  const strideNext = document.getElementById("strideNext");

  let activeThemeIdx = 0;
  let rippleTriggeredOnScroll = false;

  function triggerConcentricRipple(color) {
    if (!rippleLayer || prefersReducedMotion) return;
    for (let i = 0; i < 3; i++) {
      const ring = document.createElement("span");
      ring.className = "ripple-ring";
      ring.style.borderColor = color;
      ring.style.animationDelay = i * 140 + "ms";
      rippleLayer.appendChild(ring);
      setTimeout(() => ring.remove(), 1550);
    }
  }

  function buildStrideUI() {
    if (!strideSwatchBar || !fanDeck) return;
    strideSwatchBar.innerHTML = THEMES.map((t, idx) => {
      const loc = t[currentLang];
      return `
      <button type="button" class="theme-swatch-btn ${idx === activeThemeIdx ? "active" : ""}" data-theme-idx="${idx}" style="--swatch-color:${t.color};" role="tab" aria-selected="${idx === activeThemeIdx}">
        <span class="swatch-dot"></span>
        <span>${loc.name}</span>
      </button>`;
    }).join("");

    fanDeck.innerHTML = THEMES.map((t, idx) => {
      const loc = t[currentLang];
      return `
      <div class="fan-card" data-fan-idx="${idx}">
        <div class="fan-card-screen-img">
          <img src="${t.img}" alt="${loc.title}" loading="lazy" />
          <span class="fan-screen-tag">${loc.tag}</span>
        </div>
      </div>`;
    }).join("");

    strideSwatchBar.querySelectorAll(".theme-swatch-btn").forEach((btn) => {
      btn.addEventListener("click", () => selectTheme(Number(btn.dataset.themeIdx), true));
    });
    fanDeck.querySelectorAll(".fan-card").forEach((card) => {
      const screenEl = card.querySelector(".fan-card-screen-img");
      card.addEventListener("click", () => {
        const idx = Number(card.dataset.fanIdx);
        if (idx !== activeThemeIdx) selectTheme(idx, true);
      });
      // Organic 3D cursor tilt + moving liquid-glass glare on active center phone
      card.addEventListener("mousemove", (e) => {
        if (prefersReducedMotion || window.innerWidth <= 960 || Number(card.dataset.fanIdx) !== activeThemeIdx) return;
        const rect = card.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width;
        const ny = (e.clientY - rect.top) / rect.height;
        const rx = (0.5 - ny) * 18;
        const ry = (nx - 0.5) * 20;
        card.classList.add("is-tilting");
        card.style.transform = `translateX(0px) translateY(-4px) scale(1.05) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(34px)`;
        if (screenEl) {
          screenEl.style.setProperty("--gx", (nx * 100).toFixed(1) + "%");
          screenEl.style.setProperty("--gy", (ny * 100).toFixed(1) + "%");
          screenEl.style.setProperty("--go", "1");
        }
      });
      card.addEventListener("mouseleave", () => {
        card.classList.remove("is-tilting");
        if (screenEl) screenEl.style.setProperty("--go", "0");
        if (Number(card.dataset.fanIdx) === activeThemeIdx) layoutFanCards();
      });
    });
  }

  function layoutFanCards() {
    if (!fanDeck) return;
    const cards = Array.from(fanDeck.querySelectorAll(".fan-card"));
    const total = cards.length;
    const isMobile = window.innerWidth <= 768;
    const spacingX = isMobile ? 120 : 196;

    cards.forEach((card, i) => {
      let diff = i - activeThemeIdx;
      if (diff > total / 2) diff -= total;
      if (diff < -total / 2) diff += total;

      const absD = Math.abs(diff);
      if (absD === 0) {
        card.style.zIndex = "10";
        card.style.opacity = "1";
        card.style.filter = "none";
        card.style.pointerEvents = "auto";
        card.style.transform = "translateX(0px) translateY(0px) scale(1.04) translateZ(26px)";
      } else if (absD <= 2) {
        const tx = diff * spacingX;
        const ty = absD * (isMobile ? 20 : 28);
        const rotZ = diff * (isMobile ? 7 : 9.5);
        const scale = Math.max(0.74, 1 - absD * 0.12);
        const rotY = diff * -14;
        card.style.zIndex = String(10 - absD);
        card.style.opacity = absD === 1 ? "0.92" : (isMobile ? "0" : "0.54");
        card.style.filter = absD === 1 ? "saturate(0.94)" : "blur(0.6px) saturate(0.75)";
        card.style.pointerEvents = absD === 1 || !isMobile ? "auto" : "none";
        card.style.transform = `translateX(${tx}px) translateY(${ty}px) scale(${scale}) rotateZ(${rotZ}deg) rotateY(${rotY}deg)`;
      } else {
        card.style.zIndex = "1";
        card.style.opacity = "0";
        card.style.pointerEvents = "none";
        card.style.transform = `translateX(${diff > 0 ? 480 : -480}px) translateY(70px) scale(0.65)`;
      }
    });
  }

  function selectTheme(idx, withRipple = true) {
    activeThemeIdx = (idx + THEMES.length) % THEMES.length;
    const theme = THEMES[activeThemeIdx];
    const loc = theme[currentLang];

    if (strideSection) {
      strideSection.style.setProperty("--stride-bg", theme.bg);
      strideSection.style.setProperty("--stride-accent", theme.color);
    }
    if (strideTitle) strideTitle.textContent = loc.title;
    if (strideDesc) strideDesc.textContent = loc.desc;
    if (strideThemeCode) strideThemeCode.textContent = loc.code;
    if (strideCounter) strideCounter.textContent = String(activeThemeIdx + 1).padStart(2, "0");

    if (strideSwatchBar) {
      strideSwatchBar.querySelectorAll(".theme-swatch-btn").forEach((b, i) => {
        const active = i === activeThemeIdx;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
        if (active && window.innerWidth <= 768 && withRipple) {
          const targetLeft = b.offsetLeft - (strideSwatchBar.clientWidth - b.offsetWidth) / 2;
          strideSwatchBar.scrollTo({
            left: Math.max(0, targetLeft),
            behavior: "smooth"
          });
        }
      });
    }

    layoutFanCards();
    if (withRipple) triggerConcentricRipple(theme.color);
  }

  buildStrideUI();
  selectTheme(0, false);

  if (strideSection && "IntersectionObserver" in window) {
    new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !rippleTriggeredOnScroll) {
            rippleTriggeredOnScroll = true;
            triggerConcentricRipple(THEMES[activeThemeIdx].color);
          } else if (!e.isIntersecting) {
            // Reset so scrolling back up and re-entering triggers ripple again!
            rippleTriggeredOnScroll = false;
          }
        });
      },
      { threshold: 0.25 }
    ).observe(strideSection);
  }

  if (stridePrev) stridePrev.addEventListener("click", () => selectTheme(activeThemeIdx - 1, true));
  if (strideNext) strideNext.addEventListener("click", () => selectTheme(activeThemeIdx + 1, true));

  const strideSwipeZone = document.getElementById("strideSwipeZone");
  if (strideSwipeZone) {
    let touchStartX = 0;
    strideSwipeZone.addEventListener("touchstart", (e) => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
    strideSwipeZone.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 40) selectTheme(dx < 0 ? activeThemeIdx + 1 : activeThemeIdx - 1, true);
    }, { passive: true });
  }

  /* ------------------------------------------------------------------------
     7. Real Screenshot Three-End Viewer (#terminals)
     ------------------------------------------------------------------------ */
  const termBtns = Array.from(document.querySelectorAll(".segmented-control .seg-btn"));
  const termPanels = Array.from(document.querySelectorAll(".terminal-panel"));

  termBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.term;
      termBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      termPanels.forEach((p) => p.classList.toggle("active", p.id === "term-" + key));
      syncSegLiquidLens(false);
      wakeScrollLoop();
    });
  });

  // Store Real Screenshot Sub-Views
  let activeStoreView = 0;
  const storeScreenViewer = document.getElementById("storeScreenViewer");

  function renderStoreView(idx) {
    activeStoreView = idx;
    document.querySelectorAll("[data-store-view]").forEach((el) => {
      el.classList.toggle("active", Number(el.dataset.storeView) === idx);
    });
    if (!storeScreenViewer) return;

    const ipadHomeImg = currentLang === "en" ? "./assets/images/screen-ipad-home-en.jpg" : "./assets/images/screen-ipad-home-zh.jpg";

    if (idx === 0) {
      storeScreenViewer.innerHTML = `
        <div class="real-ipad-frame">
          <img src="./assets/images/screen-ipad-pos.jpg" alt="iPad 4-Column POS" />
        </div>`;
    } else if (idx === 1) {
      storeScreenViewer.innerHTML = `
        <div class="real-ipad-frame portrait-ipad">
          <img src="${ipadHomeImg}" alt="iPad Store Home" />
        </div>`;
    } else if (idx === 2) {
      storeScreenViewer.innerHTML = `
        <div class="real-dual-phones">
          <div class="real-phone-frame"><img src="./assets/images/screen-iphone-order.jpg" alt="iPhone Ordering" /></div>
          <div class="real-phone-frame"><img src="./assets/images/screen-iphone-checkout-dark.jpg" alt="iPhone Dark Checkout" /></div>
        </div>`;
    } else {
      storeScreenViewer.innerHTML = `
        <div class="real-dual-ipads">
          <div class="real-ipad-frame"><img src="./assets/images/screen-ipad-layout.jpg" alt="Custom Layouts" /></div>
          <div class="real-ipad-frame"><img src="./assets/images/screen-ipad-settings.jpg" alt="iCloud & Settings" /></div>
        </div>`;
    }
  }

  document.querySelectorAll("[data-store-view]").forEach((el) => {
    el.addEventListener("click", () => renderStoreView(Number(el.dataset.storeView)));
  });
  renderStoreView(0);

  // Staff Real Screenshot Sub-Views
  let activeStaffView = 0;
  const staffScreenViewer = document.getElementById("staffScreenViewer");

  function renderStaffView(idx) {
    activeStaffView = idx;
    document.querySelectorAll("[data-staff-view]").forEach((el) => {
      el.classList.toggle("active", Number(el.dataset.staffView) === idx);
    });
    if (!staffScreenViewer) return;

    if (idx === 0) {
      staffScreenViewer.innerHTML = `
        <div class="real-dual-phones">
          <div class="real-phone-frame"><img src="./assets/images/screen-staff-order.jpg" alt="Staff Fast Order" /></div>
          <div class="real-phone-frame"><img src="./assets/images/screen-staff-profile.jpg" alt="Staff Profile" /></div>
        </div>`;
    } else if (idx === 1) {
      staffScreenViewer.innerHTML = `
        <div class="real-dual-phones">
          <div class="real-phone-frame"><img src="./assets/images/screen-staff-orders.jpg" alt="Staff Order Hub" /></div>
          <div class="real-phone-frame"><img src="./assets/images/screen-staff-order.jpg" alt="Staff Fast Order" /></div>
        </div>`;
    } else if (idx === 2) {
      staffScreenViewer.innerHTML = `
        <div class="real-dual-phones">
          <div class="real-phone-frame"><img src="./assets/images/screen-staff-earnings.jpg" alt="Staff Earnings" /></div>
          <div class="real-phone-frame"><img src="./assets/images/screen-staff-schedule.jpg" alt="Staff Schedule" /></div>
        </div>`;
    } else {
      staffScreenViewer.innerHTML = `
        <div class="real-phone-frame real-single-phone">
          <img src="./assets/images/screen-staff-printer.jpg" alt="Thermal Printer & Work Slips" />
        </div>`;
    }
  }

  document.querySelectorAll("[data-staff-view]").forEach((el) => {
    el.addEventListener("click", () => renderStaffView(Number(el.dataset.staffView)));
  });
  renderStaffView(0);

  // PC Hairline Row Feedback
  const pcRows = document.querySelectorAll("#term-pc .hairline-row");
  pcRows.forEach((row) => {
    row.addEventListener("click", () => {
      pcRows.forEach((r) => r.classList.remove("active"));
      row.classList.add("active");
    });
  });

  /* ------------------------------------------------------------------------
     7.5. Google Maps Legend & Interactive Online Booking Modal (#booking)
     ------------------------------------------------------------------------ */
  const gmapsJumpBtn = document.getElementById("gmapsJumpBtn");
  const h5ServiceBtns = Array.from(document.querySelectorAll("#h5ServiceList .h5-srv-opt"));
  const h5DateBtns = Array.from(document.querySelectorAll("#h5DateRow .h5-date-btn"));
  const h5TimeBtns = Array.from(document.querySelectorAll("#h5TimeGrid .h5-time-btn:not(.full)"));
  const h5TechBtns = Array.from(document.querySelectorAll("#h5TechRow .h5-tech-btn"));
  const h5PriceVal = document.getElementById("h5PriceVal");
  const h5ConfirmBtn = document.getElementById("h5ConfirmBtn");
  const bookingSyncCard = document.getElementById("bookingSyncCard");
  const syncStatusTag = document.getElementById("syncStatusTag");
  const syncLiveMsg = document.getElementById("syncLiveMsg");

  const bookingModal = document.getElementById("bookingModal");
  const closeBookingModalBtn = document.getElementById("closeBookingModal");
  const cancelBookingModalBtn = document.getElementById("cancelBookingModal");
  const bookingModalForm = document.getElementById("bookingModalForm");
  const bkmSumSrv = document.getElementById("bkmSumSrv");
  const bkmSumTime = document.getElementById("bkmSumTime");
  const bkmSumTech = document.getElementById("bkmSumTech");
  const bkmFeedback = document.getElementById("bkmFeedback");

  const bkState = {
    srvIdx: 0,
    price: 68,
    date: "12/03",
    time: "14:00",
    tech: "Chloe",
    guestName: "",
    guestPhone: "",
    synced: false
  };

  function getSelectedBkServiceName() {
    return I18N[currentLang][`h5_srv${bkState.srvIdx}_t`] || "";
  }

  function refreshBookingModalSummary() {
    const srvName = getSelectedBkServiceName();
    if (bkmSumSrv) bkmSumSrv.textContent = `${srvName} ($${bkState.price})`;
    if (bkmSumTime) bkmSumTime.textContent = `${bkState.date} · ${bkState.time}`;
    if (bkmSumTech) bkmSumTech.textContent = bkState.tech;
  }

  const submitBookingModalBtn = document.getElementById("submitBookingModal");
  const submitBookingModalLabel = document.getElementById("submitBookingModalLabel");
  const bkmPhoneInput = document.getElementById("bkmPhone");

  function extractUSDigits(raw) {
    let d = String(raw || "").replace(/\D/g, "");
    if (d.length === 11 && d.startsWith("1")) d = d.slice(1);
    return d.slice(0, 10);
  }

  function formatUSPhone(raw) {
    const d = extractUSDigits(raw);
    if (!d) return "";
    if (d.length < 3) return `(${d}`;
    if (d.length === 3) return `(${d})`;
    if (d.length <= 6) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
    return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
  }

  function bindUSPhoneMask(inputEl, onEdit) {
    if (!inputEl) return;
    let prevValue = inputEl.value || "";
    inputEl.addEventListener("input", () => {
      const curRaw = inputEl.value;
      let digits = extractUSDigits(curRaw);
      const prevDigits = extractUSDigits(prevValue);
      if (curRaw.length < prevValue.length && digits === prevDigits && digits.length > 0) {
        digits = digits.slice(0, -1);
      }
      const formatted = formatUSPhone(digits);
      inputEl.value = formatted;
      prevValue = formatted;
      if (typeof onEdit === "function") onEdit();
    });
    inputEl.addEventListener("keydown", (e) => {
      if (e.key === "Backspace" && inputEl.selectionStart === inputEl.value.length && inputEl.selectionEnd === inputEl.value.length) {
        const val = inputEl.value;
        if (val.endsWith(")") || val.endsWith(") ") || val.endsWith("-")) {
          e.preventDefault();
          const formatted = formatUSPhone(extractUSDigits(val).slice(0, -1));
          inputEl.value = formatted;
          prevValue = formatted;
          if (typeof onEdit === "function") onEdit();
        }
      }
    });
  }

  bindUSPhoneMask(bkmPhoneInput);

  function setModalSubmitBooked(booked) {
    if (submitBookingModalBtn) submitBookingModalBtn.classList.toggle("is-booked", booked);
    if (submitBookingModalLabel) {
      submitBookingModalLabel.textContent = booked ? I18N[currentLang].bkm_submit_done : I18N[currentLang].bkm_submit;
    }
  }

  function syncH5BookedButton() {
    if (!h5ConfirmBtn) return;
    h5ConfirmBtn.classList.toggle("is-booked", bkState.synced);
    h5ConfirmBtn.textContent = bkState.synced ? I18N[currentLang].h5_confirm_done : I18N[currentLang].h5_confirm;
  }

  function setBookingModal(open) {
    if (!bookingModal) return;
    if (open) {
      refreshBookingModalSummary();
      setModalSubmitBooked(false);
      if (bkmFeedback) {
        bkmFeedback.className = "bkm-feedback";
        bkmFeedback.textContent = "";
      }
    }
    bookingModal.classList.toggle("open", open);
    bookingModal.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
  }

  function updateBookingSyncMessage() {
    if (!bkState.synced || !syncLiveMsg) return;
    const srvName = getSelectedBkServiceName();
    const guestLabel = bkState.guestName || (currentLang === "zh" ? "贵宾" : "Guest");
    if (syncStatusTag) syncStatusTag.textContent = I18N[currentLang].sync_done;

    const okIcon = `<span class="sync-msg-ico" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></span>`;
    if (currentLang === "zh") {
      syncLiveMsg.innerHTML = `${okIcon}<div class="sync-msg-body"><strong>预约已成功同步 · 期待 ${guestLabel} 光临</strong><p>已为 ${guestLabel} 锁定 <b>${bkState.date} ${bkState.time} · ${srvName}</b>（指定技师 ${bkState.tech}，预计 $${bkState.price}），PC 网格、iPad 看板与技师日程已实时更新（演示模式不会产生扣费）。</p></div>`;
    } else {
      syncLiveMsg.innerHTML = `${okIcon}<div class="sync-msg-body"><strong>Booking Synced · See You Soon, ${guestLabel}</strong><p>Reserved <b>${bkState.date} at ${bkState.time} · ${srvName}</b> with ${bkState.tech} ($${bkState.price}). Locked live across PC, iPad &amp; Staff App (interactive demo — no real charge).</p></div>`;
    }
  }

  if (gmapsJumpBtn) gmapsJumpBtn.addEventListener("click", () => setBookingModal(true));
  if (h5ConfirmBtn) h5ConfirmBtn.addEventListener("click", () => setBookingModal(true));
  if (closeBookingModalBtn) closeBookingModalBtn.addEventListener("click", () => setBookingModal(false));
  if (cancelBookingModalBtn) cancelBookingModalBtn.addEventListener("click", () => setBookingModal(false));
  if (bookingModal) {
    bookingModal.addEventListener("click", (e) => {
      if (e.target === bookingModal) setBookingModal(false);
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setBookingModal(false);
  });

  if (bookingModalForm) {
    bookingModalForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameInput = document.getElementById("bkmName");
      const phoneInput = document.getElementById("bkmPhone");
      const nameVal = nameInput ? nameInput.value.trim() : "";
      const phoneDigits = extractUSDigits(phoneInput ? phoneInput.value : "");

      if (!nameVal || !phoneDigits) {
        if (bkmFeedback) {
          bkmFeedback.className = "bkm-feedback show err";
          bkmFeedback.textContent = I18N[currentLang].bkm_err;
        }
        return;
      }

      if (phoneDigits.length !== 10) {
        if (bkmFeedback) {
          bkmFeedback.className = "bkm-feedback show err";
          bkmFeedback.textContent = I18N[currentLang].bkm_phone_err;
        }
        if (phoneInput) phoneInput.focus();
        return;
      }

      const formattedPhone = formatUSPhone(phoneDigits);
      if (phoneInput) phoneInput.value = formattedPhone;

      bkState.guestName = nameVal;
      bkState.guestPhone = formattedPhone;
      bkState.synced = true;
      if (bookingSyncCard) bookingSyncCard.classList.add("is-synced");
      updateBookingSyncMessage();
      setModalSubmitBooked(true);
      syncH5BookedButton();

      if (bkmFeedback) {
        bkmFeedback.className = "bkm-feedback show ok";
        bkmFeedback.textContent = currentLang === "zh"
          ? `预约信息已提交！已为 ${nameVal} 模拟同步至店内三端，窗口即将自动关闭…`
          : `Confirmed for ${nameVal}! Live sync preview updated across all 3 store terminals…`;
      }
      setTimeout(() => {
        setBookingModal(false);
        bookingModalForm.reset();
      }, 1450);
    });
  }

  h5ServiceBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      h5ServiceBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      bkState.srvIdx = Number(btn.dataset.bkSrv || 0);
      bkState.price = Number(btn.dataset.price || 68);
      if (h5PriceVal) h5PriceVal.textContent = `$${bkState.price.toFixed(2)}`;
      refreshBookingModalSummary();
      if (bkState.synced) updateBookingSyncMessage();
    });
  });

  h5DateBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      h5DateBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      bkState.date = btn.dataset.bkDate || "12/03";
      refreshBookingModalSummary();
      if (bkState.synced) updateBookingSyncMessage();
    });
  });

  h5TimeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      h5TimeBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      bkState.time = btn.dataset.bkTime || "14:00";
      refreshBookingModalSummary();
      if (bkState.synced) updateBookingSyncMessage();
    });
  });

  h5TechBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      h5TechBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      bkState.tech = btn.dataset.bkTech || "Chloe";
      refreshBookingModalSummary();
      if (bkState.synced) updateBookingSyncMessage();
    });
  });

  /* ------------------------------------------------------------------------
     8. Security Layers (#security) & Hardware Pins (#hardware)
     ------------------------------------------------------------------------ */
  const secCards = Array.from(document.querySelectorAll("#securityLayers .sec-layer-card"));
  const secPins = Array.from(document.querySelectorAll("[data-sec-pin]"));

  function activateSecurityLayer(idx) {
    secCards.forEach((c, i) => c.classList.toggle("active", i === idx));
    secPins.forEach((p, i) => p.classList.toggle("active", i === idx));
  }

  secCards.forEach((c) => c.addEventListener("click", () => activateSecurityLayer(Number(c.dataset.secIdx || 0))));
  secPins.forEach((p) => p.addEventListener("click", () => activateSecurityLayer(Number(p.dataset.secPin || 0))));

  const hwPins = Array.from(document.querySelectorAll(".hw-pin"));
  const hwCards = Array.from(document.querySelectorAll("#hwSpecList .hw-spec-card"));

  function activateHardware(idx) {
    hwPins.forEach((p, i) => p.classList.toggle("active", i === idx));
    hwCards.forEach((c, i) => c.classList.toggle("active", i === idx));
  }

  hwPins.forEach((p) => p.addEventListener("click", () => activateHardware(Number(p.dataset.hw || 0))));
  hwCards.forEach((c) => c.addEventListener("click", () => activateHardware(Number(c.dataset.hw || 0))));

  /* ------------------------------------------------------------------------
     9. Efficiency & ROI Comparator (Fully Bilingual)
     ------------------------------------------------------------------------ */
  const COMPARE_DATA = {
    zh: {
      paper: [
        { val: "3.4×", label: "高峰期开单结账提速", note: "技师手机预开单 + 前台刷卡一键收款" },
        { val: "-88%", label: "每日打烊对账耗时", note: "提成、刷卡小费与现金净额自动生成" },
        { val: "100%", label: "断网营业连续性", note: "离线安全暂存防重，联网自动补传" },
        { val: "10 min", label: "新员工上手培训", note: "中英双语清晰卡片，零基础即学即会" }
      ],
      legacy: [
        { val: "2.6×", label: "跨设备响应速度提升", note: "告别卡顿单机软件，苹果全端流畅如丝" },
        { val: "0 配置", label: "换机与扩容成本", note: "苹果 iCloud 自动漫游门店主题与布局" },
        { val: "100%", label: "防越权与防漏账保障", note: "退款店长密码授权 + 管理员独立后台" },
        { val: "<0.3s", label: "三端订单同步延迟", note: "吧台 PC、iPad 与技师手机毫秒互通" }
      ],
      closed: [
        { val: "-60%", label: "综合硬件投入成本", note: "无需高价租用封闭一体机，通用设备即用" },
        { val: "3%+", label: "双轨定价年省刷卡费", note: "内置现金立减自动展示与精准核算" },
        { val: "8 套", label: "自定义门店主题美学", note: "清新绿/暮光鸢尾紫/箫红等 8 色换肤与深色模式" },
        { val: "零绑定", label: "数据与硬件自主权", note: "兼容主流刷卡机与无线打印机，不被绑死" }
      ],
      chain: [
        { val: "1 键", label: "多门店实时切店巡检", note: "老板手机端随时查看各分店实时流水与客流" },
        { val: "-92%", label: "跨店财务汇总时间", note: "统一标准报表与技师人效分析，告别手抄对账" },
        { val: "100%", label: "菜单与公告统一下发", note: "总部统一定价与营销策略，门店规范落地" },
        { val: "双语", label: "跨区域团队无障碍协同", note: "华人店长与外籍技师按各自设备切换中/英文" }
      ]
    },
    en: {
      paper: [
        { val: "3.4×", label: "Faster Peak Checkout", note: "Staff pre-builds tickets; front desk collects in one tap" },
        { val: "-88%", label: "Nightly Closing Time", note: "Automatic commission, card/cash tips & Cash Out totals" },
        { val: "100%", label: "Offline Continuity", note: "Encrypted offline queue with duplicate-safe cloud sync" },
        { val: "10 min", label: "Staff Onboarding", note: "Intuitive bilingual layout anyone can master right away" }
      ],
      legacy: [
        { val: "2.6×", label: "Faster Daily Operations", note: "Leave sluggish legacy desktops behind for crisp speed" },
        { val: "Zero", label: "Device Swap Re-Setup", note: "Apple iCloud roams themes, language & counter layouts" },
        { val: "100%", label: "Refund & Void Control", note: "Manager PIN safeguards plus isolated Admin login" },
        { val: "<0.3s", label: "Cross-Terminal Sync", note: "Real-time handoff across PC, iPad, and staff phones" }
      ],
      closed: [
        { val: "-60%", label: "Lower Hardware Spend", note: "Skip overpriced locked terminals — use iPads & PCs" },
        { val: "3%+", label: "Saved on Card Fees", note: "Built-in Dual Pricing shows Card & Cash rates cleanly" },
        { val: "8", label: "Signature Salon Themes", note: "Match your salon interior with light & dark aesthetics" },
        { val: "Open", label: "Zero Vendor Lock-In", note: "Works with mainstream PAX terminals & wireless printers" }
      ],
      chain: [
        { val: "1-Tap", label: "Multi-Branch Switching", note: "Check live sales and traffic for every salon on mobile" },
        { val: "-92%", label: "HQ Roll-Up Time", note: "Unified financial & staff reports with zero manual spreadsheets" },
        { val: "100%", label: "Menu Consistency", note: "Keep pricing, services, and promos aligned across stores" },
        { val: "EN/中", label: "Bilingual Team Flow", note: "Every staff member works in their preferred language" }
      ]
    }
  };

  /* ------------------------------------------------------------------------
     9. Custom Brand-Purple Glass Dropdown Controller + ROI Comparator
     ------------------------------------------------------------------------ */
  const customSelects = [];

  function closeAllSelects(except = null) {
    customSelects.forEach((cs) => {
      if (cs.root !== except) {
        cs.root.classList.remove("open");
        cs.trigger.setAttribute("aria-expanded", "false");
      }
    });
  }

  function initCustomSelect(rootId, onChange) {
    const root = document.getElementById(rootId);
    if (!root) return null;
    const trigger = root.querySelector(".cs-trigger");
    const valSpan = root.querySelector(".cs-value");
    const options = Array.from(root.querySelectorAll(".cs-option"));

    const instance = {
      root,
      trigger,
      valSpan,
      options,
      getValue: () => root.dataset.value || "",
      syncLabel: () => {
        const cur = options.find((o) => o.dataset.val === root.dataset.value) || options[0];
        if (cur && valSpan) {
          const textEl = cur.querySelector("span");
          valSpan.textContent = textEl ? textEl.textContent : cur.textContent;
        }
      }
    };

    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = !root.classList.contains("open");
      closeAllSelects(root);
      root.classList.toggle("open", willOpen);
      trigger.setAttribute("aria-expanded", String(willOpen));
    });

    options.forEach((opt) => {
      opt.addEventListener("click", (e) => {
        e.stopPropagation();
        const val = opt.dataset.val;
        root.dataset.value = val;
        options.forEach((o) => {
          const sel = o === opt;
          o.classList.toggle("selected", sel);
          o.setAttribute("aria-selected", String(sel));
        });
        instance.syncLabel();
        root.classList.remove("open");
        trigger.setAttribute("aria-expanded", "false");
        if (onChange) onChange(val);
      });
    });

    root.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        root.classList.remove("open");
        trigger.setAttribute("aria-expanded", "false");
        trigger.focus();
      } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        const curIdx = Math.max(0, options.findIndex((o) => o.dataset.val === root.dataset.value));
        const nextIdx = (curIdx + (e.key === "ArrowDown" ? 1 : -1) + options.length) % options.length;
        options[nextIdx].click();
      }
    });

    customSelects.push(instance);
    return instance;
  }

  document.addEventListener("click", () => closeAllSelects());

  const compareSelectCtrl = initCustomSelect("compareCustomSelect", () => renderCompareKPIs(true));
  initCustomSelect("scaleCustomSelect", null);

  function renderCompareKPIs(animate = true) {
    if (!compareSelectCtrl) return;
    const key = compareSelectCtrl.getValue() || "paper";
    const items = COMPARE_DATA[currentLang][key] || COMPARE_DATA[currentLang].paper;
    items.forEach((item, i) => {
      const valEl = document.querySelector(`[data-cmp="${i}"]`);
      const lblEl = document.querySelector(`[data-cmp-label="${i}"]`);
      const noteEl = document.querySelector(`[data-cmp-note="${i}"]`);
      if (!valEl) return;
      if (!animate) {
        valEl.textContent = item.val;
        if (lblEl) lblEl.textContent = item.label;
        if (noteEl) noteEl.textContent = item.note;
        return;
      }
      valEl.style.opacity = "0";
      valEl.style.transform = "translateY(8px)";
      setTimeout(() => {
        valEl.textContent = item.val;
        if (lblEl) lblEl.textContent = item.label;
        if (noteEl) noteEl.textContent = item.note;
        valEl.style.transition = "opacity 0.35s, transform 0.35s";
        valEl.style.opacity = "1";
        valEl.style.transform = "translateY(0)";
      }, 110);
    });
  }

  /* ------------------------------------------------------------------------
     10. FAQ Accordion & Expand All
     ------------------------------------------------------------------------ */
  const faqItems = Array.from(document.querySelectorAll("#faqList .faq-item"));
  const faqToggleAll = document.getElementById("faqToggleAll");

  function syncFaqToggleLabel() {
    if (!faqToggleAll) return;
    const allOpen = faqItems.every((item) => item.classList.contains("open"));
    faqToggleAll.textContent = allOpen ? I18N[currentLang].faq_collapse_all : I18N[currentLang].faq_expand_all;
  }

  faqItems.forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    if (!trigger) return;
    trigger.addEventListener("click", () => {
      const nextOpen = !item.classList.contains("open");
      item.classList.toggle("open", nextOpen);
      trigger.setAttribute("aria-expanded", String(nextOpen));
      syncFaqToggleLabel();
    });
  });

  if (faqToggleAll) {
    faqToggleAll.addEventListener("click", () => {
      const target = !faqItems.every((item) => item.classList.contains("open"));
      faqItems.forEach((item) => {
        item.classList.toggle("open", target);
        const trig = item.querySelector(".faq-trigger");
        if (trig) trig.setAttribute("aria-expanded", String(target));
      });
      syncFaqToggleLabel();
    });
  }

  /* ------------------------------------------------------------------------
     11. Demo Form Validation (Bilingual Feedback)
     ------------------------------------------------------------------------ */
  const demoForm = document.getElementById("demoForm");
  const formFeedback = document.getElementById("formFeedback");
  const fNameInput = document.getElementById("fName");
  const fPhoneInput = document.getElementById("fPhone");
  const demoFormSubmitBtn = document.getElementById("demoFormSubmitBtn");
  let demoFormSubmitted = false;

  function setDemoFormBtnState(done) {
    demoFormSubmitted = done;
    if (demoFormSubmitBtn) {
      demoFormSubmitBtn.classList.toggle("is-booked", done);
      demoFormSubmitBtn.textContent = done ? I18N[currentLang].form_submit_done : I18N[currentLang].form_submit;
    }
  }

  bindUSPhoneMask(fPhoneInput, () => { if (demoFormSubmitted) setDemoFormBtnState(false); });
  if (fNameInput) {
    fNameInput.addEventListener("input", () => { if (demoFormSubmitted) setDemoFormBtnState(false); });
  }

  if (demoForm && formFeedback) {
    demoForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (demoFormSubmitted) {
        demoForm.reset();
        setDemoFormBtnState(false);
        formFeedback.classList.remove("show");
        if (fNameInput) fNameInput.focus();
        return;
      }
      const name = (fNameInput ? fNameInput.value : "").trim();
      const phoneDigits = extractUSDigits(fPhoneInput ? fPhoneInput.value : "");
      const salon = document.getElementById("fSalon").value.trim() || (currentLang === "zh" ? "您的沙龙" : "your salon");

      if (!name || !phoneDigits) {
        formFeedback.style.background = "rgba(206, 14, 50, 0.2)";
        formFeedback.style.borderColor = "rgba(255, 130, 150, 0.45)";
        formFeedback.style.color = "#FFD0D8";
        formFeedback.textContent = I18N[currentLang].form_err;
        formFeedback.classList.add("show");
        return;
      }

      if (phoneDigits.length !== 10) {
        formFeedback.style.background = "rgba(206, 14, 50, 0.2)";
        formFeedback.style.borderColor = "rgba(255, 130, 150, 0.45)";
        formFeedback.style.color = "#FFD0D8";
        formFeedback.textContent = I18N[currentLang].form_phone_err;
        formFeedback.classList.add("show");
        if (fPhoneInput) fPhoneInput.focus();
        return;
      }

      const formattedPhone = formatUSPhone(phoneDigits);
      if (fPhoneInput) fPhoneInput.value = formattedPhone;

      formFeedback.style.background = "rgba(39, 168, 118, 0.18)";
      formFeedback.style.borderColor = "rgba(108, 240, 184, 0.35)";
      formFeedback.style.color = "#9AF7CE";
      formFeedback.innerHTML = I18N[currentLang].form_ok(name, salon, formattedPhone);
      formFeedback.classList.add("show");
      setDemoFormBtnState(true);
    });
  }

  /* ------------------------------------------------------------------------
     12. Complete Bilingual Switcher (100% Text + Dynamic Widgets + EN Screens)
     ------------------------------------------------------------------------ */
  const langToggleBtn = document.getElementById("langToggle");
  const heroRightImg = document.getElementById("heroRightImg");

  function applyLanguage(lang) {
    currentLang = lang;
    const dict = I18N[lang];
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = dict.page_title;
    if (langToggleBtn) langToggleBtn.textContent = lang === "zh" ? "EN / 中" : "中 / EN";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (typeof dict[k] === "string") el.textContent = dict[k];
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const k = el.getAttribute("data-i18n-html");
      if (typeof dict[k] === "string") el.innerHTML = dict[k];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const k = el.getAttribute("data-i18n-placeholder");
      if (typeof dict[k] === "string") el.setAttribute("placeholder", dict[k]);
    });
    document.querySelectorAll("[data-i18n-label]").forEach((el) => {
      const k = el.getAttribute("data-i18n-label");
      if (typeof dict[k] === "string") el.setAttribute("data-label", dict[k]);
    });

    // Swap real English screenshot on Hero Right Phone & Store iPad Home when EN is active!
    if (heroRightImg) {
      heroRightImg.src = lang === "en"
        ? "./assets/images/screen-iphone-home-green-en.jpg"
        : "./assets/images/screen-iphone-home-violet.jpg";
    }

    if (hlPlayLabel) hlPlayLabel.textContent = hlPlaying ? dict.hl_pause : dict.hl_play;
    buildStrideUI();
    selectTheme(activeThemeIdx, false);
    renderStoreView(activeStoreView);
    customSelects.forEach((cs) => cs.syncLabel());
    renderCompareKPIs(false);
    refreshBookingModalSummary();
    if (bkState.synced) updateBookingSyncMessage();
    syncH5BookedButton();
    setDemoFormBtnState(demoFormSubmitted);
    syncFaqToggleLabel();
    computeFrame(true);
    requestAnimationFrame(() => {
      syncNavLiquidLens(true);
      syncSegLiquidLens(true);
    });
  }

  if (langToggleBtn) {
    langToggleBtn.addEventListener("click", () => {
      applyLanguage(currentLang === "zh" ? "en" : "zh");
    });
  }

  /* ------------------------------------------------------------------------
     13. Liquid Glass Engine (Auto-Degrades to Frosted Glass on Non-Chromium)
         - Calibrated Crystal Optical Clarity (Zero Text Smearing)
         - Viscous Spring-Stretched Sliding Lenses (Navbar & Segmented Tabs)
         - Pointer Specular Tracking & Concentric Click Ripple Pulse
     ------------------------------------------------------------------------ */
  function initLiquidGlassOptics() {
    const ua = navigator.userAgent || "";
    const isChromium = (Boolean(window.chrome) || /Chrome|Chromium|Edg\//.test(ua)) && !/Firefox|FxiOS/.test(ua);
    const isCoarseTouch = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
    const supportsBackdropUrl = window.CSS && CSS.supports && CSS.supports("backdrop-filter", "blur(2px)");
    // Enable SVG Liquid Glass clarity on desktop Chromium; Safari/Firefox/Mobile auto-degrade cleanly to CSS frosted glass
    if (isChromium && !isCoarseTouch && supportsBackdropUrl) {
      document.documentElement.classList.add("lg-svg-optics");
    }
  }

  // Viscous Spring-Stretched Liquid Sliding Lens Controller (Navbar & Segmented Bar)
  function createLiquidLens(container, lensEl, itemSelector, useCenterY, fallbackFirst = true) {
    if (!container || !lensEl) return () => {};
    container.classList.add("has-lens");

    let targetX = 0, targetW = 0, curX = 0, curW = 0, velX = 0, velW = 0;
    let visible = false;
    let springRaf = null;
    let hoveredItem = null;

    function getActiveEl() {
      return hoveredItem
        || container.querySelector(itemSelector + ".active")
        || (fallbackFirst ? container.querySelector(itemSelector) : null);
    }

    function measure(el) {
      if (!el) return null;
      const cRect = container.getBoundingClientRect();
      const eRect = el.getBoundingClientRect();
      if (eRect.width < 4 || cRect.width < 4) return null;
      return { x: eRect.left - cRect.left, w: eRect.width };
    }

    function paint(stretch) {
      const sx = 1 + Math.min(0.22, stretch);
      const sy = 1 - Math.min(0.11, stretch * 0.45);
      const yShift = useCenterY ? "translateY(-50%) " : "";
      lensEl.style.width = `${curW.toFixed(2)}px`;
      lensEl.style.transform = `translate3d(${curX.toFixed(2)}px, 0, 0) ${yShift}scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
    }

    function tick() {
      const dt = 0.016;
      const stiffness = 240;
      const damping = 22;

      const fx = (targetX - curX) * stiffness;
      velX = (velX + fx * dt) * Math.exp(-damping * dt);
      curX += velX * dt;

      const fw = (targetW - curW) * stiffness;
      velW = (velW + fw * dt) * Math.exp(-damping * dt);
      curW += velW * dt;

      const speed = Math.abs(velX);
      const stretch = prefersReducedMotion ? 0 : Math.min(0.22, speed * 0.00028);
      paint(stretch);

      const settled = Math.abs(targetX - curX) < 0.25 && Math.abs(targetW - curW) < 0.25 && speed < 1.2;
      if (!settled && !prefersReducedMotion) {
        springRaf = requestAnimationFrame(tick);
      } else {
        curX = targetX;
        curW = targetW;
        velX = 0;
        velW = 0;
        paint(0);
        springRaf = null;
      }
    }

    function moveTo(el, instant = false) {
      const m = measure(el);
      if (!m) {
        visible = false;
        lensEl.style.opacity = "0";
        return;
      }
      targetX = m.x;
      targetW = m.w;
      const wasHidden = !visible;
      visible = true;
      lensEl.style.opacity = "1";

      if (wasHidden || instant || prefersReducedMotion) {
        curX = targetX;
        curW = targetW;
        velX = 0;
        velW = 0;
        paint(0);
        return;
      }
      if (!springRaf) springRaf = requestAnimationFrame(tick);
    }

    container.addEventListener("pointerover", (e) => {
      const item = e.target.closest(itemSelector);
      if (item && container.contains(item)) {
        hoveredItem = item;
        moveTo(item, false);
      }
    });

    container.addEventListener("pointerleave", () => {
      hoveredItem = null;
      moveTo(getActiveEl(), false);
    });

    return (instant = false) => moveTo(getActiveEl(), instant);
  }

  // Pointer-Tracking Specular Caustic Highlight across Liquid Glass Surfaces
  const SPECULAR_SEL = ".nav-shell, .btn, .lang-toggle, .gmaps-book-btn, .h5-confirm-btn, .theme-swatch-btn, .subscreen-pill, .cs-trigger, .circle-arrow-btn";
  document.addEventListener("pointermove", (e) => {
    if (prefersReducedMotion) return;
    const target = e.target && e.target.closest ? e.target.closest(SPECULAR_SEL) : null;
    if (!target) return;
    const r = target.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const xPct = (((e.clientX - r.left) / r.width) * 100).toFixed(1) + "%";
    const yPct = (((e.clientY - r.top) / r.height) * 100).toFixed(1) + "%";
    target.style.setProperty("--lg-mx", xPct);
    target.style.setProperty("--lg-my", yPct);
  }, { passive: true });

  // Concentric Liquid Glass Click Pulse
  const PULSE_SEL = ".btn, .lang-toggle, .menu-trigger, .gmaps-book-btn, .h5-confirm-btn, .theme-swatch-btn, .subscreen-pill, .seg-btn, .circle-arrow-btn, .play-pause-btn, .cs-trigger, .cs-option, .faq-trigger";
  document.addEventListener("pointerdown", (e) => {
    if (prefersReducedMotion) return;
    const el = e.target && e.target.closest ? e.target.closest(PULSE_SEL) : null;
    if (!el || el.disabled) return;
    const r = el.getBoundingClientRect();
    const size = Math.max(r.width, r.height, 64) * 1.15;
    const wave = document.createElement("span");
    wave.className = "lg-ripple-wave";
    wave.style.width = `${size}px`;
    wave.style.height = `${size}px`;
    wave.style.left = `${e.clientX - r.left}px`;
    wave.style.top = `${e.clientY - r.top}px`;
    el.appendChild(wave);
    setTimeout(() => wave.remove(), 660);
  });

  // Boot Liquid Glass Engine & Viscous Sliding Lenses
  initLiquidGlassOptics();
  syncNavLiquidLens = createLiquidLens(
    document.getElementById("desktopNavLinks"),
    document.getElementById("navLiquidLens"),
    "a",
    true,
    false
  );
  syncSegLiquidLens = createLiquidLens(
    document.getElementById("terminalSegBar"),
    document.getElementById("segLiquidLens"),
    ".seg-btn",
    false,
    true
  );
  requestAnimationFrame(() => {
    syncNavLiquidLens(true);
    syncSegLiquidLens(true);
  });
})();

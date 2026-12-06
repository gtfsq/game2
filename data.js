/* ============================================================
 * 字轨 · 配置数据
 * ------------------------------------------------------------
 * 这里只放「是什么」：职业、字、色、部首、式、敌人、关卡、解锁、共鸣、合体。
 * 引擎逻辑、状态、绘制与输入都在 index.html，两者靠下面的全局常量连接。
 * 改数值只动这个文件；改行为才动 index.html。
 * ============================================================ */
"use strict";

/* 字 = 动词 + 一副身体。不同职业能拿的字不同，体格也不同 */
const ZI={
  /* —— 人 · 器 —— */
  sword:{key:'sword',name:'剑',radical:'刂',tag:'一去一回，来回削',
    desc:'甩一道剑气出去，再顺着原路削回来。回程更快更疼。适合贴脸来回拉。',
    mode:'boomerang',range:0.50,stretch:0.88,speed:1250,backSpeed:1200,wMul:1.05,costMul:0.90,off:30,
    hp:1.00,spd:1.00,body:'中'},
  bow:{key:'bow',name:'弓',radical:'弓',tag:'射得远，箭痕留地上',
    desc:'箭射得远、飞得快，箭痕留在地上还会持续割人。多射几箭就织成一张网。',
    mode:'arrow',range:0.95,stretch:1.60,speed:1950,wMul:0.62,costMul:1.05,off:12,tip:1.8,
    hp:0.92,spd:1.06,body:'轻'},
  cannon:{key:'cannon',name:'炮',radical:'火',tag:'砸落点，炸一大片',
    desc:'往落点砸一颗炮弹，炸开一大片。飞得慢、装填慢，但范围最大。人多的时候最好用。',
    mode:'cannon',range:0.56,stretch:1.00,speed:620,wMul:1.55,costMul:1.55,off:26,
    hp:0.90,spd:0.94,body:'中'},
  array:{key:'array',name:'阵',radical:'阝',tag:'画个圈，圈内受制',
    desc:'在准星那点画个圈。圈里的敌人被往中间拽，还会持续掉血。适合堵路口。',
    mode:'array',range:0.66,stretch:1.10,speed:0,wMul:1.0,costMul:1.15,off:0,
    hp:0.84,spd:0.94,body:'薄'},
  /* —— 鬼 · 象 —— */
  thunder:{key:'thunder',name:'雷',radical:'雨',tag:'沿轨迹逐点落雷',
    desc:'自己不飞出去。你画的轨迹上，每一点依次落下一道雷，把一条线炸成一片。',
    mode:'thunder',range:0.62,stretch:1.05,speed:0,wMul:1.05,costMul:1.0,off:0,
    hp:0.80,spd:0.98,body:'薄'},
  wind:{key:'wind',name:'风',radical:'风',tag:'伤害低，主要推开',
    desc:'伤不重，主要是推。风沿轨迹刮出去，把路上的敌人一路推开，给自己腾地方。',
    mode:'wind',range:0.82,stretch:1.30,speed:0,wMul:0.55,costMul:0.95,off:8,
    hp:0.88,spd:1.08,body:'轻'},
  hex:{key:'hex',name:'咒',radical:'口',tag:'挂上就传染',
    desc:'不靠打，靠挂。中咒的敌人一直掉血，死时炸开，还会把咒传给旁边的人。人越多越赚。',
    mode:'hex',range:0.70,stretch:1.15,speed:0,wMul:0.60,costMul:1.0,off:0,
    hp:0.84,spd:1.00,body:'薄'},
  /* —— 兽 · 体 —— */
  claw:{key:'claw',name:'爪',radical:'爪',tag:'划爪痕，叠满裂帛',
    desc:'原地挥爪，沿轨迹留爪痕，还能把怪往痕上勾。同一只怪叠满三道痕就「裂帛」爆开；抓到东西才会跟进半步，位移只是续距离，输出全靠叠痕。',
    mode:'claw',range:0.32,stretch:0.50,speed:0,wMul:1.1,costMul:0.72,off:22,
    hp:1.05,spd:1.04,body:'厚'},
  fang:{key:'fang',name:'牙',radical:'牙',tag:'扑出去咬，咬一口回一口血',
    desc:'整个人扑出去咬穿前路，路上撞到的都挂上噬咬。每次近战命中都回血，是兽的续航看家本领。',
    mode:'fang',range:0.26,stretch:0.40,speed:0,wMul:1.2,costMul:0.90,off:18,
    hp:1.00,spd:1.10,body:'中'},
  horn:{key:'horn',name:'角',radical:'角',tag:'顶过去，撞飞撞晕一片',
    desc:'低头冲过去一顶，把身前的敌人整片撞飞、撞晕。顶完落点稳，适合开团和突围。',
    mode:'horn',range:0.34,stretch:0.50,speed:0,wMul:1.4,costMul:0.90,off:20,
    hp:1.06,spd:0.92,body:'厚'}
};
const SE={
  zhu:{key:'zhu',name:'朱',tag:'锐',hex:'#b23a2f',
    desc:'朱砂开路：穿透 +2 且随部首再涨，伤害 +20%，刃口更细更快',
    dmgMul:1.20,wMul:0.58,speedMul:1.50,pierce:2},
  qing:{key:'qing',name:'青',tag:'滞',hex:'#3e7a72',
    desc:'青痕满地：留墨渍，区域内敌人减速 68%，渍面更宽',
    dmgMul:0.95,wMul:1.18,speedMul:0.95,trail:true},
  huang:{key:'huang',name:'黄',tag:'爆',hex:'#b8903c',
    desc:'爆点密布：沿轨迹更多点炸开，范围更大',
    dmgMul:1.08,wMul:1.48,speedMul:0.80,burst:true},
  mo:{key:'mo',name:'墨',tag:'重',hex:'#2b2926',
    desc:'浓墨压顶：又厚又慢，命中把人撞开并砸晕更久',
    dmgMul:1.18,wMul:1.65,speedMul:0.72,heavy:true}
};
const KIND={
  line:{name:'直线',rule:'穿透',dmg:24,cost:22,w:12},
  arc :{name:'弧线',rule:'末端爆',dmg:19,cost:34,w:13},
  wave:{name:'波浪',rule:'多段',dmg:10,cost:46,w:9},
  ring:{name:'圆环',rule:'护体',dmg:15,cost:30,w:12},
  custom:{name:'自',rule:'你画的笔形',dmg:20,cost:0,w:12}
};
/* 部首 = 挂在武器上的属性词条，局内获取，最多 3 个。
   ===== 配色（本轮重做）=====
   以前六个部首全是灰墨系（#57463e / #6b665f / #35332f / #55504a / #262522 / #8a847a），
   在纸上排在一起根本分不出谁是谁，HUD 四格看起来像四个一样的空框。
   现在按「国画矿物颜料」重排：每个部首一种色相，彼此拉开，但不跳出纸墨的调子。
   这套色同时也用在「合体字」和「轨迹上浮现的偏旁」上——偏旁带颜色这件事，
   是让玩家一眼读出「我现在装了什么」的唯一手段。 */
/* 六个部首的色。
   ===== 这一版加深了一档 =====
   原来那组（#8f7a3c 橄榄金、#4a6b45 灰绿、#6a5a7a 灰紫）是按「大片墨色里的一点矿物色」
   调的，饱和度刻意压低。但偏旁实际只有 13px——在这个尺寸上低饱和就等于灰，
   纸上纸上根本分不出是哪个部首。现在统一把明度和饱和度各提一档：
   朱砂更红、石青更蓝、藤黄更亮、石绿更青、焦墨更黑、紫更艳，13px 也能一眼分辨。 */
const RADICALS={
  huo:{key:'huo',name:'火',tag:'炎',hex:'#c0421c',
    desc:'轨迹经过处燃起火，踩上去持续灼烧'},
  shui:{key:'shui',name:'氵',tag:'流',hex:'#25638c',
    desc:'轨迹留下水洼，区域内敌人减速六成；水洼会自己朝敌人爬'},
  jin:{key:'jin',name:'金',tag:'锋',hex:'#a8801a',
    desc:'轨迹更细更快，穿透 +1，伤害 +15%'},
  mu:{key:'mu',name:'木',tag:'生',hex:'#2f6136',
    desc:'每次命中回墨翻倍，墨量上限 +20'},
  shi:{key:'shi',name:'石',tag:'重',hex:'#33302b',
    desc:'命中时把敌人撞开，并短暂僵直'},
  san:{key:'san',name:'彡',tag:'影',hex:'#5b3f7d',
    desc:'每次出招额外生成一条镜像轨迹'}
};
const RAD_ORDER=['huo','shui','jin','mu','shi','san'];
/* 每关偏好的部首：器重金木、鬼重水火、兽重石金火，越往后越偏「攻」 */
const STAGE_RAD=[
  ['jin','mu','san'],['jin','mu','san'],
  ['huo','shui','san'],['huo','shui','jin'],
  ['shi','jin','huo'],['shi','jin','huo'],
  ['jin','huo','shi'],['huo','shi','san']
];
/* 关卡强度：越难的关，掉出来的偏旁越「熟」。
   只作用于「这一关拿到的偏旁」，后面拿的强、前面拿的不跟着涨。 */
const STAGE_RAD_POWER=[1.00,1.00,1.04,1.08,1.12,1.16,1.20,1.24];
/* 字 × 部首适配：合 1.15 / 平 1.00 / 滞 0.85。
   不是单纯强弱表，而是「这把字用这个部首讲不讲得通」。 */
const RAD_FIT={he:1.15,ok:1.00,no:0.85};
const FIT_NAME={1.15:'相合',1.00:'相平',0.85:'相滞'};
const ZI_FIT={
  sword :{jin:'he',san:'he',shi:'ok',huo:'ok',mu:'no',shui:'no'},
  bow   :{jin:'he',mu:'he',huo:'ok',san:'ok',shi:'no',shui:'no'},
  array :{shi:'he',shui:'he',mu:'ok',san:'ok',huo:'no',jin:'no'},
  cannon:{huo:'he',shi:'he',jin:'ok',san:'no',mu:'no',shui:'no'},
  thunder:{shui:'he',jin:'he',shi:'ok',san:'ok',huo:'no',mu:'no'},
  wind  :{san:'he',mu:'he',shui:'ok',huo:'no',jin:'no',shi:'no'},
  hex   :{san:'he',huo:'ok',shui:'ok',mu:'ok',jin:'no',shi:'no'},
  claw  :{jin:'he',san:'he',shi:'ok',huo:'ok',mu:'no',shui:'no'},
  fang  :{shi:'he',huo:'he',jin:'ok',san:'no',mu:'no',shui:'no'},
  horn  :{shi:'he',jin:'ok',mu:'ok',huo:'ok',shui:'no',san:'no'}
};

/* 职业 = 书体。决定体格、能拿哪些字、部首能装几格 */
const JOB={
  ren:{key:'ren',name:'人',script:'楷',hp:100,slots:3,radMul:1.00,drain:0,lock:false,
    zi:['sword','bow','array','cannon'],
    tag:'最稳 · 好上手',
    desc:'普通人，血 100，最稳当。能装 3 个部首，随时换；每过一关回 16% 血。用剑、弓、阵、炮。本能「盖印」：部首附在身侧，隔一会朝最近的怪盖一枚方印，不必你出手也会自己炸。',
    rule:'血 100　3 格部首　过关回 16% 血　本能·盖印'},
  gui:{key:'gui',name:'鬼',script:'篆',hp:84,slots:4,radMul:1.20,drain:0.07,lock:false,
    zi:['thunder','wind','hex'],
    tag:'脆 · 但很强',
    desc:'血最少（84），战斗中一直掉血；换来 4 格部首、效果强两成，每杀一个敌人回 4.5% 血。用雷、风、咒。本能「游魂」：部首化成两缕游魂，自动分头飘向两只怪落点炸开。',
    rule:'血 84　4 格部首强两成　杀敌回 4.5% 血　本能·游魂'},
  shou:{key:'shou',name:'兽',script:'甲骨',hp:116,slots:3,radMul:1.35,drain:0,lock:true,
    zi:['claw','fang','horn'],
    tag:'越打越勇 · 贴身缠斗',
    desc:'血最多（116），最能扛。近身命中攒「兽性」，攒满进 6 秒狂兽：伤害攻速大涨、牙还能边打边回血。3 格部首强三成半、装上不能卸。用爪、牙、角。本能「骨刺」：部首钉在身侧，贴身有怪就自动扑咬，狂兽时更快。',
    rule:'血 116　近战攒兽性进狂兽　3 格部首强三成半　本能·骨刺'}
};
const JOB_ORDER=['ren','gui','shou'];
const SLOT_ORDER=['left','right','top','bottom'];
const SLOT_NAME={left:'左',right:'右',top:'上',bottom:'下'};
/* 槽位决定「什么时候生效」，部首决定「生效什么」。
   以前写「介质·沿路」「余韵·残留」这种词，玩家看半天也不知道装了会怎样；
   现在每一格都给一句能直接判断的人话。 */
const SLOT_MEAN={left:'沿路 · 一路留印',right:'收尾 · 到头补爆',top:'起手 · 出手先炸',bottom:'余韵 · 落点留墨'};
const SLOT_HINT={left:'一路留印',right:'到头补爆',top:'出手先炸',bottom:'落点留墨'};
/* ===== 偏旁的画法（合体字 + 轨迹显现）=====
   偏旁不再只是 HUD 里的一个格子，它真的长在字上：
   上槽的偏旁就落在字的上方，左槽就在左边。四个槽位正好对应汉字的四种结构。
   off 是「相对主字字号」的偏移，size 是偏旁相对主字的字号比例。 */
const RAD_ART={
  /* ===== 合体字的排布 =====
     目标不是「字周围撒四个偏旁」，而是**一个合体字**：偏旁贴着主字长，
     像「宀」压着「子」那样连成一字。所以偏移必须小到偏旁的内边正好搭上主字的外框。
     主字 17px（半框约 8.5px），偏旁 0.56 → 9.5px（半框约 4.8px），
     偏移 0.80×17≈13.6px ⇒ 内边落在 8.8px 处，和主字外框刚好咬合，差 0.3px。
     角色本体半径约 16px，偏旁外边到 18.4px，只在最外沿探出躯干一点点——
     这一点点很重要：探出去的那半截落在纸上，朱砂/石绿才真的显色。 */
  /* ===== 排布：宁可站开，也不要挤成一坨 =====
     现实约束先摆清楚：角色躯干只有 28~32px，一个主字 + 四个偏旁如果硬塞进躯干，
     每个字只有 8~10px——汉字在这个尺寸上笔画会并成色块，谁都读不出来。
     所以走另一条路：主字留在躯干正中，偏旁落到**躯干外的纸面上**。
     纸上画彩墨是最清楚的（这正是国画里矿物色的用法），
     再用一小笔「接笔」从字心挑出去连到偏旁——「长在字上」靠的是这根接笔，
     而不是靠把五个字压成一团。 */
  /* ===== 排布：偏旁落在躯干外的纸上 =====
     现实约束先摆清楚：躯干只有 24~28px。一个主字 + 四个偏旁硬塞进躯干，
     每个字只剩 8~10px——汉字在这个尺寸上笔画会并成色块，谁都读不出来。
     所以主字留在躯干正中，偏旁站到躯干**外面的纸面上**：
     纸上画彩墨是最清楚的（国画的矿物色本来就是上在纸上的），
     再用一小笔「接笔」从字心挑出去连到偏旁——「长在字上」靠的是这根接笔，
     而不是靠把五个字压成一团。
     1.12 倍主字字号 ≈ 19px，正好在印面外沿（r≈14）之外一点，整字都落在纸上。 */
  off:{left:{x:-1.12,y:0.02}, right:{x:1.14,y:0.02},
       top:{x:0.00,y:-1.14},  bottom:{x:0.00,y:1.18}},
  size:0.74,          // 偏旁字号 / 主字字号 → 13px，纸上够读
  zi:17,              // 主字字号（19 会把偏旁顶出躯干太远，读成一圈碎字）
  lift:0.00,          // 纸上是浅底，彩墨不需要提亮，掺了反而发灰
  link:{w:1.4, a:0.55, from:0.56, to:0.92},   // 接笔：线宽/透明度/起止（相对偏移）
  /* ===== 不要描边、不要大柔光 =====
     这两个坑都踩过：
     ① strokeText 描 1.6px 纸色，本意是压在墨上提亮，但 12px 汉字的笔画间隙只有 1px，
        描边会把字腔全部糊死——「金」直接变成奶白色小方块，比不描边还糟。
     ② shadowBlur 给到 3px 以上，柔光会把笔画糊成色块，同样读不出。
     偏旁既然站在纸上，底子本来就是浅的，只需要 1px 的极淡柔光压一压纸纹。 */
  halo:{r:0.60, hex:'#f4f1e9', a0:0.30, a1:0.10, blur:0.6},
  headAlpha:0.42,     // 保留给「刚装上一个偏旁」的整体提亮
  headFlash:0.9,
  /* 轨迹上浮现的偏旁：一笔写过去，四个偏旁依次在笔画中间浮出来 */
  trail:{size:17, strokeW:2.6, strokeA:0.26, alpha:1.0, halo:2.6,
    /* 沿弧长排布：从起笔 20px 处开始，每 40px 一个。
       ===== 为什么不用「按比例取中点」 =====
       按比例取中点（0.11/0.37/0.65/0.89）在长笔画上会把四个字摊到 300px 之外，
       每个字孤零零一个，读起来像随机墨点；短笔画上又挤成一坨。
       固定间距 + 起点偏移，长笔短笔都是「一串字顺着笔锋排下去」。 */
    start:20, gap:40},
  /* 轨迹残影：出招时把这一笔的路径留下来，四个偏旁顺着它依次浮现。
     ===== 为什么要单独留一条残影 =====
     以前偏旁只画在 S.attacks 上（会飞出去的那些招式）。但「人·剑」的普攻是
     sweepPts 一刀扫过、当场结算，根本不生成飞行体；鬼的雷/风/咒、兽的爪/角/牙
     也全是瞬时效果。结果是三职业里绝大多数招式在轨迹上根本看不到偏旁。
     所以在 fire() 里统一把 pts 抄一份留 0.34 秒，专门用来「显字」——
     和判定无关，纯粹是给眼睛看的。 */
  trailLife:0.34,
  /* 部首「冒字」的规格：只做「这一槽响了」的确认，不再承担辨识偏旁的责任，
     所以小、无底板、短。plate 是纸色底板的不透明度，0 = 不要底板。 */
  pop:{size:14, plate:0, life:0.72},
  /* ===== 一笔分成四段，正好对四个槽位 =====
     顺序就是「写这一笔的时间顺序」，也和槽位语义一一对上：
       起手（top）→ 沿路（left）→ 收尾（right）→ 落点（bottom）
     以前只有三段、而且 0~0.21 / 0.20~0.76 / 0.75~1 首尾是叠的，
     于是「落点」这个槽位在轨迹上永远不出现，只能靠脚下那团墨地暗示。
     现在四段铺满 0~1，一笔写下来等于把这个合体字从头写到尾。 */
  cuts:[[0,0.22,'top'],[0.22,0.52,'left'],[0.52,0.78,'right'],[0.78,1,'bottom']]
};
const SLOT_DESC={
  top:'出手那一瞬间，以自己为中心炸开一圈。装「石」把贴脸的敌人顶开并晕一下；装「氵」套一层护体，挨打少掉近一半血；装「火」在脚下留一团火。',
  left:'武器沿轨迹飞的时候，一路撒下部首印：火印持续烧、水印拖慢脚步、木印回墨、金印让这一笔更利、石印顶开敌人、彡印多出一道残影。',
  right:'一笔走到头，在终点再补一下。装「石」把终点附近的敌人击退并晕；装「木」回一口墨；装「彡」再横扫一道；装「火」把终点点着。',
  bottom:'这一笔收了之后，落点留一团墨地。敌人踩进去持续掉血；装「火」烧得更久，装「氵」让他们走不动。'
};

/* ===== 轨迹：同一个式，三个职业是三种完全不同的东西 =====
   人 → 循迹：一条连续的线，武器沿它飞，整条线都判定
   鬼 → 布点：不飞也不动，在线上一连「放」下几个点，每个点各炸一圈
   兽 → 现身：轨迹是身体走的路，人闪/冲过去，判定只跟着身体
   式在三种职业里表达的是同一件事：「这条轨迹长什么样」，只是落地方式不同。 */
const TRAJ={
  ren :{key:'ren', name:'循迹', unit:'线',
        desc:'武器沿着这条线飞出去。线有多长，判定就有多长。',
        line:'一条直冲', arc:'一道回勾', wave:'一条蛇形', ring:'绕自己一圈'},
  gui :{key:'gui', name:'布点', unit:'点',
        desc:'不飞也不动。在线上一连放下几个点，每个点各炸开一圈。',
        line:'远处一点', arc:'三点张手', wave:'五点铺路', ring:'六点围身'},
  shou:{key:'shou',name:'现身', unit:'路',
        desc:'轨迹是身体走的路。闪过去、冲过去，判定只跟着身体走；贴身命中还会攒兽性，攒满进狂兽。',
        line:'直冲穿过', arc:'绕行侧切', wave:'三段折跳', ring:'绕一圈回身'}
};

/* 自由练习：九波连打 */
const MAX_WAVE=9;
/* 轨迹 = 可切换的「式」。四种常驻，画过一笔之后多一个「自」 */
const SHI_ORDER=['line','arc','wave','ring'];
/* 九字的展示顺序（武栏按这个排） */
const ZI_ORDER=['sword','bow','array','cannon','thunder','wind','hex','claw','fang','horn'];
/* 试玩开关：保留给「得字」的老玩法。关卡模式下每关直接给齐本职业三把字，不再用它。 */
const UNLOCK_ALL=true;
const SHI_LABEL={line:'直',arc:'弧',wave:'波',ring:'环',custom:'自'};
const CHIPS=[
  {kind:'line',label:'直'},
  {kind:'arc', label:'弧'},
  {kind:'wave',label:'波'},
  {kind:'ring',label:'环'}
];
/* ===== 蓄力三档 =====
   点（普攻）：fire(式,1)。快、省墨、轨迹短 —— 日常输出，靠命中回墨。
   破式     ：按住 0.45 秒松手。飞行体类墨 6，伤害照旧但带硬直（能打断敌人起手）+穿透；
              场域类（雷/风/阵/咒/壁）没有「一条线飞出去」可言，改成大形态、墨 18。
   必杀     ：蓄满 0.62 秒松手。fire(式,2) 的大轨迹，墨 20，同样带硬直。
   代价是蓄力时移速 ×0.72 —— 这是一次「站定换输出」的取舍，不是免费的加强。 */
const HEAVY_AT=0.45;          // 蓄到这个比例松手就算破式
const HEAVY_COST=6;           // 破式墨耗（飞行体类）
const HEAVY_FIELD_COST=18;    // 破式墨耗（场域类：直接放大形态）
const FULL_COST=20;           // 蓄满的必杀墨耗
const FIELD_MODE={thunder:1,wind:1,array:1,hex:1,guard:1};
/* 换一把字要付的墨：不贵，但足够让你在「要不要现在换」上犹豫一下 */
const SWITCH_INK=4;
/* ===== 人 · 换字连携 =====
   人的定位是「均衡」，但均衡不等于没有特点：他的特点是**换字本身是一种打法**。
   换完字的 window 秒内，第一次技能多吃 mul 倍，并且顺手补一记新字的起手
   （＝该字普攻的第一段，free 出手，不耗墨）。
   这样「换字」就不再只是花 4 墨换把武器，而是一个可以主动去卡的节奏点。
   只对人开放：鬼靠布点、兽靠贴身，他们的节奏在别处。 */
const LINK={
  window:3.0,     // 换字后的有效窗口（秒）
  mul:1.40,       // 窗口内第一次技能的伤害倍率
  open:true       // 是否补一记新字起手
};
/* 被动回墨速度（每秒）。主要回墨靠命中/击杀，这里只给底汤。
   平衡：站着不动也能慢慢回（永远有普攻可打），但连续命中不再像开闸一样暴涨；
   墨少于 25 时回得更快，保证「没墨 → 被打 → 缓过来」这段交互不会卡死。
   ?ink=7 可临时改回旧值做对照测试，不影响正常开局。 */
const INK_RATE=(function(){
  const m=/[?&]ink=([\d.]+)/.exec(location.search);
  return m?parseFloat(m[1]):0.7;
})();
/* 命中回墨闸：高频连击（阵/余韵/多段）每帧都走 damage，
   不设闸的话一下就能把墨条灌满、大招随便放。0.16 秒内只结算一次回墨。 */
const INK_HIT_GAP=0.16;

/* 敌人＝写坏的字。名字是「病名」，glyph 是要画在身上的那个残字：
   卒=缺笔、甲=叠笔、雀=飞白、鼓=破音、药=补笔、石=碑砚、影=重影。
   剪影保留（攻击预警/朝向照旧可读），再叠一个病字，主题和易读性两头都占。
   spd 是相对本关 sp0 的倍率。基准：玩家移动是 250px/s（见 update 里的摇杆），
   所以「卒」在第八关跑到 166px/s（约玩家的 0.66）才对得上手感；
   以前 sp0 只有 44～84，怪连玩家的五分之一都不到，追不上也找不到。 */
const ETYPE={
  zu:{name:'缺笔',glyph:'卒',hp:1.00,spd:1.00,r:22,dmg:10,wind:0.55,rec:0.90,knock:1.00},
  jia:{name:'叠笔',glyph:'甲',hp:1.70,spd:0.62,r:32,dmg:17,wind:0.90,rec:1.20,knock:0.30},
  que:{name:'飞白',glyph:'雀',hp:0.55,spd:1.22,r:16,dmg:8, wind:0.42,rec:0.70,knock:1.40},
  gu:{name:'破音',glyph:'鼓',hp:0.85,spd:0.76,r:20,dmg:9, wind:0.95,rec:1.10,knock:1.00},
  yao:{name:'补笔',glyph:'药',hp:0.50,spd:0.90,r:18,dmg:0, wind:0.60,rec:1.00,knock:1.30,heal:0.09},
  /* 石：极厚极慢，推不动，绕开比硬凿划算 */
  shi:{name:'碑砚',glyph:'石',hp:2.30,spd:0.46,r:34,dmg:21,wind:1.18,rec:1.32,knock:0.08},
  /* 影：最薄最快，一闪就到跟前，但一碰就散 */
  ying:{name:'重影',glyph:'影',hp:0.38,spd:1.38,r:15,dmg:7, wind:0.32,rec:0.50,knock:1.75},
  /* 断：一笔断成两截，两截各自还能走。打死会当场裂成两只「飞白」——
     这是第八种敌人，也是唯一一种「杀了会变多」的。
     它专门惩罚「只会单体点杀」的打法：杀得慢反而越杀越多，逼你换清群手段。 */
  duan:{name:'断笔',glyph:'断',hp:1.20,spd:0.80,r:27,dmg:14,wind:0.74,rec:1.00,knock:0.72,
        split:{type:'que', n:2, mul:0.50}},
  /* 桩：教学关的靶子。不会动，不会打人，也打不死——只用来练手 */
  zhuang:{name:'桩',hp:9999,spd:0,r:24,dmg:0,wind:0.6,rec:1.0,knock:0.12}
};
/* 每种敌人怎么打、打多远、打多大一片。
   这张表同时给「预告」和「判定」用，两边读同一份数据，预告才不会骗人。 */
const EATK={
  zu  :{kind:'swing', range:86,  arc:1.15, lane:0},
  jia :{kind:'swing', range:98,  arc:1.00, lane:0},
  shi :{kind:'swing', range:104, arc:1.30, lane:0},
  que :{kind:'thrust',range:172, arc:0,    lane:22},
  ying:{kind:'thrust',range:190, arc:0,    lane:17},
  gu  :{kind:'shoot', range:360, arc:0,    lane:11},
  duan:{kind:'swing', range:92,  arc:1.10, lane:0}
};

/* 自由练习用的一串波：九波，怪物一路加码 */
const WAVES=[
  ['zu','zu','zu','zu','zu'],
  ['zu','zu','zu','jia','que'],
  ['zu','zu','jia','jia','que','que','yao'],
  ['zu','zu','zu','que','que','gu'],
  ['zu','zu','jia','que','que','gu','duan'],
  ['zu','jia','jia','que','que','gu','gu','yao'],
  ['zu','zu','jia','jia','que','gu','gu','duan'],
  ['zu','jia','jia','que','que','gu','gu','yao','duan'],
  ['zu','zu','jia','jia','jia','que','que','gu','gu','yao','duan','duan']
];

/* ===== 八关：一关一段路，怪物一类一类登场 =====
   type 是关卡类型（试笔／征伐／守碑／终局），只用于菜单上的一行小字。
   waves 是本关每一波出什么；hp0 / sp0 是本关第一波的基础血量与速度，
   关内每多一波涨 9%（速度 5%），关与关之间靠 hp0 拉开台阶——
   这样第 8 关的第 1 波也不会比第 1 关的第 3 波更软。
   boss 是关底，bossN 是立几座碑。

   ===== 难度上调（本轮）=====
   三个旋钮一起拧，但只拧「量」和「韧」，不拧「烦」：
   1. hp0 全体 +15%（62..184 → 72..212）：同样的手，多打两三下，
      于是「要不要换字」「要不要留墨放大招」开始变成真问题。
   2. sp0 全体 +6%（100..166 → 106..172）：玩家 250px/s，怪到 0.42~0.69，
      还是追不上你，但「绕圈拖时间」不再那么廉价。
      上限压在 172（玩家的 0.69）——再快就不是「压力」而是「甩不掉」了。
   3. 每波数量 3~5 → 4~6，并让第八种敌人「断笔」在 4 关之后陆续登场。
      断笔死后裂成两只飞白，所以它一只顶三只的收尾量：
      第 6 关起每波塞一只就够，塞两只会把一波拖成两波的长度。
   注意：数量是「一波的总数」，不是「同屏上限」；断笔裂开后的子代不计入波次，
   所以一波的实际清理量会略高于表面数字，这是故意的。 */
const STAGE_DEF=[
  {no:1, title:'立 楷', type:'试笔', job:'ren', zi:['sword'], hp0:72, sp0:106,
   waves:[['zu','zu','zu','zu'],['zu','zu','zu','que','que'],['zu','zu','zu','que','que']],
   ink:'#3b3833', sub:'器 · 循迹', tip:'一条直线，一道剑气。先把线画到人身上。'},

  {no:2, title:'立 楷 · 疾', type:'征伐', job:'ren', zi:['sword','bow','array','cannon'], hp0:96, sp0:118,
   waves:[['zu','zu','que','que','jia'],['zu','zu','jia','que','que'],
          ['zu','jia','jia','que','que','gu'],['jia','jia','que','que','gu','yao']],
   ink:'#55504a', sub:'器 · 循迹', tip:'箭过留痕。多射几箭，地上就是一张网。'},

  {no:3, title:'走 篆', type:'试笔', job:'gui', zi:['thunder'], hp0:120, sp0:127,
   waves:[['zu','zu','que','gu','gu'],['zu','jia','que','gu','yao'],
          ['jia','jia','que','gu','gu','yao']],
   ink:'#4a463f', sub:'象 · 布点', tip:'不飞也不动。在线上放下几个点，每一点各炸一圈。'},

  {no:4, title:'走 篆 · 蚀', type:'守碑', job:'gui', zi:['thunder','wind','hex'], hp0:140, sp0:136,
   waves:[['zu','zu','jia','gu','que'],['zu','jia','que','que','gu','gu'],
          ['jia','jia','gu','gu','yao','que'],['zu','jia','que','gu','gu','duan']],
   ink:'#4a463f', sub:'象 · 布点', tip:'碑不会动，但它刻下的笔画会伤人。别站在墨上。'},

  {no:5, title:'刻 骨 · 裂', type:'试笔', job:'shou', zi:['claw'], hp0:154, sp0:144,
   waves:[['zu','jia','shi','que'],['jia','jia','shi','que','que'],['jia','shi','shi','gu','que']],
   ink:'#57463e', sub:'体 · 现身', tip:'兽不是飞出去的，是闪过去的。轨迹就是你的脚。'},

  {no:6, title:'刻 骨 · 崩', type:'守碑', job:'shou', zi:['claw','fang','horn'], hp0:172, sp0:152,
   waves:[['ying','ying','jia','que','duan'],['jia','jia','shi','ying','duan'],
          ['ying','jia','shi','gu','gu','que'],['jia','jia','shi','que','que','duan']],
   ink:'#3b3833', sub:'体 · 现身', tip:'石推不动，影追不上，断的越打越多。挑一个先解决。'},

  {no:7, title:'合 流', type:'混战', job:'ren', zi:['sword','bow','array','cannon'], hp0:182, sp0:163,
   waves:[['zu','que','jia','shi','duan'],['ying','jia','gu','yao','duan'],
          ['jia','jia','shi','que','duan'],['ying','ying','que','que','gu','jia'],
          ['jia','shi','ying','gu','duan']],
   ink:'#6b3b32', sub:'器 · 循迹', tip:'什么都有，还有会越打越多的。哪一把字先上，你自己定。'},

  {no:8, title:'墨 尽', type:'终局', job:'shou', zi:['claw','fang','horn'], hp0:212, sp0:172,
   waves:[['jia','jia','shi','ying','duan'],['ying','ying','jia','gu','duan'],
          ['shi','shi','jia','jia','que'],['jia','ying','ying','gu','gu','duan'],
          ['shi','jia','jia','ying','que','duan']],
   ink:'#33302c', sub:'体 · 现身', tip:'两座碑，还有断笔。它们刻字的时候，你只有一次机会。'}
];
const FREE_STAGE=STAGE_DEF.length;   // 菜单里的「自由练习」：九波连打，字按已解锁的算

/* ================= 教学关 =================
   不塞进 STAGE_DEF：它排在 0 号前面，用的是「索引 -1」这个专用位。
   这样八关的序号、解锁链、存档、成就全都不用动，只在 stageOf 里认一下 -1。 */
const TUT_STAGE={
  no:0, title:'序 · 执 笔', type:'教学', job:'ren', zi:['sword'],
  hp0:44, sp0:92, ink:'#211f1d', sub:'器 · 循迹',
  waves:[['zhuang'],['zu','zu','que']],
  tip:'走、打、换、必杀——四件事学会，后面八关就都能打了。'
};

/* 测试版开关：false = 按顺序解锁（正式流程）；?all=1 可以一键全开做测试 */
const TEST_BUILD=/[?&]all=1/.test(location.search);

/* ================= 存档 =================
   v2：多了一个货币（墨玉）和两份独立名单——已解锁的字、已解锁的角色。
   老档（v1 只有 cleared/best）读进来会原地升级，不丢进度。 */
const SAVE_KEY='zihgui.save.v2';
const SAVE_KEY_V1='zihgui.save.v1';

/* ================= 解锁表 =================
   角色：跟着关卡进度走，不用花钱——但每个角色各有一条自己的门槛。
   字：既要有进度（或战绩），又要花墨玉。两条都满足才能买。
   这样「打关 → 攒玉 → 买字 → 回头把旧关打得更漂亮」是一个闭环。 */
const JOB_UNLOCK={
  ren :{open:true,  txt:'初始'},
  gui :{stage:1,    txt:'破 第 2 关'},
  shou:{stage:3,    txt:'破 第 4 关'}
};
const ZI_UNLOCK={
  sword  :{cost:0,   txt:'初始'},
  bow    :{cost:40,  stage:0, txt:'破 第 1 关'},
  array  :{cost:60,  kills:60, txt:'累计破敌 60'},
  cannon :{cost:110, stage:4, txt:'破 第 5 关'},
  thunder:{cost:70,  stage:1, job:'gui',  txt:'破 第 2 关'},
  wind   :{cost:70,  stage:2, job:'gui',  txt:'破 第 3 关'},
  hex    :{cost:90,  stage:3, job:'gui',  txt:'破 第 4 关'},
  claw   :{cost:90,  stage:3, job:'shou', txt:'破 第 4 关'},
  fang   :{cost:100, kills:200, job:'shou', txt:'累计破敌 200'},
  horn   :{cost:120, stage:5, job:'shou', txt:'破 第 6 关'}
};

/* ===== 色 × 部首：共鸣 =====
   两样凑齐不是再加一个数字，而是长出一条新规则。凑成时名字会飘出来，
   打起来能感觉到「这套是我自己配的」。 */
/* 4 色 × 6 部首 = 24 对，每对各一条轻量规则（不再只有 4 个角有机制）。
   原来那 4 条专属规则（锋/沼/燎/坠）名字与效果原样保留，只是补满其余 20 对。
   fx 是命中时挂的效果标签，在 resonanceOnHit 里统一执行。 */
const RESONANCE=[
  /* 朱 · 锐：钉、燃、滞、回墨 */
  {se:'zhu',  rad:'jin',  name:'锋',   fx:'stun',  txt:'朱 × 金　刃口咬住，钉在原地'},
  {se:'zhu',  rad:'huo',  name:'灼锋', fx:'burn',  txt:'朱 × 火　锋上带火，命中即燃'},
  {se:'zhu',  rad:'shui', name:'墨锋', fx:'slow',  txt:'朱 × 氵　锋沾了墨，命中拖慢'},
  {se:'zhu',  rad:'mu',   name:'生锋', fx:'ink',   txt:'朱 × 木　锋走笔回头，命中补墨'},
  {se:'zhu',  rad:'shi',  name:'碎锋', fx:'knock', txt:'朱 × 石　锋砸进地，把人顶开'},
  {se:'zhu',  rad:'san',  name:'影锋', fx:'mirror',txt:'朱 × 彡　锋化一道残影，多补一刀'},
  /* 青 · 滞：陷、蒸、沉、生 */
  {se:'qing', rad:'shui', name:'沼',   fx:'trail', txt:'青 × 氵　墨渍更宽，把人陷住'},
  {se:'qing', rad:'huo',  name:'蒸沼', fx:'burn',  txt:'青 × 火　火入墨沼，蒸出一片热雾'},
  {se:'qing', rad:'jin',  name:'沉锋', fx:'slow',  txt:'青 × 金　锋沉如水，命中拖慢'},
  {se:'qing', rad:'mu',   name:'浮萍', fx:'heal',  txt:'青 × 木　水生木，打中缓缓回血'},
  {se:'qing', rad:'shi',  name:'砚',   fx:'knock', txt:'青 × 石　砚台压顶，击退砸晕'},
  {se:'qing', rad:'san',  name:'涟',   fx:'mirror',txt:'青 × 彡　水纹散开，余劲波及旁人'},
  /* 黄 · 爆：燃、炸、沸、崩 */
  {se:'huang',rad:'huo',  name:'燎',   fx:'firetrail',txt:'黄 × 火　每个爆点都留一团火'},
  {se:'huang',rad:'jin',  name:'爆锋', fx:'burn',  txt:'黄 × 金　锋尖炸开，命中点燃'},
  {se:'huang',rad:'shui', name:'沸',   fx:'slow',  txt:'黄 × 氵　沸水四溅，命中拖慢'},
  {se:'huang',rad:'mu',   name:'燃薪', fx:'ink',   txt:'黄 × 木　爆后生薪，回墨更快'},
  {se:'huang',rad:'shi',  name:'崩',   fx:'knock', txt:'黄 × 石　爆带碎石，击退更远'},
  {se:'huang',rad:'san',  name:'星火', fx:'mirror',txt:'黄 × 彡　火星四散，余劲波及旁人'},
  /* 墨 · 重：砸、焦、洇、刻 */
  {se:'mo',   rad:'shi',  name:'坠',   fx:'stun',  txt:'墨 × 石　砸倒在地，晕得更久'},
  {se:'mo',   rad:'huo',  name:'焦墨', fx:'burn',  txt:'墨 × 火　焦墨入纸，命中点燃'},
  {se:'mo',   rad:'shui', name:'洇',   fx:'slow',  txt:'墨 × 氵　墨洇开去，命中拖慢'},
  {se:'mo',   rad:'jin',  name:'刻',   fx:'stun',  txt:'墨 × 金　金石刻字，钉在原地'},
  {se:'mo',   rad:'mu',   name:'墨泉', fx:'ink',   txt:'墨 × 木　木涌墨泉，回墨更快'},
  {se:'mo',   rad:'san',  name:'残墨', fx:'mirror',txt:'墨 × 彡　残墨留形，多补一刀'}
];

/* ===== 色 × 部首 × 字：成套的「构筑名」 =====
   共鸣给了机制，这里再给一个名字：同一味色配不同的字，打法完全不同，
   配出来就该有自己的叫法。名字只是身份标识，不改数值——机制仍走 RESONANCE。 */
const BUILD_NAME={
  zhu :{sword:'朱·一笔封喉',  bow:'朱·穿针',   array:'朱·朱印阵', cannon:'朱·轰心',
        thunder:'朱·雷针', wind:'朱·裂风', hex:'朱·咒钉',
        claw:'朱·裂帛爪', fang:'朱·噬痕', horn:'朱·贯角'},
  qing:{sword:'青·沉锋',     bow:'青·湿箭',   array:'青·泥沼阵', cannon:'青·墨炮',
        thunder:'青·雷沼', wind:'青·滞风', hex:'青·瘟疫沼',
        claw:'青·缠爪', fang:'青·噬沼', horn:'青·钝角'},
  huang:{sword:'黄·爆锋',    bow:'黄·燃箭',   array:'黄·火阵', cannon:'黄·燎原',
        thunder:'黄·怒雷', wind:'黄·爆风', hex:'黄·焚咒',
        claw:'黄·爆爪', fang:'黄·撕咬爆燃', horn:'黄·撞火'},
  mo  :{sword:'墨·坠锋',     bow:'墨·沉箭',   array:'墨·碑阵', cannon:'墨·陨炮',
        thunder:'墨·闷雷', wind:'墨·压风', hex:'墨·墨咒',
        claw:'墨·砸爪', fang:'墨·坠咬', horn:'墨·崩山'}
};

/* 主动招式白名单：共鸣的轻量效果只认主动招式，DoT/余韵不算，
   避免高频 tick 反复触发刷屏与资源异常。 */
const ACTIVE_KINDS=['line','arc','wave','ring','claw','fang','horn','array','wind','fire','wall','mark','back','jin'];

/* 阵的四种形态：式决定它是「墙 / 兜 / 环 / 井」四种完全不同的东西 */
const ARRAY_SHAPE={
  line:{R:78,  dmgMul:1.35, life:2.6, name:'阵墙', mode:'wall', len:172},
  arc :{R:90,  dmgMul:1.00, life:2.9, name:'半月', mode:'scoop', pull:52},
  wave:{R:82,  dmgMul:0.85, life:3.0, name:'双环', mode:'rings', tick:0.34, slow:0.5},
  ring:{R:100, dmgMul:0.80, life:3.2, name:'圆阵', mode:'well',  pull:40}
};

/* ===== 职业本能：技能组的「被动那一半」 =====
   部首不再只是挂在武器上的词条，而是附在角色身上、按职业各自的方式自动出手：
   人（楷）＝盖印：隔一会朝最近的怪盖一枚方印，到点炸开；
   鬼（篆）＝游魂：一分为二飘向两只怪，各自落一个卦点；
   兽（甲骨）＝骨刺：贴身有怪就自动扑上去咬一口。
   这三套都不吃按键、也不吃四式——四式只管主动那一半，被动让每局就算不点普攻也有事发生。 */
const INSTINCT_GAP={ren:2.6, gui:2.1, shou:1.5};

/* ===== 爪 · 爪痕叠印 =====
   不瞬移了。人站在原地挥爪，沿轨迹划出爪痕留在场上。
   四种「式」划出四种爪痕排列：直线三道平行痕、弧线交叉痕、波状折痕、环形围痕。
   同一只怪被多道爪痕扫到会「叠痕」，叠到 3 道触发裂帛——爆一圈并额外掉血。
   想打爆发就贴着怪反复抓，把痕叠上去，而不是靠瞬移躲来躲去。
   叠满几层由 BEAST.tear.max 决定（在下面兽的配置里）。 */

/* 射程：这里是唯一来源，式攻击和手绘都读它（ZI 里的 range 字段已不参与计算）
   p＝点一下，b＝蓄满。数值是屏宽的倍数 */
const REACH={
  /* 方向能自己拖了以后，「戳」的唯一优势就只剩长度——所以近战整体放长一档，
     拉开和挥砍的差距：够得着，才值得站着戳 */
  sword:{p:0.24,b:0.40},
  cannon:{p:0.40,b:0.60},
  bow:  {p:0.36,b:0.56},
  array:{p:0.30,b:0.50},
  thunder:{p:0.30,b:0.52},
  wind: {p:0.34,b:0.56},
  hex:  {p:0.32,b:0.54},
  /* 兽这三把是短手，距离最难掐。
     claw 尤其要短：它是「贴脸划」，够得太远就变成隔着半个屏抓人，
     既不像爪，也让另外两把（牙/角）失去「推进」的意义。
     爪最短、牙中、角略长——长度本身就是三把字的分工。 */
  claw: {p:0.20,b:0.28},
  fang: {p:0.30,b:0.46},
  horn: {p:0.30,b:0.46}
};

/* 临时对照开关：?sw=0.14,0.30 / ?bw=0.36,0.56 把射程改回旧值，用来比较前后差异 */
(function(){
  const a=/[?&]sw=([\d.]+),([\d.]+)/.exec(location.search);
  if(a){ REACH.sword.p=parseFloat(a[1]); REACH.sword.b=parseFloat(a[2]); }
  const b=/[?&]bw=([\d.]+),([\d.]+)/.exec(location.search);
  if(b){ REACH.bow.p=parseFloat(b[1]); REACH.bow.b=parseFloat(b[2]); }
})();

/* ================= 补充配置：调色 / 大招墨耗 / 场域 / 评级 / 菜单 ================= */
const PAPER='#f4f1e9', INK='#141412', SEAL='#b23a2f', MID='#605c55', HOT='#8c3329';
const BONE='#b8b2a6', WASH='#8c877c', INK_LIGHT='#3b3833';

const DEV_UNLOCK=false;

const BASE_HP=100;

const CLAW_NOTE={line:'一线割穿 · 落到线尾',arc:'绕到侧面 · 伤害最高',wave:'三段连跳 · 越跳越重',ring:'原地转圈 · 四面都抓'};

const ZONE_DEF={
  sword :{tag:'留一道剑痕走廊', life:5.4,tick:0.30,pow:0.43},
  bow   :{tag:'一片圆里持续落箭',life:5.0,tick:0.42,pow:0.30},
  array :{tag:'围成一口井往里拉',life:5.6,tick:0.40,pow:0.56},
  /* far：没有锁定目标时，炮弹先朝前方这么远的地方试射 */
  cannon:{tag:'架炮台自动索敌',  life:5.2,tick:0.80,pow:0,far:84}
};

const ULT_COST=65, ULT_CD=6.0;

const GRADE_JADE={S:45,A:25,B:10,C:0};

const MENU_PAGES=[
  {key:'stage', name:'关 卡'},
  {key:'se',    name:'色'},
  {key:'rogue', name:'肉 鸽'},
  {key:'intro', name:'介 绍'}
];
const JOB_HEX={ren:'#b23a2f', gui:'#6b665f', shou:'#4a463f'};


/* ================= 平衡数值：以后要调的数值都放这里 =================
   共鸣 / 合体 / 墨收支 / 部首强度钳制 / 招式基准 / 大招收口。
   index.html 只写逻辑，不再出现这些数字的裸字面量。 */
const BALANCE={
  knock:{min:0.3},
  resonance:{
    burn:0.7, slow:0.9, ink:1.0,
    healPct:0.008, healMin:1,
    mirrorGate:0.4, mirrorMul:0.4,
    knockDist:22, knockStun:0.22,
    popGate:1.1, floatLife:0.85
  },
  /* 鬼的收支：掉血只在「场上有活怪」时才结算（奖励界面与波间空档不扣），
     速度也降了一档；杀敌回血提上来，于是「越杀越稳」才成立。
     drain 是每格部首每秒的掉血量，挂在 JOB.gui.drain。 */
  ink:{
    hitBase:1.0, hitMuBase:1.6, hitMuScale:4.0,
    kill:5, guiKillHealPct:0.045, guiKillHealMin:2
  },
  rad:{scaleMin:0.68, scaleMax:1.45, mulMin:0.5, mulMax:2.0},
  array:{dmg:26},
  mine:{dmg:16},
  /* 大招倍率：都以「一次普攻的基准伤害」为单位，量出来再定，
     目标是十把字的大招打在同一只怪身上都落在 100 上下。
     zonePow 在 ZONE_DEF.pow 里；这里放其余三套引擎的倍率。 */
  ult:{
    inkPad:4,
    pounce:{claw:2.2, fang:4.05, horn:4.05},   // 兽：扑击/顶撞那一下
    flurry:{base:1.15, step:0.37},             // 爪：四段十二道爪痕
    mine:{thunder:1.6, wind:0.56, hex:2.27}    // 鬼：卦点阵每点的基础倍率
  },
  slot:{
    top:{boomR:76, boomMul:0.45, shiRange:112, shiKnock:58, shiStun:0.45,
         guard:0.9, ink:14, haste:1.2, fireR:58, fireLife:1.9},
    end:{boomR:64, boomMul:0.62, range:98, shiKnock:66, shiStun:0.50,
         burn:1.4, slow:1.3, jinMul:0.55, ink:12, sanStep:22, sanMul:0.65},
    tail:{life:2.6, fireLifeMul:1.6, radius:58, fireRMul:1.35, waterRMul:1.15, dmgMul:0.28},
    along:{step:30, waterR:40, waterGrow:0.12, swampMul:1.55,
           life:2.4, fireR:34, otherR:30, dmgMul:0.11}
  },
  instinct:{
    boomR:50, shiBoomR:58, hitR:54, shiHitR:64,
    burn:1.4, slow:1.5, ink:8, shiKnock:30, shiStun:0.3, sanMul:0.5
  },
  hit:{
    fengStun:0.50, heavyStun:0.42, zhuiStun:0.72, burn:1.1,
    chainWindow:1.6, shakeWave:3.2, shakeHit:5.5,
    hsCd:0.07, hitstop:0.045, killHitstop:0.11
  },
  input:{swLong:0.55, swMoveCancel:20}
};

/* ================= 技能组：每把字两招 =================
   技能键短按＝招一，长按蓄力＝招二；耗墨与效果各自独立。
   普攻独立于技能，低伤但回墨，是技能的资源循环底座。
   act 是引擎里的分发标签，参数都在这里调，index.html 只按标签执行。 */
const SKILL={
  /* —— 人 · 器：按轨迹发射，技能把式写成不同的招 —— */
  /* 名字必须说清「这一招到底做了什么」。
     以前 s1 叫「剑式」——同义反复，看完还是不知道会打出什么；
     s2 叫「蓄剑」——那只是操作方式（长按），不是效果。
     现在按实际行为起名：s1 跟着当前式走一道，s2 在它上面再叠一层。 */
  sword :{s1:{name:'随锋', act:'swordByShi', cost:12, mul:2.50, note:'跟着当前式走一道：波式一道波、环式一圈'},
          s2:{name:'叠锋', act:'swordByShiBig', cost:24, mul:1.45, note:'更大的一道；环式再叠一圈大环'}},
  /* 弓 s2 是「五支箭张开一片扇」，不是网；名字跟着改 */
  bow   :{s1:{name:'连珠',   act:'volley', cost:14, count:3, mul:0.54, note:'一次三箭，成一个小扇面'},
          s2:{name:'扇羽',   act:'net',    cost:28, mul:0.90, note:'五箭张开一大片扇，铺满前方'}},
  /* 阵 s2 是「同一座阵放大」，不是三座；「三才」会让人以为立了三座 */
  array :{s1:{name:'立界',   act:'zone',   cost:16, mul:1.00, note:'落点立一座持续伤阵'},
          s2:{name:'重界',   act:'zoneBig', cost:30, mul:0.90, note:'同一座阵放大，范围更广、伤更高'}},
  /* 炮的弹道由式决定（直/抛/蛇/环），所以 s1 不能叫「直射」 */
  cannon:{s1:{name:'发炮',   act:'cannon', cost:16, mul:1.0, note:'按当前式打一发：直射 / 高抛 / 蛇形 / 环射'},
          s2:{name:'重炮',   act:'cannonBig', cost:32, mul:1.3, note:'同一式打得更重：更大或更多发'}},
  /* —— 鬼 · 象：三招三套打法，名字也各说各的动作 —— */
  /* 雷：只打一个点，再从那个点跳到下一只怪。名字要说「链」。 */
  thunder:{s1:{name:'雷链',  act:'strike', cost:14, mul:1.62, note:'劈中一个点，再跳到旁边的怪，一段比一段弱'},
          s2:{name:'雷网',   act:'strikeBig', cost:30, mul:2.66, note:'跳得更多更远，把一片全串起来'}},
  /* 风：留一团会吸人的风场，持续掉血。名字要说「吸」与「留」。 */
  wind  :{s1:{name:'聚风',  act:'gust',   cost:12, mul:1.30, note:'在准星留一团风，把怪往里吸并持续割伤'},
          s2:{name:'风牢',  act:'vortex', cost:26, mul:1.95, note:'一次留下三团风，把一片扣在里面'}},
  /* 咒：只挂不炸，死了往旁边传。名字要说「挂」与「传」。 */
  hex   :{s1:{name:'下咒',  act:'hex',    cost:14, mul:0.89, note:'给最近的一只挂咒，持续掉血；它死了咒跳到旁边两只'},
          s2:{name:'群咒',  act:'hexBig', cost:30, mul:1.35, note:'准星一圈里全部挂上，死了各传三只'}},
  /* —— 兽 · 体：技能含位移与范围，范围形状由式决定 —— */
  claw  :{s1:{name:'扑爪',  act:'clawDash',  cost:12, mul:0.78, note:'向前扑一段，撕开沿途（位移）'},
          s2:{name:'裂帛',  act:'clawBurst', cost:26, mul:1.05, note:'原地多段爪痕，纯输出'}},
  fang  :{s1:{name:'噬咬',  act:'bite',      cost:12, mul:2.50, note:'原地咬一口并回血'},
          s2:{name:'钩魂',   act:'pull',      cost:28, mul:2.06, note:'把前方敌人拽到面前再咬（拉怪）'}},
  horn  :{s1:{name:'顶撞',  act:'horn',      cost:14, mul:2.50, note:'原地扇形顶飞，不位移'},
          s2:{name:'崩山',   act:'gather',    cost:30, mul:3.50, note:'把四周敌人吸到一处并眩晕（控制）'}}
};

/* 普攻：低伤、快、命中回墨——技能的资源底座 */
const BASIC_ATK={mul:0.55, cd:0.30, inkOnHit:1.6};

/* ================= 兽 · 贴身压制 =================
   兽不是「血厚的近战」，是「越打越勇的野兽」：
   · 三段连击——普攻不再是无脑连点，第三段是「裂帛」重击
   · 兽性实时生效——不是攒满才有用，0→100 一路加伤加攻速，挨打掉一截
   · 撞墙撞怪——顶飞的敌人撞到墙角或别的怪会二次受伤，玩家会主动去找墙
   · 残血更凶——血越少打得越狠，鼓励残血反打
   想调兽的手感只改这张表。 */
const BEAST={
  combo:{
    window:0.85,                        // 连段窗口：这么久没再出手就断回第一段
    steps:[
      {mul:0.96, len:0.86, radius:26, hitstop:0.020, shake:3,  label:''},
      {mul:1.00, len:1.00, radius:28, hitstop:0.032, shake:4,  label:''},
      /* 第三段只有「角」把人顶飞——爪和牙是咬住不放，推远了反而打不着，
         自己把自己 DPS 打没。knockZi 就是这条界线。 */
      {mul:1.30, len:1.20, radius:34, hitstop:0.075, shake:8, label:'裂帛',
       knock:64, knockZi:['horn'], stun:0.24, tear:2}
    ]
  },
  fury:{
    dmgPer:0.30,                        // 兽性 0→100，伤害线性 +30%
    hastePer:0.22,                      // 攻速线性 +22%
    gainHit:7,                          // 每次近战命中攒
    gainBasic:9,                        // 普攻命中额外补（普攻是攒兽性的主力）
    gainTear:6,                         // 触发一次裂帛额外攒
    /* 挨打只扣一小截：贴脸可以，白挨不行——但别让新手被一巴掌打回原形。
       真正的衰减出口是「长时间不命中」（见 update 里的 2.2 秒规则）。 */
    loseOnHurt:6,
    onDmg:1.15, onHaste:1.10, dur:6.0   // 狂兽期间的额外加成与时长
  },
  lowHp:{below:0.30, dmg:0.25},         // 血低于 30% 时伤害再 +25%
  slam:{
    min:46,                             // 被推的距离超过这个才算「撞」
    wall :{dmg:0.85, stun:0.55, shake:12},
    enemy:{dmg:0.60, radius:74, stun:0.40, shake:9}
  },
  tear:{max:3, mul:1.5, stackMul:0.5}   // 撕裂：叠满三层爆一次；stackMul=叠层那一下按触发伤害的几成算
};

/* ================= 兽 · 一步走多远 =================
   兽的「式」不是弹道，是**身体真的要走的路线**，所以它同时决定两件事：
   打得到哪（判定沿路扫）和站到哪（人真的挪过去）。这两个都由路径形状直接决定，
   于是「路径总长」必须是一个受控的量——以前没有这个约束：
     · 环式的路径是一条 4.19R 的圈，牙蓄力时 R=579，一圈就是 2426px，
       0.24 秒走完＝每秒一万像素，人不是在走，是在闪屏；
     · 波式的 ax 在一段里是常数、只在段边界跳变，等于「原地左右挪两下，
       然后瞬间往前瞬移 0.33R」，看起来就是不受控地乱窜。
   现在每一种式都在归一化坐标里造形，再整体缩放，使**路径总长恰好 = R × len**。
   于是：换式只改「怎么走」，不改「走多远」；蓄力只按 REACH 的 b/p 放大一倍档。
   lat 是侧向最大偏移（占 R 的比例）——它才是「好不好控制」的真正开关，
   给太大，人就会被甩到视野外；给太小，四个式又长得一模一样。 */
const BEAST_PATH={
  len:{line:1.00, arc:1.10, wave:1.42, ring:1.55},   // 路径总长（R 的倍数）
  lat:{line:0,    arc:0.30, wave:0.24, ring:0.50},   // 侧向最大偏移（R 的倍数）
  /* 位移时长：直线最短最急，绕圈要给人看清「绕过去了」的时间 */
  dur:{line:0.18, arc:0.20, wave:0.22, ring:0.24},
  durBig:{line:0.22, arc:0.24, wave:0.26, ring:0.28}
};

/* ================= 伤害基线（全表重算的唯一出处） =================
   一次普攻打出的伤害就是这张表的 basic，已经含了「这把字本身偏强还是偏弱」。
   技能伤害 = basic × 该招自己的 mul（SKILL 表里）；大招另算。
   想整体调强弱只改这里，不要在逻辑里再乘系数。 */
const DMG_TUNE={
  /* 人 · 器：中远距离，普攻稳、技能吃位置 */
  sword :{basic:18},
  bow   :{basic:13},
  array :{basic:18},
  cannon:{basic:18},
  /* 鬼 · 象：普攻只做单体点杀，刻意压低，靠技能与回墨吃饭 */
  thunder:{basic:11},
  wind  :{basic:10},
  hex   :{basic:11},
  /* 兽 · 体：短手贴身。普攻有三段连击，第三段 1.30 倍，
     平均下来约 1.09 倍，所以这里的 basic 要比技能字低一档，
     不然「连满一套」会变成白送输出。
     爪是主输出，再低一档——它的强来自「叠痕裂帛」的爆发，不是每一下都疼。 */
  claw  :{basic:8.6},
  fang  :{basic:12},
  horn  :{basic:13.5}
};
/* 普攻冷却：和 basic 一起决定每秒伤害，所以逐字给，不按模式套 */
const BASIC_CD={
  sword:0.34, bow:0.26, array:0.36, cannon:0.36,
  thunder:0.34, wind:0.34, hex:0.36,
  claw:0.26, fang:0.30, horn:0.30
};
/* 炮弹：普攻与技能走同一套引爆结算，只是倍率不同 */
const CANNON_DMG={basic:1.0, s1:2.5, s2:3.5, ult:1.11};
/* 技能耗墨倍率：调这个就能整体改技能耗墨，不用逐条改 SKILL */
const SKILL_COST_MUL=1.5;

/* 雷劈的演出参数：闪电活多久、多粗、白闪多亮。
   单独抽出来，是因为「像不像雷」全靠这几个数——改手感不必翻渲染代码。 */
const BOLT_FX={
  life:0.46,        // 闪电存在时长（秒）。太短看不见，太长糊住画面
  core:2.6,         // 白芯线宽
  ink:6.4,          // 墨描边线宽
  glow:9,           // 色晕线宽
  halo:22,          // 最外层淡晕线宽
  flash:0.30,       // 落雷瞬间的全屏白闪强度
  shake:7,          // 每道雷的震屏
  forks:3           // 主雷上的分叉数
};

/* ================= 地形（山石） =================
   以前山石只是背景上的一道皴，人能直接穿过去——「地形」是假的：
   看着像山，走进去什么都不挡。现在每关真生成一组圆形山石，
   挡玩家也挡怪，绕开出生点，石与石之间留一条走得过去的缝。
   想让场地更空就减 count、想更挤就加 count。 */
const TERRAIN={
  count:{min:6,max:9},   // 每关山石数量
  r:{min:40,max:86},     // 半径
  margin:120,            // 离纸边至少这么远（贴着界栏会挡住出入口）
  safeSpawn:210,         // 出生点周围净空，开局不会被石头卡住
  gap:34,                // 石与石之间的最小缝（两个半径之外再留这么多）
  soft:12,               // 碰撞外扩：人贴上去有一点「厚」，不会嵌进石头里
  tries:160              // 摆放尝试次数上限（摆不下就少放几块）
};

/* 技能键：短按＝招一，长按蓄满＝招二 */
const SKILL_KEY={holdAt:0.42, r:34, blades:{inner:{n:8, gap:10}, outer:{n:8, gap:26}},
  /* 蓄满＝二段。以前「蓄满」的全部表现，就是按钮外圈那圈朱砂刚好绕满——
     可手指就按在按钮上，那一圈正好被手挡住；屏幕中央只有身上一圈越来越亮的
     淡光，分不出「还在蓄」和「已经满了」，于是常常蓄过头或者提前松手。
     现在给一次不可能错过的「啪」：脚下荡开一圈朱砂、两声上行清音、
     一句浮字、一下短震。和短按招一那记「唰」在听感上彻底分开。 */
  tier2:{flash:0.16, shake:6, buzz:22, ringLife:0.38, ringMax:110, text:'二段'},
  /* 蓄力进度音：越接近满档音越高，等于给耳朵一条进度条 */
  tick:{gap:0.085, from:0.20}};

/* 人：四式缩成直/环两式 */
const SHI_REN=['wave','ring'];

/* 炮的弹道形态：轨迹决定炮弹怎么飞、自已有何反馈 */
const CANNON_TRAJ={
  line:{mode:'direct',  arc:0,   waves:1, self:'recoil',  note:'直射 · 后坐推自己'},
  arc :{mode:'lob',     arc:90,  waves:1, self:'none',    note:'抛物线 · 高抛砸落点'},
  wave:{mode:'serpent', arc:0,   waves:3, self:'sidestep',note:'蛇形弹 · 自身侧移'},
  ring:{mode:'orbit',   arc:0,   waves:4, self:'guard',   note:'环绕散射 · 自身护体'}
};

/* ================= 大招几何：判定和预告共用这一份 =================
   以前这里是一张手写的「一圈半径」，跟 index.html 里真正算伤害的数值各写各的，
   于是「看到的圈」和「真打到的地」对不上：
     · 剑  判定是 320×68 的走廊，预告却画成半径 410 的扇；
     · 弓  箭雨只撒 130，预告画成 292 的圆，圆心还在脚下（实际落点在身前 230）；
     · 爪  判定是身前 348 长、±20 宽的窄带，预告画成一个圆；
     · 牙/角 冲 420/280 并沿路扫掠 120 宽，预告只画到近前一小段；
     · 雷/咒 是沿朝向斜插的点阵，预告却是一个大扇。
   现在这里只写「判定用的几何」，伤害结算（makeZone / makeMines /
   startClawFlurry / startPounce）和地面预告（drawUltRangeTell）都从它算，
   要调范围只改这一张表。

   shape 决定预告怎么画，也说明这招是什么形状：
     corridor 走廊    spot 落点圆    ring 自身圆    turret 炮台
     nodes    点阵    capsule 冲撞带（带末段爆圈）
   reachW / reachKey：爪的长度跟着 REACH 走，字变长变短它一起变。 */
const ULT_GEO={
  /* 走廊＝「一条线段 + 半径 halfW」的扫掠。sweepPts 判的是点到线段的距离，
     所以两头各带一个半圆，长度其实是 reach+2×halfW。预告也照这个形状画，
     以前从脚下起画（少一个起点半圆），背后贴着的人会白挨一下。 */
  sword :{shape:'corridor', reach:320, halfW:34},
  /* 弓：r 是「画在地上的圈」，也是「真会掉血的圈」。
     每支箭落地炸开 burst，所以箭头只许落在 land 以内——
     land + burst = 96 = r(88) + 怪物半个身子(8)，
     于是圈里每一个点都一定在某支箭的爆炸范围里：圈里必中、圈外必不中。
     以前箭撒满 r、箭尾再炸出去 38px：圈外一圈人误伤，圈里靠边的格子反而没箭头。
     半径和箭数是绑死的：每 0.42 秒 3 支、共 5 秒 ≈ 36 支，铺满 land 刚好；
     要把圈画大，得同时加 updateZones 里每 tick 的支数（perTick）。 */
  bow   :{shape:'spot',     at:230, r:88, land:52, burst:38, pad:0, perTick:5},
  array :{shape:'ring',     r:175},
  cannon:{shape:'turret',   r:26,  at:285},          // at＝没有锁定目标时陨弹落点
  /* 鬼的点阵有两个半径，必须分开写：
     r    = 真正会掉血的范围（雷是落雷的 62，风是风眼的 1.6 倍，咒是符圈）
     core = 踩上去才算「中」的那一圈（雷要踩到 56 才引雷）
     以前只写一个 56/86/58，画出来的圈比真打到的范围小一大截。 */
  thunder:{shape:'nodes', n:7, spread:0.30, d0:110, step:92, alt:46,  r:62,  core:56, chain:170},
  /* 风眼有两个圈，也要分开写：
     r     = 每 0.4 秒掉一次血的范围（画在地上、也是真正结算的那个）
     pull  = 往眼心吸的范围，比 r 略大——只吸人、不掉血，所以不画进预告
     core  = 站在里面才算「踩中风眼」的那一圈 */
  wind  :{shape:'nodes', n:4, spread:0.30, d0:110, step:0,  alt:110, r:138, core:86, chain:0, pull:155},
  hex   :{shape:'nodes', n:5, spread:0.30, d0:110, step:92, alt:46,  r:58,  core:58, chain:0},
  /* 爪：走廊之外，末段还有一下裂帛，落在 7/8 处——以前预告只画到走廊，
     末段那一大片完全没提示。endBoom 是「真掉血」的半径，
     endPull 是更大的聚怪圈（只叠痕、不当场掉血），所以预告画 endBoom。 */
  claw  :{shape:'corridor', reachKey:'claw', reachMul:1.15, reachMin:150, halfW:32,
          endAt:0.875, endBoom:110, endPull:150},
  fang  :{shape:'capsule', reach:420, halfW:120, endBoom:120},
  horn  :{shape:'capsule', reach:280, halfW:120, endBoom:190}
};

/* 部首范围圈：四槽触发时在地面画出的实际作用范围 */
const RAD_RANGE={top:76, left:40, right:98, bottom:58};

/* 每把字的专属主色：菜单字卡用，让十把字一眼分得开 */
const ZI_HEX={
  sword:'#b23a2f', bow:'#3e7a72', array:'#6b5b8a', cannon:'#b8903c',
  thunder:'#c8a227', wind:'#5a9b93', hex:'#7a4b8c',
  claw:'#8c4a3a', fang:'#6d7b46', horn:'#4a5a6b'
};

/* ================= 鬼 · 三招三套打法 =================
   以前雷/风/咒共用同一条流水线：沿轨迹布一串点、每点各炸一圈，
   三把字的区别只剩「点几个、圈多大、附带什么小效果」——
   玩起来是同一招换了个颜色，这也是「同质化」的根源。
   现在三把字改成三种完全不同的动作，连「怎么瞄准」都不一样：

     雷 · 连锁 —— 打**一个**点，然后从那个点跳到下一只怪身上。
                  第一下最重，后面一段比一段弱。它奖励的是「怪扎堆」。
                  准星预览会把整条链画出来，跳给谁一目了然。

     风 · 风场 —— 不炸。留一团会吸人的旋涡，站在里面就持续掉血、被往里拽。
                  它奖励的是「把怪拖进同一个地方」，和雷正好互补。

     咒 · 传染 —— 也不炸。只挂不伤，挂上就一直掉血；带着咒的怪一死，
                  咒会跳到它旁边的同伴身上。它奖励的是「等它自己传开」。

   式仍然有意义：直线式＝朝外打（准星那一点），环式＝以自己为心（护身）。
   mul 是相对本字普攻的倍率，逐招给，因为三招的「总伤害」结构完全不同：
   雷是一次性、风是持续、咒是延迟且可能翻倍。 */
const GUI_SKILL={
  /* 雷：range 是准星最远距离，first 是第一下的半径，
     jumps 是最多跳几次，jumpR 是一次跳跃能勾到的距离，decay 是每跳的衰减 */
  thunder:{
    s1:{range:0.42, first:62, jumps:4, jumpR:215, decay:0.86, r:56, stun:0.20, mul:1.05},
    s2:{range:0.50, first:72, jumps:7, jumpR:280, decay:0.90, r:64, stun:0.34, mul:1.00}
  },
  /* 风：n 是几团，r 是吸+掉血的半径，tick 是掉血间隔，
     tickMul 是每一跳占本招伤害的几成，pull 是每秒往里拽多少像素 */
  wind:{
    s1:{range:0.34, n:1, r:98,  life:2.4, tick:0.36, tickMul:0.34, pull:130, mul:1.15},
    s2:{range:0.40, n:3, r:86,  life:3.0, tick:0.30, tickMul:0.30, pull:175, mul:1.05, fan:0.46}
  },
  /* 咒：n 是挂几只（0＝不限，取圈内全部），r 是圈（s1 用 range 取最近一只），
     dur 是持续时间，dotMul 是每 0.4 秒掉多少，spread 是死了之后传几只 */
  hex:{
    s1:{range:0.44, n:1, r:0,   dur:7.0, dotMul:0.24, spread:2, spreadR:230, mul:1.00},
    s2:{range:0.36, n:6, r:132, dur:9.0, dotMul:0.26, spread:3, spreadR:280, mul:0.92}
  }
};

/* 剑技能跟式变：波式两档（大波范围收窄），环式两档（蓄满小环＋大环） */
const SWORD_BY_SHI={
  wave:{s1:{span:0.30, amp:0.24, cycles:2, radius:20, mul:1.0},
        s2:{span:0.38, amp:0.30, cycles:3, radius:24, mul:1.25}},
  ring:{s1:{r:0.08, radius:26, mul:1.0},
        s2:{r:0.13, radius:30, mul:1.1, inner:0.06}}
};

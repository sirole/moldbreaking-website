import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Play,
  Package,
  MessageCircle,
  BarChart3,
  ShieldCheck,
  Store,
  ShoppingBag,
  Truck,
  Monitor,
  Globe2,
} from 'lucide-react';
import { FloatingRing, DecoLine } from '../components/GeometricShapes';
import { useLang, pick } from '../i18n';
import { pages } from '../i18n/pages';

const Business = () => {
  const { lang } = useLang();
  const b = pages.business;
  const marketStats = [
    {
      value: pick({ ja: '4,950万', en: '49.5M', zh: '4,950 万', ko: '4,950만' }, lang),
      label: pick({ ja: '国内TikTokの月間アクティブユーザー', en: 'Monthly active TikTok users in Japan', zh: '日本国内 TikTok 月活跃用户', ko: '일본 내 TikTok 월간 활성 사용자' }, lang),
      note: pick({ ja: '2026年5月末時点（2025年11月公表は4,200万超）', en: 'As of end of May 2026 (over 42M announced in Nov 2025)', zh: '截至 2026 年 5 月末（2025 年 11 月公布为 4,200 万以上）', ko: '2026년 5월 말 시점(2025년 11월 공표는 4,200만 초과)' }, lang),
    },
    {
      value: pick({ ja: '30倍以上', en: '30x+', zh: '30 倍以上', ko: '30배 이상' }, lang),
      label: pick({ ja: '国内TikTok Shopの利用者数', en: 'TikTok Shop users in Japan', zh: '日本国内 TikTok Shop 用户规模', ko: '일본 내 TikTok Shop 이용자 수' }, lang),
      note: pick({ ja: '2026年6月と提供開始直後の2025年7月を比較', en: 'Comparing June 2026 with July 2025, right after launch', zh: '对比 2026 年 6 月与服务上线之初的 2025 年 7 月', ko: '2026년 6월과 서비스 시작 직후인 2025년 7월 비교' }, lang),
    },
    {
      value: pick({ ja: '5,000億円', en: '¥500B', zh: '5,000 亿日元', ko: '5,000억 엔' }, lang),
      label: pick({ ja: '国内TikTok Shopの取引額 2027年見込み', en: 'Projected TikTok Shop Japan transaction value for 2027', zh: '日本国内 TikTok Shop 交易额 2027 年预期', ko: '일본 내 TikTok Shop 거래액 2027년 전망' }, lang),
      note: pick({ ja: 'テレビショッピングの市場規模サイズまで成長', en: 'Growing to the size of the TV shopping market', zh: '增长至电视购物市场规模量级', ko: 'TV 쇼핑 시장 규모까지 성장' }, lang),
    },
    {
      value: pick({ ja: '約60%', en: '~60%', zh: '约 60%', ko: '약 60%' }, lang),
      label: pick({ ja: 'コンテンツ経由GMVに占めるLIVE配信経由', en: 'Share of content-driven GMV from LIVE broadcasts', zh: '内容导流 GMV 中来自直播的比例', ko: '콘텐츠 경유 GMV 중 LIVE 방송 경유 비중' }, lang),
      note: pick({ ja: 'TikTok Shop Japanのコンテンツ経由GMVのうち', en: 'Of TikTok Shop Japan’s content-driven GMV', zh: '占 TikTok Shop Japan 内容导流 GMV 的比例', ko: 'TikTok Shop Japan의 콘텐츠 경유 GMV 중' }, lang),
    },
  ];

  const pillars = [
    {
      num: '01',
      en: 'COMMERCE SUPPORT',
      title: pick({ ja: '国内コマース支援', en: 'Commerce Support in Japan', zh: '日本国内商业支持', ko: '일본 커머스 지원' }, lang),
      subtitle: pick({ ja: 'ブランド・配信者向け販売支援', en: 'Sales support for brands and streamers', zh: '面向品牌与主播的销售支持', ko: '브랜드·방송자 대상 판매 지원' }, lang),
      desc: pick({ ja: 'ブランドごとに商品・セット・価格・訴求を企画し、配信者を選び、ライブを運営。売れ方を分析して次の配信・商品へ反映します。運営報酬・成果報酬・販売手数料の3つを起点に、案件別の粗利で採算を管理します。', en: 'We plan products, sets, pricing, and appeals for each brand, select streamers, and run the live shows. Sales patterns are analyzed and fed back into the next broadcast and product. With operations fees, performance fees, and sales commissions as our base, we manage profitability per engagement.', zh: '为每个品牌企划商品、套装、价格与卖点，选择主播并运营直播。分析销售方式并反馈到下一场直播与商品。以运营报酬、成果报酬、销售佣金为起点，按案件管理毛利与收支。', ko: '브랜드별로 상품·세트·가격·어필을 기획하고, 방송자를 선정하며 라이브를 운영합니다. 팔리는 방식을 분석해 다음 방송·상품에 반영합니다. 운영 보수·성과 보수·판매 수수료 3가지를 기점으로 사걸별 원가로 수지를 관리합니다.' }, lang),
      image: '/imgs/business/livewall_live.jpg',
      points: [
        pick({ ja: '商品・セットの企画（価格・訴求設計）', en: 'Product & set planning (pricing, appeal design)', zh: '商品与套装企划（价格・卖点设计）', ko: '상품·세트 기획(가격·어필 설계)' }, lang),
        pick({ ja: '実演して販売（選定・配信運営）', en: 'Demo and sell (casting & broadcast ops)', zh: '实景演示销售（选角・直播运营）', ko: '시연 판매(선정·방송 운영)' }, lang),
        pick({ ja: '売れ方の分析と改善ループ', en: 'Sales-pattern analysis and improvement loop', zh: '销售方式分析与改善循环', ko: '팔리는 방식 분석과 개선 루프' }, lang),
      ],
      internalLinks: [
        { label: pick({ ja: 'ブランド向け支援', en: 'Brand Support', zh: '品牌支持', ko: '브랜드 지원' }, lang), to: '/brands' },
        { label: pick({ ja: 'クリエイター', en: 'Creators', zh: '创作者', ko: '크리에이터' }, lang), to: '/creators' },
      ],
      icon: Monitor,
    },
    {
      num: '02',
      en: 'OWN & COLLAB BRANDS',
      title: pick({ ja: '自社・コラボ商品', en: 'Own & Collab Brands', zh: '自有・联名商品', ko: '자사·콜라보 상품' }, lang),
      subtitle: pick({ ja: 'TOMACHO（トマチョ）を起点に', en: 'Starting with TOMACHO', zh: '以 TOMACHO（トマチョ）为起点', ko: 'TOMACHO(토마초)를 기점으로' }, lang),
      desc: pick({ ja: 'ライブで得た購買の知見を自社商品の企画に生かす。自社商品「TOMACHO」で販売手法を検証し、オンラインECとオフライン店頭の両方へ展開します。単品販売を軸に売上を拡大します。', en: 'Purchasing insights from live inform our own product planning. We validate sales tactics with our own product TOMACHO, expanding to both online EC and offline retail. Revenue scales around single-item sales.', zh: '将直播中获得的购买洞察应用于自有商品企划。以自有商品「TOMACHO」验证销售手法，同时拓展线上 EC 与线下店头。以单品销售为轴扩大营收。', ko: '라이브에서 얻은 구매 인사이트를 자사 상품 기획에 활용합니다. 자사 상품 \'TOMACHO\'로 판매 방식을 검증하며, 온라인 EC와 오프라인 매장 양쪽으로 확장합니다. 단품 판매를 축으로 매출을 확대합니다.' }, lang),
      image: '/imgs/business/tomacho_cover.jpg',
      points: [
        pick({ ja: '長野県産トマト100%・特許取得の発酵技術', en: '100% Nagano tomatoes, patented fermentation', zh: '长野县产番茄 100%・专利发酵技术', ko: '나가노산 토마토 100%·특허 발효 기술' }, lang),
        pick({ ja: 'TikTok LIVEで売れる提案を検証', en: 'Testing sellable proposals on TikTok LIVE', zh: '在 TikTok LIVE 验证可销售的提案', ko: 'TikTok LIVE에서 팔리는 제안 검증' }, lang),
        pick({ ja: 'モール・自社EC・店頭で販路を拡張', en: 'Expanding channels across malls, own EC, retail', zh: '在商城・自有 EC・店头扩展销路', ko: '몰·자사 EC·매장으로 판로 확장' }, lang),
      ],
      externalLinks: [
        { label: pick({ ja: 'TOMACHO 公式サイト', en: 'TOMACHO Official Site', zh: 'TOMACHO 官网', ko: 'TOMACHO 공식 사이트' }, lang), href: 'https://tomacho.jp/' },
      ],
      icon: Package,
    },
    {
      num: '03',
      en: 'UQIYO / muniCARE',
      title: pick({ ja: '購入後の継続支援', en: 'Post-Purchase Continuity', zh: '购后持续支持', ko: '구매 후 지속 지원' }, lang),
      subtitle: pick({ ja: '暮らしのAIパートナー UQIYO', en: 'UQIYO — AI partner for everyday life', zh: '生活 AI 伙伴 UQIYO', ko: '일상의 AI 파트너 UQIYO' }, lang),
      desc: pick({ ja: 'UQIYOの初期対象は、日々の体重管理を続けたいSPRX購入者。SPRXの顧客層で継続利用を検証し、2027年春のYUGARI発売を予定。定期便・有料サービスにより、継続率と顧客一人あたりの貢献利益を高めます。', en: 'UQIYO’s initial users are SPRX buyers who want to keep managing their weight daily. Continued usage is validated within the SPRX customer base, with YUGARI slated for spring 2027. Subscription deliveries and paid services raise retention and per-customer contribution margin.', zh: 'UQIYO 初期面向希望坚持日常体重管理的 SPRX 购买者。在 SPRX 客户群中验证持续使用，并计划于 2027 年春发售 YUGARI。通过定期配送与付费服务，提高续用率与单客贡献利润。', ko: 'UQIYO의 초기 대상은 매일 체중 관리를 지속하고 싶은 SPRX 구매자입니다. SPRX 고객층에서 지속 이용을 검증하고, 2027년 봄 YUGARI 출시를 예정합니다. 정기 배송·유료 서비스로 지속율과 고객 1인당 기여 이익을 높입니다.' }, lang),
      image: '/imgs/business/yugari_scale.jpg',
      points: [
        pick({ ja: '本人の同意を得た記録で本人へ案内', en: 'Guiding users with their own consented records', zh: '以经本人同意的记录向本人提供指引', ko: '본인 동의를 얻은 기록으로 본인 안내' }, lang),
        pick({ ja: 'YUGARI × muniCARE で体の記録を管理', en: 'Body records managed via YUGARI × muniCARE', zh: '通过 YUGARI × muniCARE 管理身体记录', ko: 'YUGARI × muniCARE로 몸의 기록 관리' }, lang),
        pick({ ja: '定期便・有料サービス（計画段階含む）', en: 'Subscription deliveries & paid services (incl. planned)', zh: '定期配送・付费服务（含计划阶段）', ko: '정기 배송·유료 서비스(계획 단계 포함)' }, lang),
      ],
      externalLinks: [
        { label: pick({ ja: 'UQIYO 公式サイト', en: 'UQIYO Official Site', zh: 'UQIYO 官网', ko: 'UQIYO 공식 사이트' }, lang), href: 'https://uqiyo.ai/' },
      ],
      icon: MessageCircle,
    },
    {
      num: '04',
      en: 'GLOBAL EXPANSION',
      title: pick({ ja: '海外事業', en: 'Global Expansion', zh: '海外事业', ko: '해외 사업' }, lang),
      subtitle: pick({ ja: '日本で磨いた勝ち筋を、世界へ', en: 'Taking the winning formula refined in Japan to the world', zh: '将在日本磨砺的制胜之道带向世界', ko: '일본에서 다듬은 승리 공식을 세계로' }, lang),
      desc: pick({ ja: '2027年の日本での検証を経て、2028年に国内加速・海外拡大、2029年に柱事業の成長を進め、2030年に海外事業100億円を目指します。', en: 'After validation in Japan in 2027, we accelerate domestically and expand overseas in 2028, grow our core businesses in 2029, and target ¥10B in overseas revenue by 2030.', zh: '经过 2027 年在日本的验证，2028 年国内加速・海外拓展，2029 年核心业务成长，2030 年海外事业目标 100 亿日元。', ko: '2027년 일본에서의 검증을 거쳐 2028년 국내 가속·해외 확대, 2029년 기둥 사업 성장을 진행하고, 2030년 해외 사업 100억 엔을 목표로 합니다.' }, lang),
      image: '/imgs/business/vision_meal.jpg',
      points: [
        pick({ ja: '海外市場の事業・収益源を展開', en: 'Building business and revenue streams in overseas markets', zh: '在海外市场拓展事业与收益来源', ko: '해외 시장의 사업·수익원 전개' }, lang),
        pick({ ja: '日本で検証した販売手法の横展開', en: 'Scaling sales tactics validated in Japan', zh: '横向推广在日本验证的销售手法', ko: '일본에서 검증한 판매 방식의 수평 확대' }, lang),
        pick({ ja: '2030年売上高の20%を構成', en: 'Comprising 20% of 2030 revenue', zh: '构成 2030 年营收的 20%', ko: '2030년 매출의 20% 구성' }, lang),
      ],
      internalLinks: [
        { label: 'VISION 2030', to: '/vision2030' },
      ],
      icon: Globe2,
    },
  ];

  const loopSteps = [
    { icon: Play, title: 'TikTok LIVE', sub: pick({ ja: '話題を生む起点', en: 'Where buzz begins', zh: '制造话题的起点', ko: '화제의 출발점' }, lang) },
    { icon: ShoppingBag, title: 'EC', sub: 'Amazon・楽天・Qoo10・公式EC' },
    { icon: Truck, title: 'LIVEWALL', sub: pick({ ja: '街を走る移動型メディア', en: 'Mobile media on the streets', zh: '穿梭于街头的移动媒体', ko: '거리를 누비는 이동형 미디어' }, lang) },
    { icon: Store, title: pick({ ja: '店頭・施設', en: 'Retail & Facilities', zh: '店头・设施', ko: '매장·시설' }, lang), sub: 'CS・コンビニ・GMS・薬局' },
  ];

  return (
    <main className="bg-dark min-h-screen pt-20">
      {/* Hero */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <FloatingRing className="w-96 h-96 border-brand-yellow/5 top-0 right-0" delay={0} />
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-brand-yellow/5 rounded-full blur-[150px]" />
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-brand-yellow/10 text-brand-yellow text-sm font-semibold mb-6 border border-brand-yellow/20">
              BUSINESS
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-ink leading-tight mb-6">
              {pick(b.title1, lang)}
              <br />
              <span className="text-gradient">{pick(b.title2, lang)}</span>{pick(b.title3, lang)}
            </h1>
            <p className="text-zinc-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-10">
              {pick(b.lead, lang)}
            </p>
          </motion.div>

          {/* SPX proof banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="rounded-3xl card-glass p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 max-w-4xl mx-auto"
          >
            <div className="flex items-center gap-5">
              <img
                src="/imgs/business/spx_live.jpg"
                alt="SPRX"
                className="w-20 h-20 rounded-2xl object-cover border border-black/10"
              />
              <div className="text-left">
                <p className="text-zinc-600 text-xs mb-1">{pick(b.caseLabel, lang)}</p>
                <p className="text-ink text-2xl sm:text-3xl font-extrabold">
                  GMV <span className="text-brand-yellow">{pick({ ja: '5,500万円', en: '¥55M', zh: '5,500 万日元', ko: '5,500만 엔' }, lang)}</span>
                </p>
              </div>
            </div>
            <div className="text-left text-zinc-600 text-sm max-w-sm">
              {pick(b.caseNote, lang)}
              <span className="text-ink block mt-1 font-semibold">{pick(b.caseMonthly, lang)}</span>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <DecoLine />
        </div>
      </section>

      {/* Market Environment */}
      <section className="section-padding bg-dark-light/40 border-y border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="text-brand-yellow text-sm font-semibold tracking-widest">MARKET</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-ink mt-2 mb-4">
              {pick(b.marketTitle, lang)}
            </h2>
            <p className="text-zinc-600">
              {pick(b.marketLead, lang)}
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {marketStats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="card-glass rounded-3xl p-6"
              >
                <p className="text-3xl sm:text-4xl font-extrabold text-brand-yellow mb-3">{stat.value}</p>
                <p className="text-ink font-semibold text-sm mb-2 leading-snug">{stat.label}</p>
                <p className="text-zinc-500 text-xs leading-relaxed">{stat.note}</p>
              </motion.div>
            ))}
          </div>

          <p className="text-zinc-500 text-xs mt-6 text-center leading-relaxed">
            {pick(b.marketSource, lang)}
          </p>
        </div>
      </section>

      {/* 4 Business Pillars */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-brand-yellow text-sm font-semibold tracking-widest">PORTFOLIO</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-ink mt-2 mb-4">
              {pick(b.pillarsTitle1, lang)}<span className="text-gradient">{pick(b.pillarsTitle2, lang)}</span>
            </h2>
            <p className="text-zinc-600 max-w-2xl mx-auto">
              {pick(b.pillarsLead, lang)}
            </p>
          </motion.div>

          <div className="space-y-8">
            {pillars.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.05 }}
                className="card-glass rounded-3xl overflow-hidden grid lg:grid-cols-12"
              >
                <div className={`lg:col-span-5 relative min-h-[240px] lg:min-h-[340px] ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <img src={p.image} alt={p.title} className="absolute inset-0 w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-black/30" />
                </div>
                <div className={`lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="w-10 h-10 rounded-xl bg-brand-yellow/15 text-brand-yellow flex items-center justify-center">
                      <p.icon className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="text-brand-yellow text-xs font-bold tracking-widest">{p.en}</p>
                      <p className="text-zinc-500 text-xs">PILLAR {p.num}</p>
                    </div>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-ink mb-1">{p.title}</h3>
                  <p className="text-brand-yellow/90 text-sm font-semibold mb-4">{p.subtitle}</p>
                  <p className="text-zinc-600 text-sm sm:text-base leading-relaxed mb-6">{p.desc}</p>

                  <ul className="grid sm:grid-cols-3 gap-3 mb-6">
                    {p.points.map((pt) => (
                      <li key={pt} className="rounded-xl bg-black/5 border border-black/5 p-3 text-xs text-zinc-700 leading-snug">
                        {pt}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-3">
                    {p.internalLinks?.map((l) => (
                      <Link
                        key={l.label}
                        to={l.to}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-yellow text-ink text-xs font-bold hover:opacity-90 transition-opacity"
                      >
                        {l.label}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    ))}
                    {p.externalLinks?.map((l) => (
                      <a
                        key={l.label}
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-brand-yellow/40 text-brand-yellow text-xs font-semibold hover:bg-brand-yellow/10 transition-colors"
                      >
                        {l.label}
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Growth Loop */}
      <section className="section-padding bg-dark-light/40 border-y border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="text-brand-yellow text-sm font-semibold tracking-widest">GROWTH CHANNEL</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-ink mt-2 mb-4">
              {pick(b.loopTitle, lang)}
            </h2>
            <p className="text-zinc-600">{pick(b.loopLead, lang)}</p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
            {loopSteps.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-2xl bg-dark border border-black/10 p-6 text-center"
              >
                <div className="w-12 h-12 mx-auto rounded-xl bg-brand-yellow/15 text-brand-yellow flex items-center justify-center mb-4">
                  <s.icon className="w-6 h-6" />
                </div>
                <p className="text-xs text-brand-yellow font-bold mb-1">0{i + 1}</p>
                <h3 className="text-lg font-bold text-ink mb-1">{s.title}</h3>
                <p className="text-xs text-zinc-600">{s.sub}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center text-zinc-700 text-sm bg-brand-yellow/5 border border-brand-yellow/20 rounded-xl py-4 px-6">
            {pick(b.loopBar, lang)}
          </div>
        </div>
      </section>

      {/* Data Governance */}
      <section className="section-padding">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="text-brand-yellow text-sm font-semibold tracking-widest">DATA DESIGN</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-ink mt-2 mb-4">
              {pick(b.governanceTitle, lang)}
            </h2>
            <p className="text-zinc-600">{pick(b.governanceLead, lang)}</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-3xl bg-black/5 border border-black/10 p-8"
            >
              <div className="w-12 h-12 rounded-xl bg-black/10 flex items-center justify-center mb-5">
                <BarChart3 className="w-6 h-6 text-brand-yellow" />
              </div>
              <p className="text-zinc-600 text-sm mb-2 font-semibold">TikTok Shop</p>
              <h3 className="text-xl font-bold text-ink mb-3">{pick(b.govA, lang)}</h3>
              <p className="text-zinc-600 text-sm">{pick(b.govA2, lang)}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="rounded-3xl bg-brand-yellow/5 border border-brand-yellow/20 p-8"
            >
              <div className="w-12 h-12 rounded-xl bg-brand-yellow/15 flex items-center justify-center mb-5">
                <ShieldCheck className="w-6 h-6 text-brand-yellow" />
              </div>
              <p className="text-brand-yellow text-sm mb-2 font-semibold">UQIYO／muniCARE</p>
              <h3 className="text-xl font-bold text-ink mb-3">{pick(b.govB, lang)}</h3>
              <p className="text-zinc-600 text-sm">{pick(b.govB2, lang)}</p>
            </motion.div>
          </div>

          <div className="text-center rounded-xl bg-dark-lighter/60 border border-black/5 py-4 px-6 text-sm text-zinc-700">
            {pick(b.govC, lang)}
          </div>
          <p className="text-zinc-500 text-xs mt-4 text-center">{pick(b.govRef, lang)}</p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-brand-yellow/10 via-dark to-brand-yellow/10 border-t border-black/5">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-ink mb-5">{pick(b.ctaTitle, lang)}</h2>
          <p className="text-zinc-600 mb-8">{pick(b.ctaLead, lang)}</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-brand-yellow to-brand-gold text-ink font-bold"
            >
              {pick(b.ctaBtn, lang)}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/vision2030"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-brand-yellow/40 text-brand-yellow font-semibold hover:bg-brand-yellow/10 transition-colors"
            >
              {pick(b.ctaVision, lang)}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Business;

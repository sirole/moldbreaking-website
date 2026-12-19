import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Flag,
  CheckCircle2,
  Globe2,
  Store,
  Sparkles,
  Heart,
  ShieldCheck,
} from 'lucide-react';
import { FloatingRing, DecoLine } from '../components/GeometricShapes';
import { useLang, pick } from '../i18n';
import { pages } from '../i18n/pages';

const Vision2030 = () => {
  const { lang } = useLang();
  const v = pages.vision;
  const targets = [
    { label: pick(v.targetSales, lang), value: '500', unit: pick({ ja: '億円', en: '¥B', zh: '亿日元', ko: '억 엔' }, lang) },
    { label: pick({ ja: '営業利益', en: 'Operating Profit', zh: '营业利润', ko: '영업이익' }, lang), value: '50', unit: pick({ ja: '億円', en: '¥B', zh: '亿日元', ko: '억 엔' }, lang) },
    { label: pick(v.targetHouseholds, lang), value: '100', unit: pick({ ja: '万世帯', en: '10k households', zh: '万户家庭', ko: '만 가구' }, lang) },
    { label: pick({ ja: '時価総額', en: 'Market Cap', zh: '市值', ko: '시가총액' }, lang), value: pick({ ja: '10億', en: '$1B+', zh: '10亿', ko: '10억' }, lang), unit: pick({ ja: '米ドル以上', en: '', zh: '美元以上', ko: '달러 이상' }, lang) },
  ];

  const lifeScenes = [
    {
      title: pick({ ja: '美容ミラーで肌の変化を確認', en: 'Check skin changes with a beauty mirror', zh: '用美容镜确认肌肤变化', ko: '뷰티 미러로 피부 변화 확인' }, lang),
      sub: pick({ ja: '肌の記録をmuniCAREと連携', en: 'Skin records linked with muniCARE', zh: '肌肤记录与 muniCARE 联动', ko: '피부 기록을 muniCARE와 연동' }, lang),
      image: '/imgs/business/vision_mirror.jpg',
    },
    {
      title: pick({ ja: '入浴後、体重を測る', en: 'Weigh yourself after a bath', zh: '入浴后称体重', ko: '목욕 후 체중 측정' }, lang),
      sub: pick({ ja: 'YUGARIで測り、muniCAREに記録', en: 'Measure with YUGARI, log to muniCARE', zh: '用 YUGARI 测量，记录到 muniCARE', ko: 'YUGARI로 측정, muniCARE에 기록' }, lang),
      image: '/imgs/business/vision_scale.jpg',
    },
    {
      title: pick({ ja: '家族で楽しむ、健やかな食卓', en: 'A healthy table the whole family enjoys', zh: '与家人共享的健康餐桌', ko: '가족과 함께하는 건강한 식탁' }, lang),
      sub: pick({ ja: 'TOMACHOなどを日々の食事に', en: 'TOMACHO and more in everyday meals', zh: '把 TOMACHO 融入每日餐食', ko: 'TOMACHO 등을 일상 식사에' }, lang),
      image: '/imgs/business/vision_meal.jpg',
    },
    {
      title: pick({ ja: '自分だけのInner BOXが届く', en: 'Your own Inner BOX arrives', zh: '收到专属 Inner BOX', ko: '나만의 Inner BOX 도착' }, lang),
      sub: pick({ ja: 'その子の好みに合わせた詰め合わせ', en: 'A set tailored to your child’s tastes', zh: '按孩子喜好搭配的套装', ko: '그 아이 취향에 맞춘 구성' }, lang),
      image: '/imgs/business/vision_innerbox.jpg',
    },
    {
      title: pick({ ja: '枕で眠りを記録', en: 'Track sleep with a smart pillow', zh: '用枕头记录睡眠', ko: '베개로 수면 기록' }, lang),
      sub: pick({ ja: '翌朝、睡眠の変化をmuniCAREで確認', en: 'Check sleep changes in muniCARE each morning', zh: '次日早晨在 muniCARE 确认睡眠变化', ko: '다음 날 아침, 수면 변화를 muniCARE에서 확인' }, lang),
      image: '/imgs/business/vision_sleep.jpg',
    },
  ];

  const revenueBreakdown = [
    {
      name: pick({ ja: '国内コマース支援', en: 'Commerce Support in Japan', zh: '日本国内商业支持', ko: '일본 커머스 지원' }, lang),
      amount: 150,
      ratio: '30.0%',
      premise: pick({ ja: 'ブランド向け支援 40億円（50社 × 年平均8,000万円）／ 取引収益 110億円（帰属GMV150億円 × 売上計上率66%）', en: 'Brand support ¥4B (50 brands × avg ¥80M/yr) ／ Transaction revenue ¥11B (attributed GMV ¥15B × 66% recognition rate)', zh: '品牌支持 40 亿日元（50 家 × 年均 8,000 万日元）／ 交易收益 110 亿日元（归属 GMV 150 亿日元 × 计入率 66%）', ko: '브랜드 지원 40억 엔(50사 × 연평균 8,000만 엔) ／ 거래 수익 110억 엔(귀속 GMV 150억 엔 × 매출 인식률 66%)' }, lang),
    },
    {
      name: pick({ ja: '自社・コラボ商品（国内）', en: 'Own & Collab Brands (Japan)', zh: '自有・联名商品（国内）', ko: '자사·콜라보 상품(국내)' }, lang),
      amount: 100,
      ratio: '20.0%',
      premise: pick({ ja: 'オンラインの単品販売 70億円 ／ オフラインの単品販売 30億円', en: 'Online single-item sales ¥7B ／ Offline single-item sales ¥3B', zh: '线上单品销售 70 亿日元 ／ 线下单品销售 30 亿日元', ko: '온라인 단품 판매 70억 엔 ／ 오프라인 단품 판매 30억 엔' }, lang),
    },
    {
      name: pick({ ja: 'muniCARE定期便', en: 'muniCARE Subscription', zh: 'muniCARE 定期配送', ko: 'muniCARE 정기 배송' }, lang),
      amount: 150,
      ratio: '30.0%',
      premise: pick({ ja: '個人向け定期便：年平均10万有料世帯 × 月1.25万円 × 12カ月', en: 'Personal subscription: avg 100k paying households × ¥12.5k/mo × 12 months', zh: '个人定期配送：年均 10 万付费家庭 × 每月 1.25 万日元 × 12 个月', ko: '개인 정기 배송: 연평균 10만 유료 가구 × 월 1.25만 엔 × 12개월' }, lang),
    },
    {
      name: pick({ ja: '海外事業', en: 'Global Expansion', zh: '海外事业', ko: '해외 사업' }, lang),
      amount: 100,
      ratio: '20.0%',
      premise: pick({ ja: '2030年の海外売上目標（市場・収益源別の内訳は今後設定）', en: '2030 overseas revenue target (breakdown by market/source to be set later)', zh: '2030 年海外营收目标（按市场・收益来源的拆分将于今后设定）', ko: '2030년 해외 매출 목표(시장·수익원별 내역은 향후 설정)' }, lang),
    },
  ];

  const execution = [
    {
      year: '2027',
      title: pick({ ja: '日本で検証', en: 'Validation in Japan', zh: '在日本验证', ko: '일본에서 검증' }, lang),
      items: [
        pick({ ja: '自社EC・モール・店頭', en: 'Own EC, malls, retail stores', zh: '自有 EC・商城・店头', ko: '자사 EC·몰·매장' }, lang),
        pick({ ja: '機器連携を検証', en: 'Device integration trials', zh: '验证设备联动', ko: '기기 연동 검증' }, lang),
      ],
      icon: CheckCircle2,
      highlight: false,
    },
    {
      year: '2028',
      title: pick({ ja: '国内加速、海外拡大', en: 'Domestic acceleration, global expansion', zh: '国内加速，海外拓展', ko: '국내 가속, 해외 확대' }, lang),
      items: [
        pick({ ja: 'サブスクサービス本格始動', en: 'Full-scale subscription launch', zh: '订阅服务正式启动', ko: '구독 서비스 본격 시작' }, lang),
        pick({ ja: '海外事業マルチ展開', en: 'Multi-market overseas rollout', zh: '多市场海外展开', ko: '해외 사업 멀티 전개' }, lang),
      ],
      icon: Globe2,
      highlight: false,
    },
    {
      year: '2029',
      title: pick({ ja: '柱事業成長、上場準備', en: 'Core business growth, IPO prep', zh: '核心业务成长，上市准备', ko: '핵심 사업 성장, 상장 준비' }, lang),
      items: [
        pick({ ja: '自社商品の更なる成長フェーズ', en: 'Further growth of own products', zh: '自有商品进入新成长阶段', ko: '자사 상품 추가 성장 단계' }, lang),
        pick({ ja: '定期便サービス普及', en: 'Subscription box adoption', zh: '定期配送服务普及', ko: '정기 배송 서비스 보급' }, lang),
      ],
      icon: Store,
      highlight: false,
    },
    {
      year: '2030',
      title: pick({ ja: 'Nasdaq上場を目指す', en: 'Aiming for a Nasdaq listing', zh: '以纳斯达克上市为目标', ko: '나스닥 상장을 목표로' }, lang),
      items: [
        pick({ ja: '売上500億円', en: '¥50B in revenue', zh: '销售额 500 亿日元', ko: '매출 500억 엔' }, lang),
        pick({ ja: '年間100万利用世帯', en: '1M households served annually', zh: '年服务 100 万户家庭', ko: '연간 100만 이용 세대' }, lang),
        pick({ ja: '時価総額10億米ドル以上', en: 'Market cap over $1B', zh: '市值 10 亿美元以上', ko: '시가총액 10억 달러 이상' }, lang),
      ],
      icon: Flag,
      highlight: true,
    },
  ];

  return (
    <main className="bg-dark min-h-screen pt-20">
      {/* Hero */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <FloatingRing className="w-96 h-96 border-brand-yellow/5 top-0 right-0" delay={0} />
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-brand-yellow/5 rounded-full blur-[150px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-yellow/10 text-brand-yellow text-sm font-semibold mb-6 border border-brand-yellow/20">
              <Sparkles className="w-4 h-4" />
              {pick(v.badge, lang)}
            </span>
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight mb-4">
              <span className="text-gradient">MoldBreaking</span>
              <span className="text-ink"> 2030</span>
            </h1>
            <p className="text-2xl sm:text-3xl font-bold text-ink mb-4 mt-6">
              {pick(v.title, lang)}
            </p>
            <p className="text-zinc-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              {pick(v.lead, lang)}
            </p>
          </motion.div>

          {/* Big Target Numbers */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-14">
            {targets.map((t, i) => (
              <motion.div
                key={t.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
                className="card-glass rounded-3xl p-6 sm:p-8 text-center border-brand-yellow/20"
              >
                <p className="text-zinc-600 text-xs sm:text-sm mb-3">{t.label}</p>
                <p className="text-3xl sm:text-5xl font-extrabold text-brand-yellow leading-none">
                  {t.value}
                  <span className="text-base sm:text-lg text-ink font-semibold ml-1">{t.unit}</span>
                </p>
              </motion.div>
            ))}
          </div>

          {/* Family Hero Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="relative rounded-[2rem] overflow-hidden border border-black/10 aspect-[16/9] sm:aspect-[21/9]"
          >
            <img
              src="/imgs/business/vision_family.jpg"
              alt={pick(v.title, lang)}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 sm:bottom-8 sm:left-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-brand-yellow text-xs font-bold tracking-widest mb-1">Life with UQIYO</p>
                <p className="text-white text-xl sm:text-2xl font-bold">{pick(v.lifeWith, lang)}</p>
              </div>
              <span className="px-4 py-2 rounded-full bg-brand-yellow text-ink text-xs font-bold">
                {pick(v.nasdaqBadge, lang)}
              </span>
            </div>
          </motion.div>
          <p className="text-zinc-500 text-xs mt-4 text-center">
            {pick(v.heroFootnote, lang)}
          </p>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <DecoLine />
        </div>
      </section>

      {/* 2030 Life Scenes */}
      <section className="section-padding border-t border-black/5 bg-dark-light/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="text-brand-yellow text-sm font-semibold tracking-widest">LIFE SCENES</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-ink mt-2">{pick(v.scenesTitle, lang)}</h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {lifeScenes.map((scene, i) => (
              <motion.div
                key={scene.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="card-glass rounded-3xl overflow-hidden"
              >
                <div className="h-36 overflow-hidden">
                  <img src={scene.image} alt={scene.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-5">
                  <h3 className="text-ink font-bold text-sm leading-snug mb-2">{scene.title}</h3>
                  <p className="text-zinc-600 text-xs leading-relaxed">{scene.sub}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <p className="text-zinc-500 text-xs mt-6 text-center">{pick(v.scenesFootnote, lang)}</p>
        </div>
      </section>

      {/* ONE MORE THING */}
      <section className="section-padding border-t border-black/5 relative overflow-hidden">
        <div className="absolute top-1/3 left-0 w-[450px] h-[450px] bg-brand-yellow/5 rounded-full blur-[130px] pointer-events-none" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid lg:grid-cols-12 gap-10 items-center"
          >
            <div className="lg:col-span-5 rounded-[2rem] overflow-hidden border border-black/10 aspect-[4/5]">
              <img
                src="/imgs/business/care_elder.jpg"
                alt={pick(v.careTitle, lang)}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 text-brand-yellow text-xs font-bold tracking-widest mb-4">
                <Heart className="w-4 h-4" />
                ONE MORE THING
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-ink leading-snug mb-8">
                {pick(v.careTitle1, lang)}
                <br />
                {pick(v.careTitle2a, lang)}<span className="text-gradient">{pick(v.careTitle2b, lang)}</span>{pick(v.careTitle2c, lang)}
              </h2>

              {/* Chat bubbles */}
              <div className="space-y-4 mb-8">
                <div className="rounded-2xl rounded-tl-sm bg-black/5 border border-black/10 p-5 max-w-md">
                  <p className="text-xs text-zinc-500 font-semibold mb-2">{pick(v.careSpeaker1, lang)}</p>
                  <p className="text-ink text-base sm:text-lg">{pick(v.careBubble1, lang)}</p>
                </div>
                <div className="rounded-2xl rounded-bl-sm bg-brand-yellow text-ink p-5 max-w-md ml-auto">
                  <p className="text-xs text-ink/70 font-bold mb-2">UQIYO</p>
                  <p className="text-ink font-bold text-base sm:text-lg">
                    {pick(v.careBubble2, lang)}
                  </p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5 mb-6">
                <div className="rounded-2xl card-glass p-5">
                  <h3 className="text-ink font-bold mb-2">{pick(v.careCard1Title, lang)}</h3>
                  <p className="text-zinc-600 text-sm">{pick(v.careCard1Desc, lang)}</p>
                </div>
                <div className="rounded-2xl card-glass p-5">
                  <h3 className="text-ink font-bold mb-2">{pick(v.careCard2Title, lang)}</h3>
                  <p className="text-zinc-600 text-sm">{pick(v.careCard2Desc, lang)}</p>
                </div>
              </div>

              <p className="text-zinc-500 text-xs leading-relaxed">
                {pick(v.careFootnote, lang)}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Financial Plan */}
      <section className="section-padding bg-dark-light/40 border-y border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="text-brand-yellow text-sm font-semibold tracking-widest">FINANCIAL TARGET</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-ink mt-2 mb-4">
              {pick(v.finTitle, lang)}
            </h2>
            <p className="text-zinc-600">{pick(v.finLead, lang)}</p>
          </motion.div>

          {/* 2030 Animated Area Block */}
          <div className="card-glass rounded-3xl overflow-hidden mb-6">
            <div className="grid lg:grid-cols-2">
              {/* Revenue Area */}
              <div className="p-8 sm:p-12 border-b lg:border-b-0 lg:border-r border-black/5">
                <p className="text-zinc-500 text-sm font-semibold mb-2">{pick(v.finSalesLabel, lang)}</p>
                <div className="flex items-baseline gap-2 mb-8">
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, ease: 'easeOut' }}
                    className="text-6xl sm:text-7xl font-extrabold text-gradient leading-none"
                  >
                    500
                  </motion.span>
                  <span className="text-xl font-bold text-ink">{pick({ ja: '億円', en: '¥B', zh: '亿日元', ko: '억 엔' }, lang)}</span>
                </div>

                {/* Animated area chart to 500 */}
                <div className="relative h-28">
                  <svg viewBox="0 0 400 110" className="w-full h-full" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#FFE225" stopOpacity="0.55" />
                        <stop offset="100%" stopColor="#FFE225" stopOpacity="0.02" />
                      </linearGradient>
                    </defs>
                    <motion.path
                      d="M0,105 C80,100 140,86 200,64 C260,42 320,26 400,8 L400,110 L0,110 Z"
                      fill="url(#revFill)"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: 0.3 }}
                    />
                    <motion.path
                      d="M0,105 C80,100 140,86 200,64 C260,42 320,26 400,8"
                      fill="none"
                      stroke="#EAB308"
                      strokeWidth="3"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.4, ease: 'easeInOut' }}
                    />
                  </svg>
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 1.3, type: 'spring', stiffness: 300, damping: 15 }}
                    className="absolute top-0 right-0 w-4 h-4 rounded-full bg-brand-yellow border-4 border-white shadow-glow-sm"
                  />
                </div>
                <div className="flex justify-between text-[11px] text-zinc-500 mt-2 font-medium">
                  <span>{pick(v.finAxis1, lang)}</span>
                  <span className="text-brand-yellow font-bold">{pick(v.finAxis2, lang)}</span>
                </div>
                <p className="text-zinc-500 text-xs mt-6">
                  {pick(v.targetProfit, lang)}
                </p>
              </div>

              {/* Households */}
              <div className="p-8 sm:p-12 bg-gradient-to-br from-brand-yellow/10 to-transparent">
                <p className="text-zinc-500 text-sm font-semibold mb-2">{pick(v.finHouseholdsLabel, lang)}</p>
                <div className="flex items-baseline gap-2 mb-8">
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
                    className="text-6xl sm:text-7xl font-extrabold text-gradient leading-none"
                  >
                    100
                  </motion.span>
                  <span className="text-xl font-bold text-ink">{pick({ ja: '万世帯', en: '10k households', zh: '万户家庭', ko: '만 가구' }, lang)}</span>
                </div>

                {/* Animated progress bars */}
                <div className="space-y-4">
                  {[
                    { year: '2027', v: 1 },
                    { year: '2028', v: 10 },
                    { year: '2029', v: 40 },
                    { year: '2030', v: 100 },
                  ].map((bar, i) => (
                    <div key={bar.year} className="flex items-center gap-3">
                      <span className="text-xs font-bold text-zinc-500 w-10">{bar.year}</span>
                      <div className="flex-1 h-2.5 rounded-full bg-black/5 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${bar.v}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: 0.3 + i * 0.15, ease: 'easeOut' }}
                          className={`h-full rounded-full ${bar.v === 100 ? 'bg-gradient-to-r from-brand-amber to-brand-yellow' : 'bg-brand-yellow/50'}`}
                        />
                      </div>
                      <span className={`text-xs font-bold w-12 text-right ${bar.v === 100 ? 'text-brand-yellow' : 'text-zinc-500'}`}>
                        {bar.v}万
                      </span>
                    </div>
                  ))}
                </div>
                <p className="text-zinc-500 text-xs mt-6">
                  {pick(v.finHouseholdsNote, lang)}
                </p>
              </div>
            </div>
          </div>

          <p className="text-zinc-500 text-xs leading-relaxed">
            {pick(v.finFootnote, lang)}
          </p>
        </div>
      </section>

      {/* 2030 Revenue Breakdown */}
      <section className="section-padding">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="text-brand-yellow text-sm font-semibold tracking-widest">CORE BUSINESS</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-ink mt-2 mb-4">
              {pick(v.bizTitle1, lang)}<span className="text-gradient">{pick(v.bizTitle2, lang)}</span>
            </h2>
            <p className="text-zinc-600 text-sm">
              {pick(v.bizLead, lang)}
            </p>
          </motion.div>

          {/* Ratio Bar */}
          <div className="flex w-full h-4 rounded-full overflow-hidden mb-10 border border-black/10">
            {[
              { w: '30%', c: 'bg-brand-yellow' },
              { w: '20%', c: 'bg-amber-400' },
              { w: '30%', c: 'bg-yellow-200' },
              { w: '20%', c: 'bg-orange-400' },
            ].map((seg, i) => (
              <motion.div
                key={i}
                initial={{ width: 0 }}
                whileInView={{ width: seg.w }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
                className={seg.c}
              />
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {revenueBreakdown.map((r, i) => (
              <motion.div
                key={r.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="card-glass rounded-3xl p-7 flex flex-col"
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <h3 className="text-lg font-bold text-ink">{r.name}</h3>
                  <div className="text-right shrink-0">
                    <span className="text-3xl font-extrabold text-brand-yellow">{r.amount}</span>
                    <span className="text-sm text-zinc-700 ml-1">{pick({ ja: '億円', en: '¥B', zh: '亿日元', ko: '억 엔' }, lang)}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full bg-brand-yellow/10 text-brand-yellow text-xs font-bold">
                    {pick(v.ratioLabel, lang)} {r.ratio}
                  </span>
                </div>
                <p className="text-zinc-600 text-xs sm:text-sm leading-relaxed">{r.premise}</p>
              </motion.div>
            ))}
          </div>

          <p className="text-zinc-500 text-xs mt-6 text-center leading-relaxed">
            {pick(v.breakdownFootnote, lang)}
          </p>
        </div>
      </section>

      {/* Execution Plan */}
      <section className="section-padding bg-dark-light/40 border-t border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="text-brand-yellow text-sm font-semibold tracking-widest">ROADMAP</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-ink mt-2">{pick(v.roadmapTitle, lang)}</h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {execution.map((m, i) => (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className={`rounded-3xl p-7 border ${
                  m.highlight
                    ? 'bg-gradient-to-br from-brand-yellow to-brand-gold text-ink border-brand-yellow shadow-glow'
                    : 'card-glass'
                }`}
              >
                <div className="flex items-center justify-between mb-5">
                  <span className={`text-2xl font-extrabold ${m.highlight ? 'text-ink' : 'text-brand-yellow'}`}>
                    {m.year}
                  </span>
                  <m.icon className={`w-6 h-6 ${m.highlight ? 'text-ink' : 'text-brand-yellow'}`} />
                </div>
                <h3 className={`text-lg font-bold mb-4 ${m.highlight ? 'text-ink' : 'text-ink'}`}>{m.title}</h3>
                <ul className="space-y-2">
                  {m.items.map((it) => (
                    <li
                      key={it}
                      className={`text-sm flex items-start gap-2 ${
                        m.highlight ? 'text-ink/90 font-semibold' : 'text-zinc-600'
                      }`}
                    >
                      <span className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${m.highlight ? 'bg-dark' : 'bg-brand-yellow'}`} />
                      {it}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
          <p className="text-zinc-500 text-xs mt-5 text-center">
            {pick(v.roadmapFootnote, lang)}
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-black/5">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <ShieldCheck className="w-10 h-10 text-brand-yellow mx-auto mb-6" />
          <h2 className="text-3xl sm:text-4xl font-bold text-ink mb-6">
            {pick(v.ctaTitle, lang)}
          </h2>
          <p className="text-zinc-600 mb-8">{pick(v.ctaLead, lang)}</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-brand-yellow to-brand-gold text-ink font-bold"
            >
              {pick(v.ctaContact, lang)}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/careers"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-brand-yellow/40 text-brand-yellow font-semibold hover:bg-brand-yellow/10 transition-colors"
            >
              {pick(v.ctaCareers, lang)}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Vision2030;

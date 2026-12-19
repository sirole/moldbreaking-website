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

const Vision2030 = () => {
  const targets = [
    { label: '売上高', value: '500', unit: '億円' },
    { label: '営業利益', value: '50', unit: '億円' },
    { label: '年間利用世帯', value: '100', unit: '万世帯' },
    { label: '時価総額', value: '10億', unit: '米ドル以上' },
  ];

  const lifeScenes = [
    {
      title: '美容ミラーで肌の変化を確認',
      sub: '肌の記録をmuniCAREと連携',
      image: '/imgs/business/vision_mirror.jpg',
    },
    {
      title: '入浴後、体重を測る',
      sub: 'YUGARIで測り、muniCAREに記録',
      image: '/imgs/business/vision_scale.jpg',
    },
    {
      title: '家族で楽しむ、健やかな食卓',
      sub: 'TOMACHOなどを日々の食事に',
      image: '/imgs/business/vision_meal.jpg',
    },
    {
      title: '自分だけのInner BOXが届く',
      sub: 'その子の好みに合わせた詰め合わせ',
      image: '/imgs/business/vision_innerbox.jpg',
    },
    {
      title: '枕で眠りを記録',
      sub: '翌朝、睡眠の変化をmuniCAREで確認',
      image: '/imgs/business/vision_sleep.jpg',
    },
  ];

  const revenueBreakdown = [
    {
      name: '国内コマース支援',
      amount: 150,
      ratio: '30.0%',
      premise: 'ブランド向け支援 40億円（50社 × 年平均8,000万円）／ 取引収益 110億円（帰属GMV150億円 × 売上計上率66%）',
    },
    {
      name: '自社・コラボ商品（国内）',
      amount: 100,
      ratio: '20.0%',
      premise: 'オンラインの単品販売 70億円 ／ オフラインの単品販売 30億円',
    },
    {
      name: 'muniCARE定期便',
      amount: 150,
      ratio: '30.0%',
      premise: '個人向け定期便：年平均10万有料世帯 × 月1.25万円 × 12カ月',
    },
    {
      name: '海外事業',
      amount: 100,
      ratio: '20.0%',
      premise: '2030年の海外売上目標（市場・収益源別の内訳は今後設定）',
    },
  ];

  const execution = [
    {
      year: '2027年',
      title: '日本で検証',
      items: ['自社EC・モール・店頭', '機器連携を検証'],
      icon: CheckCircle2,
      highlight: false,
    },
    {
      year: '2028年',
      title: '国内加速、海外拡大',
      items: ['サブスクサービス本格始動', '海外事業マルチ展開'],
      icon: Globe2,
      highlight: false,
    },
    {
      year: '2029年',
      title: '柱事業成長、上場準備',
      items: ['自社商品の更なる成長フェーズ', '定期便サービス普及'],
      icon: Store,
      highlight: false,
    },
    {
      year: '2030年',
      title: 'Nasdaq上場を目指す',
      items: ['売上500億円', '年間100万利用世帯', '時価総額10億米ドル以上'],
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
              2030 VISION
            </span>
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight mb-4">
              <span className="text-gradient">MoldBreaking</span>
              <span className="text-ink"> 2030</span>
            </h1>
            <p className="text-2xl sm:text-3xl font-bold text-ink mb-4 mt-6">
              UQIYOがそばにいる、2030年の暮らし
            </p>
            <p className="text-zinc-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              ライブコマースの現場で磨いた知見を、商品企画と暮らしの支援へ。
              2030年に売上高500億円、米国NASDAQ上場を目指します。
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
              alt="UQIYOがそばにいる、2030年の暮らし"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 sm:bottom-8 sm:left-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-brand-yellow text-xs font-bold tracking-widest mb-1">Life with UQIYO</p>
                <p className="text-white text-xl sm:text-2xl font-bold">暮らしのAIパートナー UQIYO</p>
              </div>
              <span className="px-4 py-2 rounded-full bg-brand-yellow text-ink text-xs font-bold">
                NASDAQ 上場を目指す
              </span>
            </div>
          </motion.div>
          <p className="text-zinc-500 text-xs mt-4 text-center">
            ※2030年の利用イメージ。機器やサービスの連携は構想段階。上場と時価総額は経営目標です。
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
            <h2 className="text-3xl sm:text-4xl font-bold text-ink mt-2">UQIYOがそばにいる日常</h2>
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
          <p className="text-zinc-500 text-xs mt-6 text-center">※2030年の利用イメージ。機器やサービスの連携は構想段階。</p>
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
                alt="認知症とともに暮らす人の日々の選択を支える"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 text-brand-yellow text-xs font-bold tracking-widest mb-4">
                <Heart className="w-4 h-4" />
                ONE MORE THING
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-ink leading-snug mb-8">
                認知症とともに暮らす人の
                <br />
                日々の<span className="text-gradient">選択</span>を支える
              </h2>

              {/* Chat bubbles */}
              <div className="space-y-4 mb-8">
                <div className="rounded-2xl rounded-tl-sm bg-black/5 border border-black/10 p-5 max-w-md">
                  <p className="text-xs text-zinc-500 font-semibold mb-2">ご本人</p>
                  <p className="text-ink text-base sm:text-lg">「今日は、何か予定があったかしら？」</p>
                </div>
                <div className="rounded-2xl rounded-bl-sm bg-brand-yellow text-ink p-5 max-w-md ml-auto">
                  <p className="text-xs text-ink/70 font-bold mb-2">UQIYO</p>
                  <p className="text-ink font-bold text-base sm:text-lg">
                    「午後に、娘さんとお茶の予定がありますよ。」
                  </p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5 mb-6">
                <div className="rounded-2xl card-glass p-5">
                  <h3 className="text-ink font-bold mb-2">ご本人のペースで話せる</h3>
                  <p className="text-zinc-600 text-sm">声で聞き、登録した予定を確かめる。</p>
                </div>
                <div className="rounded-2xl card-glass p-5">
                  <h3 className="text-ink font-bold mb-2">ご家族とつながる</h3>
                  <p className="text-zinc-600 text-sm">本人が選んだ内容を、選んだ相手へ。</p>
                </div>
              </div>

              <p className="text-zinc-500 text-xs leading-relaxed">
                ※2030年の生活支援構想。使いやすさと共有のあり方は、ご本人・ご家族・介護の専門職と検証する。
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
              2030年の<span className="text-gradient">経営目標</span>
            </h2>
            <p className="text-zinc-600">2027年以降は計画・検証項目。上場と時価総額は経営目標です。</p>
          </motion.div>

          {/* 2030 Animated Area Block */}
          <div className="card-glass rounded-3xl overflow-hidden mb-6">
            <div className="grid lg:grid-cols-2">
              {/* Revenue Area */}
              <div className="p-8 sm:p-12 border-b lg:border-b-0 lg:border-r border-black/5">
                <p className="text-zinc-500 text-sm font-semibold mb-2">売上高（2030年目標）</p>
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
                  <span className="text-xl font-bold text-ink">億円</span>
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
                  <span>2026 見込 10億円</span>
                  <span className="text-brand-yellow font-bold">2030 目標 500億円</span>
                </div>
                <p className="text-zinc-500 text-xs mt-6">
                  営業利益 50億円（利益率10%）／ GMV（取扱高）650億円
                </p>
              </div>

              {/* Households */}
              <div className="p-8 sm:p-12 bg-gradient-to-br from-brand-yellow/10 to-transparent">
                <p className="text-zinc-500 text-sm font-semibold mb-2">年間利用世帯（2030年目標）</p>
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
                  <span className="text-xl font-bold text-ink">万世帯</span>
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
                  ※年平均の定期便有料10万世帯は別指標。定期便・有料サービスには計画段階のものを含む。
                </p>
              </div>
            </div>
          </div>

          <p className="text-zinc-500 text-xs leading-relaxed">
            ※海外売上は海外事業に集約。GMVは取扱高として管理し、売上高と区別する。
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
              2030年の売上を支える<span className="text-gradient">4つのコア事業構成</span>
            </h2>
            <p className="text-zinc-600 text-sm">
              自社・コラボ商品の単品販売はオンラインとオフラインに配分。定期便はmuniCAREに集約。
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
                    <span className="text-sm text-zinc-700 ml-1">億円</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full bg-brand-yellow/10 text-brand-yellow text-xs font-bold">
                    売上構成比 {r.ratio}
                  </span>
                </div>
                <p className="text-zinc-600 text-xs sm:text-sm leading-relaxed">{r.premise}</p>
              </motion.div>
            ))}
          </div>

          <p className="text-zinc-500 text-xs mt-6 text-center leading-relaxed">
            ※年間利用100万世帯と、年平均の定期便有料10万世帯は別指標。定期便・有料サービスには計画段階のものを含む。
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
            <h2 className="text-3xl sm:text-4xl font-bold text-ink mt-2">実行計画</h2>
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
            ※2027年以降は計画・検証項目。上場と時価総額は経営目標。
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-black/5">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <ShieldCheck className="w-10 h-10 text-brand-yellow mx-auto mb-6" />
          <h2 className="text-3xl sm:text-4xl font-bold text-ink mb-6">
            2030年の暮らしを、一緒につくる。
          </h2>
          <p className="text-zinc-600 mb-8">ブランド・クリエイター・パートナーとの共創から、新しい事業の実装まで。</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-brand-yellow to-brand-gold text-ink font-bold"
            >
              お問い合せ
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/careers"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-brand-yellow/40 text-brand-yellow font-semibold hover:bg-brand-yellow/10 transition-colors"
            >
              採用情報を見る
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Vision2030;

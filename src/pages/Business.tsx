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

const Business = () => {
  const marketStats = [
    {
      value: '4,950万',
      label: '国内TikTokの月間アクティブユーザー',
      note: '2026年5月末時点（2025年11月公表は4,200万超）',
    },
    {
      value: '30倍以上',
      label: '国内TikTok Shopの利用者数',
      note: '2026年6月と提供開始直後の2025年7月を比較',
    },
    {
      value: '5,000億円',
      label: '国内TikTok Shopの取引額 2027年見込み',
      note: 'テレビショッピングの市場規模サイズまで成長',
    },
    {
      value: '約60%',
      label: 'コンテンツ経由GMVに占めるLIVE配信経由',
      note: 'TikTok Shop Japanのコンテンツ経由GMVのうち',
    },
  ];

  const pillars = [
    {
      num: '01',
      en: 'COMMERCE SUPPORT',
      title: '国内コマース支援',
      subtitle: 'ブランド・配信者向け販売支援',
      desc: 'ブランドごとに商品・セット・価格・訴求を企画し、配信者を選び、ライブを運営。売れ方を分析して次の配信・商品へ反映します。運営報酬・成果報酬・販売手数料の3つを起点に、案件別の粗利で採算を管理します。',
      image: '/imgs/business/livewall_live.jpg',
      points: ['商品・セットの企画（価格・訴求設計）', '実演して販売（選定・配信運営）', '売れ方の分析と改善ループ'],
      internalLinks: [
        { label: 'ブランド向け支援', to: '/brands' },
        { label: 'クリエイター', to: '/creators' },
      ],
      icon: Monitor,
    },
    {
      num: '02',
      en: 'OWN & COLLAB BRANDS',
      title: '自社・コラボ商品',
      subtitle: 'TOMACHO（トマチョ）を起点に',
      desc: 'ライブで得た購買の知見を自社商品の企画に生かす。自社商品「TOMACHO」で販売手法を検証し、オンラインECとオフライン店頭の両方へ展開します。単品販売を軸に売上を拡大します。',
      image: '/imgs/business/tomacho_openbox.jpg',
      points: ['長野県産トマト100%・特許取得の発酵技術', 'TikTok LIVEで売れる提案を検証', 'モール・自社EC・店頭で販路を拡張'],
      externalLinks: [
        { label: 'TOMACHO 公式サイト', href: 'https://tomacho.jp/' },
      ],
      icon: Package,
    },
    {
      num: '03',
      en: 'UQIYO / muniCARE',
      title: '購入後の継続支援',
      subtitle: '暮らしのAIパートナー UQIYO',
      desc: 'UQIYOの初期対象は、日々の体重管理を続けたいSPRX購入者。SPRXの顧客層で継続利用を検証し、2027年春のYUGARI発売を予定。定期便・有料サービスにより、継続率と顧客一人あたりの貢献利益を高めます。',
      image: '/imgs/business/yugari_scale.jpg',
      points: ['本人の同意を得た記録で本人へ案内', 'YUGARI × muniCARE で体の記録を管理', '定期便・有料サービス（計画段階含む）'],
      externalLinks: [
        { label: 'UQIYO 公式サイト', href: 'https://uqiyo.ai/' },
      ],
      icon: MessageCircle,
    },
    {
      num: '04',
      en: 'GLOBAL EXPANSION',
      title: '海外事業',
      subtitle: '日本で磨いた勝ち筋を、世界へ',
      desc: '2027年の日本での検証を経て、2028年に国内加速・海外拡大、2029年に柱事業の成長を進め、2030年に海外事業100億円を目指します。',
      image: '/imgs/business/vision_meal.jpg',
      points: ['海外市場の事業・収益源を展開', '日本で検証した販売手法の横展開', '2030年売上高の20%を構成'],
      internalLinks: [
        { label: 'VISION 2030', to: '/vision2030' },
      ],
      icon: Globe2,
    },
  ];

  const loopSteps = [
    { icon: Play, title: 'TikTok LIVE', sub: '話題を生む起点' },
    { icon: ShoppingBag, title: 'EC', sub: 'Amazon・楽天・Qoo10・公式EC' },
    { icon: Truck, title: 'LIVEWALL', sub: '街を走る移動型メディア' },
    { icon: Store, title: '店頭・施設', sub: 'CS・コンビニ・GMS・薬局' },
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
              商品企画と販売実証を、
              <br />
              <span className="text-gradient">ひとつの現場</span>で回す。
            </h1>
            <p className="text-zinc-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-10">
              販売支援を起点に、購入後の継続収益へ。
              ライブで得た購買の知見を、自社商品の企画とUQIYOによる購入後のサポートに生かします。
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
                <p className="text-zinc-600 text-xs mb-1">販売事例：SPRX 5時間のライブ配信</p>
                <p className="text-ink text-2xl sm:text-3xl font-extrabold">
                  GMV <span className="text-brand-yellow">5,500万円</span>
                </p>
              </div>
            </div>
            <div className="text-left text-zinc-600 text-sm max-w-sm">
              販売で得た知見を、他ブランドと UQIYO に展開。
              <span className="text-ink block mt-1 font-semibold">2026年10月の月間GMV：2.3億円超</span>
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
              TikTokの国内接点が広がり、LIVEが購買を生む
            </h2>
            <p className="text-zinc-600">
              MoldBreakingは、商品への質問から実際の購買までを一つの配信で検証する。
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
            出典：TikTok Newsroom 国内MAU公表（2025年11月、2026年8月）および TikTok Shop 日本提供1周年（2026年7月）。
            TikTokとTikTok Liteの合計、重複を除く。GMVは商品流通総額。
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
              4つの<span className="text-gradient">事業領域</span>
            </h2>
            <p className="text-zinc-600 max-w-2xl mx-auto">
              2030年の売上高500億円を支える、4つの事業の柱です。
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
              ライブの話題を、ECと店頭の売上へ
            </h2>
            <p className="text-zinc-600">TOMACHOで販売手法を検証し、LIVEWALLがオンラインの関心を街の体験につなぐ。</p>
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
            レビュー・UGC・再購入 ／ 購入者の声を、次の配信と商品企画へ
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
              TikTokの知見と自社の顧客記録を分ける
            </h2>
            <p className="text-zinc-600">UQIYOの初期対象は、日々の体重管理を続けたいSPRX購入者。</p>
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
              <h3 className="text-xl font-bold text-ink mb-3">利用可能な集計指標</h3>
              <p className="text-zinc-600 text-sm">商品・配信の改善に使う</p>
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
              <h3 className="text-xl font-bold text-ink mb-3">本人から同意を得た記録</h3>
              <p className="text-zinc-600 text-sm">本人への案内に使う</p>
            </motion.div>
          </div>

          <div className="text-center rounded-xl bg-dark-lighter/60 border border-black/5 py-4 px-6 text-sm text-zinc-700">
            注文情報・メッセージは、契約と規約の範囲で管理
          </div>
          <p className="text-zinc-500 text-xs mt-4 text-center">参照：TikTok Shop日本 販売者利用規約 第40条。</p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-brand-yellow/10 via-dark to-brand-yellow/10 border-t border-black/5">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-ink mb-5">一緒に、売れる構造をつくりませんか。</h2>
          <p className="text-zinc-600 mb-8">ブランドのライブコマース支援、キャスティング、LIVEWALLのご相談はこちらから。</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-brand-yellow to-brand-gold text-ink font-bold"
            >
              相談する
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/vision2030"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-brand-yellow/40 text-brand-yellow font-semibold hover:bg-brand-yellow/10 transition-colors"
            >
              VISION 2030 へ
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Business;

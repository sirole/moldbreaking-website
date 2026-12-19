import { motion } from 'framer-motion';
import { ArrowRight, Monitor, ShoppingBag, Store, RefreshCw } from 'lucide-react';
import { FloatingRing, DecoLine } from '../components/GeometricShapes';

const Brands = () => {
  const philosophies = [
    {
      title: '市場は、推測しない。',
      content: 'ライブの現場で、実売で確かめる。一つひとつの購入が、市場の答え。感覚ではなく、事実で判断する。',
      icon: Monitor,
      image: '/imgs/brands/phil-1.svg',
      badge: 'LIVE DATA / 実売検証',
    },
    {
      title: '美しさと、収益は両立できる。',
      content: '世界観を守りながら、転換率を設計する。クリエイティブは、飾りではない。ブランド価値を高めながら、売上をつくる。その両立こそ、私たちの役割。',
      icon: ShoppingBag,
      image: '/imgs/brands/phil-2.svg',
      badge: 'BRAND × CVR',
    },
    {
      title: '分断しない。',
      content: 'ライブ。EC。リテール。それぞれを別々に動かさない。一つの流れとして設計する。テストから拡張まで、一本の導線。',
      icon: Store,
      image: '/imgs/brands/phil-3.svg',
      badge: 'OMNICHANNEL',
    },
    {
      title: 'だから、速い。',
      content: 'やり直さない。遠回りしない。必要な判断を、必要なタイミングで。',
      icon: ArrowRight,
      image: '/imgs/brands/phil-4.svg',
      badge: 'SPEED & DECISION',
    },
  ];

  // 日本美妆渠道
  const channels = [
    { name: 'Amazon', type: 'EC' },
    { name: 'Qoo10', type: 'EC' },
    { name: 'Rakuten', type: 'EC' },
    { name: '@cosme', type: 'EC' },
    { name: 'LOFT', type: 'リテール' },
    { name: 'PLAZA', type: 'リテール' },
    { name: '松本清', type: 'リテール' },
    { name: '@cosme store', type: 'リテール' },
  ];

  return (
    <main className="bg-dark min-h-screen pt-20">
      {/* Hero */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <FloatingRing 
            className="w-64 h-64 border-brand-yellow/10 top-20 -left-20"
            delay={0}
          />
        </div>

        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-yellow/5 rounded-full blur-[128px]" />
        </div>
        
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-block px-3 py-1 rounded-full bg-brand-yellow/10 text-brand-yellow text-sm mb-6"
            >
              BRANDS
            </motion.span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-ink mb-6">
              点ではなく、<span className="text-gradient">導線</span>で<br />成長させる。
            </h1>
            <p className="text-xl text-zinc-600 max-w-2xl mx-auto leading-relaxed">
              ブランドが伸びる瞬間には、理由がある。<br />
              私たちはその理由を、<span className="text-brand-yellow">構造</span>にする。
            </p>

            {/* Track Record */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid grid-cols-3 gap-4 max-w-2xl mx-auto mt-12"
            >
              {[
                { value: '2.3億円超', label: '2026年10月 月間GMV' },
                { value: '5,500万円', label: 'SPRX 5時間のライブGMV' },
                { value: '100+', label: 'ブランドとのタイアップ' },
              ].map((s) => (
                <div key={s.label} className="card-glass rounded-2xl p-5">
                  <p className="text-2xl sm:text-3xl font-extrabold text-brand-yellow">{s.value}</p>
                  <p className="text-zinc-500 text-xs mt-2 leading-snug">{s.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <DecoLine />
        </div>
      </section>

      {/* Brand Collaborations */}
      <section className="section-padding border-t border-black/5 bg-dark-light/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="text-brand-yellow text-sm font-semibold tracking-widest">COLLABORATION</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-ink mt-2 mb-4">
              コラボレーション
            </h2>
            <p className="text-zinc-600 max-w-2xl mx-auto">
              ブランドとの共創で生まれる新しい商品・企画。<br />
              UQIYOを軸に、暮らしを楽しむ提案を広げています。
            </p>
          </motion.div>

          {/* 品牌合作 bonparme */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="card-glass rounded-[2rem] overflow-hidden grid lg:grid-cols-2 mb-8"
          >
            <div className="relative min-h-[260px] lg:min-h-[380px]">
              <img
                src="/imgs/collab/bonparme.jpg"
                alt="bonparme ヘアケア ブランドコラボレーション"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-black/20" />
            </div>
            <div className="p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
              <span className="px-3 py-1 rounded-full bg-brand-yellow/10 text-brand-yellow text-xs font-bold tracking-widest mb-5 w-fit">
                BRAND COLLABORATION
              </span>
              <h3 className="text-3xl font-extrabold text-ink mb-2">bonparme</h3>
              <p className="text-brand-yellow font-semibold text-sm mb-5">ボンパルム ／ ヘアケア</p>
              <p className="text-zinc-600 text-sm sm:text-base leading-relaxed mb-6">
                ライブの現場で磨いた「悩みに合わせた商品提案」を、ヘアケアブランド bonparme へ展開。
                悩みを聞き、セットを提案し、使い方を実演する。ライブコマースで磨いた提案力が、
                暮らしの中の美しさにつながります。
              </p>
              <div className="flex flex-wrap gap-2">
                {['シャンプー／トリートメント', 'モイスト', 'リペア'].map((tag) => (
                  <span key={tag} className="px-3 py-1.5 rounded-lg bg-black/5 text-zinc-700 text-xs">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* UQIYO ORIGINAL & COLLABO */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* UQIYO ORIGINAL */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="card-glass rounded-[2rem] overflow-hidden flex flex-col"
            >
              <div className="relative h-56 overflow-hidden bg-black">
                <img
                  src="/imgs/business/tomacho_product.jpg"
                  alt="UQIYO ORIGINAL TOMACHO"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-brand-yellow text-dark text-xs font-bold tracking-wider">
                  UQIYO ORIGINAL
                </span>
              </div>
              <div className="p-7 sm:p-8 flex-1 flex flex-col">
                <h3 className="text-2xl font-extrabold text-ink mb-1">TOMACHO</h3>
                <p className="text-brand-yellow font-semibold text-sm mb-4">トマチョ ／ 乳酸菌発酵トマトゼリー</p>
                <p className="text-zinc-600 text-sm leading-relaxed mb-6">
                  UQIYO がそばにいる暮らしの第一歩。長野県産トマト100%、特許取得の発酵技術で、
                  毎日の腸活と栄養補給をおいしく続けられる1本をつくっています。
                </p>
                <a
                  href="https://tomacho.jp/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center gap-2 text-brand-yellow font-semibold text-sm hover:opacity-80 transition-opacity w-fit"
                >
                  TOMACHO 公式サイトへ
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M7 7h10v10"/></svg>
                </a>
              </div>
            </motion.div>

            {/* UQIYO COLLABO */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="card-glass rounded-[2rem] overflow-hidden flex flex-col"
            >
              <div className="relative h-56 overflow-hidden bg-white">
                <div className="absolute inset-0 flex">
                  <div className="w-1/2 h-full overflow-hidden">
                    <img src="/imgs/collab/nekara.jpg" alt="NEKARA × UQIYO" className="w-full h-full object-cover object-top" />
                  </div>
                  <div className="w-1/2 h-full overflow-hidden border-l border-black/5">
                    <img src="/imgs/collab/ollaup.jpg" alt="OLLA UP × UQIYO" className="w-full h-full object-cover object-top" />
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-brand-yellow text-dark text-xs font-bold tracking-wider">
                  UQIYO COLLABO
                </span>
              </div>
              <div className="p-7 sm:p-8 flex-1 flex flex-col">
                <h3 className="text-2xl font-extrabold text-ink mb-1">NEKARA ／ OLLAUP</h3>
                <p className="text-brand-yellow font-semibold text-sm mb-4">コラボレーション商品</p>
                <p className="text-zinc-600 text-sm leading-relaxed mb-6">
                  UQIYO とともにつくる、暮らしの新習慣。各ブランドとのコラボレーションで、
                  一人ひとりの毎日に寄り添う商品を企画・展開していきます。
                </p>
                <div className="mt-auto flex flex-wrap gap-2">
                  {['NEKARA', 'OLLAUP'].map((tag) => (
                    <span key={tag} className="px-3 py-1.5 rounded-lg bg-black/5 text-zinc-700 text-xs">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Philosophy Sections */}
      <section className="section-padding border-t border-black/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-32">
            {philosophies.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
              >
                {/* Content */}
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="w-16 h-px bg-brand-yellow/30 mb-8" />
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-brand-yellow/10 flex items-center justify-center">
                      <item.icon className="w-6 h-6 text-brand-yellow" />
                    </div>
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-bold text-ink mb-6">
                    {item.title}
                  </h2>
                  <p className="text-lg text-zinc-600 leading-relaxed whitespace-pre-line">
                    {item.content}
                  </p>
                </div>

                {/* Visual */}
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <div className="group relative aspect-square rounded-3xl bg-white border border-black/10 shadow-sm hover:shadow-xl hover:border-brand-yellow/40 transition-all duration-500 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                    />
                    <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-black/80 backdrop-blur-sm text-brand-yellow text-[11px] font-bold tracking-widest">
                      {item.badge}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ライブ・EC・リテール 闭环图 */}
      <section className="section-padding border-t border-black/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold text-ink mb-4">
              ライブ <span className="text-brand-yellow">×</span> EC <span className="text-brand-yellow">×</span> リテール
            </h2>
            <p className="text-zinc-600">一つの流れとして設計する</p>
          </motion.div>

          {/* 3チャネル ビジュアル導線 */}
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8 relative">
            {[
              {
                tag: '01 / LIVE',
                title: 'ライブ',
                desc: 'リアルタイムの実演と対話で、商品の価値を伝える。',
                image: '/imgs/business/livewall_live.jpg',
              },
              {
                tag: '02 / EC',
                title: 'EC',
                desc: 'TikTok Shop・モール・公式ECで、すぐに購入できる導線。',
                image: '/imgs/business/tomacho_pack.jpg',
              },
              {
                tag: '03 / RETAIL',
                title: 'リテール',
                desc: 'バラエティショップ・ドラッグストアなど、街の店頭へ。',
                image: '/imgs/brands/retail-store.svg',
              },
            ].map((node, i) => (
              <motion.div
                key={node.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className="card-glass rounded-3xl overflow-hidden relative group hover:border-brand-yellow/40 hover:shadow-xl transition-all duration-300"
              >
                <div className="relative h-52 overflow-hidden bg-white">
                  <img
                    src={node.image}
                    alt={node.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-brand-yellow text-ink text-xs font-extrabold tracking-wider">
                    {node.tag}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-ink mb-2">{node.title}</h3>
                  <p className="text-zinc-600 text-sm leading-relaxed">{node.desc}</p>
                </div>
                {i < 2 && (
                  <div className="hidden md:flex absolute top-1/2 -right-6 lg:-right-7 z-20 w-10 h-10 rounded-full bg-brand-yellow border-4 border-[#F3F4F6] items-center justify-center shadow">
                    <ArrowRight className="w-5 h-5 text-ink" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 flex justify-center"
          >
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-brand-yellow/15 border border-brand-yellow/30 text-ink text-sm font-semibold">
              <RefreshCw className="w-4 h-4 text-ink" />
              店頭・ECの購入データを、次のライブ企画へ還元する一つの循環
            </div>
          </motion.div>

          {/* 日本美妆渠道 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-16"
          >
            <p className="text-center text-zinc-500 text-sm mb-6">主要販売チャネル</p>
            <div className="flex flex-wrap justify-center gap-3">
              {channels.map((channel, index) => (
                <motion.div
                  key={channel.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="px-4 py-2 rounded-full bg-black/5 border border-black/10 text-zinc-700 text-sm hover:border-brand-yellow/30 hover:text-brand-yellow transition-all"
                >
                  {channel.name}
                  <span className="text-zinc-500 text-xs ml-2">{channel.type}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Foundation Section */}
      <section className="section-padding border-t border-black/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-16 h-px bg-brand-yellow/30 mx-auto mb-8" />
            <h2 className="text-3xl sm:text-4xl font-bold text-ink mb-8">
              それが、私たちの<span className="text-gradient">基盤</span>。
            </h2>
            <div className="grid sm:grid-cols-3 gap-8 mt-12">
              {[
                { title: '構造', desc: 'リソースではない' },
                { title: '判断', desc: '表面的な露出でもない' },
                { title: '連続性', desc: 'それが私たちの基盤' },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="p-6 rounded-2xl card-glass relative overflow-hidden group hover:border-brand-yellow/30 transition-all"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-brand-yellow/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <h3 className="text-2xl font-bold text-brand-yellow mb-2 relative z-10">{item.title}</h3>
                  <p className="text-zinc-600 text-sm relative z-10">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding border-t border-black/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-ink mb-6">
              ブランドの<span className="text-gradient">成長</span>を、一緒に。
            </h2>
            <a
              href="/contact"
              className="inline-flex items-center justify-center gap-2 btn-glass-primary px-8 py-4"
            >
              お問い合せ
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default Brands;

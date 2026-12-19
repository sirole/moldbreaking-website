import { motion } from 'framer-motion';
import { Play, ShoppingBag, Truck, Store, RotateCcw } from 'lucide-react';

const GrowthLoopSection = () => {
  const steps = [
    {
      num: '01',
      en: 'TikTok LIVE',
      label: '話題を生む起点',
      desc: '実演と対話で関心を集め、台本や実演手順を他の配信者へ。',
      chips: ['実演・対話', '台本の標準化'],
      icon: Play,
      dark: true,
    },
    {
      num: '02',
      en: 'EC',
      label: 'オンライン ECの成長',
      desc: 'ライブで生まれた需要をモールと自社ECで受け止める。',
      chips: ['Amazon', '楽天市場', 'Qoo10', 'ブランド公式EC'],
      icon: ShoppingBag,
    },
    {
      num: '03',
      en: 'LIVEWALL',
      label: '街を走る移動型メディア',
      desc: 'オンラインで生まれた関心を、街での商品体験につなぐ。',
      chips: ['移動配信車', '街中ライブ'],
      icon: Truck,
      link: 'https://livewall.jp/',
    },
    {
      num: '04',
      en: 'OFFLINE',
      label: 'オフライン 店頭・施設で展開',
      desc: '暮らしの中で商品を試して買える場所を広げる。',
      chips: ['CS', 'コンビニ', 'GMS', '薬局', 'FC', '訪問販売'],
      icon: Store,
    },
  ];

  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-brand-yellow/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-yellow/10 text-brand-yellow text-sm font-medium mb-6 border border-brand-yellow/20">
            Reproducible Growth
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-ink mb-4">
            TikTok LIVEの話題を、<span className="text-gradient">ECと店頭の売上</span>へ
          </h2>
          <p className="text-zinc-600 text-base sm:text-lg max-w-2xl mx-auto">
            ライブで見つけた売り方を、別の配信者や自社商品に展開し、販路を広げる。
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`rounded-3xl p-6 flex flex-col border transition-colors ${
                step.dark
                  ? 'bg-gradient-to-br from-brand-yellow/20 to-dark-light border-brand-yellow/30'
                  : 'bg-dark-lighter/60 border-black/10 hover:border-brand-yellow/25'
              }`}
            >
              <div className="flex items-center justify-between mb-5">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${step.dark ? 'bg-brand-yellow text-ink' : 'bg-brand-yellow/10 text-brand-yellow'}`}>
                  <step.icon className="w-5 h-5" />
                </div>
                <span className="text-zinc-500 font-bold text-sm">{step.num}</span>
              </div>
              <p className="text-brand-yellow text-xs font-bold tracking-widest mb-1">{step.en}</p>
              <h3 className="text-ink font-bold text-lg mb-3">{step.label}</h3>
              <p className="text-zinc-600 text-sm leading-relaxed mb-5">{step.desc}</p>
              <div className="flex flex-wrap gap-1.5 mt-auto">
                {step.chips.map((chip) => (
                  <span key={chip} className="px-2.5 py-1 rounded-md bg-black/5 text-zinc-700 text-xs">
                    {chip}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Feedback Loop */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="rounded-2xl bg-dark-light border border-brand-yellow/20 p-5 flex flex-col sm:flex-row items-center justify-center gap-3 text-center"
        >
          <div className="flex items-center gap-2 text-brand-yellow font-semibold text-sm">
            <RotateCcw className="w-4 h-4" />
            レビュー・UGC・再購入
          </div>
          <span className="text-zinc-600 hidden sm:inline">|</span>
          <p className="text-zinc-700 text-sm">
            購入者の声を、次の配信と商品企画へ。TOMACHOで販売手法を検証します。
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default GrowthLoopSection;

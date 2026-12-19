import { motion } from 'framer-motion';
import { Play, ShoppingBag, Truck, Store, RotateCcw } from 'lucide-react';
import { useLang, pick } from '../../i18n';
import { home } from '../../i18n/home';

const GrowthLoopSection = () => {
  const { lang } = useLang();
  const g = home.growthLoop;
  const steps = [
    {
      num: '01',
      en: 'TikTok LIVE',
      label: pick({ ja: '話題を生む起点', en: 'Where buzz begins', zh: '制造话题的起点', ko: '화제의 출발점' }, lang),
      desc: pick({ ja: '実演と対話で関心を集め、台本や実演手順を他の配信者へ。', en: 'Build interest with demos and dialogue; pass scripts and demo procedures to other streamers.', zh: '以实景演示与对话吸引关注，并将脚本与演示流程复制给其他主播。', ko: '시연과 대화로 관심을 모으고, 대본과 시연 절차를 다른 방송자에게 전달.' }, lang),
      chips: [pick({ ja: '実演・対話', en: 'Demo · Dialogue', zh: '演示・对话', ko: '시연·대화' }, lang), pick({ ja: '台本の標準化', en: 'Script standardization', zh: '脚本标准化', ko: '대본 표준화' }, lang)],
      icon: Play,
      dark: true,
    },
    {
      num: '02',
      en: 'EC',
      label: pick({ ja: 'オンライン ECの成長', en: 'Growing online EC', zh: '线上 EC 的增长', ko: '온라인 EC 성장' }, lang),
      desc: pick({ ja: 'ライブで生まれた需要をモールと自社ECで受け止める。', en: 'Capture demand born on live through malls and our own EC.', zh: '承接直播中产生的需求，导流至商城与自有 EC。', ko: '라이브에서 생긴 수요를 몰과 자사 EC로 받아냅니다.' }, lang),
      chips: ['Amazon', '楽天市場', 'Qoo10', pick({ ja: 'ブランド公式EC', en: 'Brand official EC', zh: '品牌官方 EC', ko: '브랜드 공식 EC' }, lang)],
      icon: ShoppingBag,
    },
    {
      num: '03',
      en: 'LIVEWALL',
      label: pick({ ja: '街を走る移動型メディア', en: 'Mobile media on the streets', zh: '穿梭于街头的移动媒体', ko: '거리를 누비는 이동형 미디어' }, lang),
      desc: pick({ ja: 'オンラインで生まれた関心を、街での商品体験につなぐ。', en: 'Turn online interest into hands-on product experiences in the streets.', zh: '把线上产生的关注连接到街头的商品体验。', ko: '온라인에서 생긴 관심을 거리의 상품 경험으로 연결.' }, lang),
      chips: [pick({ ja: '移動配信車', en: 'Mobile broadcast vehicle', zh: '移动直播车', ko: '이동 방송 차량' }, lang), pick({ ja: '街中ライブ', en: 'Street live', zh: '街头直播', ko: '거리 라이브' }, lang)],
      icon: Truck,
      link: 'https://livewall.jp/',
    },
    {
      num: '04',
      en: 'OFFLINE',
      label: pick({ ja: 'オフライン 店頭・施設で展開', en: 'Offline: stores & facilities', zh: '线下：店铺与设施展开', ko: '오프라인 매장·시설 확대' }, lang),
      desc: pick({ ja: '暮らしの中で商品を試して買える場所を広げる。', en: 'Expand places where people can try and buy products in everyday life.', zh: '拓展日常生活中可以体验并购买商品的场所。', ko: '일상 속에서 상품을 체험하고 살 수 있는 장소를 넓힙니다.' }, lang),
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
            {pick(g.tag, lang)}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-ink mb-4">
            {pick(g.title1, lang)}<span className="text-gradient">{pick(g.title2, lang)}</span>{pick(g.title3, lang)}
          </h2>
          <p className="text-zinc-600 text-base sm:text-lg max-w-2xl mx-auto">
            {pick(g.lead, lang)}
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
            {pick(g.barLabel, lang)}
          </div>
          <span className="text-zinc-600 hidden sm:inline">|</span>
          <p className="text-zinc-700 text-sm">
            {pick(g.barBody, lang)}
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default GrowthLoopSection;

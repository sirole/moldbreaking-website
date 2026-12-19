import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Package, MessageCircle, Repeat } from 'lucide-react';
import { useLang, pick } from '../../i18n';
import { home } from '../../i18n/home';

const FlywheelSection = () => {
  const { lang } = useLang();
  const f = home.flywheel;
  const steps = [
    {
      num: '01',
      tag: 'TikTok Shop',
      title: 'TikTok LIVE',
      lead: pick({ ja: '悩みと購買を捉える', en: 'Capture needs and purchases', zh: '捕捉需求与购买', ko: '고민과 구매를 포착' }, lang),
      desc: pick({ ja: '商品への質問から実際の購買までを、一つの配信で検証する。', en: 'Validate everything from product questions to actual purchases in a single broadcast.', zh: '在一个直播间内验证从商品咨询到实际购买的完整链路。', ko: '상품 질문부터 실제 구매까지를 하나의 방송으로 검증합니다.' }, lang),
      points: [
        pick({ ja: '実演と対話で関心を集める', en: 'Build interest through demos and dialogue', zh: '以实景演示与互动吸引关注', ko: '시연과 대화로 관심을 모으기' }, lang),
        pick({ ja: '購入理由・質問をリアルタイムに把握', en: 'Grasp purchase reasons and questions in real time', zh: '实时掌握购买理由与提问', ko: '구매 이유·질문을 실시간 파악' }, lang),
      ],
      icon: Play,
      image: '/imgs/business/livewall_live.jpg',
      accent: 'bg-cyan-400/15 text-cyan-300',
    },
    {
      num: '02',
      tag: 'Product Validation',
      title: 'SPRX',
      lead: pick({ ja: '商品と売り方を磨く', en: 'Refine the product and the pitch', zh: '打磨商品与卖法', ko: '상품과 판매법을 다듬기' }, lang),
      desc: pick({ ja: '5時間のライブ配信で GMV 5,500万円。商品・セット・訴求を磨き上げる。', en: '¥55M GMV in a 5-hour live broadcast. Refining products, sets, and appeals.', zh: '5 小时直播 GMV 5,500 万日元。不断打磨商品、套装与卖点。', ko: '5시간 라이브 방송 GMV 5,500만 엔. 상품·세트·어필을 갈고닦습니다.' }, lang),
      points: [
        pick({ ja: '悩みを聞き、セットを提案', en: 'Listen to concerns and propose sets', zh: '倾听需求，提案套装', ko: '고민을 듣고 세트를 제안' }, lang),
        pick({ ja: '使い方を実演し、別ブランドでも検証', en: 'Demo usage and validate with other brands too', zh: '演示用法，并跨品牌验证', ko: '사용법을 시연하고 다른 브랜드에서도 검증' }, lang),
      ],
      icon: Package,
      image: '/imgs/business/spx_live.jpg',
      accent: 'bg-pink-400/15 text-pink-300',
    },
    {
      num: '03',
      tag: 'Life AI Partner',
      title: 'UQIYO',
      lead: pick({ ja: '一人ひとりの継続を支える', en: 'Support each person’s continuity', zh: '支持每个人的持续坚持', ko: '개개인의 지속을 지원' }, lang),
      desc: pick({ ja: '暮らしのAIパートナー UQIYO が、購入後の継続と暮らしをそばで支える。', en: 'UQIYO, your AI partner for everyday life, supports continuity and daily life after purchase.', zh: '生活 AI 伙伴 UQIYO 在身边支持购后的持续使用与日常生活。', ko: '일상의 AI 파트너 UQIYO가 구매 후의 지속과 일상을 곁에서 지원합니다.' }, lang),
      points: [
        pick({ ja: '購入後の体験と習慣づけを支援', en: 'Support post-purchase experience and habit-building', zh: '支持购后体验与习惯养成', ko: '구매 후 경험과 습관화 지원' }, lang),
        pick({ ja: 'muniCARE・自社商品・機器へ展開', en: 'Expanding to muniCARE, own products, and devices', zh: '向 muniCARE、自有商品与设备拓展', ko: 'muniCARE·자사 상품·기기로 확대' }, lang),
      ],
      icon: MessageCircle,
      image: '/imgs/business/uqiyo_bust.jpg',
      accent: 'bg-brand-yellow/15 text-brand-yellow',
    },
  ];

  return (
    <section className="section-padding relative overflow-hidden border-t border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-yellow/10 text-brand-yellow text-sm font-medium mb-6 border border-brand-yellow/20">
            {pick(f.tag, lang)}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-ink mb-4">
            {pick(f.title1, lang)}<span className="text-gradient">{pick(f.title2, lang)}</span>{pick(f.title3, lang)}
          </h2>
          <p className="text-zinc-600 text-base sm:text-lg max-w-2xl mx-auto">
            {pick(f.lead, lang)}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8 relative">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="relative"
            >
              <div className="card-glass rounded-3xl overflow-hidden h-full flex flex-col group hover:border-brand-yellow/30 transition-all duration-500">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={step.image}
                    alt={step.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className={`w-9 h-9 rounded-xl ${step.accent} backdrop-blur-md flex items-center justify-center`}>
                      <step.icon className="w-4 h-4" />
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-[11px] text-zinc-100 font-medium">
                      {step.tag}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-brand-yellow font-bold text-xs tracking-widest mb-2">STEP {step.num}</p>
                  <h3 className="text-2xl font-bold text-ink mb-1">{step.title}</h3>
                  <p className="text-lg font-semibold text-ink/90 mb-3">{step.lead}</p>
                  <p className="text-zinc-600 text-sm leading-relaxed mb-5">{step.desc}</p>

                  <ul className="space-y-2 mt-auto">
                    {step.points.map((p) => (
                      <li key={p} className="flex items-center gap-2 text-xs text-zinc-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-yellow shrink-0" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {i < steps.length - 1 && (
                <div className="hidden lg:flex absolute top-1/2 -right-6 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-brand-yellow items-center justify-center shadow-glow-sm">
                  <ArrowRight className="w-4 h-4 text-ink" />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Bottom Yellow Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 rounded-2xl bg-gradient-to-r from-brand-yellow to-brand-gold p-6 flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3 text-center md:text-left">
            <Repeat className="w-5 h-5 text-ink shrink-0 hidden md:block" />
            <p className="text-ink font-bold text-base sm:text-lg">
              {pick(f.bar, lang)}
            </p>
          </div>
          <Link
            to="/business"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-ink text-white text-sm font-semibold hover:opacity-90 transition-opacity shrink-0"
          >
            {pick(f.cta, lang)}
            <ArrowRight className="w-4 h-4 text-brand-yellow" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default FlywheelSection;

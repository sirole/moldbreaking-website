import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Package, MessageCircle, Repeat } from 'lucide-react';

const FlywheelSection = () => {
  const steps = [
    {
      num: '01',
      tag: 'TikTok Shop',
      title: 'TikTok LIVE',
      lead: '悩みと購買を捉える',
      desc: '商品への質問から実際の購買までを、一つの配信で検証する。',
      points: ['実演と対話で関心を集める', '購入理由・質問をリアルタイムに把握'],
      icon: Play,
      image: '/imgs/business/livewall_live.jpg',
      accent: 'bg-cyan-400/15 text-cyan-300',
    },
    {
      num: '02',
      tag: 'Product Validation',
      title: 'SPRX',
      lead: '商品と売り方を磨く',
      desc: '5時間のライブ配信で GMV 5,500万円。商品・セット・訴求を磨き上げる。',
      points: ['悩みを聞き、セットを提案', '使い方を実演し、別ブランドでも検証'],
      icon: Package,
      image: '/imgs/business/spx_live.jpg',
      accent: 'bg-pink-400/15 text-pink-300',
    },
    {
      num: '03',
      tag: 'Life AI Partner',
      title: 'UQIYO',
      lead: '一人ひとりの継続を支える',
      desc: '暮らしのAIパートナー UQIYO が、購入後の継続と暮らしをそばで支える。',
      points: ['購入後の体験と習慣づけを支援', 'muniCARE・自社商品・機器へ展開'],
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
            The Flywheel
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-ink mb-4">
            商品企画と販売実証を、<span className="text-gradient">ひとつの現場</span>で回す
          </h2>
          <p className="text-zinc-600 text-base sm:text-lg max-w-2xl mx-auto">
            ライブの現場で得た購買の知見を、商品企画と購入後の支援へ。
            この回路が、MoldBreakingの成長の原点です。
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
              購買理由を商品企画に生かし、購入後の支援にも広げる。
            </p>
          </div>
          <Link
            to="/business"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-ink text-white text-sm font-semibold hover:opacity-90 transition-opacity shrink-0"
          >
            事業の詳細へ
            <ArrowRight className="w-4 h-4 text-brand-yellow" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default FlywheelSection;

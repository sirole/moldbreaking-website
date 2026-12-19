import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Flag, CheckCircle2, Globe2, Store } from 'lucide-react';

const RoadmapPreview = () => {
  const milestones = [
    {
      year: '2027',
      title: '日本で検証',
      items: ['自社EC・モール・店頭', '機器連携を検証'],
      icon: CheckCircle2,
      highlight: false,
    },
    {
      year: '2028',
      title: '国内加速、海外拡大',
      items: ['サブスクサービス本格始動', '海外事業マルチ展開'],
      icon: Globe2,
      highlight: false,
    },
    {
      year: '2029',
      title: '柱事業成長、上場準備',
      items: ['自社商品の更なる成長フェーズ', '定期便サービス普及'],
      icon: Store,
      highlight: false,
    },
    {
      year: '2030',
      title: 'Nasdaq上場を目指す',
      items: ['売上500億円', '年間100万利用世帯', '時価総額10億米ドル以上'],
      icon: Flag,
      highlight: true,
    },
  ];

  return (
    <section className="section-padding bg-dark-light/50 border-y border-black/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-brand-yellow/10 text-brand-yellow text-sm font-medium mb-5 border border-brand-yellow/20">
              2030 Roadmap
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-ink mb-3">
              2027年の検証から、<span className="text-gradient">2030年の展開</span>へ
            </h2>
            <p className="text-zinc-600 text-base sm:text-lg">
              検証から国内加速、そして米国資本市場への挑戦へ。
            </p>
          </div>
          <Link
            to="/vision2030"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-brand-yellow/40 text-brand-yellow font-semibold hover:bg-brand-yellow hover:text-ink transition-all shrink-0"
          >
            VISION 2030 を見る
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {milestones.map((m, i) => (
            <motion.div
              key={m.year}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className={`rounded-3xl p-7 border flex flex-col ${
                m.highlight
                  ? 'bg-gradient-to-br from-brand-yellow to-brand-gold text-ink border-brand-yellow shadow-glow'
                  : 'card-glass'
              }`}
            >
              <div className="flex items-center justify-between mb-6">
                <span className={`text-3xl font-extrabold ${m.highlight ? 'text-ink' : 'text-brand-yellow'}`}>
                  {m.year}
                </span>
                <m.icon className={`w-6 h-6 ${m.highlight ? 'text-ink' : 'text-brand-yellow/70'}`} />
              </div>
              <h3 className={`text-lg font-bold mb-4 ${m.highlight ? 'text-ink' : 'text-ink'}`}>
                {m.title}
              </h3>
              <ul className="space-y-2.5">
                {m.items.map((item) => (
                  <li
                    key={item}
                    className={`text-sm leading-snug flex items-start gap-2 ${
                      m.highlight ? 'text-ink/90 font-semibold' : 'text-zinc-600'
                    }`}
                  >
                    <span className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${m.highlight ? 'bg-dark' : 'bg-brand-yellow'}`} />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <p className="text-zinc-500 text-xs mt-5 text-center md:text-left">
          ※2027年以降は計画・検証項目。上場と時価総額は経営目標です。
        </p>
      </div>
    </section>
  );
};

export default RoadmapPreview;

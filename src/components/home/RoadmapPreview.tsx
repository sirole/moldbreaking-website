import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Flag, CheckCircle2, Globe2, Store } from 'lucide-react';
import { useLang, pick } from '../../i18n';
import { home } from '../../i18n/home';

const RoadmapPreview = () => {
  const { lang } = useLang();
  const r = home.roadmap;
  const milestones = [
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
              {pick(r.tag, lang)}
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-ink mb-3">
              {pick(r.title, lang)}
            </h2>
            <p className="text-zinc-600 text-base sm:text-lg">
              {pick(r.lead, lang)}
            </p>
          </div>
          <Link
            to="/vision2030"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-brand-yellow/40 text-brand-yellow font-semibold hover:bg-brand-yellow hover:text-ink transition-all shrink-0"
          >
            {pick(r.moreCta, lang)}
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
          {pick(r.footnote, lang)}
        </p>
      </div>
    </section>
  );
};

export default RoadmapPreview;

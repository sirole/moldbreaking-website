import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, TrendingUp } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useLang, pick } from '../i18n';
import { home } from '../i18n/home';

const Hero = () => {
  const { lang } = useLang();
  const t = home.hero;
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0.5, y: 0.5 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.6], [0, 80]);

  return (
    <section
      ref={containerRef}
      onMouseMove={(e) => {
        setMousePosition({
          x: e.clientX / window.innerWidth,
          y: e.clientY / window.innerHeight,
        });
      }}
      className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-16"
    >
      {/* Glowing Orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-[520px] h-[520px] rounded-full z-[1] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255, 226, 37, 0.14) 0%, transparent 60%)',
        }}
        animate={{
          x: (mousePosition.x - 0.5) * 80,
          y: (mousePosition.y - 0.5) * 80,
        }}
        transition={{ type: 'spring', stiffness: 50, damping: 20 }}
      />
      <motion.div
        className="absolute bottom-1/4 right-10 w-[460px] h-[460px] rounded-full z-[1] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255, 165, 60, 0.12) 0%, transparent 65%)',
        }}
        animate={{
          x: (mousePosition.x - 0.5) * -60,
          y: (mousePosition.y - 0.5) * -60,
        }}
        transition={{ type: 'spring', stiffness: 50, damping: 20 }}
      />

      {/* Floating Particles */}
      <div className="absolute inset-0 z-[2] pointer-events-none overflow-hidden">
        {[...Array(24)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1.5 h-1.5 bg-brand-yellow rounded-full"
            style={{
              left: `${6 + (i % 12) * 8}%`,
              top: `${12 + Math.floor(i / 12) * 62}%`,
            }}
            animate={{
              y: [0, -36, 0],
              opacity: [0.2, 0.85, 0.2],
            }}
            transition={{
              duration: 3 + (i % 3),
              repeat: Infinity,
              delay: i * 0.12,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      <motion.div
        style={{ opacity, y }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full"
      >
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-yellow/10 border border-brand-yellow/30 mb-8"
            >
              <Sparkles className="w-4 h-4 text-brand-yellow" />
              <span className="text-brand-yellow text-sm font-semibold tracking-wide">
                {pick(t.kicker, lang)}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-bold text-ink leading-[1.18] tracking-tight mb-8"
            >
              {lang === 'ja' ? (
                <>
                  TikTokで磨いた
                  <br />
                  知見を、
                  <span className="text-gradient text-glow">UQIYO</span>で
                  <br className="hidden sm:block" />
                  暮らしへ。
                </>
              ) : (
                <>
                  {pick(t.title1, lang)}
                  <br />
                  <span className="text-gradient text-glow">UQIYO</span>{lang === 'ko' ? '' : ' '}
                  {pick(t.title2, lang)}
                </>
              )}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-lg sm:text-xl text-ink font-semibold mb-4"
            >
              {pick({ ja: '商品企画と販売実証を、ひとつの現場で回す。', en: 'Product planning and sales validation in one place.', zh: '商品企划与销售实证在同一个现场运转。', ko: '상품 기획과 판매 검증을 하나의 현장에서 돌립니다.' }, lang)}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.62 }}
              className="text-zinc-600 text-sm sm:text-base leading-relaxed max-w-xl mx-auto lg:mx-0 mb-10"
            >
              {pick(t.lead, lang)}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.75 }}
              className="flex flex-wrap gap-4 justify-center lg:justify-start"
            >
              <Link
                to="/business"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-brand-yellow to-brand-gold text-ink font-bold hover:opacity-95 transition-all shadow-glow"
              >
                <span>{pick(t.businessBtn, lang)}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/vision2030"
                className="group inline-flex items-center justify-center gap-2 btn-glass-outline px-8 py-4"
              >
                <span>VISION 2030</span>
              </Link>
            </motion.div>

            {/* Key Verified Metrics */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="mt-12 grid grid-cols-3 gap-4 sm:gap-6 max-w-lg mx-auto lg:mx-0 text-center lg:text-left"
            >
              {[
                { value: lang === 'en' ? '¥230M+' : lang === 'zh' ? '超2.3亿日元' : lang === 'ko' ? '2.3억 엔+' : '2.3億円超', label: pick(t.stats.gmv, lang) },
                { value: lang === 'en' ? '¥55M' : lang === 'zh' ? '5,500万日元' : lang === 'ko' ? '5,500만 엔' : '5,500万円', label: pick(t.stats.spx, lang) },
                { value: '100+', label: pick(t.stats.brands, lang) },
              ].map((stat) => (
                <div key={stat.label} className="border-l-2 border-brand-yellow/30 pl-3 text-left">
                  <div className="text-xl sm:text-2xl font-bold text-ink">{stat.value}</div>
                  <div className="text-zinc-500 text-[11px] sm:text-xs mt-1">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Visual - UQIYO Character */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.35 }}
            className="lg:col-span-5 relative max-w-md mx-auto w-full"
          >
            <div className="relative rounded-[2.5rem] overflow-hidden bg-gradient-to-b from-[#F4F5FA] via-[#EEF0F7] to-[#FFE225]/90 border border-black/20 shadow-2xl aspect-[4/5]">
              {/* Decorative rings */}
              <div className="absolute top-10 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full bg-brand-yellow/40 blur-2xl" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_80%,rgba(255,226,37,0.55),transparent_60%)]" />

              <motion.img
                src="/imgs/business/uqiyo_hero.webp"
                alt="UQIYO 暮らしのAIパートナー"
                className="relative z-10 w-full h-full object-contain object-bottom"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              />

              {/* Top badge */}
              <div className="absolute top-5 left-5 z-20 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-brand-yellow/40 text-[11px] font-semibold text-brand-yellow tracking-wider">
                MOLDBREAKING CHARACTER
              </div>

              {/* Character name card */}
              <div className="absolute bottom-5 left-5 right-5 z-20 flex items-end justify-between">
                <div className="rounded-2xl bg-black/80 backdrop-blur-md border border-white/15 px-4 py-3">
                  <p className="text-brand-yellow font-bold text-lg leading-none">UQIYO</p>
                  <p className="text-zinc-200 text-xs mt-1.5">暮らしのAIパートナー</p>
                </div>
                <div className="rounded-2xl bg-brand-yellow text-ink px-3.5 py-2 text-right shadow-lg">
                  <p className="text-[10px] font-semibold leading-tight">2030</p>
                  <p className="text-xs font-extrabold leading-tight">NASDAQ</p>
                </div>
              </div>
            </div>

            {/* Floating achievement chip */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="hidden sm:flex items-center gap-3 absolute -top-6 -right-6 z-30 rounded-2xl bg-white border border-black/10 backdrop-blur-xl px-4 py-3 shadow-xl"
            >
              <div className="w-9 h-9 rounded-xl bg-brand-yellow/15 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-brand-yellow" />
              </div>
              <div>
                <p className="text-ink text-xs font-bold">TikTok Shop Japan Awards 2026</p>
                <p className="text-brand-yellow text-[10px]">Best LIVE Commerce Creator 受賞</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#F3F4F6] to-transparent z-[5]" />
    </section>
  );
};

export default Hero;

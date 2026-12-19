import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowRight, ArrowDown, Building2, Users } from 'lucide-react';
import { useLang, pick } from '../../i18n';
import { home } from '../../i18n/home';

const BrandHubSection = () => {
  const { lang } = useLang();
  const h = home.hub;
  const coreBrand = {
    name: 'UQIYO',
    sub: 'ウキヨ',
    category: pick(h.coreCategory, lang),
    lead: pick(h.coreLead, lang),
    desc: pick(h.coreDesc, lang),
    tags: [pick(h.coreTags.a, lang), pick(h.coreTags.b, lang), pick(h.coreTags.c, lang), pick(h.coreTags.d, lang)],
    image: '/imgs/business/uqiyo_hub.jpg',
    href: 'https://uqiyo.ai/',
  };

  const subBrands = [
    {
      name: 'TOMACHO',
      sub: 'トマチョ',
      category: pick(h.tomachoCat, lang),
      desc: pick(h.tomachoDesc, lang),
      tags: [pick(h.tomachoTags.a, lang), pick(h.tomachoTags.b, lang), pick(h.tomachoTags.c, lang)],
      image: '/imgs/business/tomacho_cover.jpg',
      href: 'https://tomacho.jp/',
      external: true,
      ctaLabel: '公式サイトを見る',
    },
    {
      name: 'LIVEWALL',
      sub: 'ライブウォール',
      category: pick(h.livewallCat, lang),
      desc: pick(h.livewallDesc, lang),
      tags: [pick(h.livewallTags.a, lang), pick(h.livewallTags.b, lang), pick(h.livewallTags.c, lang)],
      image: '/imgs/business/livewall_wrap.jpg',
      href: 'https://livewall.jp/',
      external: true,
      ctaLabel: '公式サイトを見る',
    },
    {
      name: 'muniCARE',
      sub: 'ムニケア',
      category: pick(h.municareCat, lang),
      desc: pick(h.municareDesc, lang),
      tags: [pick(h.municareTags.a, lang), pick(h.municareTags.b, lang), pick(h.municareTags.c, lang)],
      image: '/imgs/business/municare.jpg',
      href: 'https://municare.ai/',
      external: true,
      ctaLabel: '公式サイトを見る',
    },
  ];

  const serviceLinks = [
    {
      icon: Building2,
      title: 'BRANDS',
      subtitle: pick(h.brandsTitle, lang),
      desc: pick(h.brandsDesc, lang),
      to: '/brands',
    },
    {
      icon: Users,
      title: 'CREATORS',
      subtitle: pick(h.creatorsTitle, lang),
      desc: pick(h.creatorsDesc, lang),
      to: '/creators',
    },
  ];

  return (
    <section className="section-padding bg-dark-light/40 border-y border-black/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-yellow/10 text-brand-yellow text-sm font-medium mb-6 border border-brand-yellow/20">
            {pick(h.tag, lang)}
          </span>
          <h2 className="text-[26px] sm:text-4xl lg:text-5xl font-bold text-ink mb-4 leading-snug">
            {pick(h.title, lang)}
          </h2>
          <p className="text-zinc-600 text-base sm:text-lg max-w-2xl mx-auto">
            {pick(h.lead, lang)}
          </p>
        </motion.div>

        {/* Top: UQIYO Core Hub */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="card-glass rounded-[2rem] overflow-hidden grid lg:grid-cols-12 border-brand-yellow/25 shadow-xl relative"
        >
          <div className="lg:col-span-5 relative min-h-[280px] sm:min-h-[340px] bg-white overflow-hidden">
            <img
              src={coreBrand.image}
              alt="UQIYO 暮らしのAIパートナー"
              className="absolute inset-0 w-full h-full object-cover object-[center_25%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-white/10" />
            <span className="absolute top-5 left-5 px-3.5 py-1.5 rounded-full bg-brand-yellow text-ink text-[11px] font-extrabold tracking-widest shadow">
              {pick(h.corePlatform, lang)}
            </span>
          </div>
          <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="text-brand-yellow font-semibold text-xs sm:text-sm tracking-widest">{coreBrand.category}</span>
            </div>
            <div className="flex items-baseline gap-3 mb-2">
              <h3 className="text-4xl sm:text-5xl font-extrabold text-ink tracking-tight">{coreBrand.name}</h3>
              <span className="text-zinc-500 text-sm">（{coreBrand.sub}）</span>
            </div>
            <p className="text-lg font-bold text-ink mb-4">{coreBrand.lead}</p>
            <p className="text-zinc-600 text-sm sm:text-base leading-relaxed mb-6">{coreBrand.desc}</p>

            <div className="flex flex-wrap gap-2 mb-8">
              {coreBrand.tags.map((tag) => (
                <span key={tag} className="px-3 py-1.5 rounded-full bg-brand-yellow/15 text-ink text-xs font-semibold border border-brand-yellow/25">
                  {tag}
                </span>
              ))}
            </div>

            <div>
              <a
                href={coreBrand.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand-yellow text-ink font-bold text-sm hover:opacity-90 transition-opacity"
              >
                {pick(h.coreCta, lang)}
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Hub-and-spoke connector: UQIYO branching into 3 services */}
        <div className="relative h-20 md:h-24 flex items-center justify-center" aria-hidden="true">
          <svg className="hidden md:block w-full h-full overflow-visible" viewBox="0 0 1200 96" preserveAspectRatio="none">
            <path
              d="M600 0 V38 M200 38 H1000 M200 38 V80 M600 38 V80 M1000 38 V80"
              fill="none"
              stroke="#EAB308"
              strokeWidth="2.5"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <svg className="hidden md:block absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1200 96">
            <path d="M194 76 L200 86 L206 76 Z" fill="#EAB308" />
            <path d="M594 76 L600 86 L606 76 Z" fill="#EAB308" />
            <path d="M994 76 L1000 86 L1006 76 Z" fill="#EAB308" />
          </svg>
          <ArrowDown className="md:hidden w-6 h-6 text-amber-600" />
        </div>

        {/* Bottom: TOMACHO / LIVEWALL / muniCARE */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-10">
          {subBrands.map((brand, i) => {
            const inner = (
              <>
                <div className="relative h-52 overflow-hidden bg-black">
                  <img
                    src={brand.image}
                    alt={brand.name}
                    loading="lazy"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider bg-black/60 text-brand-yellow backdrop-blur-md">
                    {brand.category}
                  </span>
                  <span className="absolute bottom-4 right-4 w-9 h-9 rounded-full bg-brand-yellow text-ink flex items-center justify-center group-hover:scale-110 transition-transform">
                    {brand.external ? <ArrowUpRight className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                  </span>
                </div>

                <div className="p-6 sm:p-7 flex-1 flex flex-col">
                  <div className="flex items-baseline gap-2 mb-3">
                    <h3 className="text-2xl font-bold text-ink group-hover:text-amber-600 transition-colors">
                      {brand.name}
                    </h3>
                    <span className="text-zinc-500 text-xs">（{brand.sub}）</span>
                  </div>
                  <p className="text-zinc-600 text-sm leading-relaxed mb-5">{brand.desc}</p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {brand.tags.map((tag) => (
                      <span key={tag} className="px-2.5 py-1 rounded-md bg-black/5 text-zinc-700 text-[11px] border border-black/5">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto pt-4 border-t border-black/5 flex items-center justify-between text-sm">
                    <span className="font-semibold text-ink group-hover:text-amber-600 transition-colors">{pick(h.officialCta, lang)}</span>
                    {brand.external && <span className="text-zinc-500 text-xs">{pick(h.newTab, lang)}</span>}
                  </div>
                </div>
              </>
            );

            const cardClass =
              'group rounded-3xl bg-white border border-black/10 overflow-hidden hover:border-brand-yellow/60 hover:-translate-y-1.5 transition-all duration-500 flex flex-col shadow-md hover:shadow-xl h-full';

            return (
              <motion.div
                key={brand.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
              >
                {brand.external ? (
                  <a href={brand.href} target="_blank" rel="noopener noreferrer" className={cardClass}>
                    {inner}
                  </a>
                ) : (
                  <Link to={brand.href} className={cardClass}>
                    {inner}
                  </Link>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* 2 Core Business Links */}
        <div className="grid md:grid-cols-2 gap-6">
          {serviceLinks.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <Link
                to={item.to}
                className="group flex items-start gap-5 rounded-3xl card-glass p-6 hover:border-brand-yellow/30 transition-all h-full"
              >
                <div className="w-12 h-12 rounded-2xl bg-brand-yellow/15 flex items-center justify-center shrink-0">
                  <item.icon className="w-6 h-6 text-amber-600" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-amber-600 text-xs font-bold tracking-widest">{item.title}</span>
                    <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-amber-600 group-hover:translate-x-1 transition-all" />
                  </div>
                  <h3 className="text-ink font-bold text-lg mb-2">{item.subtitle}</h3>
                  <p className="text-zinc-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandHubSection;

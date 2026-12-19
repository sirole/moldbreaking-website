import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Building2, Users } from 'lucide-react';

const BrandHubSection = () => {
  const brands = [
    {
      name: 'LIVEWALL',
      sub: 'ライブウォール',
      category: 'MEDIA & LIVE COMMERCE',
      desc: '壁を、売れるメディアへ。ホログラフィックLEDビジョンとライブコマースをつなぐ移動配信スタジオ。',
      tags: ['移動配信スタジオ', 'オフライン接点', '効果測定'],
      image: '/imgs/business/livewall_wrap.jpg',
      href: 'https://livewall.jp/',
      badgeBg: 'bg-black/50 text-white backdrop-blur-md',
    },
    {
      name: 'TOMACHO',
      sub: 'トマチョ',
      category: 'OWN BRAND',
      desc: 'トマトに、発酵という才能。長野県産トマト100%、1本に1,000億個の乳酸菌を凝縮した自社サプリメント。',
      tags: ['自社商品', '特許取得の発酵技術', 'TikTok Shop'],
      image: '/imgs/business/tomacho_product.jpg',
      href: 'https://tomacho.jp/',
      badgeBg: 'bg-black/50 text-white backdrop-blur-md',
    },
    {
      name: 'UQIYO',
      sub: 'ウキヨ',
      category: 'AI & CHARACTER IP',
      desc: '江戸から令和へ、「浮き世」を旅する看板娘。ライブコマースのアシスタントから、暮らしのAIパートナーへ。',
      tags: ['暮らしのAIパートナー', 'muniCARE', 'キャラクターIP'],
      image: '/imgs/business/uqiyo_banner.jpg',
      href: 'https://uqiyo.ai/',
      badgeBg: 'bg-black/50 text-brand-yellow backdrop-blur-md',
    },
  ];

  const serviceLinks = [
    {
      icon: Building2,
      title: 'BRANDS',
      subtitle: 'ブランド向けライブコマース・EC支援',
      desc: '商品企画・セット設計・配信運用・EC・リテール導線まで、ブランドごとに売れる構造を設計します。',
      to: '/brands',
    },
    {
      icon: Users,
      title: 'CREATORS',
      subtitle: 'クリエイター育成・共創エコシステム',
      desc: '上司のあさみを筆頭に、実績と世界観を両立するクリエイターを育成し、ブランドとつなぎます。',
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
            Brands & Services
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-ink mb-4">
            <span className="text-gradient">3つ</span>のブランド・サービス拠点
          </h2>
          <p className="text-zinc-600 text-base sm:text-lg max-w-2xl mx-auto">
            メディア、自社商品、AIキャラクター。それぞれの現場で磨いた強みが、一つのエコシステムをつくります。
          </p>
        </motion.div>

        {/* 3 Sub-brand External Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-8">
          {brands.map((brand, i) => (
            <motion.a
              key={brand.name}
              href={brand.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group rounded-3xl bg-dark border border-black/10 overflow-hidden hover:border-brand-yellow/40 hover:-translate-y-1.5 transition-all duration-500 flex flex-col shadow-xl"
            >
              <div className="relative h-56 overflow-hidden bg-black">
                <img
                  src={brand.image}
                  alt={brand.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <span className={`absolute top-4 left-4 px-3 py-1 rounded-full text-[11px] font-bold tracking-wider backdrop-blur-md ${brand.badgeBg}`}>
                  {brand.category}
                </span>
                <span className="absolute bottom-4 right-4 w-9 h-9 rounded-full bg-brand-yellow text-ink flex items-center justify-center opacity-90 group-hover:scale-110 transition-transform">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-baseline gap-2 mb-3">
                  <h3 className="text-2xl font-bold text-ink group-hover:text-brand-yellow transition-colors">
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
                  <span className="text-brand-yellow font-medium">公式サイトを見る</span>
                  <span className="text-zinc-500 text-xs">新しいタブで開きます</span>
                </div>
              </div>
            </motion.a>
          ))}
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
                  <item.icon className="w-6 h-6 text-brand-yellow" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-brand-yellow text-xs font-bold tracking-widest">{item.title}</span>
                    <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-brand-yellow group-hover:translate-x-1 transition-all" />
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

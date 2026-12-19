import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { FloatingRing, DecoLine } from '../components/GeometricShapes';

const News = () => {
  const newsList = [
    {
      date: '2026.12.10',
      tag: 'イベント',
      title: 'ライブコマースの熱量を、街と暮らしへ。',
      subtitle: '「BRAND LIVE COMMERCE NEXT」渋谷キャストにて開催',
      summary:
        '2026年12月8日、渋谷キャストにて「BRAND LIVE COMMERCE NEXT」を開催。上司のあさみと韓国クリエイター ソン・ジアが登壇し、移動型スタジオ「LIVEWALL」と暮らしのAIパートナー「UQIYO」を披露しました。',
      points: [
        '日本初ホログラフィックLEDビジョン「LIVEWALL」を初披露',
        '「Live Commerce to Retail」構想を発信',
        '2030年に100万世帯へ。2027年春「YUGARI」発売予定',
      ],
      image: '/imgs/collab/blc_next.jpg',
      href: 'https://prtimes.com/main/html/rd/p/000000030.000069490.html',
      external: true,
    },
    {
      date: '2026.11.30',
      tag: '受賞',
      title: '上司のあさみ、TikTok Shop Japan Awards 2026「Best LIVE Commerce Creator」を受賞',
      subtitle: '心が動くと、ブランドが育つ。WOWから始まるライブコマースの可能性。',
      summary:
        'TikTok Shop Japan Awards 2026（2026年11月30日開催）において、上司のあさみがクリエイター部門「Best LIVE Commerce Creator」を受賞しました。日本初開催の本アワードの受賞者として選出されました。',
      points: [
        '韓国発ブランド「SPRX」日本展開を支援',
        'TikTok Shop 単日売上5,500万円超、配信30秒で110万円超',
        '2026年10月には単月売上2億円を達成',
      ],
      image: '/imgs/collab/award_2026.jpg',
      href: 'https://prtimes.com/main/html/rd/p/000000028.000069490.html',
      external: true,
    },
  ];

  return (
    <main className="bg-dark min-h-screen pt-20">
      {/* Hero */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <FloatingRing className="w-64 h-64 border-brand-yellow/10 top-20 -left-20" delay={0} />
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
              News
            </motion.span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-ink mb-6">
              お知らせ
            </h1>
            <p className="text-zinc-600 max-w-xl mx-auto">
              MoldBreaking の最新のニュース、イベント、受賞情報をお届けします。
            </p>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <DecoLine />
        </div>
      </section>

      {/* News List */}
      <section className="section-padding border-t border-black/5">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-10">
            {newsList.map((item, i) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="card-glass rounded-[2rem] overflow-hidden grid lg:grid-cols-12"
              >
                {/* Image */}
                <div className="lg:col-span-5 relative min-h-[240px] lg:min-h-[320px] bg-black">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-black/25" />
                </div>

                {/* Content */}
                <div className="lg:col-span-7 p-7 sm:p-9 flex flex-col">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-3 py-1 rounded-full bg-brand-yellow/10 text-brand-yellow text-xs font-bold">
                      {item.tag}
                    </span>
                    <span className="text-zinc-500 text-sm">{item.date}</span>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-bold text-ink leading-snug mb-2">
                    {item.title}
                  </h2>
                  <p className="text-brand-yellow text-sm font-semibold mb-4">{item.subtitle}</p>
                  <p className="text-zinc-600 text-sm leading-relaxed mb-5">{item.summary}</p>

                  <ul className="space-y-2 mb-6">
                    {item.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2 text-sm text-zinc-700">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-yellow shrink-0" />
                        {pt}
                      </li>
                    ))}
                  </ul>

                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-brand-yellow/40 text-brand-yellow text-sm font-semibold hover:bg-brand-yellow hover:text-dark transition-all w-fit"
                  >
                    プレスリリースを読む
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>

          <p className="text-zinc-500 text-xs mt-10 text-center">
            ※画像・本文の詳細は各プレスリリース（PR TIMES）をご覧ください。
          </p>
        </div>
      </section>
    </main>
  );
};

export default News;

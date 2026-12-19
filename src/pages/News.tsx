import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { FloatingRing, DecoLine } from '../components/GeometricShapes';
import { useLang, pick } from '../i18n';
import { pages } from '../i18n/pages';

const News = () => {
  const { lang } = useLang();
  const n = pages.news;
  const newsList = [
    {
      date: '2026.12.27',
      tag: pick({ ja: 'イベント協賛', en: 'Sponsorship', zh: '活动赞助', ko: '이벤트 협찬' }, lang),
      title: pick({
        ja: '「学生ランウェイ 2026 WINTER in OSAKA」に協賛',
        en: 'Sponsoring GAKUSEI RUNWAY 2026 WINTER in OSAKA',
        zh: '赞助「学生ランウェイ 2026 WINTER in OSAKA」',
        ko: '\'학생 런웨이 2026 WINTER in OSAKA\'에 협찬',
      }, lang),
      subtitle: '関西コレクションプロデュース ／ 2026年12月27日（日）なんばHatch',
      summary: pick({
        ja: '関西コレクションプロデュースの女子学生参加型ランウェイイベント「学生ランウェイ 2026 WINTER in OSAKA」（12月27日・なんばHatch）にMoldBreakingが協賛します。ライブコマースの現場で培った「伝える力」を、リアルのステージへと広げます。',
        en: 'MoldBreaking is proud to sponsor GAKUSEI RUNWAY 2026 WINTER in OSAKA (Dec 27, Namba Hatch), a student runway event produced by Kansai Collection — bringing the communication power honed on the live-commerce floor to a real stage.',
        zh: 'MoldBreaking 赞助由关西 Collection 制作的学生 T 台活动「学生ランウェイ 2026 WINTER in OSAKA」（12月27日・Namba Hatch）。把在直播电商现场锤炼的「表达力」带到真实舞台。',
        ko: 'MoldBreaking은 간사이 컬렉션 프로듀스의 여학생 참여형 런웨이 이벤트 \'학생 런웨이 2026 WINTER in OSAKA\'(12월 27일·난바 Hatch)에 협찬합니다. 라이브커머스 현장에서 길러온 \'전하는 힘\'을 리얼 물에로 확장합니다.',
      }, lang),
      points: [
        pick({ ja: '関西コレクションプロデュース、日本最大級の女子学生参加型イベント', en: 'Produced by Kansai Collection — Japan’s largest student-participation runway event', zh: '由关西 Collection 制作，日本最大规模的学生参与型活动', ko: '간사이 컬렉션 프로듀스, 일본 최대 규모 여학생 참여형 이벤트' }, lang),
        pick({ ja: '2026年12月27日（日）＠なんばHatch', en: 'December 27 (Sun) @ Namba Hatch', zh: '2026年12月27日（周日）＠Namba Hatch', ko: '2026년 12월 27일(일) @ 난바 Hatch' }, lang),
        pick({ ja: '来場者投票で「大阪選抜モデル」が決定するリアルイベント', en: 'A real event where attendee votes decide the “Osaka Selection Model”', zh: '由到场观众投票选出「大阪选拔模特」的线下活动', ko: '방문자 투표로 \'오사카 선발 모델\'이 결정되는 리얼 이벤트' }, lang),
      ],
      image: '/imgs/collab/gakusei_runway.svg',
      href: 'https://gakusei-runway.com/',
      external: true,
    },
    {
      date: '2027.04.07',
      tag: pick({ ja: 'イベント協賛', en: 'Sponsorship', zh: '活动赞助', ko: '이벤트 협찬' }, lang),
      title: pick({
        ja: '「TEAMZ SUMMIT 2027」に協賛・パネル登壇',
        en: 'Sponsoring TEAMZ SUMMIT 2027 with a Panel Session',
        zh: '赞助「TEAMZ SUMMIT 2027」并参与圆桌讨论',
        ko: '\'TEAMZ SUMMIT 2027\'에 협찬·패널 토론 참가',
      }, lang),
      subtitle: 'Web3 / AIカンファレンス ／ 2027年4月・東京・八芳園',
      summary: pick({
        ja: 'Web3とAIの最前線が集結する「TEAMZ SUMMIT 2027」（東京・八芳園）にMoldBreakingが協賛します。さらにパネルディスカッションに登壇し、暮らしのAIパートナー「UQIYO」とライブコマースの実践知見を、世界のイノベーターへ発信します。',
        en: 'MoldBreaking is proud to sponsor TEAMZ SUMMIT 2027 (Happo-en, Tokyo), where the cutting edge of Web3 and AI gathers — and will also take the stage in a panel discussion, sharing UQIYO and our live-commerce expertise with innovators from around the world.',
        zh: 'MoldBreaking 赞助 Web3 与 AI 前沿盛会「TEAMZ SUMMIT 2027」（东京・八芳园），并将在圆桌讨论环节登台，向世界创新者分享生活 AI 伙伴「UQIYO」与直播电商的实践经验。',
        ko: 'Web3와 AI의 최전선이 모이는 \'TEAMZ SUMMIT 2027\'(도쿄·팔방원)에 MoldBreaking이 협찬합니다. 더불어 패널 토론에 오르 일상의 AI 파트너 \'UQIYO\'와 라이브커머스 실전 노하우를 세계 이노베이터에게 발신합니다.',
      }, lang),
      points: [
        pick({ ja: '日本最大級のWeb3／AIサミット、起業家・投資家・技術者が集結', en: 'Japan’s largest Web3/AI summit, bringing together entrepreneurs, investors, and engineers', zh: '日本最大规模 Web3／AI 峰会，汇聚创业者、投资家与技术者', ko: '일본 최대급 Web3/AI 서밋, 기업가·투자가·기술자 집결' }, lang),
        pick({ ja: '2027年4月・東京・八芳園（伝統と革新が融合する会場）', en: 'April 2027, Happo-en, Tokyo — a venue blending tradition and innovation', zh: '2027年4月・东京・八芳园（传统与革新融合的会场）', ko: '2027년 4월·도쿄·팔방원(전통과 혁신이 융합하는 회장)' }, lang),
        pick({ ja: 'パネルディスカッションに登壇予定（AI×ライブコマースの実践）', en: 'A panel session is planned on the practice of AI × live commerce', zh: '计划登台圆桌讨论（AI × 直播电商实践）', ko: 'AI×라이브커머스 실전을 주제로 한 패널 토론 등단 예정' }, lang),
      ],
      image: '/imgs/collab/teamz_summit.svg',
      href: 'https://www.teamz.co.jp/',
      external: true,
    },
    {
      date: '2026.12.10',
      tag: pick({ ja: 'イベント', en: 'Event', zh: '活动', ko: '이벤트' }, lang),
      title: pick(n.item1.title, lang),
      subtitle: '「BRAND LIVE COMMERCE NEXT」渋谷キャストにて開催',
      summary:
        '2026年12月8日、渋谷キャストにて「BRAND LIVE COMMERCE NEXT」を開催。上司のあさみと韓国クリエイター ソン・ジアが登壇し、移動型スタジオ「LIVEWALL」と暮らしのAIパートナー「UQIYO」を披露しました。',
      points: [pick(n.item1.points.a, lang), pick(n.item1.points.b, lang), pick(n.item1.points.c, lang)],
      image: '/imgs/collab/blc_next.jpg',
      href: 'https://prtimes.com/main/html/rd/p/000000030.000069490.html',
      external: true,
    },
    {
      date: '2026.11.30',
      tag: pick({ ja: '受賞', en: 'Award', zh: '获奖', ko: '수상' }, lang),
      title: pick(n.item2.title, lang),
      subtitle: '心が動くと、ブランドが育つ。WOWから始まるライブコマースの可能性。',
      summary:
        'TikTok Shop Japan Awards 2026（2026年11月30日開催）において、上司のあさみがクリエイター部門「Best LIVE Commerce Creator」を受賞しました。日本初開催の本アワードの受賞者として選出されました。',
      points: [pick(n.item2.points.a, lang), pick(n.item2.points.b, lang), pick(n.item2.points.c, lang)],
      image: '/imgs/collab/award_2026.jpg',
      href: 'https://prtimes.com/main/html/rd/p/000000028.000069490.html',
      external: true,
    },
    {
      date: '2025.06.30',
      tag: pick({ ja: 'イベント', en: 'Event', zh: '活动', ko: '이벤트' }, lang),
      title: pick({
        ja: '「SHEF TOKYO 2025 序章」開催、ライブコマース×脳波のAIoTデバイスを初披露',
        en: 'Held “SHEF TOKYO 2025: Prologue”, Unveiling an AIoT Device for Live Commerce × Brainwave',
        zh: '举办「SHEF TOKYO 2025 序章」，首次公开直播电商 × 脑波 AIoT 设备',
        ko: '\'SHEF TOKYO 2025 서막\' 개최, 라이브커머스×뇌파 AIoT 기기 최초 공개',
      }, lang),
      subtitle: '【ライブコマース×脳波】"本当に欲しい"を可視化するAIoT初披露',
      summary: pick({
        ja: 'アジア発インフルエンサー・ライブコマーサーが集結する「SHEF TOKYO 2025 序章」を開催。AIoTデバイスで視聴者の脳波・関心を可視化し、“本当に欲しい”を可視化する次世代ライブコマースの実証イベントを行いました。',
        en: 'We hosted “SHEF TOKYO 2025: Prologue”, gathering influencers and live commerce streamers from across Asia. An AIoT device visualized viewers’ brainwaves and interest — a proof-of-concept event for next-generation live commerce that makes “what you truly want” visible.',
        zh: '我们举办了汇聚亚洲各地网红与直播主播的「SHEF TOKYO 2025 序章」。通过 AIoT 设备将观众的脑波与兴趣可视化，举行了让「真正想要的」可见的下一代直播电商实证活动。',
        ko: '아시아발 인플루언서·라이브커머스 진행자가 모인 \'SHEF TOKYO 2025 서막\'을 개최. AIoT 기기로 시청자의 뇌파·관심을 가시화하며 \'정말 원하는 것\'을 보여주는 차세대 라이브커머스 실증 이벤트를 진행했습니다.',
      }, lang),
      points: [
        pick({ ja: 'AIoTデバイスで脳波・関心を可視化', en: 'AIoT device visualizes brainwaves and interest', zh: 'AIoT 设备将脑波与兴趣可视化', ko: 'AIoT 기기로 뇌파·관심 가시화' }, lang),
        pick({ ja: 'アジア発インフルエンサー・ライブコマーサーが集結', en: 'Influencers and live commerce streamers from across Asia gathered', zh: '亚洲各地网红与直播主播齐聚', ko: '아시아발 인플루언서·라이브커머스 진행자 집결' }, lang),
        pick({ ja: '次世代ライブコマースの実証イベント', en: 'A proof-of-concept event for next-generation live commerce', zh: '下一代直播电商的实证活动', ko: '차세대 라이브커머스 실증 이벤트' }, lang),
      ],
      image: '/imgs/news_old/shef_2025.jpg',
      href: 'https://prtimes.com/main/html/rd/p/000000021.000069490.html',
      external: true,
    },
    {
      date: '2024.08.20',
      tag: pick({ ja: 'イベント', en: 'Event', zh: '活动', ko: '이벤트' }, lang),
      title: pick({
        ja: '「CHINACHICグローバルサミット」を中国・杭州にて開催',
        en: 'Held the “CHINACHIC Global Summit” in Hangzhou, China',
        zh: '在中国・杭州举办「CHINACHIC 全球峰会」',
        ko: '중국 항저우에서 \'CHINACHIC 글로벌 서밋\' 개최',
      }, lang),
      subtitle: '中国ブランドのグローバル展開を支援する越境サミット',
      summary: pick({
        ja: '中国・杭州にて「CHINACHICグローバルサミット」を開催。中国ブランドのグローバル展開を支援するため、美容・ライフスタイル領域の越境ネットワークを築き、日中美の関係者が集結しました。',
        en: 'We held the “CHINACHIC Global Summit” in Hangzhou, China. To support Chinese brands going global, we built a cross-border network in beauty and lifestyle, bringing together stakeholders from Japan, China, and the US.',
        zh: '我们在中国・杭州举办了「CHINACHIC 全球峰会」。为助力中国品牌走向全球，构建美容与生活领域的跨境网络，日中美相关人士齐聚一堂。',
        ko: '중국 항저우에서 \'CHINACHIC 글로벌 서밋\'을 개최. 중국 브랜드의 글로벌 진출을 지원하기 위해 뷰티·라이프스타일 영역의 크로스볍 네트워크를 구축하며 일·중·미 관계자가 모였습니다.',
      }, lang),
      points: [
        pick({ ja: '中国ブランドのグローバル展開を支援', en: 'Supporting Chinese brands in global expansion', zh: '助力中国品牌全球拓展', ko: '중국 브랜드의 글로벌 진출 지원' }, lang),
        pick({ ja: '美容・ライフスタイル領域の越境ネットワーク', en: 'A cross-border network in beauty and lifestyle', zh: '美容与生活领域的跨境网络', ko: '뷰티·라이프스타일 영역 크로스볍 네트워크' }, lang),
        pick({ ja: '日・中・米の関係者が集結', en: 'Stakeholders from Japan, China, and the US gathered', zh: '日中美相关人士齐聚一堂', ko: '일·중·미 관계자 집결' }, lang),
      ],
      image: '/imgs/news_old/chinachic_2024.jpg',
      href: 'https://prtimes.com/main/html/rd/p/000000019.000069490.html',
      external: true,
    },
    {
      date: '2024.02.01',
      tag: pick({ ja: '受賞', en: 'Award', zh: '获奖', ko: '수상' }, lang),
      title: pick({
        ja: '代表 郭兮若、Forbes CHINA「GLOBALIZATION INNOVATORS SELECTION TOP30」に選出',
        en: 'CEO Guo Xiruo Selected for Forbes CHINA “GLOBALIZATION INNOVATORS SELECTION TOP30”',
        zh: '代表 郭兮若 入选 Forbes CHINA「GLOBALIZATION INNOVATORS SELECTION TOP30」',
        ko: '대표 궈시뤄, Forbes CHINA \'GLOBALIZATION INNOVATORS SELECTION TOP30\' 선정',
      }, lang),
      subtitle: 'グローバル化を牽引するイノベーターとして世界30人に選出',
      summary: pick({
        ja: '代表の郭兮若がForbes CHINAが選ぶ「GLOBALIZATION INNOVATORS SELECTION TOP30」に選出されました。越境ビジネス・ライブコマースの実績が評価され、アジア圏での事業展開をさらに加速させます。',
        en: 'Our CEO Guo Xiruo was selected for the Forbes CHINA “GLOBALIZATION INNOVATORS SELECTION TOP30”. Recognized for achievements in cross-border business and live commerce, we will further accelerate our expansion across Asia.',
        zh: '我司代表郭兮若入选 Forbes CHINA 评选的「GLOBALIZATION INNOVATORS SELECTION TOP30」。凭借跨境业务与直播电商的成果获得认可，将进一步加速在亚洲地区的事业拓展。',
        ko: '대표 궈시뤄가 Forbes CHINA가 선정한 \'GLOBALIZATION INNOVATORS SELECTION TOP30\'에 이름을 올렸습니다. 크로스볍 비즈니스·라이브커머스 실적이 인정받아 아시아권 사업 확장을 더욱 가속화합니다.',
      }, lang),
      points: [
        pick({ ja: 'グローバル化を牽引する人物として選出', en: 'Selected as a leader driving globalization', zh: '作为引领全球化的人物入选', ko: '글로벌화를 이끄는 인물로 선정' }, lang),
        pick({ ja: '越境ビジネス・ライブコマースの実績を評価', en: 'Recognized for cross-border business and live commerce achievements', zh: '跨境业务与直播电商成果获认可', ko: '크로스볍 비즈니스·라이브커머스 실적 평가' }, lang),
        pick({ ja: 'アジア圏での事業展開を加速', en: 'Accelerating business expansion across Asia', zh: '加速亚洲地区事业拓展', ko: '아시아권 사업 확장 가속화' }, lang),
      ],
      image: '/imgs/news_old/forbes_2024.jpg',
      href: 'https://prtimes.com/main/html/rd/p/000000016.000069490.html',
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
              {pick(n.title, lang)}
            </h1>
            <p className="text-zinc-600 max-w-xl mx-auto">
              {pick(n.lead, lang)}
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
                    {pick(n.readMore, lang)}
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>

          <p className="text-zinc-500 text-xs mt-10 text-center">
            {pick(n.footnote, lang)}
          </p>
        </div>
      </section>
    </main>
  );
};

export default News;

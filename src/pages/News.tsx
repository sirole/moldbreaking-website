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
      date: '2026.12.31',
      tag: pick({ ja: 'メディア掲載', en: 'Media Feature', zh: '媒体报道', ko: '미디어 보도' }, lang),
      title: pick({
        ja: '海外メディア「The Raven Reports」にUQIYOのカバーストーリーが掲載',
        en: 'UQIYO Cover Story Featured in The Raven Reports',
        zh: '海外媒体「The Raven Reports」刊登 UQIYO 封面故事',
        ko: '해외 미디어 \'The Raven Reports\'에 UQIYO 커버 스토리 게재',
      }, lang),
      subtitle: pick({ ja: 'The Time Travel Issue ／ タイムトラベル特集の表紙を飾る', en: 'The Time Travel Issue ／ Cover star of the time travel issue', zh: 'The Time Travel Issue ／ 时间旅行特刊封面主角', ko: 'The Time Travel Issue ／ 시간 여행 특집 표지를 장식' }, lang),
      summary: pick({
        ja: '海外メディア「The Raven Reports」のタイムトラベル特集に、暮らしのAIパートナー「UQIYO」のカバーストーリーが掲載されました。江戸の茶屋から渋谷へ——300年の時を超えて現代にやってきた看板娘・UQIYOの物語が、9枚のポートレートとともに紹介されます。',
        en: 'The Raven Reports featured a cover story on UQIYO, our AI partner for everyday life, in its Time Travel Issue. The story of UQIYO — a teahouse muse who crossed 300 years from Edo to modern Shibuya — is told through nine portraits.',
        zh: '海外媒体「The Raven Reports」时间旅行特刊刊登了生活 AI 伙伴「UQIYO」的封面故事。从江户茶屋到涩谷——跨越 300 年来到现代的看板娘 UQIYO 的故事，通过 9 幅肖像画呈现。',
        ko: '해외 미디어 \'The Raven Reports\'의 시간 여행 특집에, 일상의 AI 파트너 \'UQIYO\'의 커버 스토리가 게재되었습니다. 에도의 찻집에서 시부야까지——300년의 세월을 넘어 현대에 온 간판 딸 UQIYO의 이야기가 9장의 초상화와 함께 소개됩니다.',
      }, lang),
      points: [
        pick({ ja: '「The Time Travel Issue」の表紙スターとしてUQIYOが登場', en: 'UQIYO appears as the cover star of “The Time Travel Issue”', zh: 'UQIYO 作为「The Time Travel Issue」封面主角登场', ko: '\'The Time Travel Issue\'의 표지 스타로 UQIYO 등장' }, lang),
        pick({ ja: '江戸の茶屋の看板娘が渋谷にやってきた物語', en: 'The tale of a teahouse muse arriving in Shibuya', zh: '江户茶屋看板娘来到涩谷的故事', ko: '에도 찻집의 간판 딸이 시부야에 온 이야기' }, lang),
        pick({ ja: 'イラスト：Catalina Tapia／文：Lucas Raven', en: 'Illustrations: Catalina Tapia ／ Words: Lucas Raven', zh: '插画：Catalina Tapia／撰文：Lucas Raven', ko: '일러스트: Catalina Tapia ／ 글: Lucas Raven' }, lang),
      ],
      image: '/imgs/raven/uqiyo_cover.jpg',
      href: 'https://theravenreports.com/uqiyo/',
      external: true,
    },
    {
      date: '2026.12.31',
      tag: pick({ ja: 'メディア掲載', en: 'Media Feature', zh: '媒体报道', ko: '미디어 보도' }, lang),
      title: pick({
        ja: '「The Raven Reports」にUQIYOのライフスタイル構想が掲載',
        en: 'UQIYO Lifestyle Vision Featured in The Raven Reports',
        zh: '「The Raven Reports」刊登 UQIYO 的生活方式构想',
        ko: '\'The Raven Reports\'에 UQIYO의 라이프스타일 구상 게재',
      }, lang),
      subtitle: pick({ ja: '「UQIYO: How Do You Feel Today?」／ muniCARE・Q STEPなどを紹介', en: '“UQIYO: How Do You Feel Today?” ／ Featuring muniCARE and Q STEP', zh: '「UQIYO: How Do You Feel Today?」／ 介绍 muniCARE・Q STEP', ko: '\'UQIYO: How Do You Feel Today?\' ／ muniCARE·Q STEP 소개' }, lang),
      summary: pick({
        ja: '海外メディア「The Raven Reports」に、UQIYOの日常ケアの構想を紹介する記事が掲載されました。健康記録アプリ「muniCARE」、2027年6月発売予定の超薄型体組成計「Q STEP（仮称）」、NEKARAとの共同開発寝具、発酵トマトゼリーなど、暮らしのAIパートナーとしての商品・サービス展開が紹介されます。',
        en: 'The Raven Reports published a feature on UQIYO’s vision for everyday care — including the muniCARE wellness app, Q STEP (working name), an ultra-thin smart scale due June 2027, bedding co-created with NEKARA, and fermented tomato jelly.',
        zh: '海外媒体「The Raven Reports」刊登了介绍 UQIYO 日常照护构想的文章。健康记录应用「muniCARE」、预计 2027 年 6 月发售的超薄体脂秤「Q STEP（暂定名）」、与 NEKARA 共同开发的寝具、发酵番茄果冻等，展现了生活 AI 伙伴的商品与服务布局。',
        ko: '해외 미디어 \'The Raven Reports\'에 UQIYO의 일상 케어 구상을 소개하는 기사가 게재되었습니다. 건강 기록 앱 \'muniCARE\', 2027년 6월 출시 예정인 초박형 체성분계 \'Q STEP(가칭)\', NEKARA와 공동 개발한 침구, 발효 토마토 젤리 등, 일상의 AI 파트너로서의 상품·서비스 전개가 소개됩니다.',
      }, lang),
      points: [
        pick({ ja: '健康記録アプリ「muniCARE」を紹介', en: 'Introducing the muniCARE wellness app', zh: '介绍健康记录应用「muniCARE」', ko: '건강 기록 앱 \'muniCARE\' 소개' }, lang),
        pick({ ja: '2027年6月発売予定の超薄型体組成計「Q STEP（仮称）」を初公開', en: 'First look at Q STEP, an ultra-thin smart scale due June 2027', zh: '首次公开预计 2027 年 6 月发售的超薄体脂秤「Q STEP（暂定名）」', ko: '2027년 6월 출시 예정인 초박형 체성분계 \'Q STEP(가칭)\' 최초 공개' }, lang),
        pick({ ja: '2030年に100万世帯へ、2027年にはドバイ展開も', en: 'Targeting 1M households by 2030, with Dubai expansion in 2027', zh: '2030 年目标 100 万户家庭，2027 年拓展迪拜', ko: '2030년 100만 가구 목표, 2027년에는 두바이 진출도' }, lang),
      ],
      image: '/imgs/raven/uqiyo_shopping.jpg',
      href: 'https://theravenreports.com/uqiyo-shopping/',
      external: true,
    },
    {
      date: '2026.12.31',
      tag: pick({ ja: 'メディア掲載', en: 'Media Feature', zh: '媒体报道', ko: '미디어 보도' }, lang),
      title: pick({
        ja: '「The Raven Reports」にUQIYOのライブコマースでの活動が掲載',
        en: 'UQIYO’s Live Commerce Journey Featured in The Raven Reports',
        zh: '「The Raven Reports」刊登 UQIYO 的直播电商动态',
        ko: '\'The Raven Reports\'에 UQIYO의 라이브커머스 활동 게재',
      }, lang),
      subtitle: pick({ ja: '「UQIYO, Japan’s 300-Year-Old It Girl.」／ 渋谷キャストでのイベントレポート', en: '“UQIYO, Japan’s 300-Year-Old It Girl.” ／ Report from the Shibuya Cast event', zh: '「UQIYO, Japan’s 300-Year-Old It Girl.」／ 涩谷 Cast 活动报道', ko: '\'UQIYO, Japan’s 300-Year-Old It Girl.\' ／ 시부야 캐스트 이벤트 리포트' }, lang),
      summary: pick({
        ja: '海外メディア「The Raven Reports」に、UQIYOのライブコマースでの活動を紹介する記事が掲載されました。トップライブコマーサー・上司のあさみのもとで修行するUQIYO、2026年12月8日に渋谷キャストで開催された「BRAND LIVE COMMERCE NEXT」の舞台裏、2027年から47都道府県を巡る移動型スタジオ「LIVEWALL」、ドバイの「UQIYO SPACE」構想まで、幅広く紹介されます。',
        en: 'The Raven Reports published a feature on UQIYO’s work in live commerce — training under top streamer Joshino Asami, the BRAND LIVE COMMERCE NEXT event at Shibuya Cast (Dec 8, 2026), LIVEWALL’s 47-prefecture tour from 2027, and the UQIYO SPACE hotel concept in Dubai.',
        zh: '海外媒体「The Raven Reports」刊登了介绍 UQIYO 直播电商活动的文章。在顶级主播上司のあさみ门下修行的 UQIYO、2026 年 12 月 8 日在涩谷 Cast 举办的「BRAND LIVE COMMERCE NEXT」幕后、2027 年起巡访 47 都道府县的移动直播工作室「LIVEWALL」、以及迪拜的「UQIYO SPACE」酒店构想等，均有广泛介绍。',
        ko: '해외 미디어 \'The Raven Reports\'에 UQIYO의 라이브커머스 활동을 소개하는 기사가 게재되었습니다. 톱 라이브커머스 진행자 조시노 아사미 밑에서 수행하는 UQIYO, 2026년 12월 8일 시부야 캐스트에서 개최된 \'BRAND LIVE COMMERCE NEXT\'의 물리, 2027년부터 47개 도도부현을 도는 이동형 스튜디오 \'LIVEWALL\', 두바이의 \'UQIYO SPACE\' 구상까지 폭넓게 소개됩니다.',
      }, lang),
      points: [
        pick({ ja: '上司のあさみのもとでライブコマースを修行中', en: 'Training in live commerce under Joshino Asami', zh: '正在上司のあさみ门下修行直播电商', ko: '조시노 아사미 밑에서 라이브커머스 수행 중' }, lang),
        pick({ ja: '渋谷キャストでの「BRAND LIVE COMMERCE NEXT」イベントをレポート', en: 'Reports on BRAND LIVE COMMERCE NEXT at Shibuya Cast', zh: '报道在涩谷 Cast 举办的「BRAND LIVE COMMERCE NEXT」活动', ko: '시부야 캐스트의 \'BRAND LIVE COMMERCE NEXT\' 이벤트 리포트' }, lang),
        pick({ ja: '2027年から47都道府県を巡るLIVEWALL、ドバイ展開も', en: 'LIVEWALL’s 47-prefecture tour from 2027, plus Dubai expansion', zh: '2027 年起巡访 47 都道府县的 LIVEWALL，并拓展迪拜', ko: '2027년부터 47개 도도부현을 도는 LIVEWALL, 두바이 진출도' }, lang),
      ],
      image: '/imgs/raven/uqiyo_itgirl.jpg',
      href: 'https://theravenreports.com/uqiyo-part-two/',
      external: true,
    },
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

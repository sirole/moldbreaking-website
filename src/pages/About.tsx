import { motion } from 'framer-motion';
import { Target, Rocket, Users, Globe, ArrowRight } from 'lucide-react';
import { FloatingSquare, FloatingRing, DecoLine } from '../components/GeometricShapes';
import { useLang, pick } from '../i18n';
import { pages } from '../i18n/pages';

const About = () => {
  const { lang } = useLang();
  const a = pages.about;
  const companyInfo = [
    { label: pick({ ja: '会社名', en: 'Company Name', zh: '公司名称', ko: '회사명' }, lang), value: pick({ ja: '株式会社MoldBreaking', en: 'MoldBreaking Inc.', zh: '株式会社 MoldBreaking（股份公司）', ko: '주식회사 MoldBreaking' }, lang) },
    { label: pick({ ja: '設立', en: 'Founded', zh: '成立时间', ko: '설립' }, lang), value: pick({ ja: '2014年10月', en: 'October 2014', zh: '2014 年 10 月', ko: '2014년 10월' }, lang) },
    { label: pick({ ja: '所在地', en: 'Address', zh: '所在地', ko: '소재지' }, lang), value: '〒150-0046 東京都渋谷区松濤２丁目１５−１３ X-BASE SHIBUYA 102' },
    { label: pick({ ja: 'スタジオ', en: 'Studio', zh: '工作室', ko: '스튜디오' }, lang), value: '〒340-0034 埼玉県草加市氷川町2127-13 ケイユ―ビル5階A' },
    { label: pick({ ja: '電話', en: 'Phone', zh: '电话', ko: '전화' }, lang), value: '03-6804-7500' },
    { label: pick({ ja: '代表者', en: 'Representative', zh: '代表', ko: '대표자' }, lang), value: pick({ ja: '代表取締役 原 朝未（上司のあさみ）', en: 'CEO Asami Hara (Joshino Asami)', zh: '代表取缔役 原 朝未（上司のあさみ）', ko: '대표이사 하라 아사미(조시노 아사미)' }, lang) },
    { label: pick({ ja: 'エリート', en: 'Elite Team', zh: '精英团队', ko: '엘리트' }, lang), value: pick({ ja: '20名', en: '20 members', zh: '20 名', ko: '20명' }, lang) },
    { label: pick({ ja: '外部組織', en: 'External Partners', zh: '外部组织', ko: '외부 조직' }, lang), value: pick({ ja: '50名超え', en: '50+ members', zh: '超过 50 名', ko: '50명 초과' }, lang) },
    { label: pick({ ja: '事業内容', en: 'Business', zh: '事业内容', ko: '사업 내용' }, lang), value: pick({ ja: 'ブランドグロース事業・クリエイターグロース事業・暮らしのAIパートナー（UQIYO）', en: 'Brand Growth · Creator Growth · UQIYO (AI partner for everyday life)', zh: '品牌增长事业・创作者增长事业・生活 AI 伙伴（UQIYO）', ko: '브랜드 그로스 사업·크리에이터 그로스 사업·일상의 AI 파트너(UQIYO)' }, lang) },
  ];

  const evolution = [
    {
      year: '2018.11',
      title: 'Total Marketing',
      subtitle: pick({ ja: 'BEAUTY特化型トータルマーケティング開始（日本 → 中国）', en: 'Launched beauty-focused total marketing (Japan → China)', zh: '启动美妆垂类整体营销（日本 → 中国）', ko: '뷰티 특화 토털 마케팅 시작(일본 → 중국)' }, lang),
      desc: pick({ ja: '日本ブランドの中国市場成長を支援。越境成長モデルを構築。', en: 'Supported Japanese brands’ growth in the Chinese market, building a cross-border growth model.', zh: '支持日本品牌在中国市场成长，构建跨境成长模型。', ko: '일본 브랜드의 중국 시장 성장을 지원. 크로스볍 성장 모델 구축.' }, lang),
    },
    {
      year: '2021.04',
      title: 'General Distribution',
      subtitle: pick({ ja: 'BEAUTY特化型総代理事業開始（中国 → 日本）', en: 'Launched beauty-focused general agency business (China → Japan)', zh: '启动美妆垂类总代理事业（中国 → 日本）', ko: '뷰티 특화 총대리 사업 시작(중국 → 일본)' }, lang),
      desc: pick({ ja: '中国ブランドの日本市場参入を実行。越境を販売から市場構造へ。', en: 'Executed Chinese brands’ entry into Japan — evolving cross-border from sales to market structure.', zh: '执行中国品牌进入日本市场。让跨境从销售走向市场结构。', ko: '중국 브랜드의 일본 시장 진입 실행. 크로스볍을 판매에서 시장 구조로.' }, lang),
    },
    {
      year: '2023.04',
      title: 'Brand × Live Commerce',
      subtitle: pick({ ja: 'ブランドマネジメント事業開始 TikTokライブコマース本格展開（アジア → 日本）', en: 'Started brand management; full-scale TikTok live commerce (Asia → Japan)', zh: '启动品牌管理事业，全面展开 TikTok 直播电商（亚洲 → 日本）', ko: '브랜드 매니지먼트 사업 시작, TikTok 라이브커머스 본격 전개(아시아 → 일본)' }, lang),
      desc: pick({ ja: 'コンテンツ主導型取引モデルへ移行。人依存成長の最大化。', en: 'Shifted to a content-led transaction model, maximizing people-driven growth.', zh: '向内容主导型交易模式转型，最大化「人」驱动的增长。', ko: '콘텐츠 주도형 거래 모델로 전환. 인간 의존 성장의 극대화.' }, lang),
    },
    {
      year: '2025.12',
      title: 'Live Commerce Infrastructure',
      subtitle: pick({ ja: 'ライブコマース基盤 開発開始', en: 'Began developing live commerce infrastructure', zh: '开始开发直播电商基座', ko: '라이브커머스 기반 개발 시작' }, lang),
      desc: pick({ ja: 'オペレーションからシステムへ。', en: 'From operations to systems.', zh: '从运营走向系统。', ko: '오퍼레이션에서 시스템으로.' }, lang),
    },
    {
      year: '2026.03',
      title: 'AI Infrastructure',
      subtitle: pick({ ja: 'AI基盤事業 社内全面始動', en: 'AI infrastructure business launched company-wide', zh: 'AI 基座事业在全公司全面启动', ko: 'AI 기반 사업 사내 전면 시작' }, lang),
      desc: pick({ ja: '経験を構造へ。構造をAIへ。', en: 'Turn experience into structure. Turn structure into AI.', zh: '把经验沉淀为结构，把结构升级为 AI。', ko: '경험을 구조로. 구조를 AI로.' }, lang),
    },
    {
      year: '2026.12',
      title: 'An Emotional Tech Company',
      subtitle: pick({ ja: 'UQIYO（暮らしのAIパートナー）・TOMACHO・LIVEWALL 事業計画発表', en: 'Announced business plans for UQIYO, TOMACHO, and LIVEWALL', zh: '发布 UQIYO（生活 AI 伙伴）・TOMACHO・LIVEWALL 事业计划', ko: 'UQIYO(일상의 AI 파트너)·TOMACHO·LIVEWALL 사업 계획 발표' }, lang),
      desc: pick({ ja: 'TikTokで磨いた知見を、暮らしへ。', en: 'Bringing TikTok-honed expertise to everyday life.', zh: '把在 TikTok 磨砺的洞察带入生活。', ko: 'TikTok에서 다듬은 노하우를 일상으로.' }, lang),
    },
  ];

  return (
    <main className="bg-dark min-h-screen pt-20">
      {/* Hero */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <FloatingRing 
            className="w-64 h-64 border-brand-yellow/10 top-10 -left-20"
            delay={0}
          />
          <FloatingSquare 
            className="w-5 h-5 bg-brand-yellow/15 bottom-1/4 right-20"
            delay={0.3}
          />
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
            <p className="text-zinc-500 mb-4">{pick(a.kicker, lang)}</p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-ink mb-6">
              {pick(a.title1, lang)}<br />
              <span className="text-gradient">{pick(a.title2, lang)}</span>{pick(a.title3, lang)}
            </h1>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <DecoLine />
        </div>
      </section>

      {/* Mission */}
      <section className="section-padding border-t border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid lg:grid-cols-2 gap-16 items-center"
          >
            <div>
              <motion.span
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="inline-block px-3 py-1 rounded-full bg-brand-yellow/10 text-brand-yellow text-sm mb-6"
              >
                {pick(a.missionTag, lang)}
              </motion.span>
              <h2 className="text-3xl font-bold text-ink mb-6">
                {pick(a.missionTitle, lang)}
              </h2>
              <p className="text-zinc-600 text-lg leading-relaxed mb-6">
                {pick(a.missionBody1a, lang)}<span className="text-brand-yellow font-medium">{pick(a.missionBody1b, lang)}</span>{pick(a.missionBody1c, lang)}
              </p>
              <p className="text-zinc-600 text-lg leading-relaxed">
                {pick(a.missionBody2, lang)}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Target, title: pick(a.values.a, lang), desc: pick(a.values.a2, lang) },
                { icon: Rocket, title: pick(a.values.b, lang), desc: pick(a.values.b2, lang) },
                { icon: Users, title: pick(a.values.c, lang), desc: pick(a.values.c2, lang) },
                { icon: Globe, title: pick(a.values.d, lang), desc: pick(a.values.d2, lang) },
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="p-6 rounded-2xl card-glass text-center"
                >
                  <item.icon className="w-8 h-8 text-brand-yellow mx-auto mb-3" />
                  <h3 className="text-ink font-semibold mb-1">{item.title}</h3>
                  <p className="text-zinc-500 text-sm">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Company Info */}
      <section className="section-padding border-t border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="inline-block px-3 py-1 rounded-full bg-brand-yellow/10 text-brand-yellow text-sm mb-6"
            >
              {pick(a.companyTag, lang)}
            </motion.span>
            <h2 className="text-3xl font-bold text-ink mb-4">
              {pick(a.companyTitle, lang)}
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-2xl mx-auto"
          >
            <div className="space-y-4">
              {companyInfo.map((item) => (
                <div
                  key={item.label}
                  className="flex justify-between py-4 border-b border-black/5"
                >
                  <span className="text-zinc-500">{item.label}</span>
                  <span className="text-ink text-right">{item.value}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Founders Section - Compact Layout */}
      <section className="section-padding border-t border-black/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="inline-block px-3 py-1 rounded-full bg-brand-yellow/10 text-brand-yellow text-sm mb-6"
            >
              {pick(a.leadershipTag, lang)}
            </motion.span>
            <h2 className="text-3xl font-bold text-ink mb-4">
              {pick(a.leadershipTitle, lang)}
            </h2>
          </motion.div>

          {/* Two Founders Side by Side */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* 上司のあさみ */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="card-glass rounded-3xl p-6"
            >
              {/* Image - Smaller */}
              <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-2 border-brand-yellow/30">
                <img
                  src="/imgs/People/founder_hara.png"
                  alt="上司のあさみ"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Content */}
              <div className="text-center mb-6">
                <span className="px-3 py-1 rounded-full bg-brand-yellow/10 text-brand-yellow text-xs mb-3 inline-block">
                  {pick({ ja: '代表取締役・トップライブコマーサー', en: 'CEO · Top Live Commerce Streamer', zh: '代表取缔役・顶级直播电商主播', ko: '대표이사·톱 라이브커머스 진행자' }, lang)}
                </span>
                <h3 className="text-2xl font-bold text-ink">上司のあさみ</h3>
                <p className="text-zinc-500 text-sm">JOSHINO ASAMI</p>
              </div>

              <div className="p-3 rounded-xl bg-brand-yellow/5 border border-brand-yellow/20 mb-4">
                <p className="text-brand-yellow text-xs font-medium mb-1">Live Commerce Visionary</p>
                <p className="text-ink text-sm">{pick({ ja: '健康で美しい、を世界基準へ。', en: 'Bringing “healthy and beautiful” to a global standard.', zh: '让「健康与美丽」达到世界水准。', ko: '건강하고 아름다운을 세계 기준으로.' }, lang)}</p>
              </div>

              <p className="text-zinc-600 text-sm leading-relaxed mb-4">
                {pick({ ja: '"売る人"ではなく、ライブを通してWOW（驚嘆）を届ける存在。', en: 'Not a “seller”, but a presence delivering WOW through live.', zh: '不是「卖货的人」，而是通过直播传递 WOW（惊叹）的存在。', ko: '\'파는 사람\'이 아니라, 라이브를 통해 WOW(경탄)를 전하는 존재.' }, lang)}
              </p>

              <div className="space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-3">
                  <span className="text-brand-yellow text-xs font-medium shrink-0 sm:w-16">Concept</span>
                  <p className="text-zinc-700 text-sm">{pick({ ja: '健康で美しい', en: 'Healthy and beautiful', zh: '健康与美丽', ko: '건강하고 아름다운' }, lang)}</p>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-3">
                  <span className="text-brand-yellow text-xs font-medium shrink-0 sm:w-16">Core Value</span>
                  <p className="text-zinc-700 text-sm break-words">{pick({ ja: 'ライブを通してWOWを届けよ', en: 'Deliver WOW through live', zh: '通过直播传递 WOW', ko: '라이브를 통해 WOW를 전하라' }, lang)}</p>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-black/10 space-y-2">
                <p className="text-zinc-600 text-xs font-semibold">{pick({ ja: 'TikTok Shop Japan Awards 2026 受賞 — Best LIVE Commerce Creator', en: 'TikTok Shop Japan Awards 2026 — Best LIVE Commerce Creator', zh: 'TikTok Shop Japan Awards 2026 获奖 — Best LIVE Commerce Creator', ko: 'TikTok Shop Japan Awards 2026 수상 — Best LIVE Commerce Creator' }, lang)}</p>
                <p className="text-zinc-500 text-xs">{pick({ ja: '美容・ウェルネス売上首位、「インナーケアの女王」とも称される。100ブランド超と協業。SPRXでは5時間でGMV5,500万円の販売実績。', en: 'No.1 in beauty & wellness sales, known as the “Queen of Inner Care”. Collaborated with 100+ brands, including ¥55M GMV in a 5-hour SPRX live.', zh: '美妆・健康类目销售额第一，被称为「内服保养女王」。与 100 多个品牌合作，SPRX 直播中 5 小时实现 GMV 5,500 万日元。', ko: '뷰티·웰니스 매출 1위, \'이너케어의 여왕\'으로 불림. 100개 이상 브랜드와 협업. SPRX에서는 5시간 만에 GMV 5,500만 엔 판매 실적.' }, lang)}</p>
              </div>
            </motion.div>

            {/* 郭兮若 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="card-glass rounded-3xl p-6"
            >
              {/* Image - Smaller */}
              <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-2 border-brand-yellow/30">
                <img
                  src="/imgs/People/founder_guo.png"
                  alt="郭兮若"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Content */}
              <div className="text-center mb-6">
                <span className="px-3 py-1 rounded-full bg-brand-yellow/10 text-brand-yellow text-xs mb-3 inline-block">
                  {pick({ ja: '創業者・ブランド戦略', en: 'Founder · Brand Strategy', zh: '创始人・品牌战略', ko: '창업자·브랜드 전략' }, lang)}
                </span>
                <h3 className="text-2xl font-bold text-ink">郭 兮若</h3>
                <p className="text-zinc-500 text-sm">KAKU KEIJAKU</p>
              </div>

              <div className="p-3 rounded-xl bg-brand-yellow/5 border border-brand-yellow/20 mb-4">
                <p className="text-brand-yellow text-xs font-medium mb-1">Break the Mold.</p>
                <p className="text-ink text-xs">From Cross-Border Operator</p>
                <p className="text-ink text-xs">to AI Infrastructure Builder.</p>
              </div>

              <p className="text-zinc-600 text-sm leading-relaxed mb-4">
                {pick({ ja: '中国出身、早稲田大学中退、日本在住20年。2014年 MoldBreaking創業。', en: 'Born in China, left Waseda University, 20 years in Japan. Founded MoldBreaking in 2014.', zh: '出生于中国，早稻田大学退学，旅居日本 20 年。2014 年创立 MoldBreaking。', ko: '중국 출신, 와세다 대학 중퇴, 일본 거주 20년. 2014년 MoldBreaking 창업.' }, lang)}
              </p>

              <div className="space-y-2">
                {[
                  { num: '01', title: 'Understand the System', desc: '資生堂/花王/POLA-ORBIS' },
                  { num: '02', title: 'Break the Boundary', desc: '花西子/COLORKEY' },
                  { num: '03', title: 'Rebuild the Path', desc: pick({ ja: 'ライブコマース導入', en: 'Live commerce adoption', zh: '引入直播电商', ko: '라이브커머스 도입' }, lang) },
                ].map((phase) => (
                  <div key={phase.num} className="flex items-center gap-2">
                    <span className="text-brand-yellow text-xs font-bold">{phase.num}</span>
                    <p className="text-zinc-700 text-xs">{phase.title}</p>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-4 border-t border-black/10 space-y-2">
                <p className="text-zinc-600 text-xs font-semibold">{pick({ ja: 'Forbes CHINA グローバル化を牽引する人物 TOP30', en: 'Forbes CHINA Top 30 leaders driving globalization', zh: 'Forbes CHINA 引领全球化人物 TOP30', ko: 'Forbes CHINA 글로벌화를 이끄는 인물 TOP30' }, lang)}</p>
                <p className="text-zinc-500 text-xs">{pick({ ja: '海外美容ブランドの日本展開を設計。ライブコマース・ECから店頭展開まで一貫してプロデュース。前職では2025年に日本で上場したベンチャー企業に5年間在籍し、シリコンバレーの米国支社の立ち上げから運営・統括を担った。', en: 'Designed Japanese market entries for overseas beauty brands, consistently producing everything from live commerce and EC to retail rollout. Previously spent five years at a Japanese-listed venture (IPO 2025), launching and running its US subsidiary in Silicon Valley.', zh: '设计海外美妆品牌的日本市场进入策略，从直播电商、EC 到线下店头一体化操盘。曾任职于一家 2025 年在日本上市的创业公司五年，负责硅谷美国支社的设立与运营统括。', ko: '해외 뷰티 브랜드의 일본 진출 설계. 라이브커머스·EC부터 매장 전개까지 일관되게 프로듀스. 전 직장에서는 2025년 일본 상장 벤처 기업에서 5년간 재직하며, 실리콘밸리 미국 지사의 설립부터 운영·통할을 담당.' }, lang)}</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Company Evolution */}
      <section className="section-padding border-t border-black/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="inline-block px-3 py-1 rounded-full bg-brand-yellow/10 text-brand-yellow text-sm mb-6"
            >
              {pick(a.evolutionTag, lang)}
            </motion.span>
            <h2 className="text-3xl font-bold text-ink mb-4">
              {pick(a.evolutionTitle, lang)}
            </h2>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-brand-yellow via-brand-gold to-brand-amber" />

            <div className="space-y-8">
              {evolution.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="relative pl-12 md:pl-20"
                >
                  {/* Dot */}
                  <div className="absolute left-2 md:left-6 top-2 w-4 h-4 rounded-full bg-brand-yellow border-4 border-white shadow" />
                  
                  {/* Content */}
                  <div className="card-glass rounded-2xl p-5">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <span className="text-brand-yellow font-bold">{item.year}</span>
                      <span className="text-ink font-semibold">{item.title}</span>
                    </div>
                    <p className="text-zinc-600 text-sm mb-1">{item.subtitle}</p>
                    <p className="text-zinc-500 text-xs">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Direction */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-16 text-center"
          >
            <div className="inline-flex items-center gap-2 text-brand-yellow mb-4">
              <ArrowRight className="w-5 h-5" />
              <span className="text-sm font-medium">{pick(a.directionTag, lang)}</span>
            </div>
            <p className="text-xl text-ink font-light">
              {pick(a.direction1, lang)}
            </p>
            <p className="text-xl text-ink font-light">
              {pick(a.direction2a, lang)}<span className="text-gradient font-bold">{pick(a.direction2b, lang)}</span>{pick(a.direction2c, lang)}
            </p>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default About;

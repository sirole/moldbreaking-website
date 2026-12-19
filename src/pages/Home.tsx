import { Link } from 'react-router-dom';
import { ArrowRight, Megaphone } from 'lucide-react';
import Hero from '../components/Hero';
import FlywheelSection from '../components/home/FlywheelSection';
import BrandHubSection from '../components/home/BrandHubSection';
import GrowthLoopSection from '../components/home/GrowthLoopSection';
import RoadmapPreview from '../components/home/RoadmapPreview';
import Values from '../components/Values';
import PartnersSection from '../components/PartnersSection';

const Home = () => {
  return (
    <main className="bg-dark">
      <Hero />
      <FlywheelSection />
      <BrandHubSection />
      <GrowthLoopSection />
      <RoadmapPreview />
      <Values />
      <PartnersSection />

      {/* News & CTA */}
      <section className="py-20 border-t border-black/5 bg-dark relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="flex items-center justify-center gap-2 text-brand-yellow text-sm font-semibold mb-6">
            <Megaphone className="w-4 h-4" />
            NEWS
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-ink mb-6">
            TikTokの現場から、<span className="text-gradient">暮らしの未来</span>をつくる仲間を求めています。
          </h2>
          <p className="text-zinc-600 text-base sm:text-lg max-w-2xl mx-auto mb-10">
            ブランドのご相談、ライブコマースのご依頼、クリエイターとしてのご参加まで。
            まずはお気軽にお問い合わせください。
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-brand-yellow to-brand-gold text-ink font-bold hover:opacity-90 transition-opacity"
            >
              お問い合せ
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/news"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-black/15 text-ink font-semibold hover:border-brand-yellow/40 hover:text-brand-yellow transition-colors"
            >
              ニュース一覧へ
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;

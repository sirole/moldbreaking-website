import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe, ChevronDown, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLang, LANGS, type Lang } from '../i18n';
import { nav } from '../i18n/nav';

const brandLinks = [
  { name: 'UQIYO', href: 'https://uqiyo.ai/', desc: '暮らしのAIパートナー' },
  { name: 'TOMACHO', href: 'https://tomacho.jp/', desc: '自社ブランド' },
  { name: 'LIVEWALL', href: 'https://livewall.jp/', desc: 'ライブ・メディア' },
  { name: 'muniCARE', href: 'https://municare.ai/', desc: '健康管理サービス' },
];

const LangSwitch = ({ compact = false }: { compact?: boolean }) => {
  const { lang, setLang } = useLang();
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        className={`inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-black/5 px-3 py-1.5 text-xs font-bold text-zinc-700 hover:border-brand-yellow/50 hover:text-ink transition-all ${compact ? 'w-full justify-center' : ''}`}
        aria-label="Language"
      >
        <Globe className="w-3.5 h-3.5 text-amber-600" />
        {LANGS.find((l) => l.code === lang)?.native}
        <ChevronDown className={`w-3 h-3 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className={`absolute ${compact ? 'left-1/2 -translate-x-1/2' : 'right-0'} top-full mt-2 w-36 rounded-2xl bg-white border border-black/10 shadow-xl overflow-hidden z-50`}
          >
            {LANGS.map((l) => (
              <button
                key={l.code}
                onMouseDown={(e) => {
                  e.preventDefault();
                  setLang(l.code as Lang);
                  setOpen(false);
                }}
                className={`w-full text-left px-4 py-2.5 text-sm transition-colors flex items-center justify-between ${
                  l.code === lang ? 'bg-brand-yellow/15 text-ink font-bold' : 'text-zinc-600 hover:bg-black/5'
                }`}
              >
                {l.label}
                {l.code === lang && <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const BrandMenu = () => {
  const [open, setOpen] = useState(false);
  const { lang } = useLang();
  const location = useLocation();
  const active = location.pathname === '/brands';

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <Link
        to="/brands"
        className={`relative px-4 py-2 text-sm font-medium transition-all rounded-full inline-flex items-center gap-1 ${
          active ? 'text-amber-600' : 'text-zinc-600 hover:text-ink'
        }`}
      >
        {active && (
          <motion.span
            layoutId="navHighlight"
            className="absolute inset-0 bg-brand-yellow/10 rounded-full border border-brand-yellow/20"
            transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
          />
        )}
        <span className="relative z-10">{nav.brands[lang]}</span>
        <ChevronDown className={`w-3.5 h-3.5 relative z-10 transition-transform ${open ? 'rotate-180' : ''}`} />
      </Link>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="absolute left-1/2 -translate-x-1/2 top-full pt-2 z-50"
          >
            <div className="w-64 rounded-2xl bg-white border border-black/10 shadow-xl overflow-hidden p-2">
              {brandLinks.map((b) => (
                <a
                  key={b.name}
                  href={b.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl hover:bg-brand-yellow/10 transition-colors group/item"
                >
                  <span>
                    <span className="block text-sm font-bold text-ink group-hover/item:text-amber-700">{b.name}</span>
                    <span className="block text-[11px] text-zinc-500">{b.desc}</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover/item:text-amber-600" />
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { lang } = useLang();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: nav.business[lang], href: '/business' },
    { name: nav.creators[lang], href: '/creators' },
    { name: nav.vision2030[lang], href: '/vision2030' },
    { name: nav.news[lang], href: '/news' },
    { name: nav.about[lang], href: '/about' },
    { name: nav.careers[lang], href: '/careers' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'bg-dark/80 backdrop-blur-xl border-b border-black/5' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo — safe-padding version so the M tips are never clipped */}
          <Link to="/" className="flex items-center group shrink-0">
            <motion.div
              className="relative"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="w-11 h-11 rounded-xl flex items-center justify-center relative overflow-hidden">
                <img
                  src="/MB_logo_yl_safe.png"
                  alt="MoldBreaking"
                  className="w-full h-full object-contain relative z-10 p-0.5"
                />
              </div>
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-brand-yellow to-brand-gold blur-lg opacity-50 group-hover:opacity-80 transition-opacity" />
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.slice(0, 1).map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`relative px-4 py-2 text-sm font-medium transition-all rounded-full ${
                  isActive(link.href) ? 'text-amber-600' : 'text-zinc-600 hover:text-ink'
                }`}
              >
                {isActive(link.href) && (
                  <motion.span
                    layoutId="navHighlight"
                    className="absolute inset-0 bg-brand-yellow/10 rounded-full border border-brand-yellow/20"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </Link>
            ))}
            <BrandMenu />
            {navLinks.slice(1).map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`relative px-4 py-2 text-sm font-medium transition-all rounded-full ${
                  isActive(link.href) ? 'text-amber-600' : 'text-zinc-600 hover:text-ink'
                }`}
              >
                {isActive(link.href) && (
                  <motion.span
                    layoutId="navHighlight"
                    className="absolute inset-0 bg-brand-yellow/10 rounded-full border border-brand-yellow/20"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </Link>
            ))}
          </div>

          {/* Right: Lang switch + CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <LangSwitch />
            <Link
              to="/contact"
              className="group relative inline-flex items-center gap-2 px-6 py-2.5 rounded-full overflow-hidden"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-brand-yellow to-brand-gold transition-transform group-hover:scale-105" />
              <span className="absolute inset-0 bg-gradient-to-r from-brand-gold to-brand-amber opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="relative text-ink font-semibold text-sm">{nav.contact[lang]}</span>
            </Link>
          </div>

          {/* Mobile: Lang + Menu Button */}
          <div className="lg:hidden flex items-center gap-2">
            <LangSwitch />
            <motion.button
              whileTap={{ scale: 0.95 }}
              className="p-2 rounded-xl bg-black/5 hover:bg-black/10 transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <AnimatePresence mode="wait">
                {isMobileMenuOpen ? (
                  <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <X className="w-6 h-6 text-ink" />
                  </motion.div>
                ) : (
                  <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <Menu className="w-6 h-6 text-ink" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white/95 backdrop-blur-xl border-t border-black/5 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-1">
              {[{ name: nav.business[lang], href: '/business' }, { name: nav.brands[lang], href: '/brands' }, ...navLinks.slice(1)].map((link, index) => (
                <motion.div key={link.href} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.05 }}>
                  <Link
                    to={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                      isActive(link.href) ? 'bg-brand-yellow/10 text-amber-700 border border-brand-yellow/20' : 'text-zinc-600 hover:bg-black/5 hover:text-ink'
                    }`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}

              {/* Mobile brand externals */}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="pt-3 mt-3 border-t border-black/5">
                <p className="px-4 pb-2 text-[11px] font-bold tracking-widest text-zinc-400">BRANDS & SERVICES</p>
                <div className="grid grid-cols-2 gap-2 px-2">
                  {brandLinks.map((b) => (
                    <a
                      key={b.name}
                      href={b.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-black/5 text-sm font-semibold text-ink"
                    >
                      {b.name}
                      <ArrowUpRight className="w-3.5 h-3.5 text-amber-600" />
                    </a>
                  ))}
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }} className="pt-4">
                <Link
                  to="/contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full text-center py-3 rounded-xl bg-gradient-to-r from-brand-yellow to-brand-gold text-ink font-semibold"
                >
                  {nav.contact[lang]}
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;

'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronRight } from 'lucide-react';
import { useI18n } from '@/lib/i18nContext';

const EO_LOGO = () => (
  <svg width="38" height="38" viewBox="0 0 38 38" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="1" y="1" width="36" height="36" stroke="#C8A951" strokeWidth="1.2" fill="none" />
    <text x="19" y="26" textAnchor="middle" fontFamily="Playfair Display, serif" fontSize="17" fontWeight="600" fill="#C8A951" letterSpacing="1">EO</text>
  </svg>
);

export default function Navbar() {
  const { lang, setLang, t } = useI18n();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '/', label: t.nav.start },
    { href: '/kanzlei', label: t.nav.kanzlei },
    { href: '/rechtsgebiete', label: t.nav.rechtsgebiete },
    { href: '/kosten', label: t.nav.kosten },
    { href: '/aktuelles', label: t.nav.aktuelles },
    { href: '/kontakt', label: t.nav.kontakt },
  ];

  const isActive = (href) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#0B1F3A]/95 backdrop-blur-md shadow-[0_2px_32px_0_rgba(11,31,58,0.45)]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1240px] mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-[72px]">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group shrink-0">
              <EO_LOGO />
              <div className="flex flex-col leading-none min-w-0">
                <span className="font-serif text-[#F7F6F2] text-[14px] xl:text-[15px] tracking-wide group-hover:text-[#C8A951] transition-colors">
                  Eduard Ostertag
                </span>
                <span className="text-[#C8A951] text-[10px] tracking-[0.2em] uppercase font-light">
                  Rechtsanwalt
                </span>
              </div>
            </Link>

            {/* Center Nav */}
            <div className="hidden xl:flex items-center gap-5 2xl:gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative text-[13px] tracking-wide font-medium transition-colors group ${
                    isActive(link.href)
                      ? 'text-[#C8A951]'
                      : 'text-[#F7F6F2]/80 hover:text-[#F7F6F2]'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-[1px] bg-[#C8A951] transition-all duration-300 ${
                      isActive(link.href) ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </Link>
              ))}
            </div>

            {/* Desktop Right Side */}
            <div className="hidden xl:flex items-center gap-3 2xl:gap-4">
              {/* Language Switcher */}
              <div className="flex items-center gap-1 text-[12px] tracking-widest">
                <button
                  onClick={() => setLang('de')}
                  className={`px-1.5 py-1 transition-colors ${
                    lang === 'de' ? 'text-[#C8A951] font-semibold' : 'text-[#F7F6F2]/50 hover:text-[#F7F6F2]'
                  }`}
                >
                  DE
                </button>
                <span className="text-[#C8A951]/40">|</span>
                <button
                  onClick={() => setLang('ru')}
                  className={`px-1.5 py-1 transition-colors ${
                    lang === 'ru' ? 'text-[#C8A951] font-semibold' : 'text-[#F7F6F2]/50 hover:text-[#F7F6F2]'
                  }`}
                >
                  RU
                </button>
              </div>

              {/* CTA */}
              <Link
                href="/mandatsannahme"
                className="inline-flex items-center gap-2 px-4 2xl:px-5 py-2 bg-[#C8A951] text-[#0B1F3A] text-[11px] 2xl:text-[12px] font-semibold tracking-wider uppercase whitespace-nowrap hover:bg-[#d4b86a] transition-all duration-300 group"
              >
                <span>{t.nav.mandatsannahme}</span>
                <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>

            {/* Tablet Controls */}
            <div className="hidden md:flex xl:hidden items-center gap-3">
              <div className="flex items-center gap-1 text-[11px] tracking-[0.18em]">
                <button
                  onClick={() => setLang('de')}
                  className={`px-1 py-1 transition-colors ${
                    lang === 'de' ? 'text-[#C8A951] font-semibold' : 'text-[#F7F6F2]/55 hover:text-[#F7F6F2]'
                  }`}
                >
                  DE
                </button>
                <span className="text-[#C8A951]/35">|</span>
                <button
                  onClick={() => setLang('ru')}
                  className={`px-1 py-1 transition-colors ${
                    lang === 'ru' ? 'text-[#C8A951] font-semibold' : 'text-[#F7F6F2]/55 hover:text-[#F7F6F2]'
                  }`}
                >
                  RU
                </button>
              </div>

              <Link
                href="/mandatsannahme"
                className="hidden lg:inline-flex items-center gap-1.5 px-4 py-2 bg-[#C8A951] text-[#0B1F3A] text-[11px] font-semibold tracking-[0.14em] uppercase whitespace-nowrap hover:bg-[#d4b86a] transition-all duration-300 group"
              >
                <span>{t.nav.mandatsannahme}</span>
                <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </Link>

              <button
                className="text-[#F7F6F2] p-2"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Menü öffnen"
              >
                {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

            {/* Mobile Hamburger */}
            <button
              className="md:hidden text-[#F7F6F2] p-2"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 law-photo-section pt-[72px] flex flex-col"
          >
            <div className="flex flex-col p-8 gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`text-2xl font-serif ${
                    isActive(link.href) ? 'text-[#C8A951]' : 'text-[#F7F6F2]'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-4 border-t border-[#F7F6F2]/10">
                <div className="flex items-center gap-4 mb-6">
                  <button onClick={() => { setLang('de'); setMenuOpen(false); }} className={`text-sm font-semibold tracking-widest ${lang === 'de' ? 'text-[#C8A951]' : 'text-[#F7F6F2]/50'}`}>DE</button>
                  <span className="text-[#C8A951]/40">|</span>
                  <button onClick={() => { setLang('ru'); setMenuOpen(false); }} className={`text-sm font-semibold tracking-widest ${lang === 'ru' ? 'text-[#C8A951]' : 'text-[#F7F6F2]/50'}`}>RU</button>
                </div>
                <Link
                  href="/mandatsannahme"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#C8A951] text-[#0B1F3A] text-sm font-semibold tracking-wider uppercase"
                >
                  {t.nav.mandatsannahme}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

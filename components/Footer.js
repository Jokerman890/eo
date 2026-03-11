'use client';
import Link from 'next/link';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { useI18n } from '@/lib/i18nContext';

const EO_MONOGRAM = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
    <rect x="1" y="1" width="30" height="30" stroke="#C8A951" strokeWidth="1" fill="none" />
    <text x="16" y="22" textAnchor="middle" fontFamily="Playfair Display, serif" fontSize="14" fontWeight="600" fill="#C8A951">EO</text>
  </svg>
);

export default function Footer() {
  const { lang, setLang, t } = useI18n();

  return (
    <footer className="law-photo-section text-[#F7F6F2] border-t border-[#F7F6F2]/10">
      {/* Gold accent line */}
      <div className="h-[2px] bg-gradient-to-r from-transparent via-[#C8A951] to-transparent" />

      <div className="max-w-[1240px] mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <EO_MONOGRAM />
              <div>
                <div className="font-serif text-[#F7F6F2] text-sm">Eduard Ostertag</div>
                <div className="text-[#C8A951] text-[10px] tracking-[0.2em] uppercase">Rechtsanwalt</div>
              </div>
            </div>
            <p className="text-[#F7F6F2]/60 text-sm leading-relaxed mt-4 whitespace-pre-line">{t.footer.tagline}</p>
            <div className="flex items-center gap-2 mt-6">
              <button
                onClick={() => setLang('de')}
                className={`text-xs tracking-widest px-2 py-1 border ${
                  lang === 'de'
                    ? 'border-[#C8A951] text-[#C8A951]'
                    : 'border-[#F7F6F2]/20 text-[#F7F6F2]/40 hover:border-[#F7F6F2]/40 hover:text-[#F7F6F2]/60'
                } transition-colors`}
              >
                DE
              </button>
              <button
                onClick={() => setLang('ru')}
                className={`text-xs tracking-widest px-2 py-1 border ${
                  lang === 'ru'
                    ? 'border-[#C8A951] text-[#C8A951]'
                    : 'border-[#F7F6F2]/20 text-[#F7F6F2]/40 hover:border-[#F7F6F2]/40 hover:text-[#F7F6F2]/60'
                } transition-colors`}
              >
                RU
              </button>
            </div>
          </div>

          {/* Kontakt */}
          <div>
            <h3 className="text-[#C8A951] text-[11px] tracking-[0.2em] uppercase font-medium mb-6">{t.footer.kontakt}</h3>
            <ul className="space-y-3">
              <li>
                <a href="tel:+494211650731" className="flex items-start gap-3 text-sm text-[#F7F6F2]/70 hover:text-[#F7F6F2] transition-colors group">
                  <Phone className="w-4 h-4 mt-0.5 text-[#C8A951] shrink-0" />
                  <div>
                    <span className="block">0421 – 165 07 31</span>
                    <span className="text-[#F7F6F2]/40 text-xs">Mobil: 0163 – 16 25 239</span>
                  </div>
                </a>
              </li>
              <li>
                <a href={`mailto:${t.contact.email}`} className="flex items-start gap-3 text-sm text-[#F7F6F2]/70 hover:text-[#F7F6F2] transition-colors">
                  <Mail className="w-4 h-4 mt-0.5 text-[#C8A951] shrink-0" />
                  <span>{t.contact.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-[#F7F6F2]/70">
                <Clock className="w-4 h-4 mt-0.5 text-[#C8A951] shrink-0" />
                <span>{t.contact.hours}</span>
              </li>
            </ul>
          </div>

          {/* Adresse */}
          <div>
            <h3 className="text-[#C8A951] text-[11px] tracking-[0.2em] uppercase font-medium mb-6">{t.footer.adresse}</h3>
            <div className="flex items-start gap-3 text-sm text-[#F7F6F2]/70">
              <MapPin className="w-4 h-4 mt-0.5 text-[#C8A951] shrink-0" />
              <div>
                <div>Schwachhauser Heerstraße 57</div>
                <div>28211 Bremen</div>
                <div className="mt-1">{t.footer.location}</div>
              </div>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-[#C8A951] text-[11px] tracking-[0.2em] uppercase font-medium mb-6">{t.footer.links}</h3>
            <ul className="space-y-2">
              {[
                { href: '/kanzlei', label: lang === 'de' ? 'Kanzlei' : 'О нас' },
                { href: '/rechtsgebiete', label: lang === 'de' ? 'Rechtsgebiete' : 'Области права' },
                { href: '/kosten', label: lang === 'de' ? 'Kosten' : 'Расходы' },
                { href: '/aktuelles', label: lang === 'de' ? 'Aktuelles' : 'Новости' },
                { href: '/kontakt', label: lang === 'de' ? 'Kontakt' : 'Контакт' },
                { href: '/mandatsannahme', label: lang === 'de' ? 'Mandatsannahme' : 'Приём мандата' },
                { href: '/impressum', label: t.footer.impressum },
                { href: '/datenschutz', label: t.footer.datenschutz },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-[#F7F6F2]/60 hover:text-[#C8A951] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#F7F6F2]/10">
        <div className="max-w-[1240px] mx-auto px-6 lg:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-[#F7F6F2]/40 text-xs">{t.footer.copyright}</p>
          <div className="flex items-center gap-4">
            <Link href="/impressum" className="text-[#F7F6F2]/40 hover:text-[#C8A951] text-xs transition-colors">{t.footer.impressum}</Link>
            <span className="text-[#F7F6F2]/20">|</span>
            <Link href="/datenschutz" className="text-[#F7F6F2]/40 hover:text-[#C8A951] text-xs transition-colors">{t.footer.datenschutz}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Tag } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useI18n } from '@/lib/i18nContext';
import { useParams } from 'next/navigation';

export default function ArticlePage() {
  const { t } = useI18n();
  const params = useParams();
  const slug = params?.slug;
  const post = t.aktuelles.posts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <main>
        <Navbar />
        <div className="min-h-screen bg-[#F7F6F2] flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-serif text-[#0B1F3A] text-4xl mb-4">404</h1>
            <Link href="/aktuelles" className="text-[#C8A951] hover:underline">Zurück zu Aktuelles</Link>
          </div>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main>
      <Navbar />

      {/* Article Hero */}
      <section className="law-photo-section pt-36 pb-20">
        <div className="max-w-[800px] mx-auto px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Link href="/aktuelles"
              className="inline-flex items-center gap-2 text-[#C8A951]/70 hover:text-[#C8A951] text-[12px] tracking-wide mb-8 transition-colors">
              <ArrowLeft className="w-3.5 h-3.5" />
              {t.aktuelles.heroLabel}
            </Link>
            <div className="flex items-center gap-4 mb-6">
              <span className="inline-flex items-center gap-1.5 text-[#C8A951] text-[10.5px] tracking-[0.15em] uppercase">
                <Tag className="w-3 h-3" />{post.category}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#F7F6F2]/40 text-[10.5px]">
                <Calendar className="w-3 h-3" />{post.date}
              </span>
            </div>
            <h1 className="font-serif text-[#F7F6F2] text-3xl lg:text-5xl leading-[1.2]">{post.title}</h1>
          </motion.div>
        </div>
      </section>

      {/* Article Body */}
      <section className="section-lg bg-[#F7F6F2]">
        <div className="max-w-[800px] mx-auto px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
            <p className="text-[#1A1A1A]/70 text-lg leading-relaxed font-medium mb-8 font-serif italic">{post.excerpt}</p>
            <div className="w-12 h-[2px] bg-[#C8A951] mb-8" />
            {post.body.split('\n\n').map((para, i) => (
              <p key={i} className="text-[#1A1A1A]/70 text-[16px] leading-[1.9] mb-6">{para}</p>
            ))}
          </motion.div>

          <div className="mt-16 pt-12 border-t border-[#0B1F3A]/10">
            <p className="text-[#1A1A1A]/50 text-sm mb-6">Autor: Eduard Ostertag – Rechtsanwalt</p>
            <div className="bg-[#0B1F3A]/4 border border-[#0B1F3A]/10 p-6">
              <p className="text-[#0B1F3A] font-medium mb-2">Rechtliche Beratung benötigt?</p>
              <p className="text-[#1A1A1A]/60 text-sm mb-4">Kontaktieren Sie uns für ein persönliches Erstgespräch.</p>
              <Link href="/kontakt" className="inline-flex items-center gap-2 text-[#C8A951] text-sm font-medium hover:gap-3 transition-all">
                Kontakt aufnehmen <ArrowLeft className="w-3.5 h-3.5 rotate-180" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, Tag } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useI18n } from '@/lib/i18nContext';
import { useRef } from 'react';
import { useInView } from 'framer-motion';

function FadeIn({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 24 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }} className={className}>
      {children}
    </motion.div>
  );
}

export default function AktuellesPage() {
  const { t } = useI18n();
  const a = t.aktuelles;

  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section className="law-photo-section pt-36 pb-24">
        <div className="max-w-[1240px] mx-auto px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl law-photo-panel border border-[#F7F6F2]/10 p-8 lg:p-10">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="h-[1px] w-8 bg-[#C8A951]" />
              <span className="text-[#C8A951] text-[11px] tracking-[0.25em] uppercase">{a.heroLabel}</span>
            </div>
            <h1 className="font-serif text-[#F7F6F2] text-4xl lg:text-6xl leading-[1.1] mb-6">{a.heroTitle}</h1>
            <p className="text-[#F7F6F2] text-lg max-w-xl leading-relaxed drop-shadow-[0_2px_12px_rgba(4,14,27,0.45)]">{a.heroSub}</p>
          </motion.div>
        </div>
      </section>

      {/* Posts grid */}
      <section className="section-lg bg-[#F7F6F2]">
        <div className="max-w-[1240px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {a.posts.map((post, i) => (
              <FadeIn key={post.slug} delay={i * 0.1}>
                <Link href={`/aktuelles/${post.slug}`}
                  className="group block bg-white border border-[#0B1F3A]/8 hover:border-[#C8A951]/40 hover:shadow-[0_8px_40px_0_rgba(11,31,58,0.08)] transition-all duration-400 h-full">
                  {/* Category stripe */}
                  <div className="h-[3px] bg-gradient-to-r from-[#C8A951] to-[#C8A951]/40" />
                  <div className="p-7">
                    <div className="flex items-center gap-4 mb-5">
                      <span className="inline-flex items-center gap-1.5 text-[#C8A951] text-[10.5px] tracking-[0.15em] uppercase font-medium">
                        <Tag className="w-3 h-3" />{post.category}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[#1A1A1A]/40 text-[10.5px]">
                        <Calendar className="w-3 h-3" />{post.date}
                      </span>
                    </div>
                    <h2 className="font-serif text-[#0B1F3A] text-xl leading-[1.3] mb-4 group-hover:text-[#C8A951] transition-colors">{post.title}</h2>
                    <p className="text-[#1A1A1A]/60 text-[13.5px] leading-relaxed mb-6">{post.excerpt}</p>
                    <div className="flex items-center gap-1.5 text-[#C8A951] text-[12px] font-medium tracking-wide group-hover:gap-2.5 transition-all">
                      <span>{a.readMore}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

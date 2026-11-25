// src/components/CertificatesSection.tsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';

interface Certificate {
  id: string;
  title: string;
  issuer: string;
  description: string;
  file: string;
  icon: string;
  isImage?: boolean;
}

const certificates: Certificate[] = [
  {
    id: '01',
    title: 'SQL Fundamentals',
    issuer: 'CERTIFICATION',
    description: 'Completed comprehensive training in SQL database management and querying techniques.',
    file: '/certificates/SQLcertificate.pdf',
    icon: '🗄',
  },
  {
    id: '02',
    title: 'Python Programming',
    issuer: 'CERTIFICATION',
    description: 'Mastered Python programming concepts, scripting, and best practices for backend development.',
    file: '/certificates/pythoncertificate.pdf',
    icon: '🐍',
  },
  {
    id: '03',
    title: 'Outskill Program',
    issuer: 'WEB DEVELOPMENT',
    description: 'Completed advanced training in web development and modern software engineering workflows.',
    file: '/certificates/outskill.pdf',
    icon: '💻',
  },
  {
    id: '04',
    title: 'Generative AI',
    issuer: 'CERTIFICATION',
    description: 'Completed structured training in Generative AI fundamentals, tools, and practical applications.',
    file: '/certificates/GEN_AI_Certificate.pdf',
    icon: '🤖',
  },
  {
    id: '05',
    title: 'Prompt Engineering & GitHub Copilot',
    issuer: 'CERTIFICATION',
    description: 'Completed training in prompt engineering techniques and AI-assisted development with GitHub Copilot.',
    file: '/certificates/Prompt_EngAndGithubCopilot.pdf',
    icon: '⚙',
  },
  {
    id: '06',
    title: 'LeetCode Badge',
    issuer: 'ACHIEVEMENT',
    description: 'Earned through consistent problem-solving practice on LeetCode, reflecting dedication to algorithmic thinking.',
    file: '/certificates/LeetCode_Badge.png',
    icon: '🏅',
    isImage: true,
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

export const CertificatesSection: React.FC = () => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section
      id="certificates"
      className="relative w-full bg-black text-[#E8DFD8] font-sans selection:bg-[#cbb59d] selection:text-black pt-8 pb-24 px-6 sm:px-12 lg:px-20 overflow-hidden"
    >
      {/* Ambient glows */}
      <div className="absolute top-1/3 left-1/4 w-[32rem] h-[32rem] bg-[#D4AF37]/4 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[28rem] h-[28rem] bg-[#8C6D4F]/4 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">

        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex items-center space-x-4 mb-7"
        >
          <span
            className="text-[11px] font-medium tracking-[0.35em] uppercase text-[#D4AF37]"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            05 / CERTIFICATIONS
          </span>
          <div className="w-20 h-[1px] bg-gradient-to-r from-[#D4AF37]/80 via-[#8C6D4F]/40 to-transparent" />
        </motion.div>

        {/* Section headline */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14"
        >
          <h2
            className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] tracking-tight uppercase leading-[0.85] select-none"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-[#D5CBC0] to-[#605448] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
              CREDENTIALS &amp;
            </span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#F7E7C4] via-[#C99E5D] to-[#543B1A] drop-shadow-[0_8px_25px_rgba(201,158,93,0.35)]">
              ACHIEVEMENTS.
            </span>
          </h2>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {certificates.map((cert) => (
            <motion.div
              key={cert.id}
              variants={cardVariants}
              onMouseEnter={() => setHoveredId(cert.id)}
              onMouseLeave={() => setHoveredId(null)}
              whileHover={{ y: -5, transition: { duration: 0.25 } }}
              className="relative p-7 rounded-sm border border-[#8C6D4F]/35 bg-[#100D0B]/85 backdrop-blur-xl overflow-hidden transition-all duration-500 hover:border-[#D4AF37]/80 hover:shadow-[0_16px_45px_rgba(212,175,55,0.12)] group flex flex-col justify-between gap-6"
            >
              {/* Top gold line on hover */}
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Corner pins */}
              <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#D4AF37]/40 group-hover:border-[#D4AF37] transition-colors duration-300" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#D4AF37]/40 group-hover:border-[#D4AF37] transition-colors duration-300" />

              {/* Card number */}
              <span
                className="absolute top-4 right-5 text-5xl font-bold text-[#EAD8C7]/4 select-none pointer-events-none leading-none"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                {cert.id}
              </span>

              <div>
                {/* Icon */}
                <div className="text-3xl mb-5 w-12 h-12 flex items-center justify-center rounded-sm border border-[#8C6D4F]/30 bg-[#17130F] group-hover:border-[#D4AF37]/50 transition-colors duration-300">
                  {cert.icon}
                </div>

                {/* Issuer badge */}
                <span
                  className="text-[9.5px] font-mono tracking-[0.25em] uppercase text-[#D4AF37]/70 group-hover:text-[#D4AF37] transition-colors mb-2 block"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {cert.issuer}
                </span>

                {/* Title */}
                <h3
                  className="text-2xl sm:text-3xl font-normal tracking-wide text-white group-hover:text-[#F7E7C4] transition-colors mb-3 leading-tight uppercase"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  {cert.title}
                </h3>

                {/* Description */}
                <p
                  className="text-xs text-[#A8988B] font-light leading-relaxed group-hover:text-[#D5CBC0] transition-colors"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {cert.description}
                </p>
              </div>

              {/* CTA button */}
              <a
                href={cert.file}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center space-x-2 w-full py-3 border border-[#8C6D4F]/50 bg-[#14100D] hover:border-[#D4AF37] hover:bg-[#D4AF37] text-[#EAD8C7] hover:text-black text-[10px] font-medium tracking-[0.25em] uppercase transition-all duration-300"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                <span>VIEW {cert.isImage ? 'BADGE' : 'CERTIFICATE'}</span>
                <span className="text-xs">↗</span>
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CertificatesSection;

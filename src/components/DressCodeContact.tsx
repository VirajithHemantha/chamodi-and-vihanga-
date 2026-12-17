import React from 'react';
import { motion } from 'motion/react';
import { Phone } from 'lucide-react';
import { CONTACTS, DRESS_CODE, intlPhone } from '../invitation';
import { C, FONT, SectionHeading, Corners, Divider, lattice, fadeUp } from './Ornaments';

const WhatsAppIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.04 21.5h-.01a9.45 9.45 0 0 1-4.82-1.32l-.35-.21-3.58.94.96-3.49-.23-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.22 4.25-9.46 9.48-9.46a9.4 9.4 0 0 1 6.7 2.78 9.4 9.4 0 0 1 2.77 6.69c0 5.22-4.25 9.46-9.47 9.46zm8.06-17.53A11.33 11.33 0 0 0 12.04.63C5.76.63.65 5.74.65 12.02c0 2.01.52 3.97 1.52 5.69L.55 23.37l5.79-1.52a11.36 11.36 0 0 0 5.69 1.45h.01c6.28 0 11.39-5.11 11.39-11.39 0-3.04-1.18-5.9-3.33-8.05z" />
  </svg>
);

/** Dress code (replaces the wishes section) followed by the family contacts. */
export const DressCodeContact: React.FC = () => (
  <section id="dress-code" className="relative w-full overflow-hidden px-5 py-16 sm:py-24" style={{ background: C.ivory }}>
    <div className="pointer-events-none absolute inset-0" style={lattice(C.gold, 0.1)} aria-hidden="true" />

    <div className="relative mx-auto w-full max-w-md">
      {/* Dress code: Garden Party palette */}
      <motion.div
        {...fadeUp()}
        className="relative rounded-2xl border px-5 py-10 sm:px-9 text-center"
        style={{ background: '#FBF6F1', borderColor: 'rgba(184,137,58,0.45)', boxShadow: '0 30px 60px -40px rgba(140,100,32,0.5)' }}
      >
        <div className="pointer-events-none absolute inset-2 rounded-xl border" style={{ borderColor: 'rgba(184,137,58,0.3)' }} aria-hidden="true" />
        <Corners />
        <p className="uppercase tracking-[0.3em] text-sm sm:text-base font-semibold" style={{ fontFamily: FONT.serif, color: '#7A5A43' }}>
          Dress Code
        </p>
        <h2 className="mt-1 leading-tight" style={{ fontFamily: FONT.script, color: '#6E7552', fontSize: 'clamp(2.8rem, 13vw, 4rem)' }}>
          {DRESS_CODE.theme}
        </h2>
        <Divider className="my-4" />
        <p className="mx-auto max-w-[30ch] uppercase tracking-[0.14em] text-xs sm:text-sm leading-[1.8] font-semibold" style={{ fontFamily: FONT.serif, color: '#5F4A3A' }}>
          {DRESS_CODE.note}
        </p>
        <p className="mt-2 mx-auto max-w-[34ch] text-[13px] sm:text-sm leading-[1.8]" style={{ fontFamily: FONT.sinhala, color: C.muted }}>
          {DRESS_CODE.noteSinhala}
        </p>

        <ul className="mt-7 flex flex-wrap justify-center gap-x-2 gap-y-5">
          {DRESS_CODE.palette.map((p, i) => (
            <motion.li key={p.name} {...fadeUp(0.1 + i * 0.08)} className="flex w-[22%] flex-col items-center">
              <span
                className="block w-full max-w-[3.6rem] aspect-square rounded-full"
                style={{ background: p.color, boxShadow: 'inset 0 -4px 10px rgba(0,0,0,0.08), 0 6px 14px -8px rgba(90,60,40,0.5)' }}
                aria-hidden="true"
              />
              <span className="mt-2 text-center uppercase text-[10px] sm:text-[11px] leading-tight tracking-[0.04em] font-semibold break-words" style={{ fontFamily: FONT.serif, color: '#5F4A3A' }}>
                {p.name}
              </span>
            </motion.li>
          ))}
        </ul>
      </motion.div>

      <Divider className="my-14" />

      {/* Contact */}
      <SectionHeading eyebrow="විමසීම් සඳහා" title="අප අමතන්න" />
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {CONTACTS.map((c, i) => (
          <motion.div
            key={c.phone}
            {...fadeUp(0.1 + i * 0.1)}
            className="rounded-2xl border px-5 py-6 text-center"
            style={{ background: C.cream, borderColor: 'rgba(184,137,58,0.45)' }}
          >
            <p className="font-semibold" style={{ fontFamily: FONT.sinhala, color: C.goldDeep, fontSize: '1.3rem' }}>{c.name}</p>
            <p className="mt-0.5 text-xs sm:text-sm" style={{ fontFamily: FONT.sinhala, color: C.muted }}>({c.relation})</p>
            <p className="mt-2 tracking-[0.12em] font-semibold" style={{ fontFamily: FONT.serif, color: C.ink, fontSize: '1.15rem' }}>{c.phone}</p>
            <div className="mt-4 flex justify-center gap-2">
              <a
                href={`tel:+${intlPhone(c.phone)}`}
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold text-[#FFFDF8]"
                style={{ background: `linear-gradient(135deg, #C99A45, ${C.goldDeep})` }}
                aria-label={`${c.name} අමතන්න`}
              >
                <Phone className="w-4 h-4" /> Call
              </a>
              <a
                href={`https://wa.me/${intlPhone(c.phone)}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold border"
                style={{ borderColor: C.gold, color: C.goldDeep, background: '#FFFDF8' }}
                aria-label={`${c.name} WhatsApp`}
              >
                <WhatsAppIcon className="w-4 h-4" /> WhatsApp
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

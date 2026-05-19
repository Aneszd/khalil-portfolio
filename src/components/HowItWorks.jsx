import { motion } from 'framer-motion'
import { fadeUp, fadeLeft, stagger, VIEWPORT, EASE_EXPO } from '../lib/motion'

const WHATSAPP = 'https://wa.me/213555130806'

const STEPS = [
  {
    number: '01',
    title: 'Contact Me',
    body: 'Reach out via WhatsApp. Tell me your date, location preference, and which package interests you.',
  },
  {
    number: '02',
    title: 'Choose Your Package',
    body: "We'll discuss the details together and lock in the package that fits your vision and your day.",
  },
  {
    number: '03',
    title: 'Pick a Date',
    body: 'Dates fill up fast around graduation season. Once your package is confirmed, we reserve your slot.',
  },
  {
    number: '04',
    title: 'Receive Your Memories',
    body: 'Edited, retouched, and delivered to you online. Ready to share — or keep forever.',
  },
]

function Step({ step, index, total }) {
  const isLast = index === total - 1

  return (
    <motion.div
      variants={fadeUp}
      className="relative flex flex-col md:flex-row md:items-start gap-4 md:gap-8 group"
    >
      {!isLast && (
        <div
          aria-hidden="true"
          className="hidden md:block absolute left-[1.75rem] top-14 w-[1px] bg-gradient-to-b from-white/10 to-transparent"
          style={{ height: 'calc(100% - 1rem)' }}
        />
      )}

      {/* Step bubble */}
      <div
        className={[
          'shrink-0 w-[3.5rem] h-[3.5rem] rounded-full flex items-center justify-center',
          'border border-white/[0.08] bg-white/[0.02]',
          'backdrop-blur-sm',
          'group-hover:bg-white/[0.05] group-hover:border-[#38BDF8]/20',
          'transition-all duration-300',
        ].join(' ')}
      >
        <span className="font-ui text-[11px] font-semibold tracking-[0.15em] text-white/25 group-hover:text-[#38BDF8]/70 transition-colors duration-300">
          {step.number}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-col gap-2 pb-10 md:pb-12 pt-2.5">
        <h3 className="font-display text-xl md:text-2xl font-semibold text-white leading-tight">
          {step.title}
        </h3>
        <p className="font-ui text-[14px] font-light leading-[1.8] text-[#9BA4B5] max-w-sm">
          {step.body}
        </p>
      </div>
    </motion.div>
  )
}

export default function HowItWorks() {
  return (
    <>
      {/* ── Process section ── */}
      <section
        id="process"
        className="relative px-6 md:px-12 py-28 md:py-36"
        aria-label="How It Works"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

            {/* Left: header */}
            <motion.div
              variants={stagger(0.1)}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT}
              className="flex flex-col gap-5 lg:sticky lg:top-32 lg:self-start"
            >
              <motion.div variants={fadeLeft} className="flex items-center gap-3">
                <span className="block w-6 h-[1px] bg-white/20" aria-hidden="true" />
                <span className="font-ui text-[10px] font-semibold tracking-[0.25em] uppercase text-[#9BA4B5]/60">
                  Process
                </span>
              </motion.div>

              <motion.h2
                variants={fadeLeft}
                className="font-display font-bold leading-[1.05] tracking-tight text-white"
                style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)' }}
              >
                Simple.
                <br />
                Straightforward.
                <br />
                <span style={{ color: '#38BDF8' }}>Four steps.</span>
              </motion.h2>

              <motion.p
                variants={fadeLeft}
                className="font-ui text-[14px] font-light leading-[1.8] text-[#9BA4B5] max-w-xs mt-2"
              >
                From first message to final delivery — the entire experience is designed to be effortless for you.
              </motion.p>
            </motion.div>

            {/* Right: steps */}
            <motion.div
              variants={stagger(0.15, 0.1)}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT}
            >
              {STEPS.map((step, i) => (
                <Step key={step.number} step={step} index={i} total={STEPS.length} />
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Final emotional CTA ── */}
      <section
        aria-label="Final Call to Action"
        className="relative overflow-hidden px-6 md:px-12 py-28 md:py-40"
      >
        {/* Ambient spotlight behind CTA */}
        <div
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[50vw] pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(11,48,154,0.28) 0%, rgba(32,86,212,0.10) 50%, transparent 72%)',
            filter: 'blur(90px)',
          }}
        />

        {/* Top subtle divider */}
        <div
          aria-hidden="true"
          className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-20 bg-gradient-to-b from-white/10 to-transparent"
        />

        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center gap-10">

          {/* Label */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.6, ease: EASE_EXPO }}
            className="flex items-center gap-3"
          >
            <span className="block w-6 h-[1px] bg-white/15" aria-hidden="true" />
            <span className="font-ui text-[10px] font-semibold tracking-[0.25em] uppercase text-[#9BA4B5]/50">
              Reserve Your Date
            </span>
            <span className="block w-6 h-[1px] bg-white/15" aria-hidden="true" />
          </motion.div>

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.9, ease: EASE_EXPO, delay: 0.1 }}
            className="font-display font-bold leading-[1.06] tracking-tight text-white"
            style={{ fontSize: 'clamp(2.2rem, 5vw, 4.5rem)' }}
          >
            You only graduate once.
            <br />
            <em className="not-italic" style={{ color: '#38BDF8' }}>
              Let's make it unforgettable.
            </em>
          </motion.h2>

          {/* Body */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.8, ease: EASE_EXPO, delay: 0.2 }}
            className="font-ui text-[15px] font-light leading-[1.8] text-[#9BA4B5] max-w-md"
          >
            Dates are limited and fill fast around graduation season.
            Send a message today — no commitment, just a conversation.
          </motion.p>

          {/* CTA with pulsing glow */}
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.8, ease: EASE_EXPO, delay: 0.3 }}
            className="relative mt-2"
          >
            {/* Pulsing ambient rings */}
            <motion.div
              className="absolute inset-0 rounded-3xl pointer-events-none"
              animate={{
                boxShadow: [
                  '0 0 0px 0px rgba(32,86,212,0)',
                  '0 0 60px 24px rgba(32,86,212,0.20)',
                  '0 0 100px 48px rgba(32,86,212,0.08)',
                  '0 0 0px 0px rgba(32,86,212,0)',
                ],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              aria-hidden="true"
            />

            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className={[
                'relative z-10',
                'font-ui text-[13px] font-bold tracking-[0.15em] uppercase',
                'inline-flex items-center gap-3',
                'px-10 py-5 rounded-3xl cursor-pointer',
                'bg-white text-[#020614]',
                'hover:bg-[#E8F0FF] transition-all duration-300',
                'shadow-[0_16px_48px_rgba(255,255,255,0.08)] hover:shadow-[0_20px_60px_rgba(255,255,255,0.12)]',
                'active:scale-[0.98]',
              ].join(' ')}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 opacity-70" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Reserve Your Date
            </a>
          </motion.div>
        </div>
      </section>
    </>
  )
}

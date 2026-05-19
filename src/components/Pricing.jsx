import { motion } from 'framer-motion'
import { fadeUp, stagger, VIEWPORT } from '../lib/motion'

const WHATSAPP = 'https://wa.me/213555130806'

const PLANS = [
  {
    id: '01',
    name: 'Essential',
    tagline: 'The perfect start.',
    price: '8,000',
    currency: 'DA',
    featured: false,
    items: [
      '45-minute session',
      '1 person only',
      '15 professionally edited photos',
      '1 outdoor location',
      'Online delivery',
    ],
  },
  {
    id: '02',
    name: 'Signature',
    tagline: 'The full experience.',
    badge: 'Most Popular',
    price: '14,000',
    currency: 'DA',
    featured: true,
    items: [
      '1h30 session',
      '1 or 2 people (binôme possible)',
      '40 professionally edited photos',
      '1 outdoor location',
      'Cinematic short reel (20–30 sec)',
      'Guided posing',
      'Priority delivery',
    ],
  },
  {
    id: '03',
    name: 'Premium',
    tagline: 'No compromises.',
    price: '20,000',
    currency: 'DA',
    featured: false,
    items: [
      'Up to 2-hour session',
      '1 or 2 people (binôme possible)',
      '50 professionally edited photos',
      'Multiple spots / creative scenes',
      'Premium cinematic reel',
      'Advanced retouching',
      'Fast priority delivery',
    ],
  },
]

function CheckIcon({ featured }) {
  return (
    <svg viewBox="0 0 12 12" fill="none" className="w-3 h-3 shrink-0 mt-[3px]">
      <path
        d="M2 6l3 3 5-5"
        stroke={featured ? '#38BDF8' : 'rgba(155,164,181,0.5)'}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function PricingCard({ plan, index }) {
  const { featured } = plan

  return (
    <motion.article
      variants={fadeUp}
      custom={index}
      className={[
        'relative flex flex-col gap-8 p-8 md:p-10',
        'rounded-[32px]',
        featured
          ? [
              'bg-white/[0.04]',
              'border border-[#2056D4]',
              'shadow-[0_0_0_1px_rgba(32,86,212,0.4),0_0_60px_rgba(32,86,212,0.18),0_32px_80px_rgba(2,6,20,0.6)]',
              'md:scale-[1.04] md:z-10',
            ].join(' ')
          : [
              'bg-white/[0.02]',
              'border border-white/[0.07]',
              'shadow-[0_20px_60px_rgba(2,6,20,0.4)]',
            ].join(' '),
        'backdrop-blur-md',
      ].join(' ')}
    >
      {/* Pulsing electric blue glow on Signature */}
      {featured && (
        <motion.div
          className="absolute inset-0 rounded-[32px] pointer-events-none"
          animate={{
            boxShadow: [
              '0 0 20px 0px rgba(32,86,212,0.12)',
              '0 0 50px 12px rgba(32,86,212,0.20)',
              '0 0 20px 0px rgba(32,86,212,0.12)',
            ],
          }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          aria-hidden="true"
        />
      )}

      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <span className="font-ui text-[10px] font-semibold tracking-[0.22em] uppercase text-white/20">
            {plan.id}
          </span>
          <h3 className="font-display text-2xl font-bold text-white leading-tight">
            {plan.name}
          </h3>
          <p className="font-ui text-[13px] font-light text-[#9BA4B5] mt-0.5">
            {plan.tagline}
          </p>
        </div>

        {plan.badge && (
          <span className="shrink-0 font-ui text-[10px] font-semibold tracking-[0.15em] uppercase px-3 py-1.5 rounded-full bg-[#2056D4]/20 text-[#7EB3FF] border border-[#2056D4]/35">
            {plan.badge}
          </span>
        )}
      </div>

      {/* Price */}
      <div className="flex items-baseline gap-2 pb-6 border-b border-white/[0.06]">
        <span
          className="font-display font-bold text-white leading-none"
          style={{ fontSize: 'clamp(2.4rem, 4vw, 3rem)' }}
        >
          {plan.price}
        </span>
        <span className="font-ui text-sm font-light text-[#9BA4B5]/60 tracking-wider">
          {plan.currency}
        </span>
      </div>

      {/* Features */}
      <ul className="flex flex-col gap-3.5 flex-1">
        {plan.items.map((item) => (
          <li key={item} className="flex items-start gap-3">
            <CheckIcon featured={featured} />
            <span className="font-ui text-[13.5px] font-light leading-snug text-[#9BA4B5]">
              {item}
            </span>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <a
        href={WHATSAPP}
        target="_blank"
        rel="noopener noreferrer"
        className={[
          'mt-2 text-center',
          'font-ui text-[12px] font-semibold tracking-[0.12em] uppercase',
          'px-6 py-3.5 rounded-2xl cursor-pointer',
          'transition-all duration-200',
          featured
            ? 'bg-[#2056D4] text-white hover:bg-[#3068E8] shadow-[0_6px_24px_rgba(32,86,212,0.4)] hover:shadow-[0_6px_36px_rgba(32,86,212,0.55)]'
            : 'border border-white/10 text-white/40 hover:border-white/20 hover:text-white/70',
        ].join(' ')}
      >
        Choose {plan.name}
      </a>
    </motion.article>
  )
}

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="relative overflow-hidden px-6 md:px-12 py-28 md:py-36"
      aria-label="Pricing Packages"
    >
      {/* Deep ambient spotlight — centred blue behind cards */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[50vw] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(11,48,154,0.30) 0%, rgba(32,86,212,0.12) 45%, transparent 70%)',
          filter: 'blur(100px)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* ── Header ── */}
        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="text-center mb-16 md:mb-20"
        >
          <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-5">
            <span className="block w-6 h-[1px] bg-white/15" aria-hidden="true" />
            <span className="font-ui text-[10px] font-semibold tracking-[0.25em] uppercase text-[#9BA4B5]/60">
              Packages
            </span>
            <span className="block w-6 h-[1px] bg-white/15" aria-hidden="true" />
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="font-display font-bold leading-[1.05] tracking-tight text-white"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.8rem)' }}
          >
            Choose Your Graduation
            <br />
            Experience.
          </motion.h2>
        </motion.div>

        {/* ── Cards ── */}
        <motion.div
          variants={stagger(0.12, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="grid grid-cols-1 md:grid-cols-3 gap-5 md:items-center"
        >
          {PLANS.map((plan, i) => (
            <PricingCard key={plan.id} plan={plan} index={i} />
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={VIEWPORT}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="font-ui text-[12px] tracking-[0.15em] uppercase text-white/20 text-center mt-14"
        >
          All prices in Algerian Dinar · WhatsApp for custom requests
        </motion.p>
      </div>
    </section>
  )
}

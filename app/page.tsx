import Image from 'next/image';

function IconChip(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" {...props}>
      <rect x="5" y="5" width="14" height="14" rx="2" className="opacity-80" />
      <path d="M9 9h6v6H9z" />
      <path d="M3 9h2M3 15h2M19 9h2M19 15h2M9 3v2M15 3v2M9 19v2M15 19v2" />
    </svg>
  );
}

function IconBolt(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M11 2L3 14h6l-1 8 8-12h-6l1-8z" />
    </svg>
  );
}

function IconWrench(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" {...props}>
      <path d="M21 3a7 7 0 0 1-8.88 8.36L7 16.5 3.5 13l5.14-5.14A7 7 0 0 1 21 3z" />
      <circle cx="6.5" cy="17.5" r="2.5" />
    </svg>
  );
}

export default function Page() {
  const phone = '+1234567890';
  const whatsapp = '1234567890';

  const services = [
    {
      title: 'ECU Tuning & Remapping',
      description:
        'Tailored calibration for power, response, and drivability. Stage 1/2 with safety limits intact.',
      icon: IconBolt,
      items: ['Custom maps', 'Optimized fueling/ignition', 'Dyno-proven strategies'],
    },
    {
      title: 'Immo Off',
      description: 'Immobilizer deactivation for swaps, track builds, and legacy ECUs.',
      icon: IconChip,
      items: ['Bench / BDM / OBD', 'Safe EEPROM handling', 'Reversible solutions'],
    },
    {
      title: 'Pops & Bangs',
      description: 'Aggressive or subtle overrun sound design with OEM-level finesse.',
      icon: IconWrench,
      items: ['Crackle map control', 'Cat-safe options', 'RPM & gear based'],
    },
    {
      title: 'Hard Cut',
      description: 'Fuel cut rev limiter tuning for sharp, motorsport-style response.',
      icon: IconBolt,
      items: ['RPM targeting', 'Launch control options', 'Protection-aware'],
    },
    {
      title: 'EWS Delete',
      description: 'Disable EWS where appropriate for swaps/retrofits (off-road/track uses).',
      icon: IconChip,
      items: ['EWS2/EWS3 handling', 'EEPROM patching', 'Wiring guidance'],
    },
    {
      title: 'Diagnostics & Error Fixing',
      description: 'Deep diagnostics and DTC resolution for clean, reliable operation.',
      icon: IconWrench,
      items: ['Live data & logs', 'DTC strategy review', 'Sensor calibration'],
    },
  ];

  const ecus = ['MS41', 'MS42', 'MS43', 'ME7.2'];

  const portfolio = [
    {
      title: 'E36 328i (MS41) ? Stage 1',
      image:
        'https://images.unsplash.com/photo-1550353127-b0da3aeaa0ca?q=80&w=1600&auto=format&fit=crop',
      before: { hp: 190, nm: 280 },
      after: { hp: 205, nm: 300 },
      notes: 'Improved throttle response, mid-range torque focus.',
    },
    {
      title: 'E46 328i (MS42) ? Immo Off + Tune',
      image:
        'https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?q=80&w=1600&auto=format&fit=crop',
      before: { hp: 193, nm: 280 },
      after: { hp: 210, nm: 305 },
      notes: 'Swap-ready ECU with safe timing; pops on overrun.',
    },
    {
      title: 'E39 540i (ME7.2) ? Hard Cut + Pops',
      image:
        'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=1600&auto=format&fit=crop',
      before: { hp: 286, nm: 440 },
      after: { hp: 300, nm: 460 },
      notes: 'Rev limiter sharpened, audible character with cat-safe profile.',
    },
  ];

  return (
    <>
      {/* Hero */}
      <section className="section overflow-hidden relative">
        <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
        <div className="grid md:grid-cols-2 gap-10 items-center p-6 md:p-10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-neon/90 mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-neon shadow-neon" />
              BMW Specialist
            </div>
            <h1 className="text-3xl md:text-5xl font-bold leading-tight text-white mb-4">
              BMW ECU Programming & Tuning Services
            </h1>
            <p className="text-white/70 text-base md:text-lg max-w-2xl mb-8">
              Expert calibration and reverse engineering for MS41, MS42, MS43, and ME7.2. Power,
              reliability, and OEM-level attention to detail.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={`https://wa.me/${whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                <span>WhatsApp</span>
              </a>
              <a href={`tel:${phone}`} className="btn-outline">
                Call
              </a>
            </div>
            <div className="mt-6 text-xs text-white/50">
              Quick turnaround ? Bench/OBD solutions ? Remote options available
            </div>
          </div>
          <div className="relative">
            <div className="relative aspect-video w-full overflow-hidden rounded-xl neon-ring">
              <Image
                src="https://images.unsplash.com/photo-1542281286-9e0a16bb7366?q=80&w=1600&auto=format&fit=crop"
                alt="BMW engine bay"
                fill
                className="object-cover opacity-90"
                priority
              />
            </div>
            <div className="absolute -bottom-6 left-6 right-6 grid grid-cols-3 gap-3 text-center text-xs">
              {ecus.map((e) => (
                <div key={e} className="card py-2 text-white/80">{e}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="mt-16 md:mt-24">
        <h2 className="text-white text-2xl md:text-3xl font-semibold mb-6">Services</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s) => (
            <div key={s.title} className="card p-5 hover:shadow-neon/30 transition-shadow">
              <div className="flex items-center gap-3 mb-3">
                <s.icon className="h-6 w-6 text-neon" />
                <h3 className="text-white font-medium">{s.title}</h3>
              </div>
              <p className="text-white/70 text-sm mb-4">{s.description}</p>
              <ul className="space-y-1 text-white/60 text-sm">
                {s.items.map((i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-neon/80" /> {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Supported ECUs */}
      <section id="supported" className="mt-16 md:mt-24">
        <h2 className="text-white text-2xl md:text-3xl font-semibold mb-6">Supported ECUs</h2>
        <div className="card p-5">
          <div className="flex flex-wrap gap-2">
            {ecus.map((e) => (
              <span key={e} className="px-3 py-1 rounded-full border border-white/15 text-white/80 text-sm bg-white/5">
                {e}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mt-16 md:mt-24">
        <h2 className="text-white text-2xl md:text-3xl font-semibold mb-6">About Me</h2>
        <div className="section p-6 md:p-8 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <p className="text-white/80 leading-relaxed">
              Hands-on BMW tuner and embedded systems enthusiast with deep experience in ECU reverse
              engineering. I specialize in Siemens MS41/42/43 and Bosch ME7.2 architectures, binary
              analysis, and safe calibration strategies. Whether it is a street build or a track
              project, I prioritize reliability, consistency, and clean integration.
            </p>
            <ul className="mt-4 grid sm:grid-cols-2 gap-2 text-white/70 text-sm">
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-neon/80" /> Bench/OBD/EEPROM workflows</li>
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-neon/80" /> Map pack creation, Damos review</li>
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-neon/80" /> Logging and analysis</li>
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-neon/80" /> Remote tuning support</li>
            </ul>
          </div>
          <div className="relative">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl neon-ring">
              <Image
                src="https://images.unsplash.com/photo-1549921296-3b4a6b7f2f17?q=80&w=1600&auto=format&fit=crop"
                alt="ECU bench setup"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section id="portfolio" className="mt-16 md:mt-24">
        <h2 className="text-white text-2xl md:text-3xl font-semibold mb-6">Portfolio</h2>
        <div className="grid md:grid-cols-3 gap-5">
          {portfolio.map((p) => (
            <div key={p.title} className="card overflow-hidden">
              <div className="relative aspect-video w-full">
                <Image src={p.image} alt={p.title} fill className="object-cover" />
              </div>
              <div className="p-4">
                <h3 className="text-white font-medium mb-2">{p.title}</h3>
                <div className="flex items-center justify-between text-sm text-white/70">
                  <div>
                    <div>Before: {p.before.hp} hp / {p.before.nm} Nm</div>
                    <div>After: {p.after.hp} hp / {p.after.nm} Nm</div>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-neon/20 text-neon text-xs">+{p.after.hp - p.before.hp} hp</span>
                </div>
                <p className="mt-2 text-white/60 text-sm">{p.notes}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mt-16 md:mt-24 mb-10">
        <h2 className="text-white text-2xl md:text-3xl font-semibold mb-6">Contact</h2>
        <div className="section p-6 md:p-8">
          <div className="grid md:grid-cols-3 gap-5">
            <div className="card p-4">
              <div className="text-white/60 text-sm">WhatsApp</div>
              <a className="text-white hover:text-neon" href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer">
                +{whatsapp}
              </a>
            </div>
            <div className="card p-4">
              <div className="text-white/60 text-sm">Phone</div>
              <a className="text-white hover:text-neon" href={`tel:${phone}`}>{phone}</a>
            </div>
            <div className="card p-4">
              <div className="text-white/60 text-sm">Location</div>
              <div className="text-white">Remote ? EU/UK friendly hours</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

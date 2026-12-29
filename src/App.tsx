import { useEffect, useMemo, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import DecryptedText from './components/DecryptedText/DecryptedText';
import { Icons8Icon } from './components/Icons8Icon';
import { BUSINESS, EXPEDITIONS, FAQS, SITE_DIRECTORY, type Expedition } from './data/otherDivers';

type TripFilter = 'all' | Expedition['type'];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState<TripFilter>('all');
  const [activeTripId, setActiveTripId] = useState<string>(EXPEDITIONS[0].id);
  const [guests, setGuests] = useState<number>(2);
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  useEffect(() => {
    document.documentElement.classList.add('reveal-armed');
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));

    const revealInView = () => {
      const vh = window.innerHeight || 900;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
      nodes.forEach((node) => {
        if (node.getBoundingClientRect().top < vh * 0.96) {
          node.setAttribute('data-visible', 'true');
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-visible', 'true');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    nodes.forEach((node) => observer.observe(node));
    revealInView();
    window.addEventListener('scroll', revealInView, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', revealInView);
    };
  }, []);

  const visibleTrips = useMemo(() => {
    if (filter === 'all') return EXPEDITIONS;
    return EXPEDITIONS.filter((trip) => trip.type === filter);
  }, [filter]);

  const activeTrip = useMemo(
    () => visibleTrips.find((t) => t.id === activeTripId) ?? visibleTrips[0] ?? EXPEDITIONS[0],
    [visibleTrips, activeTripId]
  );

  const estimatedTotal = activeTrip.startingUsd * guests;

  const bookingMessage = `Hello Other Divers @ Dhiffushi! I would like to inquire about "${activeTrip.name}" for ${guests} guest${
    guests > 1 ? 's' : ''
  } (est. from $${estimatedTotal} USD). My dates on Dhiffushi are: `;

  const whatsappHref = `https://wa.me/${BUSINESS.whatsappDigits}?text=${encodeURIComponent(
    bookingMessage
  )}`;
  const mailtoHref = `mailto:${BUSINESS.email}?subject=${encodeURIComponent(
    `Booking Inquiry: ${activeTrip.name}`
  )}&body=${encodeURIComponent(bookingMessage)}`;

  return (
    <div className="min-h-[100svh] bg-[var(--bg)] text-[var(--ink)]">
      <div
        aria-hidden="true"
        className="scroll-progress"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />
      {/* Slim edge-pushed header */}
      <header className="page-frame sticky top-0 z-40 bg-[var(--bg)]">
        <div className="flex h-20 items-center justify-between gap-6">
          <a href="#top" className="flex items-center gap-3">
            <img
              src="/images/other-divers-logo-2f5960.jpg"
              alt="Other Divers Dhiffushi hammerhead emblem"
              width={44}
              height={32}
              className="h-9 w-12 object-cover"
            />
            <span className="text-base font-medium tracking-tight text-[var(--ink)]">
              Other Divers @ Dhiffushi
            </span>
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
            <a href="#expeditions" className="text-base text-[var(--muted)] hover:text-[var(--ink)]">
              Expeditions
            </a>
            <a href="#reefs" className="text-base text-[var(--muted)] hover:text-[var(--ink)]">
              North Malé Sites
            </a>
            <a href="#rates" className="text-base text-[var(--muted)] hover:text-[var(--ink)]">
              Rates
            </a>
            <a href="#faq" className="text-base text-[var(--muted)] hover:text-[var(--ink)]">
              FAQ
            </a>
            <a href="#contact" className="text-base text-[var(--muted)] hover:text-[var(--ink)]">
              Contact
            </a>
          </nav>

          <div className="hidden md:block">
            <a href={whatsappHref} target="_blank" rel="noreferrer" className="btn-primary min-h-[44px] px-5">
              <Icons8Icon name="boat" color="ffffff" size={18} />
              Book Boat
              <Icons8Icon name="arrowRight" color="ffffff" size={16} />
            </a>
          </div>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center bg-[var(--surface)] text-[var(--ink)] md:hidden"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {menuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col gap-4 bg-[var(--surface)] p-6 md:hidden"
          >
            {[
              ['Expeditions', '#expeditions'],
              ['North Malé Sites', '#reefs'],
              ['Rates', '#rates'],
              ['FAQ', '#faq'],
              ['Contact', '#contact'],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="py-1 text-lg font-medium text-[var(--ink)]"
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            ))}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="btn-primary mt-2 w-full"
              onClick={() => setMenuOpen(false)}
            >
              <Icons8Icon name="whatsapp" color="ffffff" size={18} />
              WhatsApp {BUSINESS.whatsappDisplay}
            </a>
          </nav>
        )}
      </header>

      <main id="top">
        {/* HERO: Photograph for a letter (Monument wordmark with live ocean frame) */}
        <section className="page-frame flex min-h-[78svh] flex-col justify-between pt-5 pb-10 md:min-h-[82svh] md:pt-12 md:pb-16">
          <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-[var(--muted)]">
            <span>PADI 5-Star Dive Center · North Beach, Dhiffushi</span>
            <DecryptedText
              text="5.0/5 GOOGLE (221 REVIEWS) · 4.4441° N, 73.7152° E"
              animateOn="view"
              effect="fade"
              speed={35}
              className="text-sm font-medium text-[var(--accent)]"
            />
          </div>

          {/* Monumental H1: Desktop inline photo glyph; Mobile word -> 3:2 frame -> word */}
          <div className="my-6 md:my-10" data-reveal>
            <h1
              className="display-face m-0 uppercase text-[var(--ink)]"
              style={{ fontSize: 'var(--step-monument)' }}
            >
              <span className="hidden items-baseline justify-between gap-[0.14em] md:flex">
                <span>{BUSINESS.monumentLeft}</span>
                <span
                  className="inline-block overflow-hidden bg-[var(--navy)] align-baseline"
                  style={{ width: '2.35em', height: '0.72em' }}
                  aria-hidden="true"
                >
                  <img
                    src="/images/nurse-sharks-underwater-951404.jpg"
                    alt=""
                    width={1600}
                    height={900}
                    className="shutter-drift h-full w-full object-cover"
                  />
                </span>
                <span>{BUSINESS.monumentRight}</span>
              </span>

              <span className="flex flex-col items-center gap-3 text-center md:hidden" style={{ fontSize: 'clamp(3.75rem, 18vw, 5.2rem)' }}>
                <span>{BUSINESS.monumentLeft}</span>
                <span className="block aspect-[16/9] w-full overflow-hidden bg-[var(--navy)]">
                  <img
                    src="/images/nurse-sharks-underwater-951404.jpg"
                    alt="Sunlit branching coral reef teeming with blue-green chromis fish off Dhiffushi Island"
                    width={1600}
                    height={900}
                    className="shutter-drift h-full w-full object-cover"
                  />
                </span>
                <span>{BUSINESS.monumentRight}</span>
              </span>
            </h1>
          </div>

          <div className="grid grid-cols-1 items-end gap-5 md:grid-cols-12 md:gap-8">
            <div className="hidden md:col-span-4 md:block" data-reveal style={{ ['--delay' as string]: '60ms' }}>
              <p className="m-0 text-sm text-[var(--muted)]">
                Finihiyaa Magu · 110 m from Stingray Point · 45 min speedboat from Malé Airport
              </p>
            </div>
            <div className="md:col-span-5" data-reveal style={{ ['--delay' as string]: '110ms' }}>
              <p className="m-0 max-w-[44ch] text-[1.125rem] leading-snug text-[var(--ink)]">
                PADI 5-Star scuba diving and speedboat excursions on Dhiffushi Island: Shark Tank,
                West Rock wreck, Manta Bay, and small-group courses.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 md:col-span-3 md:justify-end" data-reveal style={{ ['--delay' as string]: '160ms' }}>
              <a href="#expeditions" className="btn-primary w-full md:w-auto">
                <Icons8Icon name="scuba" color="ffffff" size={18} />
                Explore Expeditions
                <Icons8Icon name="arrowRight" color="ffffff" size={16} />
              </a>
            </div>
          </div>
        </section>

        {/* SECTION 1 — Intro: Architectural storefront & crew ethos */}
        <section className="page-frame bg-[var(--surface)] py-24 md:py-32" aria-labelledby="intro-title">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="grid grid-cols-12 gap-4">
                <div className="col-span-7 overflow-hidden" data-reveal>
                  <img
                    src="/images/dive-shop-storefront-day-e2b297.jpg"
                    alt="Bright coastal blue exterior of Other Divers @ Dhiffushi with PADI 5-Star flag"
                    width={1200}
                    height={1600}
                    loading="lazy"
                    className="aspect-[3/4] h-full w-full object-cover"
                  />
                </div>
                <div className="col-span-5 flex flex-col gap-4" data-reveal style={{ ['--delay' as string]: '90ms' }}>
                  <img
                    src="/images/beachfront-shop-night-7969d0.jpg"
                    alt="Illuminated beachfront Other Divers thatched shop with manta murals at night"
                    width={1221}
                    height={1600}
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover object-top"
                  />
                  <div className="bg-[var(--navy)] p-5 text-[var(--navy-ink)]">
                    <p className="tabular-nums display-face m-0 text-4xl">4 : 7</p>
                    <p className="mt-2 mb-0 text-sm text-[var(--navy-muted)]">
                      Guides-to-divers ratio praised across 221 five-star Google reviews.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 lg:col-start-8">
              <h2
                id="intro-title"
                className="display-face m-0 uppercase text-[var(--ink)]"
                style={{ fontSize: 'var(--step-head)' }}
                data-reveal
              >
                Built by local divers
              </h2>
              <p
                className="mt-6 text-[1.2rem] leading-relaxed text-[var(--ink)]"
                data-reveal
                style={{ ['--delay' as string]: '70ms' }}
              >
                Steps from North Beach and Stingray Point, Kamal, Mazen, Yemi, Simbe, Persephone,
                and Ithoo run Dhiffushi's highest-rated dive operation.
              </p>
              <p
                className="mt-5 text-base leading-relaxed text-[var(--muted)]"
                data-reveal
                style={{ ['--delay' as string]: '130ms' }}
              >
                Every briefing begins with clear hand-drawn reef maps and unhurried safety checks.
                Our speedboats reach Shark Tank in 40 minutes, our shaded dive boat carries full
                new rental gear with drinking water, tea, and coffee, and we run dives year-round
                including off-season.
              </p>

              <dl className="mt-10 grid grid-cols-3 gap-6" data-reveal style={{ ['--delay' as string]: '180ms' }}>
                <div>
                  <dt className="text-sm text-[var(--muted)]">Google Score</dt>
                  <dd className="tabular-nums mt-1 text-2xl font-medium text-[var(--ink)]">5.0 / 5</dd>
                </div>
                <div>
                  <dt className="text-sm text-[var(--muted)]">Reviews</dt>
                  <dd className="tabular-nums mt-1 text-2xl font-medium text-[var(--ink)]">221</dd>
                </div>
                <div>
                  <dt className="text-sm text-[var(--muted)]">From Malé</dt>
                  <dd className="tabular-nums mt-1 text-2xl font-medium text-[var(--ink)]">45 min</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* SECTION 2 — ONE LIVE THING: Interactive North Malé Expedition & Excursion Builder */}
        <section id="expeditions" className="page-frame scroll-mt-24 py-24 md:py-32" aria-labelledby="exp-heading">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2
                id="exp-heading"
                className="display-face m-0 uppercase text-[var(--ink)]"
                style={{ fontSize: 'var(--step-head)' }}
                data-reveal
              >
                Choose your trip
              </h2>
              <p className="mt-4 max-w-[46ch] text-base text-[var(--muted)]">
                Switch between scuba expeditions, PADI certifications, and non-diver excursions to
                preview real Dhiffushi sites and send an instant boat request.
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter trips by category">
              {(
                [
                  ['all', 'All Trips'],
                  ['scuba', 'Scuba Dives'],
                  ['course', 'PADI Courses'],
                  ['excursion', 'Excursions'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  className="btn-chip"
                  data-active={filter === key}
                  onClick={() => {
                    setFilter(key);
                    const nextList =
                      key === 'all' ? EXPEDITIONS : EXPEDITIONS.filter((t) => t.type === key);
                    if (nextList.length > 0 && !nextList.some((t) => t.id === activeTripId)) {
                      setActiveTripId(nextList[0].id);
                    }
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left selector index */}
            <div className="flex flex-col gap-3 lg:col-span-6">
              {visibleTrips.map((trip, idx) => {
                const selected = trip.id === activeTrip.id;
                return (
                  <button
                    key={trip.id}
                    type="button"
                    onClick={() => setActiveTripId(trip.id)}
                    aria-pressed={selected}
                    data-reveal
                    style={{ ['--delay' as string]: `${(idx % 5) * 45}ms` }}
                    className={`w-full p-6 text-left transition-colors duration-200 ${
                      selected
                        ? 'bg-[var(--navy)] text-[var(--navy-ink)]'
                        : 'bg-[var(--surface)] text-[var(--ink)] hover:bg-[#dfe7f0]'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="display-face text-2xl uppercase tracking-tight md:text-3xl">
                        {trip.name}
                      </span>
                      <span className="tabular-nums shrink-0 text-base font-medium">
                        From ${trip.startingUsd}
                      </span>
                    </div>
                    <p
                      className={`mt-2 mb-0 text-sm ${
                        selected ? 'text-[var(--navy-muted)]' : 'text-[var(--muted)]'
                      }`}
                    >
                      {trip.depthOrDuration} · {trip.boatTime} · {trip.season}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Right live showcase plate & instant boat booking estimator */}
            <div className="bg-[var(--surface)] p-6 md:p-8 lg:sticky lg:top-28 lg:col-span-6" aria-live="polite">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--navy)]">
                <img
                  src={activeTrip.image}
                  alt={activeTrip.alt}
                  width={1600}
                  height={1200}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="mt-6 flex flex-wrap items-baseline justify-between gap-4">
                <h3 className="display-face m-0 text-3xl uppercase text-[var(--ink)] md:text-4xl">
                  {activeTrip.name}
                </h3>
                <span className="tabular-nums text-lg font-medium text-[var(--accent)]">
                  From ${activeTrip.startingUsd} / person
                </span>
              </div>

              <p className="mt-4 text-base leading-relaxed text-[var(--muted)]">
                {activeTrip.summary}
              </p>

              <dl className="mt-6 grid grid-cols-3 gap-4 bg-[var(--bg)] p-4 text-sm">
                <div>
                  <dt className="text-[var(--muted)]">Profile</dt>
                  <dd className="mt-1 font-medium text-[var(--ink)]">{activeTrip.depthOrDuration}</dd>
                </div>
                <div>
                  <dt className="text-[var(--muted)]">Transfer</dt>
                  <dd className="mt-1 font-medium text-[var(--ink)]">{activeTrip.boatTime}</dd>
                </div>
                <div>
                  <dt className="text-[var(--muted)]">Window</dt>
                  <dd className="mt-1 font-medium text-[var(--ink)]">{activeTrip.season}</dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 bg-[var(--bg)] p-4">
                <div className="flex items-center gap-3">
                  <span className="text-sm text-[var(--muted)]">Party size</span>
                  <button
                    type="button"
                    aria-label="Decrease guests"
                    onClick={() => setGuests((g) => Math.max(1, g - 1))}
                    className="inline-flex h-9 w-9 items-center justify-center bg-[var(--surface)] text-lg font-medium text-[var(--ink)] active:scale-95"
                  >
                    −
                  </button>
                  <span className="tabular-nums min-w-[4.5rem] text-center text-sm font-medium text-[var(--ink)]">
                    {guests} {guests === 1 ? 'guest' : 'guests'}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase guests"
                    onClick={() => setGuests((g) => Math.min(10, g + 1))}
                    className="inline-flex h-9 w-9 items-center justify-center bg-[var(--surface)] text-lg font-medium text-[var(--ink)] active:scale-95"
                  >
                    +
                  </button>
                </div>
                <div className="flex items-baseline gap-2 text-right">
                  <span className="text-sm text-[var(--muted)]">Est. from</span>
                  <span className="tabular-nums text-xl font-medium text-[var(--ink)]">
                    ${estimatedTotal} USD
                  </span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a href={whatsappHref} target="_blank" rel="noreferrer" className="btn-primary w-full">
                  <Icons8Icon name="whatsapp" color="ffffff" size={18} />
                  Book on WhatsApp
                </a>
                <a href={mailtoHref} className="btn-navy w-full">
                  <Icons8Icon name="mail" color="f7f9fb" size={18} />
                  Email Inquiry
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3 — Seam Flip to Deep Maritime Navy: North Malé Dive Site Directory & Boats */}
        <section
          id="reefs"
          className="page-frame scroll-mt-24 bg-[var(--navy)] py-24 text-[var(--navy-ink)] md:py-32"
          aria-labelledby="reefs-heading"
        >
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2
                id="reefs-heading"
                className="display-face m-0 uppercase text-[var(--navy-ink)]"
                style={{ fontSize: 'var(--step-head)' }}
                data-reveal
              >
                North Malé reef atlas
              </h2>
              <p className="mt-5 max-w-[42ch] text-base text-[var(--navy-muted)]">
                From sheltered coral gardens for Discover Scuba to swift outer channels, sunken
                wrecks, and 40-minute speedboat crossings to Shark Tank.
              </p>

              <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {SITE_DIRECTORY.map(([site, depth, note], idx) => (
                  <div
                    key={site}
                    className="bg-[var(--navy-surface)] p-5"
                    data-reveal
                    style={{ ['--delay' as string]: `${(idx % 4) * 55}ms` }}
                  >
                    <p className="display-face m-0 text-2xl uppercase text-[var(--navy-ink)]">
                      {site}
                    </p>
                    <p className="tabular-nums mt-1 mb-0 text-sm text-[#7cb8f0]">{depth}</p>
                    <p className="mt-1.5 mb-0 text-sm text-[var(--navy-muted)]">{note}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-12 gap-4 lg:col-span-7">
              <figure className="col-span-12 m-0 overflow-hidden" data-reveal>
                <img
                  src="/images/school-fish-branching-coral-255dd2.jpg"
                  alt="School of yellow-striped reef fish hovering over healthy branching coral off Dhiffushi"
                  width={1600}
                  height={1111}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
              </figure>
              <figure className="col-span-6 m-0 overflow-hidden" data-reveal style={{ ['--delay' as string]: '80ms' }}>
                <img
                  src="/images/dive-boat-tank-rack-55dd65.jpg"
                  alt="Shaded dive boat deck lined with rigged aluminum scuba tanks and yellow gear crates"
                  width={1200}
                  height={1600}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </figure>
              <figure className="col-span-6 m-0 overflow-hidden" data-reveal style={{ ['--delay' as string]: '140ms' }}>
                <img
                  src="/images/crew-and-guests-boat-2a146a.jpg"
                  alt="Other Divers crew and divers relaxing on the boat deck between North Male reef dives"
                  width={1600}
                  height={1200}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </figure>
            </div>
          </div>
        </section>

        {/* SECTION 4 — Pricing: One plan as a sentence */}
        <section id="rates" className="page-frame scroll-mt-24 py-24 md:py-32" aria-labelledby="rates-heading">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-9">
              <h2
                id="rates-heading"
                className="display-face m-0 uppercase text-[var(--ink)]"
                style={{ fontSize: 'var(--step-head)' }}
                data-reveal
              >
                Honest island rates
              </h2>
              <p
                className="mt-8 max-w-[44ch] text-[1.25rem] leading-[1.42] text-[var(--ink)] md:text-[1.55rem]"
                data-reveal
                style={{ ['--delay' as string]: '70ms' }}
              >
                Single boat dives from $50, Shark Tank speedboats from $130, PADI Open Water from
                $495, and reef snorkels from $45 with gear, water, tea, and coffee included.
              </p>
              <p className="mt-6 text-base text-[var(--muted)]">
                Accepted at the dive center: {BUSINESS.payments}. Multi-dive packages and private
                family excursions quoted directly via WhatsApp.
              </p>
            </div>
            <div className="lg:col-span-3 lg:flex lg:justify-end">
              <a href={whatsappHref} target="_blank" rel="noreferrer" className="btn-primary w-full lg:w-auto">
                Request Custom Quote
                <Icons8Icon name="arrowRight" color="ffffff" size={16} />
              </a>
            </div>
          </div>
        </section>

        {/* SECTION 5 — Testimonial: Quotation spread edge to edge */}
        <section className="page-frame bg-[var(--surface)] py-24 md:py-32" aria-labelledby="reviews-heading">
          <h2
            id="reviews-heading"
            className="display-face m-0 uppercase text-[var(--ink)]"
            style={{ fontSize: 'var(--step-head)' }}
            data-reveal
          >
            221 five-star voices
          </h2>

          <blockquote
            className="mt-10 max-w-[38ch] text-[1.35rem] leading-[1.35] font-medium text-[var(--ink)] md:text-[1.85rem]"
            data-reveal
            style={{ ['--delay' as string]: '60ms' }}
          >
            “One of the best dive centres we have visited in 10 years of diving. Highly recommended
            for anyone visiting the Maldives.”
          </blockquote>
          <p className="mt-4 text-sm font-medium text-[var(--accent)]">
            Ash Kirk · Verified Google Maps Review (5.0 / 5)
          </p>

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              [
                '“Our group consisted of seven people, but we had four guides, which made the diving even safer and more peaceful.”',
                'Bonnie Yun · Google Maps',
              ],
              [
                '“First-time divers felt genuinely confident after Kamal’s skills training. You could literally see the shift from nervous to excited.”',
                'Isabel Laiacona · Google Maps',
              ],
              [
                '“I did four dives over 2 days and saw everything from turtles to tiger sharks. Mazin is an absolute legend.”',
                'Georgina Smith · Google Maps',
              ],
            ].map(([quote, author], i) => (
              <figure
                key={author}
                className="m-0 bg-[var(--bg)] p-7"
                data-reveal
                style={{ ['--delay' as string]: `${i * 70}ms` }}
              >
                <blockquote className="m-0 text-base leading-relaxed text-[var(--ink)]">
                  {quote}
                </blockquote>
                <figcaption className="mt-4 text-sm text-[var(--muted)]">{author}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* SECTION 6 — FAQ: Large questions, answers beside */}
        <section id="faq" className="page-frame scroll-mt-24 py-24 md:py-32" aria-labelledby="faq-heading">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2
                id="faq-heading"
                className="display-face m-0 uppercase text-[var(--ink)]"
                style={{ fontSize: 'var(--step-head)' }}
                data-reveal
              >
                Trip questions
              </h2>
              <p className="mt-5 text-base text-[var(--muted)]">
                Everything to know before boarding the 45-minute speedboat from Malé to Dhiffushi
                North Beach.
              </p>
              <div className="mt-8 overflow-hidden" data-reveal style={{ ['--delay' as string]: '90ms' }}>
                <img
                  src="/images/crew-gear-prep-1de08b.jpg"
                  alt="Other Divers Dhiffushi instructor preparing scuba tanks on deck"
                  width={1200}
                  height={1600}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </div>
            </div>

            <div className="flex flex-col gap-8 lg:col-span-8">
              {FAQS.map((item, idx) => (
                <details
                  key={item.q}
                  open={idx === 0}
                  className="py-1"
                  data-reveal
                  style={{ ['--delay' as string]: `${idx * 55}ms` }}
                >
                  <summary className="flex min-h-[44px] items-center justify-between gap-4 text-xl font-medium text-[var(--ink)]">
                    <span>{item.q}</span>
                    <ChevronDown className="faq-arrow h-5 w-5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                  </summary>
                  <p className="mt-3 mb-0 max-w-[58ch] text-base leading-relaxed text-[var(--muted)]">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* SECTION 7 — Contact (Email as display type) + Inverted Monument Footer */}
      <footer
        id="contact"
        className="page-frame bg-[var(--navy)] pt-24 pb-8 text-[var(--navy-ink)] md:pt-32"
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="display-face m-0 uppercase text-[var(--navy-ink)]" style={{ fontSize: 'var(--step-head)' }}>
              Reserve your boat
            </h2>
            <p className="mt-6 mb-0">
              <a
                href={mailtoHref}
                className="display-face break-all text-[clamp(1.35rem,5.4vw,3rem)] text-[#7cb8f0] hover:text-white"
              >
                {BUSINESS.email}
              </a>
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href={whatsappHref} target="_blank" rel="noreferrer" className="btn-primary">
                <Icons8Icon name="whatsapp" color="ffffff" size={18} />
                WhatsApp {BUSINESS.whatsappDisplay}
                <Icons8Icon name="arrowRight" color="ffffff" size={16} />
              </a>
              <a
                href={`tel:${BUSINESS.phone}`}
                className="inline-flex min-h-[50px] items-center bg-[var(--navy-surface)] px-6 text-base font-medium text-[var(--navy-ink)]"
              >
                Call {BUSINESS.phone}
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 text-sm sm:grid-cols-2 lg:col-span-4">
            <div>
              <p className="m-0 flex items-center gap-2 font-medium text-[var(--navy-ink)]">
                <Icons8Icon name="marker" color="7cb8f0" size={16} />
                Location
              </p>
              <p className="mt-2 mb-0 text-[var(--navy-muted)]">{BUSINESS.address}</p>
              <p className="mt-2 mb-0 text-[var(--navy-muted)]">{BUSINESS.landmark}</p>
            </div>
            <div>
              <p className="m-0 flex items-center gap-2 font-medium text-[var(--navy-ink)]">
                <Icons8Icon name="clock" color="7cb8f0" size={16} />
                Hours &amp; Social
              </p>
              <p className="tabular-nums mt-2 mb-0 text-[var(--navy-muted)]">
                Sat–Thu: {BUSINESS.hoursRegular}
              </p>
              <p className="tabular-nums mt-1 mb-0 text-[var(--navy-muted)]">
                Fri: {BUSINESS.hoursFriday}
              </p>
              <div className="mt-4 flex gap-5 text-[var(--navy-ink)]">
                <a href={BUSINESS.instagram} target="_blank" rel="noreferrer" className="hover:text-[#7cb8f0]">
                  Instagram
                </a>
                <a href={BUSINESS.facebook} target="_blank" rel="noreferrer" className="hover:text-[#7cb8f0]">
                  Facebook
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Inverted full-width monument return */}
        <div className="mt-16 overflow-hidden md:mt-24">
          <p
            aria-hidden="true"
            className="display-face m-0 text-center uppercase leading-[0.82] text-[var(--navy-ink)]"
            style={{ fontSize: 'clamp(3.6rem, 15.2vw, 14.5rem)' }}
          >
            OTHER DIVERS
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-sm text-[var(--navy-muted)]">
          <span>© 2026 Other Divers @ Dhiffushi · PADI 5-Star Dive Center</span>
          <span>
            North Beach · Dhiffushi · Kaafu Atoll ·{' '}
            <a href="https://icons8.com" target="_blank" rel="noreferrer" className="underline hover:text-white">
              Icons by Icons8
            </a>
          </span>
        </div>
      </footer>
    </div>
  );
}

import Image from "next/image";
import { Roll } from "@/components/roll";
import { faqs, featured, gallery, packages, reels, reviews } from "@/components/envy/data";
import { BeforeAfter, HeroVideo, Hours, Reel, ServicesIndex } from "@/components/envy/widgets";
import { BOOKING_URL, MAPS_URL, PHONE_TEL } from "@/site.config";

const marquee = ["Balayage", "Colour transformations", "Precision cuts", "Hair spa rituals", "Makeup", "Facials", "Waxing"];

function Eyebrow({ children, light }: { children: string; light?: boolean }) {
  return (
    <p data-reveal className={`kicker flex items-center gap-3 ${light ? "text-[#c9a27a]" : "text-accent"}`}>
      <span aria-hidden="true" className="h-px w-10 bg-current opacity-60" />
      {children}
    </p>
  );
}

function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={i} className="w">
          {w}{" "}
        </span>
      ))}
    </>
  );
}

export default function Home() {
  return (
    <main id="main">
      {/* HERO */}
      <section id="top" className="dark-band grain relative overflow-hidden">
        <div aria-hidden="true" className="glow -left-40 top-20 h-[520px] w-[520px]" />
        <div aria-hidden="true" className="glow -right-40 bottom-0 h-[420px] w-[420px] opacity-25" />
        <div className="mx-auto grid min-h-[100svh] max-w-[1400px] items-center gap-12 px-5 pb-16 pt-24 md:px-10 lg:grid-cols-12 lg:gap-8 lg:pb-20 lg:pt-32">
          <div className="lg:col-span-7">
            <p className="kicker enter flex items-center gap-3 text-[#c9a27a]" style={{ ["--i" as string]: 0 }}>
              <span aria-hidden="true" className="h-px w-10 bg-current opacity-60" />
              Envy Beauty Salon &amp; Spa · North York
            </p>
            <h1 className="display-xl mt-7 text-[clamp(3.1rem,6.6vw,6.6rem)]">
              <span className="line-mask"><span style={{ ["--i" as string]: 0 }}>Lived-in colour,</span></span>
              <span className="line-mask"><span style={{ ["--i" as string]: 1 }}><em className="serif-it text-[#e0c29c]">sculpted</em> by</span></span>
              <span className="line-mask"><span style={{ ["--i" as string]: 2 }}>Vijayeta.</span></span>
            </h1>
            <p className="enter mt-8 max-w-xl text-[1.05rem] leading-8 text-[#cdbdab]" style={{ ["--i" as string]: 3 }}>
              Balayage, colour transformations and precision cuts, plus hair spa, makeup, facials and waxing, at the salon on Finch Avenue West.
            </p>
            <div className="enter mt-10 flex flex-wrap items-center gap-3" style={{ ["--i" as string]: 4 }}>
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn btn-gold !px-7 !py-4" data-magnetic="0.18">
                <Roll>Book your appointment</Roll>
              </a>
              <a href="#transformation" className="btn btn-line-light !px-7 !py-4">
                <Roll>See a transformation</Roll>
              </a>
            </div>
            <dl className="enter mt-14 hidden max-w-xl grid-cols-3 sm:grid gap-6 border-t border-white/10 pt-7" style={{ ["--i" as string]: 5 }}>
              <div>
                <dt className="kicker text-[0.58rem] text-[#a8988a]">Experience</dt>
                <dd className="font-display mt-2 text-3xl text-[#f6ede1]">15+ yrs</dd>
              </div>
              <div>
                <dt className="kicker text-[0.58rem] text-[#a8988a]">Specialty</dt>
                <dd className="font-display mt-2 text-3xl text-[#f6ede1]">Balayage</dd>
              </div>
              <div>
                <dt className="kicker text-[0.58rem] text-[#a8988a]">Open</dt>
                <dd className="font-display mt-2 text-3xl text-[#f6ede1]">6 days</dd>
              </div>
            </dl>
          </div>

          <div className="relative lg:col-span-5">
            <div className="unveil arch relative mx-auto aspect-[3/4.2] w-full max-w-[480px] ring-1 ring-white/10" style={{ ["--i" as string]: 1 }}>
              <HeroVideo src="/videos/reel-reveal.mp4" poster="/images/reel-reveal-poster.jpg" alt="A client's long dimensional balayage revealed in the salon" />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
              <p className="kicker absolute bottom-6 left-0 right-0 text-center text-[0.6rem] text-[#f6ede1]/85">From Envy&apos;s own reels</p>
            </div>
            <div aria-hidden="true" className="absolute -bottom-6 -left-2 h-32 w-32 sm:h-36 sm:w-36 lg:-left-10">
              <svg viewBox="0 0 200 200" className="spin-slow h-full w-full text-[#c9a27a]">
                <defs>
                  <path id="ring" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
                </defs>
                <text fontSize="15.5" letterSpacing="5" fill="currentColor" style={{ textTransform: "uppercase", fontFamily: "var(--font-sans)" }}>
                  <textPath href="#ring">Envy · Salon by Vijayeta · North York ·</textPath>
                </text>
              </svg>
              <div className="absolute inset-[30%] overflow-hidden rounded-full bg-[#f6ede1]">
                <Image src="/images/logo.png" alt="" fill sizes="60px" className="object-cover p-1.5" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <section aria-label="What Envy does" className="overflow-hidden bg-[#a0703f] py-5 text-[#fbf3e8]">
        <div className="marquee">
          {[0, 1].map((k) => (
            <div key={k} data-dup={k ? "" : undefined} aria-hidden={k ? true : undefined} className="flex shrink-0 items-center">
              {marquee.map((m) => (
                <span key={m} className="font-display flex items-center whitespace-nowrap px-7 text-[1.6rem] italic font-light">
                  {m}
                  <span aria-hidden="true" className="ml-14 text-sm not-italic opacity-70">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* MEET VIJAYETA */}
      <section id="vijayeta" className="scroll-mt-20 py-24 md:py-36">
        <div className="mx-auto grid max-w-[1400px] items-center gap-14 px-5 md:px-10 lg:grid-cols-12 lg:gap-10">
          <div className="relative lg:col-span-5">
            <div data-reveal="clip" className="arch relative aspect-[4/5] w-full max-w-[520px] overflow-hidden">
              <div data-parallax="6" className="absolute -inset-y-[8%] inset-x-0">
                <Image src="/images/vijayeta.jpg" alt="Vijayeta, owner and hair expert at Envy Beauty Salon & Spa, in the salon" fill sizes="(min-width: 1024px) 38vw, 92vw" className="object-cover object-top" />
              </div>
            </div>
            <div data-reveal="right" className="absolute -bottom-8 right-0 w-44 rounded-2xl bg-surface p-5 shadow-[0_30px_60px_-30px_rgba(26,20,17,0.45)] sm:right-6 lg:-right-6">
              <p className="font-display text-5xl font-light text-ink">15+</p>
              <p className="mt-1 text-xs leading-5 text-muted">years of experience, by Envy&apos;s own count</p>
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Eyebrow>Meet the owner</Eyebrow>
            <h2 data-split className="mt-6 text-[clamp(2.6rem,5.4vw,4.8rem)] font-light leading-[1.02]">
              Vijayeta, owner and hair expert
            </h2>
            <p data-words className="font-display mt-10 text-[clamp(1.6rem,2.6vw,2.3rem)] font-light italic leading-snug text-ink">
              <Words text="“She understood exactly what I wanted and gave me a haircut that beautifully suits my face shape.”" />
            </p>
            <p data-reveal className="kicker mt-4 text-[0.62rem] text-muted">Nivedita Sharma, Google review</p>
            <div data-reveal className="mt-10 grid gap-5 text-[1.02rem] leading-8 text-text/90 sm:grid-cols-2 sm:gap-8">
              <p>
                Envy Beauty Salon &amp; Spa is Vijayeta&apos;s salon on Finch Avenue West in North York. Her chair is where clients come for balayage, dimensional colour and cuts that frame the face.
              </p>
              <p>
                Reviews keep returning to the same things: she listens first, gives honest advice, and takes her time. Some clients have been coming back for close to ten years.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TRANSFORMATION */}
      <section id="transformation" className="scroll-mt-20 bg-soft py-24 md:py-32">
        <div className="mx-auto grid max-w-[1400px] items-center gap-14 px-5 md:px-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5 lg:col-start-1">
            <Eyebrow>The transformation</Eyebrow>
            <h2 data-split className="mt-6 text-[clamp(2.6rem,5.4vw,4.8rem)] font-light leading-[1.02]">
              Drag to see the difference
            </h2>
            <p data-reveal className="mt-8 max-w-md text-[1.02rem] leading-8 text-text/90">
              Two frames from one of Envy&apos;s own reels: the before, pinned up, and the reveal after balayage, cut and styling.
            </p>
            <div data-reveal className="mt-10 flex flex-wrap gap-3">
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn btn-ink !px-6 !py-3.5">
                <Roll>Book a colour appointment</Roll>
              </a>
            </div>
          </div>
          <div data-reveal className="mx-auto w-full max-w-[440px] lg:col-span-5 lg:col-start-8">
            <BeforeAfter />
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="scroll-mt-20 py-24 md:py-36">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <div className="mb-14 grid gap-6 md:mb-20 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Eyebrow>Services</Eyebrow>
              <h2 data-split className="mt-6 text-[clamp(2.6rem,5.4vw,4.8rem)] font-light leading-[1.02]">
                Hair first, and everything around it
              </h2>
            </div>
            <p data-reveal className="self-end text-[1.02rem] leading-8 text-text/90 lg:col-span-4 lg:col-start-9">
              Six service menus under one roof. Book online, or call the salon about wedding and event makeup.
            </p>
          </div>
          <ServicesIndex />
        </div>
      </section>

      {/* PACKAGES */}
      <section id="packages" className="dark-band grain scroll-mt-20 overflow-hidden py-24 md:py-36">
        <div aria-hidden="true" className="glow left-1/2 top-10 h-[480px] w-[680px] -translate-x-1/2 opacity-20" />
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <p data-reveal className="kicker text-[#c9a27a]">Packages</p>
            <h2 data-split className="mt-6 text-[clamp(2.6rem,5.4vw,4.8rem)] font-light leading-[1.02]">
              Three ways to begin
            </h2>
            <p data-reveal className="mt-6 text-[1.02rem] leading-8 text-[#cdbdab]">The salon&apos;s published packages. Each one is confirmed with Vijayeta for your hair.</p>
          </div>
          <div className="mt-16 grid gap-5 md:grid-cols-3 md:gap-6" data-stagger="0.1">
            {packages.map((p) => (
              <article
                key={p.name}
                className={`lift relative flex flex-col rounded-[1.5rem] border p-8 md:p-10 ${p.featured ? "border-[#c9a27a]/70 bg-[#211914]" : "border-white/10 bg-white/[0.02]"}`}
              >
                {p.featured ? <span className="kicker absolute -top-3 left-8 rounded-full bg-[#c9a27a] px-3 py-1.5 text-[0.58rem] text-[#1a1411]">Most popular</span> : null}
                <h3 className="font-display text-3xl font-light">{p.name}</h3>
                <p className="mt-3 text-sm leading-6 text-[#a8988a]">{p.blurb}</p>
                <p className="mt-8 flex items-start text-[#f6ede1]">
                  <span className="font-display mt-2 text-2xl">$</span>
                  <span className="font-display text-7xl font-light leading-none">{p.price}</span>
                </p>
                <ul className="mt-8 grid gap-3 border-t border-white/10 pt-6 text-[0.95rem]">
                  {p.items.map((it) => (
                    <li key={it} className="flex items-center gap-3">
                      <span aria-hidden="true" className="text-[#c9a27a]">✦</span>
                      {it}
                    </li>
                  ))}
                </ul>
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className={`btn mt-10 w-full !py-3.5 ${p.featured ? "btn-gold" : "btn-line-light"}`}>
                  <Roll>{`Book ${p.name}`}</Roll>
                </a>
              </article>
            ))}
          </div>
          <p data-reveal className="mx-auto mt-10 max-w-3xl text-center text-xs leading-6 text-[#a8988a]">
            Conditions apply. Prices may vary with hair length, thickness and additional requirements. Please consult with Vijayeta for an accurate quote. Consultation is included in the Deluxe and Premium packages.
          </p>
        </div>
      </section>

      {/* REELS */}
      <section id="reels" aria-labelledby="reels-h" className="py-24 md:py-36">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow>In motion</Eyebrow>
              <h2 id="reels-h" data-split className="mt-6 text-[clamp(2.6rem,5.4vw,4.8rem)] font-light leading-[1.02]">
                Watch the reveal
              </h2>
            </div>
            <a href="https://www.instagram.com/envysalonbyvijayeta/" target="_blank" rel="noopener noreferrer" className="uline self-start text-sm tracking-wide md:self-end">
              More on Instagram @envysalonbyvijayeta ↗
            </a>
          </div>
        </div>
        <div className="mx-auto max-w-[1400px] md:px-10">
          <div className="strip flex scroll-px-5 gap-4 overflow-x-auto px-5 md:scroll-px-0 md:px-0 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible" data-stagger="0.08">
            {reels.map((r) => (
              <Reel key={r.src} {...r} />
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY STRIP */}
      <section id="work" data-pin aria-labelledby="work-h" className="scroll-mt-20 overflow-hidden bg-surface py-20 lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center lg:py-0">
        <div className="mx-auto mb-10 flex w-full max-w-[1400px] items-end justify-between gap-6 px-5 md:px-10 lg:mb-12">
          <div>
            <Eyebrow>The Envy finish</Eyebrow>
            <h2 id="work-h" className="mt-6 text-[clamp(2.6rem,5.4vw,4.8rem)] font-light leading-[1.02]">
              Recent work, real clients
            </h2>
          </div>
          <p className="kicker hidden text-[0.62rem] text-muted md:block">Scroll ⟶</p>
        </div>
        <div data-track className="strip flex scroll-px-5 gap-4 overflow-x-auto px-5 md:scroll-px-10 md:gap-6 md:px-10 lg:pr-[30vw]">
          {gallery.map((g, i) => (
            <figure key={g.src} className={`shrink-0 ${i % 3 === 1 ? "lg:mt-16" : ""}`}>
              <div className="mask-reveal relative aspect-[3/4] w-[70vw] overflow-hidden rounded-[1.1rem] sm:w-[42vw] lg:w-[23vw]">
                <Image src={g.src} alt={g.alt} fill sizes="(min-width: 1024px) 23vw, 70vw" className="object-cover" />
              </div>
              <figcaption className="mt-3 flex items-baseline gap-3">
                <span className="font-display text-sm italic text-muted">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-display text-lg">{g.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* REVIEWS */}
      <section id="reviews" className="py-24 md:py-36">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <div className="mx-auto max-w-5xl text-center">
            <p data-reveal className="kicker text-accent">Client words</p>
            <blockquote className="mt-10">
              <p data-words className="font-display text-[clamp(2rem,4.6vw,4.2rem)] font-light italic leading-[1.1] text-ink">
                <Words text={`“${featured.quote}”`} />
              </p>
              <footer data-reveal className="kicker mt-8 text-[0.62rem] text-muted">
                {featured.author}, Google review
              </footer>
            </blockquote>
          </div>
          <div className="strip -mx-5 mt-16 flex scroll-px-5 gap-4 overflow-x-auto px-5 md:mx-0 md:mt-20 md:block md:columns-2 md:gap-6 md:overflow-visible md:px-0 lg:columns-3" data-stagger="0.07">
            {reviews.map((r) => (
              <figure key={r.author} className="lift w-[82vw] shrink-0 break-inside-avoid rounded-[1.25rem] border border-line bg-surface p-7 md:mb-6 md:w-auto md:p-8">
                <p aria-hidden="true" className="font-display text-6xl leading-[0.5] text-accent">“</p>
                <blockquote className="mt-4 text-[1.02rem] leading-8 text-text">“{r.quote}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                  <span className="font-display grid h-10 w-10 place-items-center rounded-full bg-soft text-lg text-ink">{r.author.charAt(0)}</span>
                  <span>
                    <span className="block text-sm font-medium text-ink">{r.author}</span>
                    <span className="block text-xs text-muted">Google review</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-muted">Excerpts from public Google reviews of Envy Salon &amp; Spa, quoted as written.</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-t border-line py-24 md:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-5 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>Good to know</Eyebrow>
            <h2 data-split className="mt-6 text-[clamp(2.4rem,4.6vw,4rem)] font-light leading-[1.02]">
              Before you visit
            </h2>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            {faqs.map((f) => (
              <details key={f.q} className="faq border-b border-line py-6 first:border-t">
                <summary className="flex items-center justify-between gap-6">
                  <span className="font-display text-2xl md:text-[1.7rem]">{f.q}</span>
                  <span aria-hidden="true" className="faq-plus grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-lg">+</span>
                </summary>
                <p className="mt-4 max-w-2xl text-[1.02rem] leading-8 text-text/90">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* VISIT */}
      <section id="visit" className="dark-band grain scroll-mt-20 overflow-hidden py-24 md:py-36">
        <div className="mx-auto grid max-w-[1400px] gap-14 px-5 md:px-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p data-reveal className="kicker text-[#c9a27a]">Visit Envy</p>
            <h2 data-split className="mt-6 text-[clamp(2.8rem,6vw,5.4rem)] font-light leading-[1]">
              2397 Finch Ave W
            </h2>
            <p data-reveal className="mt-4 text-[1.05rem] text-[#cdbdab]">North York, ON M9M 2X1</p>
            <div data-reveal className="mt-10 flex flex-wrap gap-3">
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn btn-gold !px-7 !py-4" data-magnetic="0.18">
                <Roll>Book online</Roll>
              </a>
              <a href={`tel:${PHONE_TEL}`} className="btn btn-line-light !px-7 !py-4">
                <Roll>Call 416 740 5231</Roll>
              </a>
            </div>
            <ul data-reveal className="mt-10 grid gap-3 text-[0.95rem]">
              <li>
                <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="uline">Get directions ↗</a>
              </li>
              <li>
                <a href="mailto:envybeautysalon11@gmail.com" className="uline">envybeautysalon11@gmail.com</a>
              </li>
            </ul>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p data-reveal className="kicker mb-5 text-[0.62rem] text-[#a8988a]">Opening hours</p>
            <div data-reveal>
              <Hours />
            </div>
            <div data-reveal className="relative mt-10 aspect-[16/10] overflow-hidden rounded-[1.25rem] ring-1 ring-white/10">
              <iframe
                title="Map to Envy Beauty Salon & Spa, 2397 Finch Ave W, North York"
                src="https://www.google.com/maps?q=2397+Finch+Ave+W,+North+York,+ON+M9M+2X1&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0 [filter:grayscale(1)_sepia(0.35)_contrast(1.05)_brightness(0.9)]"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

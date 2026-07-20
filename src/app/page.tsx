import type { CSSProperties } from "react";
import Image from "next/image";
import RideExperience from "@/components/RideExperience";
import { getHomepageContent } from "@/lib/content";

export const revalidate = 60;

const whatsappLink = (number: string, message?: string) => {
  const normalized = number.replace(/\D/g, "");
  const text =
    message ||
    "Hello Awake Boards Egypt, I am interested in an electric board.";
  return `https://wa.me/${normalized}?text=${encodeURIComponent(text)}`;
};

const Arrow = () => <span aria-hidden="true">↗</span>;

export default async function Home() {
  const { products, testimonials, settings } = await getHomepageContent();
  const whatsapp = whatsappLink(settings.whatsappNumber);
  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[100] -translate-y-24 border border-tide bg-tide px-4 py-3 font-mono text-xs font-black uppercase tracking-[0.16em] text-abyss transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>

      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-abyss/75 backdrop-blur-xl">
        <nav className="mx-auto flex h-[72px] max-w-[1600px] items-center justify-between px-5 sm:px-8 lg:px-12" aria-label="Main navigation">
          <a href="#main" className="group flex items-center gap-3" aria-label="Awake Boards Egypt home">
            <span className="grid h-9 w-9 place-items-center border border-tide/70 bg-tide/10 text-tide transition-colors group-hover:bg-tide group-hover:text-abyss">
              <svg viewBox="0 0 40 40" className="h-6 w-6" aria-hidden="true">
                <path d="M7 27 20 7l13 20-8-3-5 9-5-9-8 3Z" fill="currentColor" />
              </svg>
            </span>
            <span className="font-display text-sm font-black uppercase leading-[0.9] tracking-[-0.02em] text-foam sm:text-base">
              Awake Boards
              <small className="block font-mono text-[9px] tracking-[0.28em] text-tide">Egypt</small>
            </span>
          </a>

          <div className="hidden items-center gap-8 font-mono text-[10px] font-bold uppercase tracking-[0.17em] text-foam/65 lg:flex">
            <a className="nav-link" href="#boards">Boards</a>
            <a className="nav-link" href="#gallery">Gallery</a>
            <a className="nav-link" href="#about">About</a>
            <a className="nav-link" href="#reviews">Testimonials</a>
          </div>

          <a
            href={whatsapp}
            target="_blank"
            rel="noreferrer"
            className="group flex min-h-11 items-center gap-3 border border-tide bg-tide px-4 font-mono text-[10px] font-black uppercase tracking-[0.12em] text-abyss transition-all hover:bg-foam focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tide sm:px-5"
          >
            <span className="hidden sm:inline">WhatsApp</span>
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-abyss" />
            <Arrow />
          </a>
        </nav>
      </header>

      <main id="main" tabIndex={-1}>
        <RideExperience whatsappUrl={whatsapp} headline={settings.headline} />

        <div className="overflow-hidden border-y border-white/10 bg-tide py-3 text-abyss" aria-hidden="true">
          <div className="w-max animate-marquee whitespace-nowrap font-display text-2xl font-black uppercase tracking-[-0.03em] sm:text-4xl">
            Ride Egypt — Electric power — Zero waves required — Official local support — Boards — Batteries — Spare parts — Service —&nbsp;
            Ride Egypt — Electric power — Zero waves required — Official local support — Boards — Batteries — Spare parts — Service —&nbsp;
          </div>
        </div>

        <section id="boards" className="relative scroll-mt-20 overflow-hidden bg-bone px-5 py-24 text-abyss sm:px-8 lg:px-12 lg:py-36">
          <div className="absolute inset-0 bg-hatch-dark opacity-[0.035]" aria-hidden="true" />
          <div className="relative mx-auto max-w-[1600px]">
            <div className="mb-16 grid gap-8 border-b border-abyss/20 pb-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
              <div>
                <p className="section-label text-abyss/55!"><span>02</span> The lineup</p>
                <h2 className="mt-5 font-display text-[clamp(3.7rem,9vw,9rem)] font-black uppercase leading-[0.77] tracking-[-0.045em]">
                  Pick your
                  <em className="block font-accent font-medium italic text-signal">weapon.</em>
                </h2>
              </div>
              <p className="max-w-xl justify-self-end text-base leading-7 text-abyss/65 sm:text-lg">
                Product names, official imagery, specifications and prices are controlled from the dashboard. These launch-safe placeholders show the final content structure.
              </p>
            </div>

            <div className="grid border-l border-t border-abyss/20 lg:grid-cols-3">
              {products.map((product, index) => (
                <article
                  key={product.name}
                  className="group relative flex min-h-[660px] flex-col overflow-hidden border-b border-r border-abyss/20 bg-bone transition-colors duration-300 hover:bg-white"
                  style={{ "--accent": product.accent } as CSSProperties}
                >
                  <div className="flex items-center justify-between border-b border-abyss/20 px-5 py-4 font-mono text-[10px] font-bold uppercase tracking-[0.16em]">
                    <span>{String(index + 1).padStart(2, "0")} / 03</span>
                    <span className="flex items-center gap-2 text-abyss/50"><i className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" /> {product.availability || product.eyebrow}</span>
                  </div>

                  <div className="relative grid min-h-[300px] place-items-center overflow-hidden bg-abyss">
                    <div className="absolute inset-0 bg-grid opacity-35" />
                    {product.image ? (
                      <Image
                        src={product.image.url}
                        alt={product.image.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <div className="board-silhouette transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:rotate-[-8deg]" aria-hidden="true">
                        <span />
                      </div>
                    )}
                    <div className="absolute bottom-4 left-4 right-4 flex justify-between font-mono text-[9px] uppercase tracking-[0.14em] text-foam/40">
                      <span>Image slot</span><span>Dashboard media</span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6 sm:p-8">
                    <h3 className="font-display text-4xl font-black uppercase leading-none tracking-[-0.025em] sm:text-5xl">{product.name}</h3>
                    <p className="mt-5 max-w-sm text-sm leading-6 text-abyss/60">{product.description}</p>

                    <dl className="mt-8 grid grid-cols-2 border-l border-t border-abyss/15 font-mono text-[9px] uppercase tracking-[0.12em]">
                      {[
                        ["Speed", product.speed],
                        ["Ride", product.rideTime],
                        ["Power", product.power],
                        ["Rider", product.riderWeight],
                      ].map(([label, value]) => (
                        <div key={label} className="border-b border-r border-abyss/15 p-3">
                          <dt className="text-abyss/45">{label}</dt>
                          <dd className="mt-1 font-bold text-abyss">{value}</dd>
                        </div>
                      ))}
                    </dl>

                    <div className="mt-auto pt-8">
                      <p className="mb-3 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-abyss/50">{product.price}</p>
                      <a className="button-dark" href={whatsappLink(settings.whatsappNumber, product.whatsappMessage)} target="_blank" rel="noreferrer">
                        Ask on WhatsApp <Arrow />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="relative isolate scroll-mt-20 overflow-hidden bg-abyss px-5 py-24 text-foam sm:px-8 lg:px-12 lg:py-36">
          <div className="absolute inset-0 -z-10 bg-radial-tide opacity-60" aria-hidden="true" />
          <div className="absolute inset-0 -z-10 bg-hatch opacity-20" aria-hidden="true" />
          <div className="mx-auto grid max-w-[1600px] gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
            <div>
              <p className="section-label"><span>03</span> Our origin</p>
              <h2 className="mt-7 font-display text-[clamp(4rem,9vw,9rem)] font-black uppercase leading-[0.77] tracking-[-0.045em]">
                Born north.
                <em className="block font-accent font-medium italic text-tide">Awake here.</em>
              </h2>
            </div>

            <div className="flex flex-col justify-end">
              <p className="max-w-2xl text-2xl font-medium leading-[1.25] tracking-[-0.03em] text-foam/90 sm:text-4xl">
                {settings.about}
              </p>
              <div className="mt-12 grid border-l border-t border-white/15 sm:grid-cols-2">
                {[
                  ["01", "Official supply", "Boards and batteries supplied locally."],
                  ["02", "Spare parts", "The components that keep sessions moving."],
                  ["03", "Technical service", "Specialist support for electronic boards."],
                  ["04", "Across Egypt", "Serving riders and operators nationwide."],
                ].map(([number, title, body]) => (
                  <article key={number} className="border-b border-r border-white/15 p-6 transition-colors hover:bg-white/[0.04]">
                    <span className="font-mono text-[10px] font-bold tracking-[0.16em] text-tide">{number}</span>
                    <h3 className="mt-8 font-display text-2xl font-black uppercase tracking-[-0.03em]">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-foam/50">{body}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="gallery" className="scroll-mt-20 bg-tide px-5 py-24 text-abyss sm:px-8 lg:px-12 lg:py-36">
          <div className="mx-auto max-w-[1600px]">
            <div className="mb-14 flex flex-col gap-8 border-b border-abyss/20 pb-8 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="section-label text-abyss/55!"><span>04</span> Field footage</p>
                <h2 className="mt-4 font-display text-[clamp(4rem,10vw,10rem)] font-black uppercase leading-[0.76] tracking-[-0.05em]">Gallery</h2>
              </div>
              <p className="max-w-sm font-mono text-[10px] font-bold uppercase leading-5 tracking-[0.12em] text-abyss/60">
                Upload official product and Egyptian riding media from the dashboard.
              </p>
            </div>

            <div className="grid auto-rows-[220px] gap-3 sm:grid-cols-2 sm:auto-rows-[300px] lg:grid-cols-12">
              {[
                ["lg:col-span-7 lg:row-span-2", "Riding image / video", "01"],
                ["lg:col-span-5", "Product detail", "02"],
                ["lg:col-span-5", "Egypt coastline", "03"],
                ["lg:col-span-4", "Battery system", "04"],
                ["lg:col-span-8", "Lifestyle media", "05"],
              ].map(([size, label, number], index) => {
                const media = settings.gallery[index];
                return (
                  <div key={number} className={`gallery-slot group ${size}`}>
                    {media?.mimeType.startsWith("video/") ? (
                      <video
                        src={media.url}
                        aria-label={media.alt}
                        muted
                        loop
                        playsInline
                        autoPlay
                        preload="metadata"
                        className="absolute inset-0 h-full w-full object-cover opacity-75 transition duration-700 group-hover:scale-105 group-hover:opacity-95"
                      />
                    ) : media ? (
                      <Image
                        src={media.url}
                        alt={media.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 60vw"
                        className="object-cover opacity-75 transition duration-700 group-hover:scale-105 group-hover:opacity-95"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-grid opacity-25" />
                    )}
                    <div className="relative flex h-full flex-col justify-between p-5">
                      <span className="font-mono text-[10px] font-black tracking-[0.14em] text-tide">{number}</span>
                      <div className="flex items-end justify-between gap-4">
                        <p className="font-display text-2xl font-black uppercase tracking-[-0.03em] text-foam">{label}</p>
                        {!media && (
                          <span className="grid h-11 min-w-11 shrink-0 place-items-center border border-tide/50 px-2 font-mono text-[8px] font-bold tracking-[0.12em] text-tide" aria-hidden="true">SLOT</span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="reviews" className="scroll-mt-20 bg-bone px-5 py-24 text-abyss sm:px-8 lg:px-12 lg:py-36">
          <div className="mx-auto max-w-[1600px]">
            <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr]">
              <div>
                <p className="section-label text-abyss/55!"><span>05</span> Rider reports</p>
                <h2 className="mt-5 font-display text-6xl font-black uppercase leading-[0.82] tracking-[-0.04em] sm:text-8xl">
                  Real stories.<br /><em className="font-accent font-medium italic text-signal">Coming soon.</em>
                </h2>
                <p className="mt-8 max-w-sm text-sm leading-6 text-abyss/55">
                  These entries are deliberately labeled placeholders. Replace them with approved customer testimonials before launch.
                </p>
              </div>

              <div className="border-l border-t border-abyss/20">
                {testimonials.map((testimonial, index) => (
                  <article key={testimonial.name} className="grid gap-8 border-b border-r border-abyss/20 p-6 sm:grid-cols-[80px_1fr] sm:p-10">
                    <span className="font-mono text-[10px] font-black tracking-[0.14em] text-signal">0{index + 1} / SAMPLE</span>
                    <div>
                      <blockquote className="font-body text-2xl font-medium leading-[1.25] tracking-[-0.025em] sm:text-4xl">“{testimonial.quote}”</blockquote>
                      <div className="mt-8 border-t border-abyss/15 pt-4 font-mono text-[10px] font-bold uppercase tracking-[0.13em]">
                        <strong>{testimonial.name}</strong>
                        <span className="mt-1 block text-abyss/45">{testimonial.detail}</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-signal/35 bg-signal px-5 py-10 text-abyss sm:px-8 lg:px-12">
          <div className="mx-auto grid max-w-[1600px] gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="flex items-start gap-5">
              <span className="grid h-12 w-12 shrink-0 place-items-center border-2 border-abyss font-display text-xl font-black">!</span>
              <div>
                <p className="font-display text-2xl font-black uppercase tracking-[-0.03em]">Safety information is model-specific</p>
                <p className="mt-1 max-w-3xl text-sm leading-6 text-abyss/70">{settings.safetyNotice}</p>
              </div>
            </div>
            <a className="button-outline-dark" href={whatsapp} target="_blank" rel="noreferrer">Ask before riding <Arrow /></a>
          </div>
        </section>
      </main>

      <footer className="relative overflow-hidden bg-abyss px-5 pb-8 pt-24 text-foam sm:px-8 lg:px-12 lg:pt-36">
        <div className="absolute inset-0 bg-hatch opacity-20" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1600px]">
          <p className="section-label"><span>06</span> Start the conversation</p>
          <div className="mt-10 grid gap-10 border-b border-white/15 pb-16 lg:grid-cols-[1fr_auto] lg:items-end">
            <h2 className="font-display text-[clamp(4.8rem,13vw,13rem)] font-black uppercase leading-[0.72] tracking-[-0.045em]">
              Ready to<br /><em className="font-accent font-medium italic text-tide">ride?</em>
            </h2>
            <a className="mb-2 grid h-28 w-28 place-items-center rounded-full border border-tide bg-tide text-center font-mono text-[10px] font-black uppercase tracking-[0.11em] text-abyss transition-transform hover:rotate-[-8deg] hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tide sm:h-36 sm:w-36" href={whatsapp} target="_blank" rel="noreferrer">
              Open<br />WhatsApp<br /><Arrow />
            </a>
          </div>

          <div className="grid gap-10 py-10 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="footer-label">Sales</p>
              <a className="footer-link" href={`mailto:${settings.salesEmail}`}>{settings.salesEmail}</a>
            </div>
            <div>
              <p className="footer-label">WhatsApp</p>
              <a className="footer-link" href={whatsapp} target="_blank" rel="noreferrer">{settings.whatsappNumber}</a>
            </div>
            <div>
              <p className="footer-label">Coverage</p>
              <p className="footer-link">Across Egypt</p>
            </div>
            <div>
              <p className="footer-label">Dashboard</p>
              <a className="footer-link" href="/admin">Content administration</a>
            </div>
          </div>

          <div className="flex flex-col gap-4 border-t border-white/15 pt-6 font-mono text-[9px] uppercase tracking-[0.13em] text-foam/35 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 {settings.siteTitle}. All rights reserved.</p>
            <p>Official provider in Egypt · awakeboardsegypt.com</p>
          </div>
        </div>
      </footer>
    </>
  );
}

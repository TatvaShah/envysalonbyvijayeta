import Image from "next/image";
import { CLAUDAURA_URL, igHandle, igUrl, site } from "@/lib/site";
import { BOOKING_URL, PHONE_TEL } from "@/site.config";

export function SiteFooter() {
  const c = site.contact;
  return (
    <footer className="dark-band grain overflow-hidden pb-24 md:pb-0">
      <div className="mx-auto max-w-[1400px] px-5 pt-20 md:px-10 md:pt-28">
        <div className="grid gap-14 border-b border-white/10 pb-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-display text-[clamp(4.5rem,15vw,12rem)] font-light leading-[0.85] tracking-tight text-[#f6ede1]">
              Envy<span className="text-[#c9a27a]">.</span>
            </p>
            <p className="kicker mt-6 text-[#c9a27a]">Salon by Vijayeta · North York</p>
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn btn-gold mt-10 !px-7 !py-4">
              Book your appointment
            </a>
          </div>
          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-5">
            <div>
              <p className="kicker text-[0.6rem] text-[#a8988a]">Salon</p>
              <address className="mt-4 text-[0.95rem] not-italic leading-7">
                Envy Beauty Salon &amp; Spa
                <br />
                {c?.address}
              </address>
              <a href={`tel:${PHONE_TEL}`} className="uline mt-3 inline-block text-[0.95rem]">
                {c?.phone}
              </a>
              <br />
              <a href={`mailto:${c?.email}`} className="uline mt-1 inline-block break-all text-[0.95rem]">
                {c?.email}
              </a>
            </div>
            <div>
              <p className="kicker text-[0.6rem] text-[#a8988a]">Follow</p>
              <ul className="mt-4 grid gap-2 text-[0.95rem]">
                <li>
                  <a href={igUrl} target="_blank" rel="noopener noreferrer" className="uline">Instagram @{igHandle}</a>
                </li>
                {c?.socials?.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="uline">{s.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3 py-7 text-xs text-[#a8988a] sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-3">
            <span className="relative block h-6 w-6 overflow-hidden rounded-full bg-[#f6ede1]">
              <Image src="/images/logo.png" alt="" fill sizes="24px" className="object-cover p-0.5" />
            </span>
            © {new Date().getFullYear()} {site.name}, {site.area}
          </p>
          <p>
            Website by{" "}
            <a href={CLAUDAURA_URL} className="font-medium text-[#f6ede1] underline decoration-white/30 underline-offset-4">
              ClaudAura
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

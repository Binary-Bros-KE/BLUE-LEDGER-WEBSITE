import { Check } from "lucide-react";
import { CONTACT_PHONE, CONTACT_PHONE_DISPLAY, whatsappHref } from "@/lib/contact";
import { Container } from "./Container";

const BENEFITS = [
  "Commission on every business you sign up",
  "Training and a sales guide provided",
  "Flexible hours, close to where you live",
  "An easy first conversation: every shop starts with a 30-day free trial",
];

const REQUIREMENTS = [
  "Confident talking to shop owners",
  "Based in Nairobi or another town in Kenya",
  "Comfortable showing Blue Ledger on a phone",
  "Reliable and self-driven",
];

function CheckList({ items }: { items: string[] }) {
  return <ul className="space-y-3.5">{items.map(item => <li key={item} className="flex items-start gap-3 text-[15px] leading-[1.6]"><span className="mt-0.5 grid size-5 flex-none place-items-center bg-green-lt/20 text-green-lt"><Check className="size-3.5" aria-hidden="true" /></span>{item}</li>)}</ul>;
}

export function SalesPartners() {
  return <section id="sales-partners" className="relative scroll-mt-24 overflow-hidden bg-navy px-6 py-20 text-cream sm:px-8 md:py-24">
    <div className="bg-grid-cream pointer-events-none absolute inset-0" aria-hidden="true" />
    <Container className="relative grid items-start gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
      <div>
        <p className="text-xs font-bold tracking-[0.14em] text-gold">SALES PARTNERS · NOW RECRUITING</p>
        <h2 className="mt-4 font-display text-[clamp(32px,4.5vw,54px)] leading-[1.1]">Earn with Blue Ledger.</h2>
        <p className="mt-5 max-w-[620px] text-base leading-[1.8] text-cream/80">We are recruiting on-ground marketers across Kenya: people who know the shops, chemists, supermarkets, minimarts, hardware stores and wholesalers in their area.</p>
        <div className="mt-7"><CheckList items={BENEFITS} /></div>
        <a href={whatsappHref(CONTACT_PHONE, "partner")} target="_blank" rel="noopener noreferrer" className="mt-9 inline-flex max-w-full items-center justify-center bg-gold px-8 py-4 text-center text-sm font-extrabold tracking-[0.1em] text-navy shadow-[4px_4px_0_var(--color-cream)] transition hover:brightness-105">APPLY ON WHATSAPP</a>
        <p className="mt-4 text-sm leading-relaxed text-cream/70">WhatsApp {CONTACT_PHONE_DISPLAY} with your name, your town and the kinds of shops you know. The team will share commission rates and next steps.</p>
      </div>
      <div className="border border-cream/25 bg-black/20 p-7">
        <h3 className="font-display text-[24px] leading-[1.2]">Who we&apos;re looking for</h3>
        <div className="mt-6"><CheckList items={REQUIREMENTS} /></div>
      </div>
    </Container>
  </section>;
}

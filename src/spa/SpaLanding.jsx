import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Menu,
  X,
  Star,
  ArrowRight,
  Check,
  Quote,
  Phone,
  Mail,
  MapPin,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal, Eyebrow, Botanical, ArtPanel } from "@/spa/ui";
import { NAV_LINKS, SERVICES, STATS, GALLERY, TESTIMONIALS, PRICING } from "@/spa/data";

/* ---------------------------------------------------------------- Navbar */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-border/70 bg-background/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
        <a href="#home" className="flex items-center gap-2">
          <span className="font-serif text-2xl font-semibold tracking-tight text-foreground">
            Serenity
          </span>
          <span className="text-xs font-medium uppercase tracking-[0.35em] text-primary">Spa</span>
        </a>

        <div className="hidden items-center gap-9 md:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <Button asChild size="lg" className="rounded-full px-6 shadow-sm">
            <a href="#contact">Randevu Al</a>
          </Button>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 items-center justify-center rounded-full text-foreground transition-colors hover:bg-secondary md:hidden"
          aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="overflow-hidden border-t border-border bg-background/95 backdrop-blur-md md:hidden"
        >
          <div className="flex flex-col gap-1 px-6 py-4">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-base font-medium text-foreground transition-colors hover:bg-secondary"
              >
                {l.label}
              </a>
            ))}
            <Button asChild size="lg" className="mt-2 rounded-full">
              <a href="#contact" onClick={() => setOpen(false)}>
                Randevu Al
              </a>
            </Button>
          </div>
        </motion.div>
      )}
    </header>
  );
}

/* ------------------------------------------------------------------ Hero */
function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-28 md:pt-36">
      {/* ambient background glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-secondary blur-3xl" />
        <div className="absolute -right-24 top-40 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 pb-20 md:grid-cols-2 md:px-10 md:pb-28">
        <div>
          <Reveal>
            <Eyebrow>Şehir merkezinde huzur vahası</Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-6 font-serif text-5xl font-semibold leading-[1.05] tracking-tight text-foreground text-balance sm:text-6xl lg:text-7xl">
              Bedeninizi ve zihninizi <span className="italic text-primary">yeniden</span> keşfedin.
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-7 max-w-md text-lg leading-relaxed text-muted-foreground">
              Serenity Spa'da uzman terapistler, doğal ritüeller ve dingin bir atmosferle
              yenilenmenin en zarif halini yaşayın.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button asChild size="lg" className="group rounded-full px-7 text-base shadow-md">
                <a href="#contact">
                  Randevu Oluştur
                  <ArrowRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="rounded-full border-border bg-card/60 px-7 text-base hover:bg-secondary"
              >
                <a href="#services">Hizmetleri Keşfet</a>
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.32}>
            <div className="mt-10 flex items-center gap-4">
              <div className="flex -space-x-2">
                {["blush", "lavender", "gold", "sage"].map((t) => (
                  <ArtPanel
                    key={t}
                    tone={t}
                    className="h-9 w-9 rounded-full ring-2 ring-background"
                  />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 text-gold">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={15} fill="currentColor" strokeWidth={0} />
                  ))}
                </div>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">4.9/5</span> · 12.000+ mutlu misafir
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Hero visual */}
        <Reveal delay={0.2} y={40}>
          <div className="relative">
            <ArtPanel
              tone="blush"
              className="aspect-[4/5] w-full rounded-[2rem] shadow-2xl shadow-primary/10 ring-1 ring-border"
            >
              <Botanical className="absolute left-1/2 top-1/2 h-3/4 w-auto -translate-x-1/2 -translate-y-1/2 text-primary/25" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/10 to-transparent p-8">
                <p className="font-serif text-2xl italic text-foreground/80">
                  “Huzur, kendine ayırdığın andır.”
                </p>
              </div>
            </ArtPanel>

            {/* floating badge card */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 hidden rounded-2xl border border-border bg-card/90 p-5 shadow-xl backdrop-blur sm:block"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary text-primary">
                  <Clock size={20} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">Her gün açık</p>
                  <p className="text-xs text-muted-foreground">09:00 — 22:00</p>
                </div>
              </div>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- Services */
function Services() {
  return (
    <section id="services" className="scroll-mt-24 bg-secondary/40 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>Hizmetlerimiz</Eyebrow>
          <h2 className="mt-5 font-serif text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Size özel yenilenme ritüelleri
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Her biri uzman terapistlerimizce, ihtiyacınıza göre kişiselleştirilir.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 0.08}>
              <article className="group h-full rounded-3xl border border-border bg-card p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                  <s.icon size={26} strokeWidth={1.6} />
                </span>
                <div className="mt-6 flex items-center justify-between">
                  <h3 className="font-serif text-xl font-semibold text-foreground">{s.title}</h3>
                  <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                    {s.tag}
                  </span>
                </div>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{s.desc}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- About */
function About() {
  return (
    <section id="about" className="scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 md:grid-cols-2 md:px-10">
        <Reveal y={40}>
          <div className="relative">
            <ArtPanel
              tone="sage"
              className="aspect-[5/6] w-full rounded-[2rem] shadow-xl ring-1 ring-border"
            >
              <Botanical className="absolute bottom-6 right-6 h-40 w-auto text-foreground/15" />
            </ArtPanel>
            <ArtPanel
              tone="lavender"
              className="absolute -right-5 -top-5 hidden aspect-square w-40 rounded-3xl shadow-lg ring-1 ring-border md:block"
            >
              <div className="flex h-full flex-col items-center justify-center text-center">
                <span className="font-serif text-3xl font-semibold text-foreground">15+</span>
                <span className="mt-1 px-4 text-xs text-muted-foreground">yıllık deneyim</span>
              </div>
            </ArtPanel>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <Eyebrow>Hikâyemiz</Eyebrow>
            <h2 className="mt-5 font-serif text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              Huzuru bir sanata dönüştürüyoruz
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              2010'dan bu yana, misafirlerimize yalnızca bir bakım değil; bedeni, zihni ve ruhu
              buluşturan bütüncül bir dinlenme deneyimi sunuyoruz. Doğal ürünler, sürdürülebilir
              malzemeler ve tutkulu bir ekiple çalışıyoruz.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <ul className="mt-7 space-y-3">
              {[
                "Yalnızca doğal ve vegan bakım ürünleri",
                "Sertifikalı, deneyimli terapist kadrosu",
                "Kişiye özel bakım planları",
              ].map((f) => (
                <li key={f} className="flex items-start gap-3 text-[15px] text-foreground">
                  <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Check size={13} strokeWidth={3} />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.26}>
            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-border pt-8 sm:grid-cols-4">
              {STATS.map((s) => (
                <div key={s.label}>
                  <p className="font-serif text-3xl font-semibold text-primary">{s.value}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{s.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- Gallery */
function Gallery() {
  return (
    <section id="gallery" className="scroll-mt-24 bg-secondary/40 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>Mekânımız</Eyebrow>
          <h2 className="mt-5 font-serif text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Her köşesi dinlenmek için tasarlandı
          </h2>
        </Reveal>

        <div className="mt-14 grid auto-rows-[220px] grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
          {GALLERY.map((g, i) => (
            <Reveal
              key={g.label}
              delay={(i % 4) * 0.06}
              className={i === 0 || i === 3 ? "md:row-span-2" : ""}
            >
              <ArtPanel
                tone={g.tone}
                className="group h-full w-full rounded-2xl ring-1 ring-border transition-all duration-300 hover:ring-primary/40"
              >
                <Botanical className="absolute -bottom-6 -right-4 h-32 w-auto text-foreground/10 transition-transform duration-500 group-hover:scale-110" />
                <span className="absolute bottom-4 left-4 rounded-full bg-card/80 px-4 py-1.5 text-xs font-medium text-foreground backdrop-blur">
                  {g.label}
                </span>
              </ArtPanel>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------- Testimonials */
function Testimonials() {
  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>Misafir yorumları</Eyebrow>
          <h2 className="mt-5 font-serif text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Onların sözleriyle
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <figure className="flex h-full flex-col rounded-3xl border border-border bg-card p-8 shadow-sm">
                <Quote size={30} className="text-primary/30" fill="currentColor" strokeWidth={0} />
                <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-foreground">
                  {t.quote}
                </blockquote>
                <div className="mt-6 flex items-center gap-1 text-gold">
                  {[...Array(5)].map((_, s) => (
                    <Star key={s} size={15} fill="currentColor" strokeWidth={0} />
                  ))}
                </div>
                <figcaption className="mt-4 border-t border-border pt-4">
                  <p className="font-semibold text-foreground">{t.name}</p>
                  <p className="text-sm text-muted-foreground">{t.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- Pricing */
function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-24 bg-secondary/40 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>Paketler</Eyebrow>
          <h2 className="mt-5 font-serif text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Size uygun deneyimi seçin
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Tüm paketler dinlenme salonu ve karşılama ikramını içerir.
          </p>
        </Reveal>

        <div className="mt-16 grid items-stretch gap-6 lg:grid-cols-3">
          {PRICING.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.1}>
              <div
                className={`relative flex h-full flex-col rounded-3xl border p-8 transition-all duration-300 ${
                  p.featured
                    ? "border-primary bg-card shadow-2xl shadow-primary/10 lg:-translate-y-3"
                    : "border-border bg-card/70 shadow-sm hover:shadow-lg"
                }`}
              >
                {p.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-semibold uppercase tracking-wider text-primary-foreground shadow">
                    En popüler
                  </span>
                )}
                <h3 className="font-serif text-2xl font-semibold text-foreground">{p.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
                <div className="mt-6 flex items-end gap-1">
                  <span className="font-serif text-5xl font-semibold text-foreground">₺{p.price}</span>
                  <span className="mb-1.5 text-sm text-muted-foreground">/ {p.period}</span>
                </div>
                <ul className="mt-7 flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-[15px] text-foreground">
                      <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-secondary text-primary">
                        <Check size={13} strokeWidth={3} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Button
                  asChild
                  size="lg"
                  variant={p.featured ? "default" : "outline"}
                  className={`mt-8 rounded-full ${p.featured ? "shadow-md" : "border-border hover:bg-secondary"}`}
                >
                  <a href="#contact">Bu paketi seç</a>
                </Button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- Contact */
function Contact() {
  const [sent, setSent] = useState(false);

  const info = [
    { icon: MapPin, label: "Adres", value: "Bağdat Cad. No:128, Kadıköy / İstanbul" },
    { icon: Phone, label: "Telefon", value: "+90 212 000 00 00" },
    { icon: Mail, label: "E-posta", value: "merhaba@serenityspa.com" },
    { icon: Clock, label: "Çalışma saatleri", value: "Her gün 09:00 — 22:00" },
  ];

  return (
    <section id="contact" className="scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid gap-12 rounded-[2.5rem] border border-border bg-card p-8 shadow-xl md:grid-cols-2 md:p-14">
          <div>
            <Reveal>
              <Eyebrow>Randevu</Eyebrow>
              <h2 className="mt-5 font-serif text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                Kendinize bir mola ayırın
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                Formu doldurun, ekibimiz size en kısa sürede dönerek uygun saati birlikte belirlesin.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <ul className="mt-10 space-y-6">
                {info.map((it) => (
                  <li key={it.label} className="flex items-start gap-4">
                    <span className="flex h-11 w-11 flex-none items-center justify-center rounded-2xl bg-secondary text-primary">
                      <it.icon size={20} />
                    </span>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        {it.label}
                      </p>
                      <p className="mt-0.5 text-[15px] font-medium text-foreground">{it.value}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={0.15} y={32}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="rounded-3xl bg-secondary/50 p-7 md:p-8"
            >
              <div className="grid gap-5">
                <Field id="name" label="Ad Soyad" placeholder="Adınız" type="text" required />
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field id="phone" label="Telefon" placeholder="05xx xxx xx xx" type="tel" required />
                  <Field id="email" label="E-posta" placeholder="ornek@mail.com" type="email" />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="service" className="text-sm font-medium text-foreground">
                    Hizmet
                  </label>
                  <select
                    id="service"
                    className="h-11 rounded-xl border border-border bg-card px-4 text-[15px] text-foreground outline-none transition-shadow focus:ring-2 focus:ring-ring"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.title}>{s.title}</option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="note" className="text-sm font-medium text-foreground">
                    Notunuz
                  </label>
                  <textarea
                    id="note"
                    rows={3}
                    placeholder="Tercih ettiğiniz gün / saat…"
                    className="rounded-xl border border-border bg-card px-4 py-3 text-[15px] text-foreground outline-none transition-shadow placeholder:text-muted-foreground/70 focus:ring-2 focus:ring-ring"
                  />
                </div>

                <Button type="submit" size="lg" className="mt-1 w-full rounded-full text-base shadow-md">
                  {sent ? "Talebiniz alındı ✓" : "Randevu Talebi Gönder"}
                </Button>
                {sent && (
                  <p className="text-center text-sm text-muted-foreground" role="status">
                    Teşekkürler! En kısa sürede sizi arayacağız.
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({ id, label, ...props }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
      </label>
      <input
        id={id}
        {...props}
        className="h-11 rounded-xl border border-border bg-card px-4 text-[15px] text-foreground outline-none transition-shadow placeholder:text-muted-foreground/70 focus:ring-2 focus:ring-ring"
      />
    </div>
  );
}

/* ---------------------------------------------------------------- Footer */
function Footer() {
  const socials = [
    {
      name: "Instagram",
      path: "M12 2.2c3.2 0 3.6 0 4.9.07 1.2.05 1.8.25 2.2.42.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.17.4.37 1 .42 2.2.06 1.3.07 1.7.07 4.9s0 3.6-.07 4.9c-.05 1.2-.25 1.8-.42 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.17-1 .37-2.2.42-1.3.06-1.7.07-4.9.07s-3.6 0-4.9-.07c-1.2-.05-1.8-.25-2.2-.42a3.9 3.9 0 0 1-1.4-.9 3.9 3.9 0 0 1-.9-1.4c-.17-.4-.37-1-.42-2.2C2.21 15.6 2.2 15.2 2.2 12s0-3.6.07-4.9c.05-1.2.25-1.8.42-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.17 1-.37 2.2-.42C8.4 2.21 8.8 2.2 12 2.2Zm0 1.8c-3.1 0-3.5 0-4.7.07-.9.04-1.4.2-1.7.32-.43.17-.74.37-1.06.7-.32.31-.52.62-.7 1.05-.12.3-.28.8-.32 1.7C3.25 8.5 3.24 8.9 3.24 12s0 3.5.07 4.7c.04.9.2 1.4.32 1.7.17.43.37.74.7 1.06.31.32.62.52 1.05.7.3.12.8.28 1.7.32 1.2.06 1.6.07 4.7.07s3.5 0 4.7-.07c.9-.04 1.4-.2 1.7-.32.43-.17.74-.37 1.06-.7.32-.31.52-.62.7-1.05.12-.3.28-.8.32-1.7.06-1.2.07-1.6.07-4.7s0-3.5-.07-4.7c-.04-.9-.2-1.4-.32-1.7a2.8 2.8 0 0 0-.7-1.06 2.8 2.8 0 0 0-1.05-.7c-.3-.12-.8-.28-1.7-.32-1.2-.06-1.6-.07-4.7-.07Zm0 3.06a4.94 4.94 0 1 1 0 9.88 4.94 4.94 0 0 1 0-9.88Zm0 1.8a3.14 3.14 0 1 0 0 6.28 3.14 3.14 0 0 0 0-6.28Zm5.14-.32a1.15 1.15 0 1 1-2.3 0 1.15 1.15 0 0 1 2.3 0Z",
    },
    {
      name: "Facebook",
      path: "M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5 3.66 9.15 8.44 9.94v-7.03H7.9v-2.9h2.54V9.85c0-2.52 1.5-3.91 3.77-3.91 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.78l-.44 2.9h-2.34V22c4.78-.79 8.44-4.94 8.44-9.94Z",
    },
  ];

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-10">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <span className="font-serif text-2xl font-semibold text-foreground">Serenity</span>
              <span className="text-xs font-medium uppercase tracking-[0.35em] text-primary">Spa</span>
            </div>
            <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-muted-foreground">
              Şehrin ortasında, kendinizi yeniden keşfedeceğiniz bir huzur vahası.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href="#"
                  aria-label={s.name}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:bg-secondary hover:text-primary"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground">Menü</h4>
            <ul className="mt-4 space-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-[15px] text-muted-foreground transition-colors hover:text-primary"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground">İletişim</h4>
            <ul className="mt-4 space-y-3 text-[15px] text-muted-foreground">
              <li>Bağdat Cad. No:128, Kadıköy</li>
              <li>+90 212 000 00 00</li>
              <li>merhaba@serenityspa.com</li>
              <li>Her gün 09:00 — 22:00</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-border pt-8 text-sm text-muted-foreground sm:flex-row">
          <p>© 2026 Serenity Spa. Tüm hakları saklıdır.</p>
          <p>Huzurla tasarlandı.</p>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ Page */
export default function SpaLanding() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <Gallery />
        <Testimonials />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

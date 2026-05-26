import React from "react";
import { motion } from "framer-motion";
import { Heart, Music, Gift, Sparkles, MessageCircle, Moon, Star, Package, Flower2, Sun, Wand2, PenLine, Clock, CheckCircle2, Crown, Gem } from "lucide-react";

export default function LiedVolLiefdeLuneStudio() {
  const tiktokUrl = "https://www.tiktok.com/@sameke1234567890";

  const openTikTok = () => window.open(tiktokUrl, "_blank", "noopener,noreferrer");

  const primaryButton = "rounded-full bg-gradient-to-r from-[#6f4e37] via-[#9d7651] to-[#c9a56f] px-8 py-4 font-semibold text-white shadow-[0_14px_35px_rgba(111,78,55,0.28)] transition duration-300 hover:scale-[1.05] hover:-translate-y-1 hover:from-[#8b6748] hover:via-[#bd9364] hover:to-[#e5c486] hover:shadow-[0_18px_45px_rgba(157,118,81,0.38)]";
  const smallButton = "inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#6f4e37] via-[#9d7651] to-[#c9a56f] px-6 py-3 text-white shadow-[0_12px_30px_rgba(111,78,55,0.25)] transition duration-300 hover:scale-[1.05] hover:-translate-y-1 hover:from-[#8b6748] hover:via-[#bd9364] hover:to-[#e5c486]";

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#1a1a1a] via-[#2a1f18] to-[#000000] text-white">
      <section className="relative overflow-hidden px-6 py-10 md:px-12 lg:px-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#fffaf0_0,#f8ecd9_30%,#ead5b5_62%,#d7b98f_100%)]" />
        <div className="absolute left-10 top-20 h-72 w-72 rounded-full bg-[#fff5d8]/80 blur-3xl" />
        <div className="absolute right-8 top-36 h-72 w-72 rounded-full bg-[#e8b7a2]/35 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-[#b98f5d]/35 blur-3xl" />

        <nav className="relative mx-auto mb-14 flex max-w-6xl items-center justify-between rounded-full border border-white/70 border border-[#ffd86b]/60 shadow-[0_0_18px_rgba(255,216,107,0.35)] bg-[#181512]/90 px-5 py-3 shadow-[0_20px_60px_rgba(98,72,48,0.13)] backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#6f4e37] via-[#b3835a] to-[#f2d390] text-white shadow-md">
              <Moon size={20} />
            </div>
            <div>
              <p className="font-serif text-lg leading-none text-black">Lied vol Liefde</p>
              <p className="text-xs uppercase tracking-[0.28em] text-[#9b7a55]">Lune Studio</p>
            </div>
          </div>
          <button onClick={openTikTok} className="rounded-full bg-gradient-to-r from-[#6f4e37] to-[#c9a56f] px-5 py-2 text-sm font-semibold text-white shadow-md transition duration-300 hover:scale-[1.04] hover:from-[#8b6748] hover:to-[#e5c486]">
            Shop nu
          </button>
        </nav>

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
          <motion.div initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: 'easeOut' }}>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/80 bg-[#fffaf1]/80 px-4 py-2 text-sm text-[#7d5f43] shadow-sm backdrop-blur">
              <Crown size={16} /> Luxe • zomers • persoonlijk • handgemaakt
            </p>
            <h1 className="font-serif text-5xl leading-tight tracking-tight text-black md:text-7xl">
              Lied vol Liefde
              <span className="mt-3 block bg-gradient-to-r from-[#7a5539] via-[#b3835a] to-[#d8b36f] bg-clip-text text-3xl font-light tracking-[0.28em] text-transparent md:text-4xl">x LUNE STUDIO</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white">
              Een elegante boutique plek voor persoonlijke liedjes en kleine handgemaakte cadeaus. Jij deelt jouw verhaal, herinnering of wens — ik maak er iets liefs, unieks en blijvends van.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button onClick={openTikTok} className={primaryButton}>
                Shop nu op TikTok
              </button>
              <a href="#prijzen" className="rounded-full border border-[#d6bd96] bg-[#fffaf1]/85 px-8 py-4 font-semibold text-[#f4d27a] shadow-[0_12px_28px_rgba(111,78,55,0.12)] backdrop-blur transition duration-300 hover:scale-[1.05] hover:-translate-y-1 hover:bg-[#2e241d] hover:text-[#4d3728]">
                Bekijk prijzen
              </a>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.8, rotate: -2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1.1, ease: 'easeOut' }} className="rounded-[2.25rem] border border-white/80 border border-[#ffd86b]/60 shadow-[0_0_18px_rgba(255,216,107,0.35)] bg-[#181512]/90 p-5 shadow-[0_30px_90px_rgba(86,62,39,0.22)] backdrop-blur-xl">
            <div className="relative overflow-hidden rounded-[1.8rem] bg-gradient-to-br from-[#4b3428] via-[#8b6748] via-55% to-[#f5dca9] p-8 text-white">
              <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-white/20 blur-2xl" />
              <div className="absolute -bottom-20 left-10 h-56 w-56 rounded-full bg-[#e7b7a3]/30 blur-3xl" />
              <div className="relative mb-8 flex items-center justify-between">
                <Music size={38} />
                <Gem className="text-[#fff0c8]" size={42} />
              </div>
              <h2 className="relative font-serif text-5xl leading-tight">Jouw verhaal als lied.</h2>
              <p className="relative mt-5 leading-7 text-[#fff8e9]">Voor verjaardagen, liefde, familie, vriendschap, afscheid, troost of zomaar een bijzonder moment.</p>
              <div className="relative mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/25 bg-white/18 p-5 shadow-inner backdrop-blur">
                  <p className="text-sm uppercase tracking-[0.2em] text-[#fff4d8]">Persoonlijk lied</p>
                  <p className="mt-1 text-4xl font-bold">€19,00</p>
                </div>
                <div className="rounded-2xl border border-white/25 bg-white/18 p-5 shadow-inner backdrop-blur">
                  <p className="text-sm uppercase tracking-[0.2em] text-[#fff4d8]">Handmade</p>
                  <p className="mt-1 text-4xl font-bold">€5–€8</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-6 py-14 md:px-12 lg:px-20">
        <div className="mx-auto max-w-6xl rounded-[2.25rem] border border-white/80 bg-[#fffaf1]/78 p-8 shadow-[0_25px_70px_rgba(86,62,39,0.14)] backdrop-blur md:p-10">
          <div className="grid gap-8 md:grid-cols-3">
            {[
              [PenLine, "1. Vertel je verhaal", "Stuur via TikTok voor wie het is, welke sfeer je wilt en welke woorden belangrijk zijn."],
              [Wand2, "2. Ik maak iets unieks", "Ik verwerk jouw input tot een persoonlijk lied of een mooi handgemaakt product."],
              [CheckCircle2, "3. Jij ontvangt je bestelling", "Een liefdevol cadeautje met betekenis, klaar om te geven of zelf te bewaren."],
            ].map(([Icon, title, text]) => (
              <div key={title} className="group rounded-[1.6rem] border border-[#ead8bb] bg-gradient-to-br from-[#fffaf1] to-[#f4e4cb] p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#c9a56f] hover:shadow-[0_18px_40px_rgba(111,78,55,0.16)]">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#ead8bb] to-[#c9a56f] text-[#6f4e37] transition duration-300 group-hover:scale-110">
                  <Icon size={28} />
                </div>
                <h3 className="text-xl font-semibold text-black">{title}</h3>
                <p className="mt-3 leading-7 text-black">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="prijzen" className="px-6 py-16 md:px-12 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-black">Prijzen & aanbod</p>
            <h2 className="mt-3 font-serif text-4xl md:text-5xl text-white">Cadeaus met betekenis</h2>
            <p className="mx-auto mt-4 max-w-2xl text-white">Alles wordt met aandacht gemaakt in een zachte, zomerse Lune Studio stijl met een luxe afwerking.</p>
          </div>

          <div className="grid gap-7 md:grid-cols-2">
            <div className="rounded-[2.25rem] border border-[#ffd86b]/60 shadow-[0_0_18px_rgba(255,216,107,0.35)] bg-gradient-to-br from-[#181512] via-[#2a211c] to-[#3a2c22] p-8 shadow-[0_24px_70px_rgba(86,62,39,0.18)] ring-1 ring-[#d4af37]/20 transition duration-300 hover:-translate-y-1 hover:shadow-[0_32px_90px_rgba(86,62,39,0.22)]">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#ead8bb] to-[#c9a56f] text-[#6f4e37]"><Music size={28} /></div>
              <h3 className="font-serif text-3xl">Persoonlijk lied</h3>
              <p className="mt-4 leading-7 text-white">Een uniek lied op basis van jouw verhaal. Mooi voor een verjaardag, moederdag, vaderdag, liefde, vriendschap, rouw, bedankje of verrassing.</p>
              <ul className="mt-5 space-y-2 text-white">
                <li>♡ Met jouw eigen woorden en herinneringen</li>
                <li>♡ Lief, emotioneel, vrolijk of troostend</li>
                <li>♡ Bestellen via TikTok-bericht</li>
              </ul>
              <p className="mt-6 bg-gradient-to-r from-[#7a5539] to-[#c9a56f] bg-clip-text text-4xl font-bold text-transparent">€19,00</p>
              <button onClick={openTikTok} className={smallButton}><MessageCircle size={18} /> Bestel via TikTok</button>
            </div>

            <div className="rounded-[2.25rem] border border-[#ffd86b]/60 shadow-[0_0_18px_rgba(255,216,107,0.35)] bg-gradient-to-br from-[#181512] via-[#2b211c] to-[#433126] p-8 shadow-[0_24px_70px_rgba(86,62,39,0.18)] ring-1 ring-[#d4af37]/20 transition duration-300 hover:-translate-y-1 hover:shadow-[0_32px_90px_rgba(86,62,39,0.22)]">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#ead8bb] to-[#d8a48f] text-[#6f4e37]"><Gift size={28} /></div>
              <h3 className="font-serif text-3xl">Handgemaakt product</h3>
              <p className="mt-4 leading-7 text-white">Kleine handmade items zoals charms, sleutelhangers, accessoires, kaartjes en lieve cadeautjes. Leuk om te geven of om jezelf mee te verwennen.</p>
              <ul className="mt-5 space-y-2 text-white">
                <li>♡ Zachte beige/crème stijl</li>
                <li>♡ Met zorg gemaakt en mooi verpakt</li>
                <li>♡ Kleine cadeaus voor een fijne prijs</li>
              </ul>
              <p className="mt-6 bg-gradient-to-r from-[#7a5539] to-[#d8a48f] bg-clip-text text-4xl font-bold text-transparent">€5 – €8</p>
              <button onClick={openTikTok} className={smallButton}><Package size={18} /> Shop handmade</button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-r from-[#111111] via-[#241b16] to-[#3a2c22] px-6 py-16 md:px-12 lg:px-20">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-4">
          {[
            [Heart, "Met liefde", "Persoonlijk, warm en echt."],
            [Moon, "Lune stijl", "Rustig, zacht en dromerig."],
            [Star, "Uniek cadeau", "Geen standaard product."],
            [Clock, "Snel contact", "Bestellen kan via TikTok."],
          ].map(([Icon, title, text]) => (
            <div key={title} className="group rounded-[2rem] border border-white/80 border border-[#ffd86b]/60 shadow-[0_0_18px_rgba(255,216,107,0.35)] bg-[#181512]/90 p-7 text-center shadow-[0_18px_45px_rgba(86,62,39,0.10)] backdrop-blur transition duration-300 hover:-translate-y-1 hover:bg-[#fff6e6] hover:border-[#ffd86b] hover:shadow-[0_25px_60px_rgba(86,62,39,0.18)]">
              <Icon className="mx-auto mb-4 text-[#b3835a] transition duration-300 group-hover:scale-110 group-hover:text-[#8b6748]" size={34} />
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="mt-3 text-white">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-16 text-center md:px-12 lg:px-20">
        <div className="mx-auto max-w-4xl rounded-[2.4rem] border border-white/80 bg-gradient-to-br from-[#151515] via-[#241b16] to-[#3a2c22] p-10 shadow-[0_30px_90px_rgba(86,62,39,0.20)]">
          <p className="text-sm uppercase tracking-[0.35em] text-[#b3835a]">Bestellen</p>
          <h2 className="mt-3 font-serif text-4xl md:text-5xl">Klaar om jouw verhaal te laten horen?</h2>
          <p className="mx-auto mt-5 max-w-2xl leading-7 text-white">Klik op shop nu en stuur mij een bericht op TikTok. Vertel wat je zoekt, voor wie het is en welke sfeer je mooi vindt.</p>
          <button onClick={openTikTok} className={`${primaryButton} mt-8 inline-flex items-center gap-3`}><MessageCircle size={20} /> Shop nu</button>
        </div>
      </section>

      <footer className="px-6 py-8 text-center text-sm text-white">
        <p>© 2026 Lied vol Liefde x Lune Studio — handmade with love</p>
      </footer>
    </main>
  );
}

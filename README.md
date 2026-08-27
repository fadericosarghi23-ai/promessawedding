# Promessa Wedding Planner — sito statico

Rigenerazione di [promessawedding.it](https://www.promessawedding.it) in **Astro 5 · Tailwind CSS 4 · TypeScript · GSAP · Lenis**.
Output statico, deploy-ready. Palette, loghi, icone, font e foto sono **quelli reali del sito attuale**, estratti nello STEP 0 (vedi [DESIGN-TOKENS.md](DESIGN-TOKENS.md)).

## Avvio

```bash
npm install
```

```bash
npm run dev
```

Il sito gira su **http://localhost:4410**. Per la build di produzione:

```bash
npm run build
```

L'output finisce in `dist/` (7 pagine, ~8 MB comprensivi di tutte le varianti WebP responsive).

## Struttura

Landing introduttiva + una pagina di dettaglio per ogni voce della navbar.

| Rotta | Contenuto |
|---|---|
| `/` | Landing: hero, anteprima Chi siamo, i 4 servizi, 2 righe di portfolio, raccordo emozionale, contatti in sintesi, mappa |
| `/chi-siamo` | Il testo reale integrale su Marina + scheda titolare |
| `/per-te` | I 4 verticali reali, uno per blocco, con l'icona originale e una foto reale |
| `/portfolio` | Tutti i 23 scatti + lightbox |
| `/contatti` | Form completo, contatti diretti, mappa a caricamento su richiesta |
| `/privacy` | Bozza di informativa (**da validare**) |
| `/404` | Pagina di errore |

```
src/
├─ assets/            foto e loghi ORIGINALI del sito (compressi)
│  ├─ LOGO.png        logo reale, 178×62 bianco su trasparente
│  ├─ 1–4ICO.png      icone servizio reali, monocromatiche #cf9459
│  ├─ ICONE-SOPRA.png pin mappa reale
│  ├─ hero.jpg        bg-masthead.jpg reale
│  └─ portfolio/      i 23 scatti reali
├─ components/        Nav, Hero, PageHero, Gallery+lightbox, Contact, Footer, CookieBanner…
├─ data/
│  ├─ site.ts         contatti, social, flag WhatsApp/endpoint/tracking
│  ├─ services.ts     i 4 verticali reali
│  └─ gallery.ts      i 23 scatti con alt UNICI
├─ layouts/Base.astro head, SEO, OG, JSON-LD, Consent Mode v2
├─ scripts/motion.ts  GSAP ScrollTrigger + Lenis, con prefers-reduced-motion
└─ styles/
   ├─ global.css      design token + utility (Tailwind 4 @theme)
   └─ fonts.css       @font-face self-hosted
```

## Scelte tecniche

**Font self-hosted.** Arvo 700, Merriweather 400 + 400 italic, Red Hat Display 400/700 in `public/fonts/` (~220 KB totali, `font-display: swap`, preload sui due critici). Sono le famiglie **realmente dichiarate** nel CSS del sito attuale — dove però Arvo e Red Hat Display non venivano mai caricate per un `<link>` mancante. Niente richieste a Google Fonts in runtime.

**Immagini.** Le 23 foto originali erano da 6048×4024 e 0,6–2,7 MB l'una. Sorgenti ridotte a max 2000 px con mozjpeg (**37,1 MB → 4,9 MB, −87 %**), poi Astro `<Image>` genera le varianti WebP responsive con `width`/`height` espliciti (nessun CLS). Hero in `loading="eager"` + `fetchpriority="high"`, tutto il resto lazy. *Il sito originale non contiene video.*

**Navigazione.** La voce **Contatti** della navbar è un'ancora e porta in fondo alla landing (`#contact` sulla home, `/#contact` dalle altre pagine). La pagina `/contatti` col form completo si raggiunge dalla sola CTA **Raccontaci il tuo matrimonio**: le due cose non fanno più lo stesso salto.

**Mappa.** Componente condiviso `Map.astro`, in fondo alla landing e su `/contatti`. L'iframe di Google parte **solo al click**: prima di quel gesto nessun dato — nemmeno l'IP — raggiunge Google, e le Core Web Vitals restano pulite. È riportata nella palette del sito con un filtro CSS (grayscale + sepia + hue-rotate verso il `#CE9358`) che si schiarisce all'hover per non ostacolare la lettura. Nessuna API key.

**Motion.** Reveal `opacity` + `translateY(24→0)` a 700 ms `expo.out`, once, via GSAP ScrollTrigger; stagger 100 ms sulle service card. Smooth scroll Lenis `duration 1.1`. Con `prefers-reduced-motion: reduce` non parte nulla e il CSS mostra tutto già visibile — stesso fallback se il JS non arriva (`html.no-js`).

**Consenso.** Consent Mode v2 con tutte le categorie su `denied` di default. GA4 e Meta Pixel si caricano solo dopo "Accetta", e solo quando i placeholder `{{GA4_MEASUREMENT_ID}}` / `{{META_PIXEL_ID}}` sono sostituiti da ID veri. Eventi di conversione: `generate_lead` sul submit del form e `click_to_call` sui link telefono.

## Da fare prima di andare online — TODO cliente

Nessun dato è stato inventato: dove serviva una conferma, la funzione è **disattivata**, non riempita a caso.

1. **Endpoint del form** — oggi il submit apre il client di posta verso `marinaweddingevent@gmail.com` (fallback `mailto:`). Il sito attuale punta a `contact.php`, ma non è verificato dove arrivino i lead. Valorizzare `formEndpoint` in `src/data/site.ts`.
2. **WhatsApp** — disattivato: non è confermato che +39 351 1849489 sia anche WhatsApp. Per attivarlo: `whatsappEnabled: true` in `src/data/site.ts`.
3. **GA4 / Meta Pixel** — sostituire i placeholder in `src/data/site.ts`.
4. **Privacy policy** — `/privacy` è una traccia tecnica, non un documento legale approvato. Il cliente ha già iubenda sul dominio attuale (siteId 2878784, cookiePolicyId 57201086): valutare se ripristinarla.
5. **Testi [PROPOSTO]** — eyebrow dell'hero, H2 delle sezioni e i kicker delle 4 card non esistono sul sito attuale: sono marcati con commenti `[PROPOSTO]` nel codice e vanno validati o riscritti.
6. **Testimonial e FAQ** — assenti sul sito attuale, non inventati. I punti dove inserirli sono segnati con commenti `TODO CLIENTE` in `chi-siamo.astro` e `per-te.astro`.
7. **Palette e font** — vedi i 4 punti in coda a [DESIGN-TOKENS.md](DESIGN-TOKENS.md) (in particolare: l'arancio `#f4623a` del template è stato escluso).

## Checklist "Verifica" del reference

- [x] **Palette reale estratta** dal CSS e dagli asset e sostituita ai `{{…}}` — accento `#CE9358`, confermato da 4 fonti indipendenti. Nessun valore ricostruito, niente magenta BD Media.
- [x] **Font reali** confermati (Arvo · Red Hat Display · Merriweather) e scala tipografica applicata.
- [x] Accento usato con disciplina (CTA, link, hairline, icone, eyebrow); base neutra chiara + footer scuro `#272E22` (reale).
- [x] **Form contatto** con privacy checkbox obbligatoria, honeypot anti-spam e cookie banner/CMP con Consent Mode v2.
  ⚠ *Endpoint non verificato* → fallback `mailto:` + TODO 1.
- [x] 4 service card con le **icone originali**; galleria con **alt/title unici** (loop dei 6 testi bonificato, duplicato `22.jpg` rimosso); immagini **WebP lazy**.
- [x] SEO head compilata: title, description, canonical, `theme-color`, OG completo con immagine assoluta 1200×630, twitter card, favicon set, webmanifest, JSON-LD `ProfessionalService` + `Service` ×4 + `BreadcrumbList` + `ContactPage`, sitemap, robots.
- [ ] **WhatsApp** — volutamente NON attivato, in attesa di conferma (TODO 2).
- [x] Tracking conversioni (`generate_lead`, `click_to_call`) solo dopo consenso; `prefers-reduced-motion` rispettato.
- [ ] **Testimonial / FAQ** — non inseriti: contenuti da raccogliere dal cliente (TODO 6).

## Audit di origine

`promessa_audit/` conserva la sorgente dell'estrazione — HTML e CSS originali, gli asset scaricati, le foto **non compresse** e gli script usati (`sample-logo.mjs`, `compress.mjs`, `fetch-fonts.mjs`, `make-icons.mjs`). È in `.gitignore`: serve a riprodurre lo STEP 0, non va in produzione.

# DESIGN TOKENS — Promessa Wedding Planner

> Estratti il **2026-08-27** con `03_extract-tokens.sh` (STEP 0) da `https://www.promessawedding.it`.
> Ogni valore è marcato **REALE** (misurato dalla sorgente) oppure **FALLBACK** (scelta di progetto, da validare col cliente).
> Nessun colore inventato. Il magenta BD Media `#FF00CC` **non è usato**.

## Fonti dell'estrazione

| Fonte | Esito |
|---|---|
| `css/styles.css` (215 KB) | Start Bootstrap **Creative v7.0.6** + Bootstrap 5.1.3 + layer custom in coda |
| `index.html` | markup reale + config CMP **iubenda** con i colori di brand |
| `LOGO.png` (178×62 RGBA) | logo **monocromatico** `#f6f6f6` su trasparente → nessun accento campionabile dal logo |
| `1ICO`–`4ICO.png`, `ICONE-SOPRA.png` | icone servizi/mappa: colore pieno **`#cf9459` / `#ce9358`** |
| `sfondo1–4.png`, `futer.png` | fondi di sezione e footer: campionamento dominanti |

Il campionamento dei PNG è stato fatto con un decoder PNG scritto in Node (`promessa_audit/sample-logo.mjs`) perché `python3`/Pillow non sono disponibili su questa macchina — stesso risultato dello script originale.

## Palette

| Token | Valore | Stato | Prova |
|---|---|---|---|
| `--brand-primary` | `#CE9358` | **REALE** | `--bs-body-color: #CE9358`; `#mainNav { background-color: #ce9358 }`; `#mainNav.navbar-shrink`; bottone cookie `#CE9358`; config iubenda `backgroundColor` / `brandBackgroundColor: "#CE9358"`; icone servizi campionate `#cf9459` |
| `--brand-soft` | `#FFCB9C` | **REALE** | `#mainNav .nav-link.active { color: #FFCB9C }` (nel CSS del cliente è commentato `/* martina */`) |
| `--brand-deep` | `#90673E` | **DERIVATO** | L'accento reale con la luminosità portata al 70 %, stessa tinta. Serve **solo quando l'accento porta testo su fondo chiaro**: `#CE9358` su bianco dà 2,65:1, sotto il minimo AA di 4,5:1; questo dà 5,01:1. Su riempimenti, bordi e icone resta l'oro pieno. |
| `--bg` | `#FFFFFF` | **REALE** | `--bs-body-bg: #fff`; `sfondo2.png` / `sfondo4.png` dominante bianco |
| `--surface` | `#F8F2F1` | **REALE** | seconda dominante campionata da `sfondo4.png` (9 498 px) — off-white caldo |
| `--surface-alt` | `#E5E6E7` | **REALE** | `#cookiepopup { background-color: #e5e6e7 }` |
| `--text` | `#212529` | **REALE** | `--bs-gray-900`; `#mainNav.navbar-shrink .navbar-brand { color: #212529 }` |
| `--muted` | `#A8A8A8` | **REALE** | classe custom del cliente `.gr { color: #A8A8A8 }` |
| `--footer-bg` | `#272E22` | **REALE** | dominante di `futer.png` (1 484 023 px su 1 553 395) e di `1futer.png` — **verde-oliva scuro**, non nero |
| `--footer-deep` | `#070B02` | **REALE** | seconda dominante di `futer.png` (ombre della fascia) |
| `--footer-text` | `#FFFFFF` | **REALE** | footer reale: `.text-white` su email e telefono |

### Colori presenti nella sorgente ma esclusi

| Valore | Perché non lo uso |
|---|---|
| `#f4623a` (arancio) | È il `--bs-primary` **di default di Start Bootstrap Creative**, mai personalizzato dall'autore. Compare solo su `hr.divider`, l'overlay hover del portfolio e l'hover della nav — elementi che il cliente non ha toccato. Confligge con l'oro `#CE9358`, che è invece dichiarato ovunque il cliente ha messo mano (nav, cookie popup, iubenda, icone). **TODO cliente**: confermare che l'arancio non è voluto. |
| `#FF00CC` | Magenta BD Media, identità d'agenzia. Escluso dal brief. |

Uso dell'accento: **uno solo**, con disciplina — CTA, link, hairline, icone, eyebrow. Tinte derivate con `color-mix()` all'8/12/18 % per stati e fondi tenui.

## Tipografia

| Token | Valore | Stato | Prova |
|---|---|---|---|
| `--font-display` | **Arvo** (slab serif), 700 | **REALE (dichiarato)** | `.myfont1 { font-family: 'Arvo', serif }` — classe applicata a H1 hero, H2 "PER TE", H1 del raccordo e H2 "RACCONTAMI" |
| `--font-ui` | **Red Hat Display**, 500/700 | **REALE (dichiarato)** | `.myfont2 { font-family: 'Red Hat Display', sans-serif }` — classe applicata ai 4 titoli servizio |
| `--font-body` | **Merriweather**, 300/400/700 + corsivi | **REALE (caricato)** | `--bs-body-font-family: Merriweather, …` + `<link>` Google Fonts `Merriweather:400,300,300italic,400italic,700,700italic` |
| `--font-sans` | **Merriweather Sans**, 400/700 | **REALE (caricato)** | `--bs-font-sans-serif`; usato su `h1`–`h6`, `.nav-link`, `.project-category` |

⚠ **Bug del sito attuale**: `Arvo` e `Red Hat Display` sono **dichiarati nel CSS ma mai caricati** — i `<link>` Google Fonts della home portano solo `Balsamiq Sans`, `Pacifico`, `Merriweather Sans` e `Merriweather`. Oggi quei titoli cadono quindi sul serif/sans di sistema. Nella rigenerazione li **carico davvero**: l'intenzione tipografica dell'autore viene rispettata per la prima volta.

`Balsamiq Sans` e `Pacifico` risultano caricati ma **non usati** in nessuna regola CSS né classe del markup → non li porto nel rebuild (peso inutile).

### Scala tipografica applicata

| Ruolo | Valore | Stato |
|---|---|---|
| h1 hero | `clamp(2.25rem, 6.5vw, 3.5rem)` | **REALE** al capo alto: `header.masthead h1 { font-size: 3rem }` @≥992 e `3.5rem` @≥1200 |
| h2 sezione | `clamp(1.75rem, 4.5vw, 2.5rem)` | **REALE**: `h1 { 2.5rem }` @≥1200, `h2 { 2rem }` @≥1200 |
| h3 / titolo card | `clamp(1.15rem, 2vw, 1.5rem)` | **REALE**: le card servizio usano `.h4` → `1.5rem` @≥1200 |
| body | `clamp(0.95rem, 1.2vw, 1.0625rem)` | **REALE** al capo basso: `--bs-body-font-size: 1rem`, `line-height: 1.5` |
| eyebrow / tag | `0.6875rem` uppercase `0.14em` | **FALLBACK** (reference) — vicino al reale `.project-category { 0.85rem; uppercase; 600 }` |
| didascalia corsiva | `0.9375rem` italic | **FALLBACK** (reference); il corsivo Merriweather è però realmente caricato sul sito |
| CTA / label | `0.85rem` uppercase 700 | **REALE**: `.btn-xl { font-size: 0.85rem; font-weight: 700; text-transform: uppercase }` |

## Forme, spaziature, motion

| Token | Valore | Stato | Prova |
|---|---|---|---|
| `--radius-pill` | `10rem` | **REALE** | `.btn-xl { border-radius: 10rem }` |
| `--radius-md` | `6px` | **REALE** | `#cookiepopup { border-radius: 6px }` |
| `--radius-sm` | `5px` | **REALE** | `#cookiepopup button { border-radius: 5px }` |
| padding CTA | `1.25rem 2.25rem` | **REALE** | `.btn-xl` |
| offset ancore | `4.5rem` (72 px) | **REALE** | `html { scroll-padding-top: calc(4.5rem - 1px) }` |
| `--dur-fast` | `200ms ease` | **REALE** | `#mainNav { transition: background-color 0.2s ease }` |
| `--dur-mid` | `250ms ease` | **REALE** | `.portfolio-box-caption { transition: opacity 0.25s ease }` |
| hover tile | `scale(1.03)` | **FALLBACK** (reference) | il reale è `.scala :hover { transform: scale(1.1); transition: 1s }` — 1 s è troppo lento e 1.1 troppo marcato per una griglia fitta: conservato lo *spirito* (scale-up on hover), calibrato |
| reveal on-scroll | `opacity` + `translateY(24→0)`, `700ms cubic-bezier(0.77,0,0.175,1)`, once | **FALLBACK** (reference) | assente sul sito attuale |
| `max-width` contenuto | `1440px` | **FALLBACK** (brief) | il reale è il `container` Bootstrap (1320 px @xxl); il portfolio reale però arriva a `1920px` → galleria mantenuta full-bleed |
| breakpoint | `640 / 900 / 1024` | **FALLBACK** (brief) | i reali sono quelli di Bootstrap 5: `576 / 768 / 992 / 1200 / 1400` |

## Media reali recuperati

Tutti in `promessa_audit/media/`, copiati nel progetto sotto `src/assets/` e `public/`.

- `LOGO.png` 178×62 — logo **bianco** su trasparente: richiede fondo scuro o accento sotto
- `1ICO`–`4ICO.png` 64×57 — le 4 icone servizio originali, monocromatiche `#cf9459`
- `ICONE-SOPRA.png` (pin mappa), `1ICONE-SOPRA.png` (freccia scroll dell'hero)
- `bg-masthead.jpg` 1,7 MB — foto hero
- 23 scatti portfolio da `assets/img/portfolio/fullsize/` (`22.jpg` e `22-min.jpg` erano lo stesso soggetto duplicato: tenuto **uno solo**)
- `Senza-titolo-2.png` — favicon attuale

## TODO cliente (per chiudere al 100 % il "solo dati reali")

1. **`#f4623a`** — confermare che l'arancio del template non fa parte del brand (qui è escluso).
2. **Arvo / Red Hat Display** — confermare che sono i font voluti (oggi non si vedono per via del `<link>` mancante); in alternativa indicare i font del manuale d'identità.
3. **`--surface #F8F2F1`** e **`--footer-bg #272E22`** arrivano dal campionamento di immagini di sfondo, non da valori CSS: se esiste un manuale colore, allinearli.
4. Le sezioni reali usano **immagini di sfondo** (`sfondo1–4.png`, `futer.png`) al posto di colori pieni: nel rebuild sono ricostruite come colori/gradienti per performance. Confermare che va bene.

---

## Struttura del sito rigenerato

Il sito attuale è una **one-page ad ancore**. Su richiesta il rebuild adotta la struttura prevista dal reference al § *Sotto-pagine proposte*: una **landing introduttiva** più una pagina di dettaglio per ogni voce della navbar.

| Rotta | Ruolo | Copy |
|---|---|---|
| `/` | landing: hero, anteprima Chi siamo, 4 servizi, 2 righe di portfolio (8 scatti), raccordo, contatti in sintesi | reale + `[PROPOSTO]` marcato |
| `/chi-siamo` | testo reale **integrale** su Marina | reale |
| `/per-te` | i 4 verticali reali, un blocco ciascuno, icona originale + foto reale | titoli reali, kicker `[PROPOSTO]` |
| `/portfolio` | tutti i 23 scatti + lightbox | alt riscritti, unici |
| `/contatti` | form, contatti diretti, mappa on-demand | reale |
| `/privacy` | bozza informativa | `TODO` da validare |

Le ancore `#about · #services · #portfolio · #contact` del sito attuale restano **coperte dai rispettivi percorsi** (`/chi-siamo`, `/per-te`, `/portfolio`, `/contatti`): se il dominio riceve traffico su quelle ancore, valutare con il cliente dei redirect.

---

## Contrasto (WCAG 2.1, livello AA = 4,5:1 per il testo normale)

Il difetto più serio del sito attuale era nella palette stessa: `--bs-body-color: #CE9358` metteva **tutto il testo corrente in oro su bianco**, a 2,65:1. L'oro resta il colore del brand, ma smette di essere il colore con cui si legge.

| Combinazione | Rapporto | Esito |
|---|---:|---|
| Oro `#CE9358` su bianco — **era il testo corrente** | 2,65 : 1 | ❌ sotto AA |
| Bianco su oro `#CE9358` — **erano i pulsanti** | 2,65 : 1 | ❌ sotto AA |
| Ink `#212529` su bianco — testo di oggi | 15,43 : 1 | ✅ AAA |
| Ink `#212529` su oro `#CE9358` — CTA di oggi | 5,83 : 1 | ✅ AA |
| Oro profondo `#90673E` su bianco — occhielli, link | 5,01 : 1 | ✅ AA |
| Oro profondo `#90673E` su surface `#F8F2F1` | 4,52 : 1 | ✅ AA |
| Bianco su oro profondo `#90673E` — CTA in hover | 5,01 : 1 | ✅ AA |
| Bianco su footer `#272E22` | 14,00 : 1 | ✅ AAA |
| Grigio `.gr` `#A8A8A8` su footer `#272E22` | 5,89 : 1 | ✅ AA |
| `#FFCB9C` su footer `#272E22` | 9,52 : 1 | ✅ AAA |

Sul pulsante il **fondo resta l'oro reale**: cambia solo il colore della scritta. È la stessa scelta che l'autore aveva già fatto nel suo CSS — `#mainNav.navbar-shrink .navbar-brand { color: #212529 }`, testo scuro sulla barra dorata. Tutte le combinazioni di testo del sito rigenerato superano AA.

/**
 * Dati di contatto e identità — TUTTI REALI, presi da content/copy-reale.md
 * e verificati sul markup di promessawedding.it (fetch 27/08/2026).
 * NON aggiungere qui nulla che non sia confermato dal cliente.
 */
export const site = {
  name: 'Promessa Wedding Planner',
  brandLong: 'Promessa for your wedding',
  owner: 'Marina',
  ownerFull: 'Marina Gigante',
  domain: 'https://www.promessawedding.it',

  email: 'marinaweddingevent@gmail.com',
  phoneDisplay: '+39 351 1849489',
  phoneE164: '+393511849489',
  vat: '02349440681',

  address: {
    street: 'Via Lazio 12',
    postalCode: '65121',
    city: 'Pescara',
    province: 'PE',
    country: 'IT',
    // coordinate prese dal link Google Maps reale presente nel footer del sito
    lat: 42.4657249,
    lng: 14.2164476,
  },
  mapsUrl:
    'https://www.google.it/maps/place/Via+Lazio,+12,+65121+Pescara+PE/@42.4657249,14.2142589,17z/data=!3m1!4b1!4m5!3m4!1s0x1331a642098b2eb3:0x902611770b1cffbd!8m2!3d42.4657249!4d14.2164476',

  social: {
    instagram: 'https://www.instagram.com/promessaweddingplanner/',
    facebook: 'https://www.facebook.com/promessaweddingplanner',
    // profilo personale della titolare, non pagina aziendale
    linkedin: 'https://www.linkedin.com/in/marina-gigante-620768254/',
  },

  /**
   * TODO CLIENTE — WhatsApp NON attivato.
   * Non è confermato che +39 351 1849489 sia anche un numero WhatsApp.
   * Per attivarlo: portare `whatsappEnabled` a true dopo conferma scritta.
   * Il link sarebbe https://wa.me/393511849489
   */
  whatsappEnabled: false,

  /**
   * TODO CLIENTE — endpoint del form.
   * Il sito attuale punta a `contact.php` (leftover del template Start Bootstrap,
   * destinazione dei lead mai verificata). Finché non arriva un endpoint reale
   * il form usa un fallback `mailto:` verso l'indirizzo reale della titolare,
   * così nessun lead va perso.
   */
  formEndpoint: '' as string,

  /** TODO CLIENTE — ID di misurazione, da fornire */
  ga4Id: '{{GA4_MEASUREMENT_ID}}',
  metaPixelId: '{{META_PIXEL_ID}}',
} as const;

/**
 * Navigazione: le 4 voci REALI del sito attuale.
 *
 * Le prime tre portano alla rispettiva pagina di dettaglio. "Contatti" invece
 * resta un'ancora e porta in fondo alla landing: la pagina /contatti col form
 * è raggiunta dalla sola CTA "Raccontaci il tuo matrimonio", così le due cose
 * non fanno più il medesimo salto.
 *
 * `anchor` è l'ancora da usare quando si è già sulla landing (scroll morbido
 * con Lenis, senza ricaricare la pagina).
 */
export const nav = [
  { label: 'Chi siamo', href: '/chi-siamo' },
  { label: 'Per te', href: '/per-te' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Contatti', href: '/#contact', anchor: '#contact' },
] as const;

import type { ImageMetadata } from 'astro';

/**
 * GALLERIA — le 23 foto reali di promessawedding.it
 * (assets/img/portfolio/fullsize/1-min.jpg … 23-min.jpg).
 *
 * BONIFICA ALT TEXT: sul sito attuale 24 slot condividono 6 title ripetuti in
 * loop ("Wedding planner Abruzzo", "Wedding planner look", …) e lo stesso
 * soggetto (22) compare due volte, con e senza suffisso `-min`. Qui ogni scatto
 * ha un alt UNICO e descrittivo, scritto guardando la foto: nessun claim, nessun
 * nome di location o di coppia inventato — solo ciò che è visibile.
 * Il duplicato di `22` è stato rimosso: 23 scatti, 23 alt.
 */
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/portfolio/*.jpg', {
  eager: true,
});

type Shot = {
  /** numero del file originale sul sito attuale */
  id: number;
  alt: string;
  /** didascalia corsiva mostrata in overlay e nel lightbox */
  caption: string;
};

const shots: Shot[] = [
  {
    id: 1,
    alt: 'Gazebo bianco con tendaggi e lanterne su pedana in legno affacciata sul mare, con divano e tavolini per la cerimonia',
    caption: 'Cerimonia sulla spiaggia',
  },
  {
    id: 2,
    alt: 'Parete di cappelli di paglia con nastro nero, allestita come angolo di benvenuto per gli ospiti in riva al mare',
    caption: 'Angolo cappelli per gli ospiti',
  },
  {
    id: 3,
    alt: 'Altare sul pontile con drappo fucsia e fiori, sedie chiavarine bianche rivolte verso il mare',
    caption: 'Rito civile sul pontile',
  },
  {
    id: 4,
    alt: 'Centrotavola basso di fiori rosa e lilla con foglie di eucalipto, tra calici di cristallo e segnaposto bianchi',
    caption: 'Dettaglio del centrotavola',
  },
  {
    id: 5,
    alt: 'La wedding planner sistema una struttura sospesa di verde sopra la tavola imperiale, in sala addobbata con luci calde',
    caption: 'Ultimi ritocchi prima del ricevimento',
  },
  {
    id: 6,
    alt: 'Torta nuziale a tre piani bianca e lilla con fiocco, davanti a una cascata di luci e a un secchiello per lo spumante',
    caption: 'Taglio della torta',
  },
  {
    id: 7,
    alt: 'Sassofonista in smoking suona durante il ricevimento serale, con il resto della band sullo sfondo',
    caption: 'Musica dal vivo durante la sera',
  },
  {
    id: 8,
    alt: 'Banco sigari e bomboniere in scatole di legno illuminato dalle luci calde del giardino',
    caption: 'Angolo sigari fra gli ospiti',
  },
  {
    id: 9,
    alt: 'Mise en place vista dall’alto con tovagliolo blu annodato, limoni e verde fresco su tavolo bianco',
    caption: 'Mise en place mediterranea',
  },
  {
    id: 10,
    alt: 'Tavolo lungo apparecchiato in bianco e blu con composizioni di fiori gialli di campo e ciotole di limoni',
    caption: 'Tavola di fiori gialli e limoni',
  },
  {
    id: 11,
    alt: 'Piatto in porcellana con tovagliolo blu chiuso da un anello d’argento, accanto a bicchieri in vetro martellato',
    caption: 'Il segnaposto, da vicino',
  },
  {
    id: 12,
    alt: 'Gli sposi si tengono per mano sul ponte di un veliero d’epoca ormeggiato nel porto turistico',
    caption: 'Nozze a bordo di un veliero',
  },
  {
    id: 13,
    alt: 'Sposi sorridenti dietro la tavola allestita sul ponte della barca, fra fiori gialli e limoni',
    caption: 'Brindisi sul ponte',
  },
  {
    id: 14,
    alt: 'Sposi abbracciati mentre un sassofonista suona alle loro spalle, sul ponte illuminato dal sole',
    caption: 'Il primo abbraccio da sposi',
  },
  {
    id: 15,
    alt: 'Abito da sposa appeso nella cabina in legno del veliero, accanto ai cuscini blu e al bouquet giallo',
    caption: 'L’abito, prima della cerimonia',
  },
  {
    id: 16,
    alt: 'Dettaglio del corpetto ricamato in pizzo e perline dell’abito da sposa appeso alla gruccia',
    caption: 'Il ricamo del corpetto',
  },
  {
    id: 17,
    alt: 'Invitata in controluce apre le braccia verso il sole sul ponte della barca, dietro la tavola allestita',
    caption: 'Controluce a bordo',
  },
  {
    id: 18,
    alt: 'Gli sposi si tengono per mano davanti al sassofonista, sul ponte di prua sotto le vele ammainate',
    caption: 'La promessa, sotto le vele',
  },
  {
    id: 19,
    alt: 'Sassofonista in abito grigio suona accanto al timone in legno del veliero',
    caption: 'Sax accanto al timone',
  },
  {
    id: 20,
    alt: 'Gli sposi si guardano mentre il sassofonista suona in primo piano, a bordo della barca ormeggiata',
    caption: 'Lo sguardo, in musica',
  },
  {
    id: 21,
    alt: 'Gli sposi in piedi sul ponte fra due scafi ormeggiati, con il velo mosso dal vento controluce',
    caption: 'Il velo, nel porto',
  },
  {
    id: 22,
    alt: 'Sposi abbracciati contro il parapetto della barca, con il porto turistico sfocato alle spalle',
    caption: 'Ritratto al tramonto',
  },
  {
    id: 23,
    alt: 'Sposi abbracciati sul ponte del veliero con lo strascico disteso e la costa sullo sfondo',
    caption: 'Lo strascico sul ponte',
  },
];

export type GalleryItem = Shot & { src: ImageMetadata };

export const gallery: GalleryItem[] = shots.map((shot) => {
  const mod = files[`../assets/portfolio/${shot.id}.jpg`];
  if (!mod) throw new Error(`Foto portfolio mancante: ${shot.id}.jpg`);
  return { ...shot, src: mod.default };
});

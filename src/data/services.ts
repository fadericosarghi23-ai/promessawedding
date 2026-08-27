import type { ImageMetadata } from 'astro';
import ico1 from '../assets/1ICO.png';
import ico2 from '../assets/2ICO.png';
import ico3 from '../assets/3ICO.png';
import ico4 from '../assets/4ICO.png';

/**
 * I 4 verticali REALI ("Per te" sul sito attuale), con le icone ORIGINALI
 * 1ICO–4ICO.png scaricate da promessawedding.it (64×57, monocromatiche #cf9459).
 *
 * TODO CLIENTE: sul sito attuale le card sono solo icona + titolo, senza
 * descrizione. Il campo `kicker` è [PROPOSTO] e volutamente generico: va
 * riscritto o rimosso dopo validazione. Nessun claim, numero o promessa aggiunta.
 */
export type Service = {
  title: string;
  /** [PROPOSTO] — da far validare */
  kicker: string;
  icon: ImageMetadata;
  /** usato in JSON-LD Service */
  schemaType: string;
};

export const services: Service[] = [
  {
    title: 'Organizzazione matrimonio',
    kicker: 'Dalla prima idea al giorno della promessa.',
    icon: ico1,
    schemaType: 'Organizzazione matrimonio',
  },
  {
    title: 'Organizzazione eventi',
    kicker: 'Anniversari, cerimonie e feste private.',
    icon: ico2,
    schemaType: 'Organizzazione eventi',
  },
  {
    title: 'Location',
    kicker: 'Ricerca e sopralluoghi degli spazi giusti.',
    icon: ico3,
    schemaType: 'Ricerca location',
  },
  {
    title: 'Servizi fotografici',
    kicker: 'Il racconto per immagini della giornata.',
    icon: ico4,
    schemaType: 'Servizi fotografici',
  },
];

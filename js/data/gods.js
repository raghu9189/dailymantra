/**
 * gods.js – God Category Definitions
 * =====================================
 * Each god entry groups mantras by `theme` field in mantras.js.
 * To add a new god category, add an entry here AND set `theme` on
 * the matching mantras in mantras.js.
 *
 * mantraCount is computed at runtime from MANTRAS array.
 */

import { MANTRAS } from './mantras.js';

export const GODS = [
  {
    id:     'shiva',
    name:   'Lord Shiva',
    nameTE: 'శివుడు',
    icon:   '🔱',
    image:  'assets/images/shiva.png',
    desc:   'The Destroyer & Transformer',
    descTE: 'సంహారకుడు & పరివర్తకుడు',
  },
  {
    id:     'rama',
    name:   'Lord Rama',
    nameTE: 'శ్రీరాముడు',
    icon:   '🏹',
    image:  'assets/images/rama.png',
    desc:   'The Divine King & Dharma Avatar',
    descTE: 'దైవ రాజు & ధర్మావతారుడు',
  },
  {
    id:     'vishnu',
    name:   'Lord Vishnu / Krishna',
    nameTE: 'విష్ణువు / కృష్ణుడు',
    icon:   '🪷',
    image:  'assets/images/krishna.png',
    desc:   'The Preserver & Supreme Being',
    descTE: 'పాలకుడు & పరమాత్మ',
  },
  {
    id:     'ganesha',
    name:   'Lord Ganesha',
    nameTE: 'గణపతి',
    icon:   '🐘',
    image:  'assets/images/ganesha.png',
    desc:   'The Remover of Obstacles',
    descTE: 'విఘ్ననివారకుడు',
  },
  {
    id:     'hanuman',
    name:   'Lord Hanuman',
    nameTE: 'హనుమంతుడు',
    icon:   '🌟',
    image:  'assets/images/hanuman.png',
    desc:   'The Divine Devotee & Strength',
    descTE: 'దివ్య భక్తుడు & శక్తిమంతుడు',
  },
  {
    id:     'gayatri',
    name:   'Goddess Gayatri',
    nameTE: 'గాయత్రీ దేవి',
    icon:   '🌞',
    image:  'assets/images/gayatri.png',
    desc:   'Mother of the Vedas, Goddess of Wisdom',
    descTE: 'వేదమాత, జ్ఞానదేవత',
  },

  {
    id:     'saraswati',
    name:   'Goddess Saraswati',
    nameTE: 'సరస్వతీ దేవి',
    icon:   '🦢',
    image:  'assets/images/saraswati.png',
    desc:   'Goddess of Knowledge & Arts',
    descTE: 'చదువుల తల్లి, విద్యాదేవత',
  },
  {
    id:     'lakshmi',
    name:   'Goddess Lakshmi',
    nameTE: 'మహాలక్ష్మి',
    icon:   '🌸',
    image:  'assets/images/lakshmi.png',
    desc:   'Goddess of Wealth & Prosperity',
    descTE: 'సిరి సంపదల తల్లి',
  },
  // ─── Add new God categories below ───
];

/** Returns the mantras belonging to a given god id */
export function getMantrasForGod(godId) {
  return MANTRAS.filter(m => m.theme === godId);
}

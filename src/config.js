
export const WHATSAPP_NUMBER = '+918086542622';
export const CALL_NUMBER = '+918086542622';

export const waLink = (text, number = WHATSAPP_NUMBER) =>
  `https://wa.me/${String(number).replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;

export const INVITE = {
  groom: 'Habeeb Rahman',
  bride: 'Fathima Binsiya T',
  dateNumeric: '21 December 2026',
  weekday: 'Monday',
  arabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
  kicker: 'The Wedding Celebration',
  venue: 'Pullet Convention Center',
  nikkahTime: '10:00 AM',
  celebrationTime: '11:00 AM – 03:00 PM',
  events: [
    {
      number: '01',
      title: 'The Nikkah',
      date: 'Monday, 21 December 2026',
      time: '10:00 AM',
      venue: 'Vkpadi Juma Masjid',
    },
    {
      number: '02',
      title: 'Wedding Celebration',
      date: 'Monday, 21 December 2026',
      time: '11:00 AM – 03:00 PM',
      venue: 'Pullet Convention Center',
    },
  ],
  families: [
    {
      name: 'Habeeb Rahman',
      relation: 'Son of',
      parents: 'Mr. Ahamed Kutty & Mrs. Asya',
      home: '',
    },
    {
      name: 'Fathima Binsiya T',
      relation: 'Daughter of',
      parents: 'Mr. Haneefa thari & Mrs. Thahira V',
      home: '',
    },
  ],
  verse:
    'With the blessings of Allah, we invite you to celebrate this beautiful beginning.',
};

export const PHOTOS = [
  {
    src: '/couple.jpeg',
    alt: 'Habeeb Rahman and Fathima Binsiya T wedding photograph',
    pos: '50% 25%',
    zoom: 1,
  },
];

export type SuggestedBook = {
  title: string;
  author: string;
  goodreads: string;
  suggestor: string;
  selected?: boolean;
};

export type SuggestedBooksByDate = {
  date: string;
  index: string;
  books: SuggestedBook[];
};

export const SuggestedBooks: SuggestedBooksByDate[] = [
  {
    date: '1/2/2027',
    index: '205',
    books: [
      {
        title: 'Exordia',
        author: 'Seth Dickinson',
        goodreads: 'https://www.goodreads.com/book/show/65213781-exordia',
        suggestor: 'Cilicia',
      },
      {
        title: 'The Last Astronaut',
        author: 'David Wellington',
        suggestor: 'Vasilina',
        goodreads:
          'https://www.goodreads.com/book/show/40881567-the-last-astronaut',
      },
      {
        title: 'Borne',
        author: 'Jeff Vandermeer',
        suggestor: 'Julian',
        goodreads: 'https://www.goodreads.com/book/show/31451186-borne',
      },
      {
        title: 'The Sirens of Titan',
        author: 'Kurt Vonnegut Jr.',
        suggestor: 'Haley',
        goodreads:
          'https://www.goodreads.com/book/show/4982.The_Sirens_of_Titan',
      },
      {
        title: 'The Calculating Stars',
        author: 'Mary Robinette Kowal',
        suggestor: 'Conor',
        goodreads:
          'https://www.goodreads.com/book/show/33080122-the-calculating-stars',
      },
    ],
  },
  {
    date: '12/5/2026',
    index: '204',
    books: [
      {
        title: 'The Ten Thousand Doors of January',
        author: 'Alix E. Harrow',
        suggestor: 'Kevin',
        goodreads:
          'https://www.goodreads.com/book/show/43521657-the-ten-thousand-doors-of-january',
        selected: true,
      },
      {
        title: 'Labyrinth',
        author: 'Kate Mosse',
        suggestor: 'Sam',
        goodreads: 'https://www.goodreads.com/book/show/14975.Labyrinth',
      },
      {
        title: 'Throne of Glass',
        author: 'Sarah J. Maas',
        suggestor: 'Noah',
        goodreads:
          'https://www.goodreads.com/book/show/76703559-throne-of-glass',
      },
      {
        title: 'Going Postal',
        author: 'Terry Pratchett',
        suggestor: 'Conor',
        goodreads: 'https://www.goodreads.com/author/show/1654.Terry_Pratchett',
      },
    ],
  },
  {
    index: '203',
    date: '11/7/2026',
    books: [
      {
        title: 'Deep storm',
        author: 'Lincoln Child',
        suggestor: 'Noah',
        goodreads: 'https://www.goodreads.com/book/show/39026.Deep_Storm',
      },

      {
        title: 'Deep sky',
        author: 'Yume Kitasei',
        suggestor: 'Vasilina',
        goodreads: 'https://www.goodreads.com/book/show/61884842-the-deep-sky',
      },

      {
        title: 'Anathem',
        author: 'Neal Stephenson',
        suggestor: 'Sharmin',
        goodreads: 'https://www.goodreads.com/book/show/2845024-anathem',
      },

      {
        title: 'Calahan Chronicles',
        author: 'Spider Robinson',
        suggestor: 'Conor',
        goodreads:
          'https://www.goodreads.com/book/show/34270.The_Callahan_Chronicals',
        selected: true,
      },
    ],
  },
  {
    index: '202',
    date: '10/3/2026',
    books: [
      {
        title: 'Nevernight',
        author: 'Jay Kristoff',
        suggestor: 'Vasilina',
        goodreads: 'https://www.goodreads.com/book/show/26114463-nevernight',
      },
      {
        title: 'The Poet Empress',
        author: 'Shen Tao',
        suggestor: 'Liz',
        goodreads:
          'https://www.goodreads.com/book/show/231127166-the-poet-empress',
      },
      {
        title: 'Fairy Tale',
        author: 'Stephen King',
        suggestor: 'Sharmin',
        goodreads: 'https://www.goodreads.com/book/show/60177373-fairy-tale',
      },
      {
        title: 'The Traitor Baru Cormorant',
        author: 'Seth Dickinson',
        suggestor: 'Shreya',
        goodreads:
          'https://www.goodreads.com/book/show/23444482-the-traitor-baru-cormorant',
        selected: true,
      },
    ],
  },
  {
    index: '201',
    date: '9/5/2026',
    books: [
      {
        title: 'A Scanner Darkly',
        author: 'Philip K. Dick',
        suggestor: 'Sudha',
        goodreads: 'https://www.goodreads.com/book/show/14817.A_Scanner_Darkly',
        selected: true,
      },
      {
        title: 'Borne',
        author: 'Jeff Vandermeer',
        suggestor: 'Julian',
        goodreads: 'https://www.goodreads.com/book/show/31451186-borne',
      },
      {
        title: 'Solaris',
        author: 'Stanisław Lem',
        suggestor: 'John',
        goodreads: 'https://www.goodreads.com/book/show/95558.Solaris',
      },
      {
        title: 'To Say Nothing of the Dog',
        author: 'Connie Willis',
        suggestor: 'Shreya',
        goodreads:
          'https://www.goodreads.com/book/show/77773.To_Say_Nothing_of_the_Dog',
      },
    ],
  },
  {
    index: '200',
    date: '8/1/2026',
    books: [
      {
        title: 'The Stress of Her Regard',
        author: 'Tim Powers',
        suggestor: 'Vasilina',
        goodreads:
          'https://www.goodreads.com/book/show/417656.The_Stress_of_Her_Regard',
      },

      {
        title: 'The Never Ending Story',
        author: 'Michael Ende',
        suggestor: 'Kevin',
        goodreads:
          'https://www.goodreads.com/book/show/27712.The_Neverending_Story',
      },

      {
        title: 'Hemlock & Silver',
        author: 'T. Kingfisher',
        suggestor: 'Julian',
        goodreads:
          'https://www.goodreads.com/book/show/217388302-hemlock-silver',
        selected: true,
      },

      {
        title: 'The Justice of Kings',
        author: 'Richard Swan',
        suggestor: 'Sam',
        goodreads:
          'https://www.goodreads.com/book/show/58293284-the-justice-of-kings',
      },
    ],
  },
  {
    index: '199',
    date: '7/11/2026',
    books: [
      {
        title: 'The Stress of Her Regard',
        author: 'Tim Powers',
        suggestor: 'Vasilina',
        goodreads:
          'https://www.goodreads.com/book/show/417656.The_Stress_of_Her_Regard',
      },
      {
        title: 'The Never Ending Story',
        author: 'Michael Ende',
        suggestor: 'Kevin',
        goodreads:
          'https://www.goodreads.com/book/show/27712.The_Neverending_Story',
      },
      {
        title: 'Hemlock & Silver',
        author: 'T. Kingfisher',
        suggestor: 'Julian',
        goodreads:
          'https://www.goodreads.com/book/show/217388302-hemlock-silver',
      },
      {
        title: 'The Justice of Kings',
        author: 'Richard Swan',
        suggestor: 'Sam',
        goodreads:
          'https://www.goodreads.com/book/show/58293284-the-justice-of-kings',
      },
    ],
  },
  {
    index: '197',
    date: '6/6/2026',
    books: [],
  },
  {
    index: '195',
    date: '5/2/2026',
    books: [
      {
        title: 'Of Blood and Fire',
        author: 'Ryan Cahill',
        suggestor: 'Sam',
        goodreads:
          'https://www.goodreads.com/book/show/56750401-of-blood-and-fire',
        selected: true,
      },
      {
        title: 'The Chosen and The Beautiful',
        author: 'Nghi Vo',
        suggestor: 'Vasilina',
        goodreads:
          'https://www.goodreads.com/book/show/55169019-the-chosen-and-the-beautiful',
      },
      {
        title: 'The Incandescent',
        author: 'Emily Tsh',
        suggestor: 'Julian',
        goodreads:
          'https://www.goodreads.com/book/show/217387935-the-incandescent',
      },
      {
        title: 'Heartless',
        author: 'Marissa Meyer',
        suggestor: 'Cilicia',
        goodreads: 'https://www.goodreads.com/book/show/18584855-heartless',
      },
    ],
  },
  {
    index: '194',
    date: '4/4/2026',
    books: [
      {
        title: 'Cryptonomicon',
        author: 'Neal Stephenson',
        suggestor: 'Sharmin',
        goodreads: 'https://www.goodreads.com/book/show/816.Cryptonomicon',
      },
      {
        title: 'A Deepness in the Sky',
        author: 'Vernor Vinge',
        suggestor: 'Conor',
        goodreads:
          'https://www.goodreads.com/book/show/226004.A_Deepness_in_the_Sky',
      },
      {
        title: 'Murderbot( first 4 novellas)',
        author: 'Martha Wells',
        suggestor: 'Noah',
        goodreads:
          'https://www.goodreads.com/book/show/53427947-the-murderbot-diaries-1-4',
        selected: true,
      },
      {
        title: 'Twenty Thousand Leagues Under the Sea',
        author: 'Jules Verne',
        suggestor: 'Paul',
        goodreads:
          'https://www.goodreads.com/book/show/33507.Twenty_Thousand_Leagues_Under_the_Sea',
      },
    ],
  },
  {
    index: '193',
    date: '3/7/2026',
    books: [
      {
        title: 'Illborn',
        author: 'Daniel T Jackson',
        suggestor: 'Sam',
        goodreads: 'https://www.goodreads.com/book/show/57480478-illborn',
      },
      {
        title: 'The City in Glass',
        author: 'Nghi Vo',
        suggestor: 'Liz',
        goodreads:
          'https://www.goodreads.com/book/show/209439468-the-city-in-glass',
      },
      {
        title: 'The Raven Scholar',
        author: 'Antonia Hodgson',
        suggestor: 'Amanda',
        goodreads:
          'https://www.goodreads.com/book/show/212174157-the-raven-scholar',
        selected: true,
      },
      {
        title: 'All the Murmuring Bones',
        author: 'A.G. Slatter, Angela Slatter',
        suggestor: 'Vasilina',
        goodreads:
          'https://www.goodreads.com/book/show/55302933-all-the-murmuring-bones',
      },
    ],
  },
  {
    index: '192',
    date: '2/7/2026',
    books: [
      {
        title: 'Murderbot (First 3 novellas)',
        author: 'Martha Wells',
        suggestor: 'Noah',
        goodreads:
          'https://www.goodreads.com/book/show/53427947-the-murderbot-diaries-1-4',
      },
      {
        title: 'Doomsday Book',
        author: 'Connie Willis',
        suggestor: 'Shreya',
        goodreads: 'https://www.goodreads.com/book/show/24983.Doomsday_Book',
        selected: true,
      },
      {
        title: 'There is No Antimemetics Division',
        author: 'qntm',
        suggestor: 'Drew',
        goodreads:
          'https://www.goodreads.com/book/show/54870256-there-is-no-antimemetics-division',
      },
      {
        title: 'Dissolution',
        author: 'Nicholas Binge',
        suggestor: 'Paul',
        goodreads: 'https://www.goodreads.com/book/show/215362027-dissolution',
      },
    ],
  },
  {
    index: '190',
    date: '1/3/2026',
    books: [
      {
        title: 'Ship of Magic',
        author: 'Robin Hobbs',
        suggestor: 'Vasilina',
        goodreads: 'https://www.goodreads.com/book/show/45100.Ship_of_Magic',
        selected: true,
      },
      {
        title: 'The Devils',
        author: 'Joe Abercrombie',
        suggestor: 'Julian',
        goodreads: 'https://www.goodreads.com/book/show/233800039-the-devils',
      },
      {
        title: 'The Never Ending Story',
        author: 'Micharl Ende',
        suggestor: 'Kevin',
        goodreads:
          'https://www.goodreads.com/book/show/27712.The_Neverending_Story',
      },
      {
        title: 'Teller of Small Fontune',
        author: 'Julie Leong',
        suggestor: 'Liz',
        goodreads:
          'https://www.goodreads.com/book/show/27712.The_Neverending_Story',
      },
    ],
  },
  {
    index: '189',
    date: '12/6/2025',
    books: [
      {
        title: "Old Man's War",
        author: 'John Scalzi',
        suggestor: '',
        goodreads: 'https://www.goodreads.com/book/show/36510196-old-man-s-war',
        selected: true,
      },
      {
        title: 'Door of Sleep',
        author: 'Tim Pratt',
        suggestor: '',
        goodreads:
          'https://www.goodreads.com/book/show/54616389-doors-of-sleep',
      },
      {
        title: 'Stardance',
        author: 'Spider Robinson',
        suggestor: '',
        goodreads: 'https://www.goodreads.com/book/show/1504729.Stardance',
      },
      {
        title: 'Murderbot',
        author: 'Martha Wells',
        suggestor: 'Noah',
        goodreads:
          'https://www.goodreads.com/book/show/53427947-the-murderbot-diaries-1-4',
      },
    ],
  },
  {
    index: '188',
    date: '11/1/2025',
    books: [
      {
        title: 'Roadmarks',
        author: 'Roger Zelazny',
        suggestor: 'Vasilina',
        goodreads: 'https://www.goodreads.com/book/show/939645.Roadmarks',
      },
      {
        title: 'Blood Over Bright Haven',
        author: 'M. L. Wang',
        suggestor: 'Liz',
        goodreads:
          'https://www.goodreads.com/book/show/208430658-blood-over-bright-haven',
        selected: true,
      },
      {
        title: 'The Incandescent',
        author: 'Emily Tesh',
        suggestor: 'Julian',
        goodreads:
          'https://www.goodreads.com/book/show/217387935-the-incandescent',
      },
      {
        title: 'Quantum of Nightmares',
        author: 'Charles Stross',
        suggestor: 'Sharmin',
        goodreads:
          'https://www.goodreads.com/book/show/58532243-quantum-of-nightmares',
      },
    ],
  },
  {
    index: '187',
    date: '10/4/2025',
    books: [
      {
        title: '1Q84',
        author: 'Haruki Murakami',
        suggestor: 'Sharmin',
        goodreads: 'https://www.goodreads.com/book/show/10357575-1q84',
      },
      {
        title: 'Agents to the Stars',
        author: 'John Scalzi',
        suggestor: 'Pam',
        goodreads:
          'https://www.goodreads.com/book/show/88072.Agent_to_the_Stars',
      },
      {
        title: 'Parasite',
        author: 'Mira Grant',
        suggestor: 'Sheya',
        goodreads: 'https://www.goodreads.com/book/show/13641105-parasite',
      },
      {
        title: 'Wings Upon Her Back',
        author: 'Samantha Mills',
        suggestor: 'Dylan',
        goodreads:
          'https://www.goodreads.com/book/show/198821102-the-wings-upon-her-back',
        selected: true,
      },
    ],
  },
  {
    index: '185',
    date: '9/6/2025',
    books: [
      {
        title: 'Someone you can build a nest in',
        author: 'John Wiswell',
        suggestor: '',
        goodreads:
          'https://www.goodreads.com/book/show/182506390-someone-you-can-build-a-nest-in',
        selected: true,
      },
      {
        title: 'The Book of accidents',
        author: 'Chuck Wendig',
        suggestor: '',
        goodreads:
          'https://www.goodreads.com/book/show/55782435-the-book-of-accidents',
      },
      {
        title: 'Silver in the bone',
        author: 'Alexandra Bracken',
        suggestor: '',
        goodreads:
          'https://www.goodreads.com/book/show/62031346-silver-in-the-bone',
      },
      {
        title: 'Bury our bones in the midnight soil',
        author: 'V.E. Schwab',
        suggestor: '',
        goodreads:
          'https://www.goodreads.com/book/show/215020997-bury-our-bones-in-the-midnight-soil',
      },
    ],
  },
  {
    index: '183',
    date: '8/2/2025',
    books: [
      {
        title: 'Inverted World',
        author: 'Christopher Priest',
        suggestor: 'Vasilina',
        goodreads:
          'https://www.goodreads.com/book/show/142181.The_Inverted_World',
      },
      {
        title: 'Starship Troopers',
        author: 'Robert Heinlein',
        suggestor: 'Kevin',
        goodreads:
          'https://www.goodreads.com/book/show/17214.Starship_Troopers',
        selected: true,
      },
      {
        title: 'Agents to the Stars',
        author: 'John Scalzi',
        suggestor: 'David',
        goodreads:
          'https://www.goodreads.com/book/show/88072.Agent_to_the_Stars',
      },
      {
        title: 'Gnomon',
        author: 'Nick Harkaway',
        suggestor: 'Sharmin',
        goodreads: 'https://www.goodreads.com/book/show/33852053-gnomon',
      },
    ],
  },
  {
    index: '182',
    date: '7/5/2025',
    books: [
      {
        title: 'The Devils',
        author: 'Joe Abercrombie',
        suggestor: 'Amanda',
        goodreads: 'https://www.goodreads.com/book/show/212276037-the-devils',
      },
      {
        title: 'The Book That Wouldn’t Burn',
        author: 'Mark Lawrence',
        suggestor: 'Drew',
        goodreads:
          'https://www.goodreads.com/book/show/61612864-the-book-that-wouldn-t-burn',
      },
      {
        title: 'The Last Unicorn',
        author: 'Peter S. Beagle',
        suggestor: 'Kevin',
        goodreads: 'https://www.goodreads.com/book/show/29127.The_Last_Unicorn',
        selected: true,
      },
      {
        title: 'The City in Glass',
        author: 'Nghi Vo',
        suggestor: 'Liz',
        goodreads:
          'https://www.goodreads.com/book/show/209439468-the-city-in-glass',
      },
    ],
  },
  {
    index: '180',
    date: '6/7/2025',
    books: [
      {
        title: 'Oryx and Crake',
        author: 'Margaret Atwood',
        suggestor: '',
        goodreads: 'https://www.goodreads.com/book/show/46756.Oryx_and_Crake',
      },
      {
        title: 'Dogs of War',
        author: 'Adrian Tchaikovsky',
        suggestor: '',
        goodreads: 'https://www.goodreads.com/book/show/35827220-dogs-of-war',
        selected: true,
      },
      {
        title: 'Anathem',
        author: 'Neal Stephenson',
        suggestor: '',
        goodreads: 'https://www.goodreads.com/book/show/2845024-anathem',
      },
    ],
  },
  {
    index: '179',
    date: '5/3/2025',
    books: [
      {
        title: 'Quantum of Nightmares',
        author: 'Charles Stross',
        suggestor: 'Sharmin',
        goodreads:
          'https://www.goodreads.com/book/show/58532243-quantum-of-nightmares',
      },
      {
        title: 'Tress of the Emerald Sea',
        author: 'Brandon Sanderson',
        suggestor: 'Vasilina',
        goodreads:
          'https://www.goodreads.com/book/show/60531406-tress-of-the-emerald-sea',
        selected: true,
      },
      {
        title: 'Piranesi',
        author: 'Susan Clark',
        suggestor: 'Julian',
        goodreads: 'https://www.goodreads.com/book/show/50202953-piranesi',
      },
      {
        title: 'The Mask of Mirrors',
        author: 'M.A. Carrick',
        suggestor: 'Dylan',
        goodreads:
          'https://www.goodreads.com/book/show/51340378-the-mask-of-mirrors',
      },
    ],
  },
  {
    index: '178',
    date: '4/5/2025',
    books: [
      {
        title: 'Sphere',
        author: 'Michael Crichton',
        suggestor: 'Sharmin',
        goodreads: 'https://www.goodreads.com/book/show/455373.Sphere',
      },
      {
        title: 'Beyond the Hallowed Sky',
        author: 'Ken MacLeod',
        suggestor: 'Vasilina',
        goodreads:
          'https://www.goodreads.com/book/show/58605538-beyond-the-hallowed-sky',
      },
      {
        title: 'Interstellar Megachef',
        author: 'Lavanya Lakshminarayan',
        suggestor: 'Luis',
        goodreads:
          'https://www.goodreads.com/book/show/207299482-interstellar-megachef',
      },
    ],
  },
  {
    index: '177',
    date: '3/1/2025',
    books: [
      {
        title: 'The Chosen and the Beautiful',
        author: 'Nghi Vo',
        suggestor: 'Vasilina',
        goodreads:
          'https://www.goodreads.com/book/show/55169019-the-chosen-and-the-beautiful',
      },
      {
        title: 'The Tainted Cup',
        author: 'Robert Jackson Bennett',
        suggestor: '',
        goodreads:
          'https://www.goodreads.com/book/show/150247395-the-tainted-cup',
        selected: true,
      },
      {
        title: 'The City in Glass',
        author: 'Nghi Vo',
        suggestor: 'Liz',
        goodreads:
          'https://www.goodreads.com/book/show/209439468-the-city-in-glass',
      },
    ],
  },
  {
    index: '175',
    date: '2/1/2025',
    books: [
      {
        title: "The Frugal Wizard's Handbook for Surviving Medieval England",
        author: 'Brandon Sanderson',
        suggestor: 'Julian',
        goodreads:
          'https://www.goodreads.com/book/show/60531410-the-frugal-wizard-s-handbook-for-surviving-medieval-england',
      },
      {
        title: 'The Ministry of Time',
        author: 'Kaliane Bradley',
        suggestor: 'Pam',
        goodreads:
          'https://www.goodreads.com/book/show/199798179-the-ministry-of-time',
      },
      {
        title: 'Surface Detail',
        author: 'Iain M. Banks',
        suggestor: 'Sharmin',
        goodreads: 'https://www.goodreads.com/book/show/7937744-surface-detail',
        selected: true,
      },
    ],
  },
  {
    index: '174',
    date: '1/18/2025',
    books: [],
  },
  {
    index: '173',
    date: '1/4/2025',
    books: [
      {
        title: 'Ship of Magic',
        author: 'Robin Hobb',
        suggestor: 'Vasilina',
        goodreads: 'https://www.goodreads.com/book/show/45100.Ship_of_Magic',
      },
      {
        title: 'Fathom',
        author: 'Cherie Priest',
        suggestor: 'Liz',
        goodreads: 'https://www.goodreads.com/book/show/6979544',
        selected: true,
      },
      {
        title: 'The Ninth Rain',
        author: 'Jen Williams',
        suggestor: 'Pam',
        goodreads:
          'https://www.goodreads.com/book/show/29758013-the-ninth-rain',
      },
      {
        title: 'Fairy Tale',
        author: 'Stephen King',
        suggestor: 'Sharmin',
        goodreads: 'https://www.goodreads.com/book/show/60177373-fairy-tale',
      },
      {
        title: 'Piranesi',
        author: 'Susanna Clarke',
        suggestor: 'Drew',
        goodreads: 'https://www.goodreads.com/book/show/50202953-piranesi',
      },
    ],
  },
  {
    index: '172',
    date: '12/7/2024',
    books: [
      {
        title: 'The Mercy of Gods',
        author: 'James S.A. Corey',
        suggestor: 'Sharmin',
        goodreads:
          'https://www.goodreads.com/book/show/201930181-the-mercy-of-gods',
      },
      {
        title: "Old Man's War",
        author: 'John Scalzi',
        suggestor: 'Noah',
        goodreads: 'https://www.goodreads.com/book/show/36510196-old-man-s-war',
      },
      {
        title: 'The Long Way to a Small, Angry Planet',
        author: 'Becky Chambers',
        suggestor: 'Amanda',
        goodreads:
          'https://www.goodreads.com/book/show/22733729-the-long-way-to-a-small-angry-planet',
        selected: true,
      },
      {
        title: "The Frugal Wizard's Handbook for Surviving Medieval England",
        author: 'Brandon Sanderson',
        suggestor: 'Julian',
        goodreads:
          'https://www.goodreads.com/book/show/60531410-the-frugal-wizard-s-handbook-for-surviving-medieval-england',
      },
    ],
  },
  {
    index: '171',
    date: '11/16/2024',
    books: [],
  },
  {
    index: '170',
    date: '11/9/2024',
    books: [],
  },
  {
    index: '169',
    date: '11/2/2024',
    books: [
      {
        title: 'The Ninth Rain',
        author: 'Jen Williams',
        suggestor: 'Luis',
        goodreads:
          'https://www.goodreads.com/book/show/29758013-the-ninth-rain',
      },
      {
        title: 'Ship of Magic',
        author: 'Robin Hobb',
        suggestor: 'Vasilina',
        goodreads: 'https://www.goodreads.com/book/show/45100.Ship_of_Magic',
      },
      {
        title: 'The Queen of the Tearling',
        author: 'Erika Johansen',
        suggestor: 'Julian',
        goodreads:
          'https://www.goodreads.com/book/show/22864842-the-queen-of-the-tearling',
      },
      {
        title: 'The Lions of Al-Rassan',
        author: 'Guy Gavriel Kay',
        suggestor: 'Drew',
        goodreads:
          'https://www.goodreads.com/book/show/104101.The_Lions_of_Al_Rassan',
        selected: true,
      },
    ],
  },
  {
    index: '168',
    date: '10/5/2024',
    books: [
      {
        title: "Old Man's War",
        author: 'John Scalzi',
        suggestor: 'Noah',
        goodreads: 'https://www.goodreads.com/book/show/36510196-old-man-s-war',
      },
      {
        title: 'Beyond the Hallowed Sky',
        author: 'Ken MacLeod',
        suggestor: 'Vasilina',
        goodreads:
          'https://www.goodreads.com/book/show/58605538-beyond-the-hallowed-sky',
      },
      {
        title: 'The Forever War',
        author: 'Joe Haldeman',
        suggestor: 'Henderson',
        goodreads: 'https://www.goodreads.com/book/show/21611.The_Forever_War',
      },
      {
        title: 'Dogsbody',
        author: 'Diana Wynne Jones',
        suggestor: 'Julian',
        goodreads: 'https://www.goodreads.com/book/show/18932.Dogsbody',
      },
      {
        title: 'The Passage',
        author: 'Justin Cronin',
        suggestor: 'Sharmin',
        goodreads: 'https://www.goodreads.com/book/show/6690798-the-passage',
        selected: true,
      },
    ],
  },
  {
    index: '167',
    date: '9/7/2024',
    books: [
      {
        title: 'Bright Sword',
        author: 'Lev Grossman',
        suggestor: 'Amanda',
        goodreads:
          'https://www.goodreads.com/book/show/201750794-the-bright-sword',
        selected: true,
      },
      {
        title: 'Slewfoot: A Tale of Bewitchery',
        author: 'Gerald Brom',
        suggestor: 'Luis',
        goodreads: 'https://www.goodreads.com/book/show/56179372-slewfoot',
      },
      {
        title: 'The Book of Accidents',
        author: 'Chuck Wendig',
        suggestor: 'Vasilina',
        goodreads:
          'https://www.goodreads.com/book/show/55782435-the-book-of-accidents',
      },
      {
        title: 'The Family Plot',
        author: 'Cherie Priest',
        suggestor: 'Liz',
        goodreads:
          'https://www.goodreads.com/book/show/25543181-the-family-plot',
      },
    ],
  },
  {
    index: '165',
    date: '8/3/2024',
    books: [
      {
        title: 'Red Rising',
        author: 'Pierce Brown',
        suggestor: 'Noah',
        goodreads: 'https://www.goodreads.com/book/show/15839976-red-rising',
        selected: true,
      },
      {
        title: 'Dogsbody',
        author: 'Diana Wynne Jones',
        suggestor: 'Julian',
        goodreads: 'https://www.goodreads.com/book/show/18932.Dogsbody',
      },
      {
        title: 'The Passage',
        author: 'Justin Cronin',
        suggestor: 'Amanda',
        goodreads: 'https://www.goodreads.com/book/show/6690798-the-passage',
      },
      {
        title: 'The Reality Dysfunction',
        author: 'Peter F. Hamilton',
        suggestor: 'Scott',
        goodreads:
          'https://www.goodreads.com/book/show/45245.The_Reality_Dysfunction',
      },
    ],
  },
  {
    index: '164',
    date: '7/6/2024',
    books: [
      {
        title: 'The Adventures of Amina al-Sirafi',
        author: 'Shannon Chakraborty',
        suggestor: 'Luis',
        goodreads:
          'https://www.goodreads.com/book/show/61294937-the-adventures-of-amina-al-sirafi',
        selected: true,
      },
      {
        title: 'The Golden Compass',
        author: 'Phillip Pullman',
        suggestor: 'Sharmin',
        goodreads:
          'https://www.goodreads.com/book/show/119322.The_Golden_Compass',
      },
      {
        title: 'Black Prism',
        author: 'Brent Weeks',
        suggestor: 'Eleanor',
        goodreads:
          'https://www.goodreads.com/book/show/7165300-the-black-prism',
      },
      {
        title: 'A Cosmology of Monsters',
        author: 'Shaun Hamil',
        suggestor: 'Brian',
        goodreads:
          'https://www.goodreads.com/book/show/43506916-a-cosmology-of-monsters',
      },
    ],
  },
  {
    index: '162',
    date: '6/1/2024',
    books: [
      {
        title: 'Century Rain',
        author: 'Alastair Reynolds',
        suggestor: 'Sharmin',
        goodreads: 'https://www.goodreads.com/book/show/89192.Century_Rain',
      },
      {
        title: 'The Walls of the Universe',
        author: 'Paul Melko',
        suggestor: 'Kevin',
        goodreads:
          'https://www.goodreads.com/book/show/4367026-the-walls-of-the-universe',
        selected: true,
      },
      {
        title: "Old Man's War",
        author: 'John Scalzi',
        suggestor: 'Noah',
        goodreads: 'https://www.goodreads.com/book/show/36510196-old-man-s-war',
      },
      {
        title: 'Long Way to a Small Angry Planet',
        author: 'Becky Chambers',
        suggestor: 'Amanda',
        goodreads:
          'https://www.goodreads.com/book/show/22733729-the-long-way-to-a-small-angry-planet',
      },
    ],
  },
  {
    index: '161',
    date: '5/4/2024',
    books: [
      {
        title: 'Ship of Magic',
        author: 'Robin Hobb',
        suggestor: 'Vasilina',
        goodreads: 'https://www.goodreads.com/book/show/45100.Ship_of_Magic',
      },
      {
        title: 'Deathless',
        author: 'Catherynne M Valente',
        suggestor: 'Drew',
        goodreads: 'https://www.goodreads.com/book/show/8694389-deathless',
      },
      {
        title: 'Ninth House',
        author: 'Leigh Bardugo',
        suggestor: 'Sharmin',
        goodreads: 'https://www.goodreads.com/book/show/43263680-ninth-house',
        selected: true,
      },
      {
        title: 'Howl’s Moving Castle',
        author: 'Diana Lynne Jones',
        suggestor: 'Zack',
        goodreads:
          'https://www.goodreads.com/book/show/6294.Howl_s_Moving_Castle',
      },
    ],
  },
  {
    index: '160',
    date: '4/6/2024',
    books: [
      {
        title: 'Shards of Earth',
        author: 'Adrian Tchaikovsky',
        suggestor: 'Vasilina',
        goodreads:
          'https://www.goodreads.com/book/show/55278507-shards-of-earth',
        selected: true,
      },
      {
        title: 'Meru',
        author: 'S.B. Divya',
        suggestor: 'Luis',
        goodreads: 'https://www.goodreads.com/book/show/61183452-meru',
      },
      {
        title: 'Snow Crash',
        author: 'Neal Stephenson',
        suggestor: 'Sharmin',
        goodreads: 'https://www.goodreads.com/book/show/40651883-snow-crash',
      },
    ],
  },
  {
    date: '3/2/2024',
    index: '159',
    books: [
      {
        title: 'Mexican Gothic',
        author: 'Silvia Moreno-Garcia',
        suggestor: 'Sharmin',
        goodreads:
          'https://www.goodreads.com/book/show/53152636-mexican-gothic',
      },
      {
        title: 'The Will of the Many',
        author: 'James Islington',
        suggestor: 'Drew',
        goodreads:
          'https://www.goodreads.com/book/show/58416952-the-will-of-the-many',
        selected: true,
      },
      {
        title: 'The Jasmine Throne',
        author: 'Tasha Suri',
        suggestor: 'Vasilina',
        goodreads:
          'https://www.goodreads.com/book/show/50523477-the-jasmine-throne',
      },
      {
        title: "To Shape a Dragon's Breath",
        author: 'Moniquill Blackgoose',
        suggestor: 'Julian',
        goodreads:
          'https://www.goodreads.com/book/show/61937038-to-shape-a-dragon-s-breath',
      },
    ],
  },
];

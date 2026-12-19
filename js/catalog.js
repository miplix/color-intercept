/* Залы музея и картины в них. Снимки: The Metropolitan Museum of Art, Open Access (CC0).
   Чтобы добавить свою картину, положите файл в папку art/ и допишите строку в нужный зал.
   triple — доля цветов из трёх капель по картинам зала, base и rate — с чего начинается и как растёт сложность,
   cost — сколько здоровья снимает ошибка, sway — размах раскачивания красок (в размерах капли),
   heart — сколько раз показать рецепт, прежде чем собирать по памяти: [лёгкие цвета, сложные из трёх капель].
   lessons — обучение: свои правила для картин зала, по порядку. Чего в уроке нет, берётся из правил зала.
     pace — сложность в начале и в конце картины, speed — множитель скорости, time — множитель времени на цвет, cost — цена ошибки,
     plan — цвета по порядку: 1 — простой цвет, O G P — оранжевый, зелёный, фиолетовый, A L — янтарный и салатовый; «?» — по памяти,
     pure — сколько первых цветов идут без лишних красок, calm — без ускорений, а старые краски исчезают при смене цвета,
     wrong — во сколько раз меньше лишних красок, grace — сколько секунд после смены цвета старая краска не считается ошибкой,
     wild — доля звёзд, powers — какие силы заряжаются (нет списка — все, по цвету), blind — доля знакомых цветов по памяти,
     hard — какие цвета из трёх капель уже бывают, card — что нового показать перед картиной, help — из какой помощи выбирать. */
window.CI_HALLS = [
  { name: 'FIRST STROKES', text: 'Learn to mix. Every painting brings richer colors.',
    triple: [0, 0, 0.34, 0.4, 0.55], base: 0, rate: 0.8, cost: 14, sway: 0, heart: [2, Infinity], colors: 6,
    lessons: [
      { pace: [0, 1],   speed: 0.85, time: 1.6, cost: 8,  plan: ['1', '1', '1', 'O', 'G', 'O', 'G'], pure: 2, calm: true, wrong: 0.8, wild: 0, powers: [] },
      { pace: [1, 4],   speed: 0.92, time: 1.3, cost: 12, plan: ['O', 'G', '1', 'O?', 'G', '1', 'G?', 'O'], grace: 1.4, calm: true, wrong: 0.75, wild: 0.12, powers: [], card: 'star' },
      { pace: [3, 7],   speed: 0.95, time: 1.3, cost: 12, plan: ['P', 'O', 'P', 'A', 'G?', 'L', 'P?', 'O', 'A'], grace: 1.6, wrong: 0.7, wild: 0.08, powers: ['shine'], card: 'shine' },
      { pace: [6, 11],  speed: 0.97, time: 1.2, cost: 14, grace: 1.1, wrong: 0.85, blind: 0.5, hard: [6, 7, 8, 9], powers: ['shine', 'freeze', 'burn'], help: ['rainbow', 'wide', 'slow', 'heal'] },
      { pace: [10, 17], time: 1.1, cost: 18, grace: 1 }
    ],
    pictures: [
      { file: 'irises.jpg',       title: 'IRISES',                     artist: 'Vincent van Gogh, 1890' },
      { file: 'great-wave.jpg',   title: 'THE GREAT WAVE',             artist: 'Katsushika Hokusai, about 1831' },
      { file: 'wheat-field.jpg',  title: 'WHEAT FIELD WITH CYPRESSES', artist: 'Vincent van Gogh, 1889' },
      { file: 'boating.jpg',      title: 'BOATING',                    artist: 'Édouard Manet, 1874' },
      { file: 'apples.jpg',       title: 'APPLES AND PRIMROSES',       artist: 'Paul Cézanne, about 1890' }
    ] },
  { name: 'FAST BRUSH', text: 'Rich colors, and the paint falls faster.',
    triple: [0.65, 0.7, 0.75, 0.8, 0.85], base: 12, rate: 0.5, cost: 20, sway: 0, heart: [2, 4], colors: 7,
    pictures: [
      { file: 'sunflowers.jpg',   title: 'SUNFLOWERS',                 artist: 'Vincent van Gogh, 1887' },
      { file: 'venice.jpg',       title: 'VENICE',                     artist: 'J. M. W. Turner, about 1835' },
      { file: 'harvesters.jpg',   title: 'THE HARVESTERS',             artist: 'Pieter Bruegel the Elder, 1565' },
      { file: 'grande-jatte.jpg', title: 'LA GRANDE JATTE, STUDY',     artist: 'Georges Seurat, 1884' },
      { file: 'gulf-stream.jpg',  title: 'THE GULF STREAM',            artist: 'Winslow Homer, 1899' }
    ] },
  { name: 'DANCING PAINT', text: 'Paints sway in the wind. Mistakes cost more.',
    triple: [0.7, 0.75, 0.8, 0.85, 0.9], base: 14, rate: 0.4, cost: 26, sway: 1.1, heart: [2, 2], colors: 7,
    pictures: [
      { file: 'monet-garden.jpg', title: 'THE MONETS IN THEIR GARDEN', artist: 'Édouard Manet, 1874' },
      { file: 'lion.jpg',         title: 'THE REPAST OF THE LION',     artist: 'Henri Rousseau, about 1907' },
      { file: 'oxbow.jpg',        title: 'THE OXBOW',                  artist: 'Thomas Cole, 1836' },
      { file: 'rocky-mountains.jpg', title: 'THE ROCKY MOUNTAINS',     artist: 'Albert Bierstadt, 1863' },
      { file: 'andes.jpg',        title: 'HEART OF THE ANDES',         artist: 'Frederic Edwin Church, 1859' }
    ] }
];

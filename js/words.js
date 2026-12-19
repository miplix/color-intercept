/* Язык игры. Английский текст написан прямо в коде и служит ключом, здесь его переводы.
   {0}, {1}… — места для чисел и слов. Новый язык — ещё один столбец в WORDS. */
window.CI = window.CI || {};
CI.words = (() => {
  'use strict';
  const KEY = 'colorIntercept.lang', LANGS = ['en', 'uk', 'ru'];
  const RU = {
    'PLAY': 'ИГРАТЬ', 'CONTINUE': 'ПРОДОЛЖИТЬ', 'CONTINUE ▶': 'ДАЛЬШЕ ▶', 'ENTER ▶': 'ВОЙТИ ▶', 'MUSEUM': 'МУЗЕЙ', 'BACK TO MUSEUM': 'В МУЗЕЙ',
    'SAVE PICTURE': 'СОХРАНИТЬ КАРТИНУ', 'COPY PICTURE': 'СКОПИРОВАТЬ КАРТИНУ', 'COPIED! PASTE WITH CTRL+V': 'ГОТОВО! ВСТАВЬ ЧЕРЕЗ CTRL+V', 'COULD NOT COPY': 'НЕ УДАЛОСЬ СКОПИРОВАТЬ', 'TRY AGAIN': 'ЕЩЁ РАЗ', 'TRY WITHOUT {0}': 'БЕЗ ПОМОЩИ {0}', '4 · NO HELP: +100 POINTS': '4 · БЕЗ ПОМОЩИ: +100 ОЧКОВ',
    'Catch the paints that mix into the color in the circle.': 'Лови краски, из которых получится цвет в круге.',
    'Every color you mix paints a part of your picture. New colors and powers open as you go.': 'Каждый смешанный цвет закрашивает часть картины. Новые цвета и силы открываются по пути.',
    'Paintings: The Metropolitan Museum of Art, Open Access (CC0)': 'Картины: Метрополитен-музей, Open Access (CC0)',
    'Mouse or ← → / A D  ·  Click or Space: power  ·  M: sound  ·  Esc: pause': 'Мышь или ← → / A D  ·  Клик или пробел: сила  ·  M: звук  ·  Esc: пауза',
    'GAME OVER': 'ИГРА ОКОНЧЕНА', 'NEW RECORD!': 'НОВЫЙ РЕКОРД!', 'SCORE': 'ОЧКИ', 'HEALTH': 'ЗДОРОВЬЕ', 'PAUSED': 'ПАУЗА',
    'Click or press any key to continue  ·  Esc: museum': 'Клик или любая клавиша: продолжить  ·  Esc: музей',
    'M · sound off': 'M · звук выключен', 'M · sound on': 'M · звук включён', 'Sound off': 'Звук выключен', 'Sound on': 'Звук включён',
    'Move the mouse to catch blocks': 'Двигай мышью и лови краски', 'Catch this color': 'Лови этот цвет', 'Click or Space': 'Клик или пробел',
    'Catch {0} and {1} to mix {2}': 'Лови {0} и {1}: получится {2}', 'Power ready! Click or press Space': 'Сила готова! Клик или пробел',
    'This paint makes mud!': 'Из этой краски выйдет грязь!', 'Too slow!': 'Слишком медленно!',
    'Slide your finger to move the brush': 'Веди пальцем: кисть едет за ним', 'Power ready! Tap the button': 'Сила готова! Нажми кнопку внизу',
    'Makes your brush wider. Tap the button when it lights up': 'Делает кисть шире. Нажми кнопку, когда она загорится',
    'NO HELP: +100 POINTS': 'БЕЗ ПОМОЩИ: +100 ОЧКОВ', 'SOUND: ON': 'ЗВУК: ВКЛ', 'SOUND: OFF': 'ЗВУК: ВЫКЛ', 'Pause': 'Пауза', 'Use the power': 'Включить силу', 'Turn your phone upright': 'Поверни телефон вертикально',
    'HOW TO PLAY': 'КАК ИГРАТЬ',
    'RULES': 'Правила',
    'POWERS': 'Силы',
    'HELP': 'Помощь',
    'GOT IT': 'ПОНЯТНО',
    'Close': 'Закрыть',
    'Catch the paints': 'Лови краски',
    'Slide your finger: the brush follows it. Catch the paints needed for the color at the top.': 'Веди пальцем, и кисть поедет за ним. Лови краски, которые нужны для цвета вверху.',
    'Mix colors': 'Смешивай цвета',
    'The recipe is next to the color circle. If it shows a question mark, recall the recipe yourself.': 'Рецепт виден рядом с цветным кругом. Если там знак вопроса, вспомни рецепт сам.',
    'Rich colors: three drops': 'Сложные цвета: три капли',
    'They appear later and bring rare powers.': 'Они появятся позже и дают редкие силы.',
    'Paint the picture': 'Раскрась картину',
    'Every finished color paints a part of the picture behind the game. The strip under the recipe shows how much is done.': 'Каждый готовый цвет закрашивает часть картины на фоне. Полоска под рецептом показывает, сколько уже сделано.',
    'Take care of your health': 'Береги здоровье',
    'A wrong paint or a late color takes health away. Finished colors and pictures give some back.': 'Лишняя краска или опоздание отнимают здоровье. Готовые цвета и картины немного возвращают его.',
    'Letting a paint fall past the brush is fine, it is not a mistake.': 'Пропустить краску мимо кисти можно, это не ошибка.',
    'Catch without mistakes': 'Лови без ошибок',
    'Catch 5, 10 and 15 paints in a row without a mistake and score more points.': 'Поймай 5, 10 и 15 красок подряд без ошибок, и очков будет больше.',
    'Stars for a picture': 'Звёзды за картину',
    'no mistakes': 'без ошибок',
    '1 or 2 mistakes': '1–2 ошибки',
    '3 mistakes or more': '3 ошибки и больше',
    'The round button at the bottom': 'Круглая кнопка внизу',
    'You mix a color and the button lights up. Tap it to use the power.': 'Смешай цвет, и кнопка загорится. Нажми её, чтобы включить силу.',
    'If you do not tap it, the power works by itself when the next color is ready.': 'Если не нажать, сила сработает сама, когда будет готов следующий цвет.',
    'First powers': 'Первые силы',
    'You learn them in hall 1.': 'С ними ты знакомишься в первом зале.',
    'Powers of mixed colors': 'Силы смешанных цветов',
    'Each color charges its own power.': 'Каждый цвет заряжает свою силу.',
    'Rare powers': 'Редкие силы',
    'They come from three-drop colors, add 15 points and make the picture frame richer.': 'Их дают цвета из трёх капель. Они добавляют 15 очков и делают раму картины богаче.',
    'Color: {0}': 'Цвет: {0}',
    '{0} sec': '{0} сек',
    'Cards before a picture': 'Карточки перед картиной',
    'Choose one card. It helps only on the next picture, and its icon stays at the bottom left.': 'Выбери одну карточку. Она помогает только на следующей картине, а её значок виден внизу слева.',
    'Want it harder? Play without help and get 100 points.': 'Хочешь сложнее? Играй без помощи и получи 100 очков.',
    'Offered when health is low': 'Появляется, когда здоровья мало',
    'Burns all the wrong paints on the screen': 'Сжигает все лишние краски на экране',
    'Makes your brush much wider': 'Кисть становится намного шире',
    'Paints fall slower': 'Краски падают медленнее',
    'Every catch scores double': 'Двойные очки за каждую краску',
    'Gives back 8 health': 'Возвращает 8 здоровья',
    'Turns wrong paints into stars that fit any color': 'Превращает лишние краски в звёзды, которые подходят к любому цвету',
    'Only the right paints fall': 'Падают только нужные краски',
    'Every catch scores triple': 'Тройные очки за каждую краску',
    'Gives back 18 health and forgives one mistake': 'Возвращает 18 здоровья и прощает одну ошибку',
    'The right paints flow to your brush by themselves': 'Нужные краски сами плывут к кисти',
    'The timer stops and paints fall slowly': 'Таймер стоит, краски падают медленно',
    'The color mixes itself at once': 'Цвет сразу смешается сам',
    'Your first power!': 'Твоя первая сила!',
    'This button lights up at the bottom right when a power is ready. Tap it any time.': 'Такая кнопка загорается внизу справа, когда сила готова. Нажимай, когда нужна помощь.',
    'TURN IT ON': 'ВКЛЮЧИТЬ',
    'Picture {0} of {1} is next. Tap a card: it will help you paint it': 'Дальше картина {0} из {1}. Нажми на карточку, она поможет её собрать',
    'Solvent saved you': 'Растворитель тебя спас',
    'From memory: how do you mix {0}?': 'По памяти: как получить {0}?', 'Three drops now: follow the recipe': 'Теперь три капли: смотри рецепт',
    'Picture {0} of {1} is next: something new is waiting': 'Дальше картина {0} из {1}: тебя ждёт кое-что новое',
    'Star drop': 'Звезда', 'It fits any color. Catch it!': 'Подходит к любому цвету. Лови её!',
    'New power: Shine': 'Новая сила: Сияние', 'Makes your brush wider. Click or press Space': 'Делает кисть шире. Клик или пробел', '{0}, this picture': '{0}, на эту картину',
    'MIX {0}': 'СМЕШАЙ: {0}', 'CATCH {0}': 'ПОЙМАЙ: {0}', 'HALL {0}  ·  PICTURE {1} OF {2}': 'ЗАЛ {0}  ·  КАРТИНА {1} ИЗ {2}',
    'Mistakes: {0}': 'Ошибок: {0}', 'No mistakes': 'Без ошибок', '+{0} points': '+{0} очков',
    'Picture {0} of {1} is next: choose help for this picture only': 'Дальше картина {0} из {1}: выбери помощь только на неё',
    'Hall {0} is complete! Hall {1} is open': 'Зал {0} собран! Открыт зал {1}', 'The whole museum is restored! Come back for more stars': 'Весь музей восстановлен! Возвращайся за звёздами',
    'Hall {0}': 'Зал {0}', '{0} of {1} stars': 'Звёзды: {0} из {1}', 'New best score: {0}': 'Новый рекорд: {0}', 'Score: {0}': 'Очки: {0}',
    'Pictures finished: {0}  ·  Colors mixed: {1}  ·  Best in this hall: {2}': 'Собрано картин: {0}  ·  Смешано цветов: {1}  ·  Рекорд зала: {2}',
    'HALL {0} · {1}': 'ЗАЛ {0} · {1}', '🔒 Finish hall {0} to open': '🔒 Откроется после зала {0}', '★ {0} of {1}': '★ {0} из {1}', 'Best score {0}': 'Рекорд {0}',
    '{0} · paint it again': '{0} · собрать ещё раз', 'Paint this picture': 'Собрать эту картину', 'Finish the previous picture first': 'Сначала собери предыдущую картину', 'Locked picture': 'Закрытая картина',
    'red': 'красную', 'yellow': 'жёлтую', 'blue': 'синюю',
    'RED': 'КРАСНЫЙ', 'YELLOW': 'ЖЁЛТЫЙ', 'BLUE': 'СИНИЙ', 'ORANGE': 'ОРАНЖЕВЫЙ', 'GREEN': 'ЗЕЛЁНЫЙ', 'PURPLE': 'ФИОЛЕТОВЫЙ',
    'VERMILION': 'АЛЫЙ', 'AMBER': 'ЯНТАРНЫЙ', 'LIME': 'САЛАТОВЫЙ', 'TEAL': 'БИРЮЗОВЫЙ', 'INDIGO': 'ИНДИГО', 'MAGENTA': 'МАЛИНОВЫЙ',
    'BURN': 'ОГОНЬ', 'wrong paints are gone': 'лишние краски сгорели', 'SHINE': 'СИЯНИЕ', 'a much wider brush': 'кисть намного шире', 'FREEZE': 'МОРОЗ', 'everything slows down': 'всё замедляется',
    'JUICE': 'СОК', 'double points': 'двойные очки', 'GROW': 'РОСТ', 'health is back': 'здоровье вернулось', 'MAGIC': 'МАГИЯ', 'wrong paints become stars': 'лишние краски стали звёздами',
    'INFERNO': 'ВУЛКАН', 'no wrong paints for a while': 'лишних красок пока нет', 'GILD': 'ЗОЛОТО', 'triple points': 'тройные очки', 'BLOOM': 'ЦВЕТЕНИЕ', 'lots of health and one mistake forgiven': 'много здоровья, одна ошибка простится',
    'TIDE': 'ПРИЛИВ', 'right paints flow to your brush': 'нужные краски плывут к кисти', 'STARDUST': 'ЗВЁЗДНАЯ ПЫЛЬ', 'time stands still': 'время остановилось', 'MUSE': 'МУЗА', 'the next color mixes itself': 'следующий цвет смешается сам',
    'wooden frame': 'деревянная рама', 'walnut frame': 'ореховая рама', 'silver frame': 'серебряная рама', 'golden frame': 'золотая рама', 'royal frame': 'королевская рама',
    'Wide brush': 'Широкая кисть', 'Platform is 30% wider': 'Кисть шире на 30%', 'Magnet': 'Магнит', 'Colors you need drift toward you': 'Нужные краски тянутся к тебе',
    'Solvent': 'Растворитель', 'Two mistakes are forgiven': 'Простятся две ошибки', 'Thick paint': 'Густая краска', 'Blocks fall 16% slower': 'Краски падают на 16% медленнее',
    'Patience': 'Терпение', '40% more time for every color': 'На каждый цвет на 40% больше времени', 'Rainbow drops': 'Радужные капли', 'More star blocks that fit any recipe': 'Больше звёзд, подходят к любому цвету',
    'Big bottle': 'Большой флакон', 'Color powers last 80% longer': 'Силы действуют на 80% дольше', 'Gold leaf': 'Сусальное золото', 'Finished colors score 60% more': 'За цвета на 60% больше очков',
    'Fresh start': 'Свежие силы', 'Restore 50 health right now': 'Сразу вернёт 50 здоровья',
    'FIRST STROKES': 'ПЕРВЫЕ МАЗКИ', 'Learn to mix. Every painting brings richer colors.': 'Учись смешивать. С каждой картиной цвета богаче.',
    'FAST BRUSH': 'БЫСТРАЯ КИСТЬ', 'Rich colors, and the paint falls faster.': 'Сложные цвета, и краски падают быстрее.',
    'DANCING PAINT': 'ТАНЕЦ КРАСОК', 'Paints sway in the wind. Mistakes cost more.': 'Краски качаются на ветру. Ошибки стоят дороже.',
    'IRISES': 'ИРИСЫ', 'THE GREAT WAVE': 'БОЛЬШАЯ ВОЛНА', 'WHEAT FIELD WITH CYPRESSES': 'ПШЕНИЧНОЕ ПОЛЕ С КИПАРИСАМИ', 'BOATING': 'В ЛОДКЕ', 'APPLES AND PRIMROSES': 'ЯБЛОКИ И ПРИМУЛЫ',
    'SUNFLOWERS': 'ПОДСОЛНУХИ', 'VENICE': 'ВЕНЕЦИЯ', 'THE HARVESTERS': 'ЖАТВА', 'LA GRANDE JATTE, STUDY': 'ГРАНД-ЖАТТ, ЭТЮД', 'THE GULF STREAM': 'ГОЛЬФСТРИМ',
    'THE MONETS IN THEIR GARDEN': 'СЕМЬЯ МОНЕ В САДУ', 'THE REPAST OF THE LION': 'ТРАПЕЗА ЛЬВА', 'THE OXBOW': 'ИЗЛУЧИНА РЕКИ', 'THE ROCKY MOUNTAINS': 'СКАЛИСТЫЕ ГОРЫ', 'HEART OF THE ANDES': 'СЕРДЦЕ АНД',
    'Vincent van Gogh, 1890': 'Винсент Ван Гог, 1890', 'Katsushika Hokusai, about 1831': 'Кацусика Хокусай, около 1831', 'Vincent van Gogh, 1889': 'Винсент Ван Гог, 1889', 'Édouard Manet, 1874': 'Эдуар Мане, 1874',
    'Paul Cézanne, about 1890': 'Поль Сезанн, около 1890', 'Vincent van Gogh, 1887': 'Винсент Ван Гог, 1887', 'J. M. W. Turner, about 1835': 'Уильям Тёрнер, около 1835', 'Pieter Bruegel the Elder, 1565': 'Питер Брейгель Старший, 1565',
    'Georges Seurat, 1884': 'Жорж Сёра, 1884', 'Winslow Homer, 1899': 'Уинслоу Хомер, 1899', 'Henri Rousseau, about 1907': 'Анри Руссо, около 1907', 'Thomas Cole, 1836': 'Томас Коул, 1836',
    'Albert Bierstadt, 1863': 'Альберт Бирштадт, 1863', 'Frederic Edwin Church, 1859': 'Фредерик Эдвин Чёрч, 1859'
  };
  const WORDS = { ru: RU, uk: window.CI_WORDS_UK };
  let lang = 'ru';
  try { const s = window.localStorage.getItem(KEY); if (LANGS.indexOf(s) >= 0) lang = s; } catch (e) { /* без сохранения */ }

  function t(text, ...values) {
    const s = WORDS[lang] && WORDS[lang][text] || text;
    return values.length ? s.replace(/\{(\d)\}/g, (_, i) => values[i]) : s;
  }
  /* Надписи, которые стоят прямо на странице: элементы с меткой data-t */
  function page() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-t]').forEach(e => { if (!e.dataset.en) e.dataset.en = e.textContent.replace(/ /g, ' '); e.textContent = t(e.dataset.en); });
  }
  function set(next) { lang = next; try { window.localStorage.setItem(KEY, lang); } catch (e) { /* без сохранения */ } page(); }
  return { t, page, set, LANGS, get lang() { return lang; } };
})();

// Mi español — контент мини-приложения Люсии
var COUNTRIES = [
  { id: 'es', name: 'Испания', capital: 'Madrid', phrase: '¿Qué tal?', phraseRu: 'Как дела?',
    fact: 'Здесь придумали паэлью и Ла-Томатину — праздник, когда весь город кидается помидорами. А на Фальяс сжигают огромные фигуры.',
    cities: ['Мадрид', 'Севилья', 'Барселона', 'Валенсия', 'Гранада'] },
  { id: 'mx', name: 'Мексика', capital: 'Ciudad de México', phrase: '¿Qué onda?', phraseRu: 'Как дела? (по-дружески)',
    fact: 'Кукуруза — маис — основа всей мексиканской кухни. Здесь живёт чихуахуа, а на праздниках играют марьячи.',
    cities: ['Мехико', 'Гвадалахара', 'Оахака'] },
  { id: 'ar', name: 'Аргентина', capital: 'Buenos Aires', phrase: '¡Che!', phraseRu: 'Эй, друг!',
    fact: 'Вместо «tú» здесь часто говорят «vos»: «¿Vos sos de Rusia?». А на улицах танцуют танго.',
    cities: ['Буэнос-Айрес', 'Кордова', 'Мендоса'] },
  { id: 'co', name: 'Колумбия', capital: 'Bogotá', phrase: '¡Qué chévere!', phraseRu: 'Как здорово!',
    fact: 'Здесь варят один из лучших кофе в мире. А на побережье растут огромные пальмы и шумит Карибское море.',
    cities: ['Богота', 'Медельин', 'Картахена'] },
  { id: 'pe', name: 'Перу', capital: 'Lima', phrase: '¡Qué bacán!', phraseRu: 'Круто!',
    fact: 'По-испански картошка — «papa», и сортов её тут тысячи. В Андах стоят древние города инков, а самый известный — Мачу-Пикчу.',
    cities: ['Лима', 'Куско', 'Арекипа'] },
  { id: 'cu', name: 'Куба', capital: 'La Habana', phrase: '¿Qué bolá?', phraseRu: 'Как дела?',
    fact: 'На улицах играют в домино и обожают сальсу. Куба — остров, и почти всё здесь про море, музыку и тропический дождь.',
    cities: ['Гавана', 'Тринидад', 'Сантьяго-де-Куба'] },
  { id: 'cl', name: 'Чили', capital: 'Santiago', phrase: '¿Cachai?', phraseRu: 'Понимаешь?',
    fact: 'Чили — очень длинная узкая страна между Андами и океаном. На юге живут пингвины, а на севере — пустыня Атакама.',
    cities: ['Сантьяго', 'Вальпараисо', 'Пукон'] },
  { id: 'bo', name: 'Боливия', capital: 'La Paz', phrase: '¡Qué lindo!', phraseRu: 'Как красиво!',
    fact: 'Здесь есть солёное озеро Уюни — по нему ездят на джипах, а после дождя оно превращается в зеркало. Ещё тут говорят на кечуа и едят киноа.',
    cities: ['Ла-Пас', 'Сукре', 'Уюни'] }
];

var THEMES = [
  { id: 'pri', name: 'Приветствия', words: [
    ['hola', 'привет'], ['buenos días', 'доброе утро'], ['buenas tardes', 'добрый день'],
    ['buenas noches', 'доброй ночи'], ['¿cómo estás?', 'как дела?'], ['bien, gracias', 'хорошо, спасибо'],
    ['por favor', 'пожалуйста'], ['gracias', 'спасибо'], ['adiós', 'пока'], ['hasta luego', 'до скорого']
  ]},
  { id: 'cafe', name: 'В кафе', words: [
    ['café', 'кофе'], ['café con leche', 'кофе с молоком'], ['agua', 'вода'], ['té', 'чай'],
    ['pan', 'хлеб'], ['tarta', 'пирог, торт'], ['mesa', 'стол'], ['la cuenta', 'счёт'],
    ['¿cuánto es?', 'сколько стоит?'], ['camarero', 'официант']
  ]},
  { id: 'city', name: 'В городе', words: [
    ['museo', 'музей'], ['plaza', 'площадь'], ['calle', 'улица'], ['a la derecha', 'направо'],
    ['a la izquierda', 'налево'], ['todo recto', 'прямо'], ['¿dónde está?', 'где находится?'],
    ['cerca', 'близко'], ['lejos', 'далеко'], ['metro', 'метро']
  ]},
  { id: 'cocina', name: 'На кухне', words: [
    ['paella', 'паэлья'], ['tortilla', 'тортилья'], ['gazpacho', 'гаспачо'], ['churros', 'чуррос'],
    ['horchata', 'орчата'], ['comer', 'есть'], ['beber', 'пить'], ['huevo', 'яйцо'],
    ['pescado', 'рыба'], ['carne', 'мясо']
  ]},
  { id: 'viaje', name: 'Путешествие', words: [
    ['país', 'страна'], ['ciudad', 'город'], ['viaje', 'путешествие'], ['playa', 'пляж'],
    ['montaña', 'гора'], ['avión', 'самолёт'], ['tren', 'поезд'], ['billete', 'билет'],
    ['hotel', 'отель'], ['maleta', 'чемодан']
  ]}
];

// --- Игра: испанские буквы и слова ---
var LETTER_TASKS = [
  { before: 'espa', after: 'ol', answer: 'ñ', opts: ['ñ', 'n', 'll'], ru: 'испанец', note: 'ñ читается как «нь»' },
  { before: 'pae', after: 'a', answer: 'll', opts: ['l', 'll', 'rr'], ru: 'паэлья', note: 'll — как «й» или мягкое «ль»' },
  { before: 'pe', after: 'o', answer: 'rr', opts: ['r', 'rr', 'l'], ru: 'собака', note: 'rr — раскатистое «р-р-р»' },
  { before: '', after: 'amón', answer: 'j', opts: ['j', 'h', 'g'], ru: 'хамон', note: 'j читается как «х»' },
  { before: '', after: 'ola', answer: 'h', opts: ['h', 'j', 'g'], ru: 'привет', note: 'h никогда не читается!' },
  { before: 'ni', after: 'o', answer: 'ñ', opts: ['ñ', 'n', 'm'], ru: 'ребёнок', note: 'ñ — «нь»' },
  { before: '', after: 'ico', answer: 'ch', opts: ['ch', 'c', 'll'], ru: 'мальчик', note: 'ch — как «ч»' },
  { before: '', after: 'eso', answer: 'qu', opts: ['qu', 'k', 'c'], ru: 'сыр', note: 'qu читается как «к»' },
  { before: 'guita', after: 'a', answer: 'rr', opts: ['r', 'rr', 'l'], ru: 'гитара', note: 'rr — раскатистое «р»' },
  { before: 'canci', after: 'n', answer: 'ó', opts: ['ó', 'o', 'á'], ru: 'песня', note: 'значок над гласной — ударение' },
  { before: '', after: 'uvia', answer: 'll', opts: ['ll', 'l', 'y'], ru: 'дождь', note: 'll — как «й»' },
  { before: '', after: 'aca', answer: 'v', opts: ['v', 'b', 'f'], ru: 'корова', note: 'b и v звучат одинаково!' },
  { before: '', after: 'oca', answer: 'b', opts: ['b', 'v', 'p'], ru: 'рот', note: 'b и v звучат одинаково!' },
  { before: 'a', after: 'o', answer: 'ñ', opts: ['ñ', 'n', 'll'], ru: 'год', note: 'ñ — «нь»' },
  { before: 'le', after: 'n', answer: 'ó', opts: ['ó', 'o', 'é'], ru: 'лев', note: 'ударение на последний слог' },
  { before: 'ping', after: 'ino', answer: 'ü', opts: ['ü', 'u', 'i'], ru: 'пингвин', note: 'ü читается как «у»' }
];

var BUILD_WORDS = [
  { es: 'sol', ru: 'солнце', icon: 'sun' }, { es: 'mar', ru: 'море', icon: 'waves' }, { es: 'pan', ru: 'хлеб', icon: 'wheat' },
  { es: 'té', ru: 'чай', icon: 'cup-soda' }, { es: 'gato', ru: 'кот', icon: 'cat' }, { es: 'perro', ru: 'собака', icon: 'dog' },
  { es: 'niño', ru: 'ребёнок', icon: 'smile' }, { es: 'flor', ru: 'цветок', icon: 'flower' }, { es: 'luna', ru: 'луна', icon: 'moon' },
  { es: 'playa', ru: 'пляж', icon: 'umbrella' }, { es: 'avión', ru: 'самолёт', icon: 'plane' }, { es: 'café', ru: 'кофе', icon: 'coffee' },
  { es: 'leche', ru: 'молоко', icon: 'milk' }, { es: 'queso', ru: 'сыр', icon: 'cheese' }, { es: 'pez', ru: 'рыба', icon: 'fish' },
  { es: 'loro', ru: 'попугай', icon: 'loro' }, { es: 'llama', ru: 'лама', icon: 'llama' }, { es: 'caballo', ru: 'лошадь', icon: 'rabbit' },
  { es: 'naranja', ru: 'апельсин', icon: 'citrus' }, { es: 'sandía', ru: 'арбуз', icon: 'sandia' }, { es: 'paella', ru: 'паэлья', icon: 'paella' },
  { es: 'churros', ru: 'чуррос', icon: 'churros' }, { es: 'tortilla', ru: 'тортилья', icon: 'tortilla' }, { es: 'montaña', ru: 'гора', icon: 'mountain' },
  { es: 'pingüino', ru: 'пингвин', icon: 'pinguino' }, { es: 'agua', ru: 'вода', icon: 'droplet' }
];

// --- Лавка: питомцы и еда ---
var PETS = [
  { id: 'chihuahua', icon: 'chihuahua', name: 'Чиуауа', sub: 'Мексика', price: 8, fav: 'cacahuete', desc: 'Маленький, звонкий и очень смелый.', support: 'Каждый день приносит +1 флаг' },
  { id: 'loro', icon: 'loro', name: 'Попугай ара', sub: 'Амазония', price: 12, fav: 'pipas', desc: 'Болтает по-испански и повторяет слова.', support: '+1 флаг за каждое собранное слово' },
  { id: 'llama', icon: 'llama', name: 'Лама', sub: 'Анды', price: 15, fav: 'maiz', desc: 'Терпеливая и пушистая.', support: 'Спасает стрик, если пропустишь день' },
  { id: 'tortuga', icon: 'tortuga', name: 'Черепаха', sub: 'Галапагосы', price: 18, fav: 'zanahoria', desc: 'Медленная, но мудрая.', support: '+1 флаг за каждые 3 выученных слова' },
  { id: 'pinguino', icon: 'pinguino', name: 'Пингвин Магеллана', sub: 'Чили', price: 22, fav: 'pescado', desc: 'Обожает плавать в холодной воде.', support: '+20% опыта за квиз' },
  { id: 'jaguar', icon: 'jaguar', name: 'Ягуар', sub: 'Амазония', price: 30, fav: 'pescado', desc: 'Сильный и быстрый.', support: 'Подсказка в квизе и в буквах' },
  { id: 'tucan', icon: 'tucan', name: 'Тукан', sub: 'Сельва', price: 35, fav: 'banana', desc: 'Огромный яркий клюв и громкий голос.', support: '+1 флаг за каждый квиз' },
  { id: 'flamenco', icon: 'flamenco', name: 'Фламинго', sub: 'Анды', price: 38, fav: 'camaron', desc: 'Розовый, стоит на одной ноге и любит танцевать.', support: '+2 опыта за каждую букву' },
  { id: 'capibara', icon: 'capibara', name: 'Капибара', sub: 'Амазония', price: 42, fav: 'maiz', desc: 'Самая спокойная и дружелюбная грызунья.', support: '+1 флаг за каждую покормку' },
  { id: 'colibri', icon: 'colibri', name: 'Колибри', sub: 'Мексика', price: 48, fav: 'miel', desc: 'Крошечная, а крылья машут 80 раз в секунду.', support: '+1 флаг за каждые 2 буквы' },
  { id: 'condor', icon: 'condor', name: 'Кондор', sub: 'Анды', price: 60, fav: 'carne', desc: 'Летает высоко и охраняет твой стрик.', support: 'Стрик держится, даже если пропустишь 2 дня' }
];

var FOODS = [
  { id: 'maiz', icon: 'maiz', es: 'maíz', ru: 'кукуруза', price: 1, fill: 25 },
  { id: 'pipas', icon: 'pipas', es: 'pipas', ru: 'семечки', price: 1, fill: 20 },
  { id: 'zanahoria', icon: 'zanahoria', es: 'zanahoria', ru: 'морковка', price: 1, fill: 20 },
  { id: 'sandia', icon: 'sandia', es: 'sandía', ru: 'арбуз', price: 2, fill: 35 },
  { id: 'aguacate', icon: 'aguacate', es: 'aguacate', ru: 'авокадо', price: 2, fill: 30 },
  { id: 'cacahuete', icon: 'cacahuete', es: 'cacahuete', ru: 'арахис', price: 2, fill: 25 },
  { id: 'pescado', icon: 'pescado', es: 'pescado', ru: 'рыбка', price: 3, fill: 40 },
  { id: 'alpiste', icon: 'alpiste', es: 'alpiste', ru: 'зерно для птиц', price: 2, fill: 25 },
  { id: 'miel', icon: 'miel', es: 'miel', ru: 'мёд', price: 3, fill: 35 },
  { id: 'banana', icon: 'banana', es: 'plátano', ru: 'банан', price: 1, fill: 25 },
  { id: 'mango', icon: 'mango', es: 'mango', ru: 'манго', price: 2, fill: 30 },
  { id: 'papaya', icon: 'papaya', es: 'papaya', ru: 'папайя', price: 2, fill: 30 },
  { id: 'tomate', icon: 'tomate', es: 'tomate', ru: 'помидор', price: 1, fill: 20 },
  { id: 'queso', icon: 'queso', es: 'queso', ru: 'сыр', price: 2, fill: 30 },
  { id: 'galleta', icon: 'galleta', es: 'galleta', ru: 'печенье', price: 2, fill: 25 },
  { id: 'camaron', icon: 'camaron', es: 'camarón', ru: 'креветка', price: 3, fill: 35 },
  { id: 'carne', icon: 'carne', es: 'carne', ru: 'мясо', price: 4, fill: 45 }
];

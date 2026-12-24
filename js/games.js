// Mi español — мини-игры, квесты, праздники, достопримечательности
var MEM_WORDS = [
  { emoji: '🐱', es: 'gato', ru: 'кот' },
  { emoji: '🐶', es: 'perro', ru: 'собака' },
  { emoji: '🏠', es: 'casa', ru: 'дом' },
  { emoji: '☀️', es: 'sol', ru: 'солнце' },
  { emoji: '🌙', es: 'luna', ru: 'луна' },
  { emoji: '🌊', es: 'mar', ru: 'море' },
  { emoji: '🌳', es: 'árbol', ru: 'дерево' },
  { emoji: '🌸', es: 'flor', ru: 'цветок' },
  { emoji: '🍎', es: 'manzana', ru: 'яблоко' },
  { emoji: '🍞', es: 'pan', ru: 'хлеб' },
  { emoji: '💧', es: 'agua', ru: 'вода' },
  { emoji: '☕', es: 'café', ru: 'кофе' },
  { emoji: '🐦', es: 'pájaro', ru: 'птица' },
  { emoji: '🐟', es: 'pez', ru: 'рыба' },
  { emoji: '🚗', es: 'coche', ru: 'машина' },
  { emoji: '📚', es: 'libro', ru: 'книга' },
  { emoji: '⚽', es: 'balón', ru: 'мяч' },
  { emoji: '🎂', es: 'pastel', ru: 'торт' },
  { emoji: '🐴', es: 'caballo', ru: 'лошадь' },
  { emoji: '🌈', es: 'arcoíris', ru: 'радуга' },
  { emoji: '👕', es: 'camisa', ru: 'рубашка' },
  { emoji: '👟', es: 'zapato', ru: 'туфля' },
  { emoji: '🍦', es: 'helado', ru: 'мороженое' },
  { emoji: '⭐', es: 'estrella', ru: 'звезда' }
];

var LISTEN_ITEMS = [
  { es: 'Un gato negro', ru: 'Чёрный кот', emoji: '🐈‍⬛', opts: ['🐕','🐟','🐦'] },
  { es: 'Dos perros', ru: 'Две собаки', emoji: '🐕‍🦺', opts: ['🐈','🐴','🐑'] },
  { es: 'El sol brilla', ru: 'Солнце светит', emoji: '☀️', opts: ['🌧️','🌙','❄️'] },
  { es: 'Me gusta la pizza', ru: 'Я люблю пиццу', emoji: '🍕', opts: ['🍔','🍎','🍰'] },
  { es: 'Una manzana roja', ru: 'Красное яблоко', emoji: '🍎', opts: ['🍌','🍇','🍓'] },
  { es: 'El caballo corre', ru: 'Лошадь бежит', emoji: '🐎', opts: ['🐄','🐖','🐐'] },
  { es: 'Un pez nada', ru: 'Рыба плывёт', emoji: '🐟', opts: ['🐙','🦀','🐬'] },
  { es: 'El niño lee', ru: 'Мальчик читает', emoji: '📖', opts: ['✏️','🎒','🖍️'] },
  { es: 'La flor crece', ru: 'Цветок растёт', emoji: '🌷', opts: ['🍀','🌵','🍄'] },
  { es: 'La casa es grande', ru: 'Дом большой', emoji: '🏠', opts: ['🏢','⛺','🏰'] },
  { es: 'El helado está rico', ru: 'Мороженое вкусное', emoji: '🍦', opts: ['🍭','🍩','🧁'] },
  { es: 'Vamos en coche', ru: 'Едем на машине', emoji: '🚗', opts: ['🚲','✈️','🚂'] },
  { es: 'La luna y las estrellas', ru: 'Луна и звёзды', emoji: '🌙', opts: ['🌈','☁️','⚡'] },
  { es: 'El pájaro canta', ru: 'Птица поёт', emoji: '🐦', opts: ['🦋','🐝','🦉'] }
];

var PHRASES = [
  { w: ['Me','gusta','el','chocolate'], ru: 'Я люблю шоколад' },
  { w: ['Mi','perro','es','muy','simpático'], ru: 'Моя собака очень милая' },
  { w: ['La','casa','es','grande'], ru: 'Дом большой' },
  { w: ['Hoy','hace','sol'], ru: 'Сегодня солнечно' },
  { w: ['Quiero','un','helado','de','fresa'], ru: 'Я хочу клубничное мороженое' },
  { w: ['El','gato','duerme','en','el','sofá'], ru: 'Кот спит на диване' },
  { w: ['Vamos','a','la','playa','mañana'], ru: 'Завтра идём на пляж' },
  { w: ['Me','llamo','Sofía','y','soy','de','Rusia'], ru: 'Меня зовут София, и я из России' },
  { w: ['¿Dónde','está','la','biblioteca?'], ru: 'Где библиотека?' },
  { w: ['Los','niños','juegan','en','el','parque'], ru: 'Дети играют в парке' },
  { w: ['Me','encanta','bailar','flamenco'], ru: 'Я обожаю танцевать фламенко' },
  { w: ['Tengo','dos','hermanos'], ru: 'У меня два брата' },
  { w: ['El','libro','está','sobre','la','mesa'], ru: 'Книга на столе' },
  { w: ['¿Qué','hora','es?'], ru: 'Который час?' }
];

var DIALOGS = [
  { id: 'cafe', emoji: '☕', title: 'В кафе', sub: 'Заказываем завтрак', steps: [
    { es: '¡Buenos días! ¿Qué desea?', ru: 'Доброе утро! Что желаете?', opts: [
      { es: 'Un café con leche, por favor', ru: 'Кофе с молоком, пожалуйста', ok: true },
      { es: 'Adiós, gracias', ru: 'До свидания, спасибо', ok: false, tip: 'Это вежливо, но так не заказывают. Начни с «Un café con leche, por favor».' },
      { es: 'Soy de Rusia', ru: 'Я из России', ok: false, tip: 'Официантка спросила, что ты хочешь заказать.' }
    ] },
    { es: 'Muy bien. ¿Algo de comer?', ru: 'Очень хорошо. Что-нибудь поесть?', opts: [
      { es: 'Sí, una tostada con tomate', ru: 'Да, тост с помидором', ok: true },
      { es: 'No entiendo', ru: 'Я не понимаю', ok: false, tip: 'Можно так сказать, но сейчас лучше заказать: «Sí, una tostada con tomate».' },
      { es: 'A la derecha', ru: 'Направо', ok: false, tip: 'Это про дорогу, а не про еду.' }
    ] },
    { es: '¿Algo más?', ru: 'Что-нибудь ещё?', opts: [
      { es: 'No, gracias. La cuenta, por favor', ru: 'Нет, спасибо. Счёт, пожалуйста', ok: true },
      { es: 'Mucho gusto', ru: 'Очень приятно', ok: false, tip: 'Так знакомятся. Для счёта: «La cuenta, por favor».' },
      { es: 'Un gato, por favor', ru: 'Кота, пожалуйста', ok: false, tip: 'Котик подождёт дома 😄' }
    ] },
    { es: 'Son tres euros. ¡Que tenga un buen día!', ru: 'Три евро. Хорошего дня!', opts: [
      { es: 'Gracias, ¡hasta luego!', ru: 'Спасибо, до встречи!', ok: true },
      { es: 'No sé', ru: 'Я не знаю', ok: false, tip: 'Официантка прощается — ответь: «Gracias, ¡hasta luego!».' }
    ] }
  ] },
  { id: 'aero', emoji: '✈️', title: 'В аэропорту', sub: 'Идём на посадку', steps: [
    { es: '¡Hola! ¿Su pasaporte, por favor?', ru: 'Здравствуйте! Ваш паспорт, пожалуйста?', opts: [
      { es: 'Aquí está, por favor', ru: 'Вот он, пожалуйста', ok: true },
      { es: 'El aeropuerto es grande', ru: 'Аэропорт большой', ok: false, tip: 'Нужно подать паспорт: «Aquí está».' },
      { es: '¿Cuánto cuesta?', ru: 'Сколько стоит?', ok: false, tip: 'Паспорт не покупают 🙂' }
    ] },
    { es: '¿A dónde viaja?', ru: 'Куда вы летите?', opts: [
      { es: 'Voy a Madrid', ru: 'Я лечу в Мадрид', ok: true },
      { es: 'Tengo hambre', ru: 'Я голодна', ok: false, tip: 'Скажи город: «Voy a Madrid».' },
      { es: 'Muchas gracias', ru: 'Большое спасибо', ok: false, tip: 'Тебе задали вопрос куда, а не поблагодарили.' }
    ] },
    { es: 'Perfecto. Su puerta es la doce. ¡Buen viaje!', ru: 'Отлично. Ваш выход — двенадцатый. Счастливого пути!', opts: [
      { es: '¡Gracias! ¿Dónde está la puerta doce?', ru: 'Спасибо! Где двенадцатый выход?', ok: true },
      { es: 'Un libro, por favor', ru: 'Книгу, пожалуйста', ok: false, tip: 'Спроси дорогу: «¿Dónde está la puerta doce?».' }
    ] }
  ] },
  { id: 'hola', emoji: '🤝', title: 'Знакомимся', sub: 'Новый друг из Испании', steps: [
    { es: '¡Hola! Me llamo Lucía. ¿Y tú?', ru: 'Привет! Меня зовут Люсия. А тебя?', opts: [
      { es: 'Me llamo Sofía, mucho gusto', ru: 'Меня зовут София, очень приятно', ok: true },
      { es: 'Buenas noches', ru: 'Доброй ночи', ok: false, tip: 'Скажи, как тебя зовут: «Me llamo Sofía».' },
      { es: 'La cuenta, por favor', ru: 'Счёт, пожалуйста', ok: false, tip: 'Мы же просто знакомимся!' }
    ] },
    { es: 'Mucho gusto, Sofía. ¿De dónde eres?', ru: 'Очень приятно, София. Откуда ты?', opts: [
      { es: 'Soy de Rusia', ru: 'Я из России', ok: true },
      { es: 'Tengo doce años', ru: 'Мне двенадцать лет', ok: false, tip: 'Спросили откуда ты: «Soy de Rusia».' },
      { es: 'Sí, gracias', ru: 'Да, спасибо', ok: false, tip: 'Ответь страной: «Soy de Rusia».' }
    ] },
    { es: '¡Qué guay! ¿Y te gusta el español?', ru: 'Как круто! А тебе нравится испанский?', opts: [
      { es: 'Sí, me encanta', ru: 'Да, мне очень нравится', ok: true },
      { es: 'No entiendo', ru: 'Я не понимаю', ok: false, tip: 'Можно и так, но попробуй ответить: «Sí, me encanta».' }
    ] }
  ] }
];

var HOLIDAYS = [
  { id: 'tomatina', emoji: '🍅', title: 'La Tomatina', ru: 'Томатина — праздник помидоров', place: 'Буньоль, Валенсия', when: 'последняя среда августа',
    lines: [
      'Каждый год в последнюю среду августа город Буньоль превращается в помидорное море.',
      'Ровно в полдень начинается «помидорная битва»: люди кидаются спелыми помидорами — и всё это ради веселья!',
      'Правило одно: помидор нужно сначала раздавить, чтобы он был мягким и никто не ушибся.',
      'Через час всё заканчивается, улицы моют, и все идут пить орчату.'
    ],
    words: [['tomate','помидор'],['guerra','война'],['fiesta','праздник'],['agosto','август'],['divertirse','веселиться']],
    quiz: { q: 'Что делают перед тем, как кинуть помидор?', opts: ['Раздавливают его', 'Кладут в сумку', 'Моют водой'], ok: 0 } },
  { id: 'muertos', emoji: '💀', title: 'Día de los Muertos', ru: 'День мёртвых', place: 'Мексика', when: '1–2 ноября',
    lines: [
      'В Мексике 1–2 ноября вспоминают тех, кого уже нет рядом, — но это не грустный праздник, а яркий и тёплый.',
      'Семьи строят алтари с цветами, свечами, любимыми блюдами и смешными черепами из сахара.',
      'Люди раскрашивают лица, как черепа «калавера», поют и рассказывают весёлые истории про родных.',
      'Так память о близких остаётся живой и светлой.'
    ],
    words: [['muerto','мёртвый'],['altar','алтарь'],['flor','цветок'],['familia','семья'],['noviembre','ноябрь']],
    quiz: { q: 'Как выглядит праздник в Мексике?', opts: ['Ярко и весело, с алтарями', 'Тихо и грустно', 'Только дома перед телевизором'], ok: 0 } },
  { id: 'fallas', emoji: '🔥', title: 'Las Fallas', ru: 'Фальяс — праздник огня', place: 'Валенсия', when: 'март',
    lines: [
      'В марте в Валенсии строят огромные фигуры из дерева и папье-маше — их называют «фальяс».',
      'Целый год художники готовят скульптуры, а потом выставляют на площадях.',
      'В последнюю ночь фигуры торжественно сжигают под фейерверки — это главный момент праздника.',
      'Ещё на Фальяс взрывают петарды и угощают всех «буñуэлос» — маленькими пончиками.'
    ],
    words: [['fuego','огонь'],['marzo','март'],['figura','фигура'],['noche','ночь'],['fiesta','праздник']],
    quiz: { q: 'Что делают с огромными фигурами в конце?', opts: ['Сжигают', 'Продают', 'Отвозят в музей'], ok: 0 } },
  { id: 'navidad', emoji: '🎄', title: 'Navidad en España', ru: 'Рождество в Испании', place: 'вся Испания', when: 'декабрь–январь',
    lines: [
      'В Испании Рождество начинается раньше: и с 22 декабря празднуют лотерею «El Gordo» — «Толстяк».',
      'В каждом доме строят «бельен» — маленькую сцену с пещерой, ангелами и пастушками.',
      'Вечером 24 декабря вся семья садится за большой ужин с торронами — козинаками.',
      'А подарки часто дарят 6 января, в день волхвов — «Reyes Magos».'
    ],
    words: [['Navidad','Рождество'],['regalo','подарок'],['familia','семья'],['cena','ужин'],['enero','январь']],
    quiz: { q: 'Когда в Испании часто дарят подарки?', opts: ['6 января, в день волхвов', '31 декабря', '1 сентября'], ok: 0 } }
];

var FLAGDATA = [
  { id: 'es', flag: '🇪🇸', name: 'Испания' },
  { id: 'mx', flag: '🇲🇽', name: 'Мексика' },
  { id: 'ar', flag: '🇦🇷', name: 'Аргентина' },
  { id: 'co', flag: '🇨🇴', name: 'Колумбия' },
  { id: 'pe', flag: '🇵🇪', name: 'Перу' },
  { id: 'cu', flag: '🇨🇺', name: 'Куба' },
  { id: 'cl', flag: '🇨🇱', name: 'Чили' },
  { id: 'bo', flag: '🇧🇴', name: 'Боливия' },
  { id: 'uy', flag: '🇺🇾', name: 'Уругвай' },
  { id: 've', flag: '🇻🇪', name: 'Венесуэла' },
  { id: 'gt', flag: '🇬🇹', name: 'Гватемала' },
  { id: 'cr', flag: '🇨🇷', name: 'Коста-Рика' }
];

var FLAG_OF = { es: '🇪🇸', mx: '🇲🇽', ar: '🇦🇷', co: '🇨🇴', pe: '🇵🇪', cu: '🇨🇺', cl: '🇨🇱', bo: '🇧🇴' };

var LANDMARKS = [
  { id: 'sagrada', emoji: '⛪', city: 'Барселона', es: 'Sagrada Familia', ru: 'Саграда Фамилия', fact: 'Гигантский храм, который строят уже больше ста лет. Внутри красиво, как в сказочном лесу.' },
  { id: 'guell', emoji: '🦎', city: 'Барселона', es: 'Park Güell', ru: 'Парк Гуэль', fact: 'Парк с мозаичными скамейками и большим драконом. Его придумал Гауди.' },
  { id: 'alhambra', emoji: '🏰', city: 'Гранада', es: 'La Alhambra', ru: 'Альгамбра', fact: 'Дворец-крепость с узорчатыми стенами и садами. Когда-то здесь жили мавританские султаны.' },
  { id: 'plazamayor', emoji: '🏛️', city: 'Мадрид', es: 'Plaza Mayor', ru: 'Пласа Майор', fact: 'Главная площадь Мадрида в форме прямоугольника. Здесь любят пить кофе и смотреть представления.' },
  { id: 'mezquita', emoji: '🕌', city: 'Кордова', es: 'La Mezquita', ru: 'Мескита', fact: 'Мечеть с сотнями красно-белых арок. Внутри неё построена христианская церковь.' },
  { id: 'plazasevilla', emoji: '🌉', city: 'Севилья', es: 'Plaza de España', ru: 'Площадь Испании', fact: 'Полукруглая площадь с каналами и лодочками. На скамейках нарисованы узоры всех провинций.' },
  { id: 'acueducto', emoji: '🧱', city: 'Сеговия', es: 'Acueducto de Segovia', ru: 'Акведук Сеговии', fact: 'Древний водопровод из каменных блоков без раствора. Ему около двух тысяч лет.' },
  { id: 'artes', emoji: '🌐', city: 'Валенсия', es: 'Ciudad de las Artes y las Ciencias', ru: 'Город искусств и наук', fact: 'Футуристические белые здания, похожие на космический корабль или ракушку.' },
  { id: 'puentenuevo', emoji: '🌄', city: 'Ронда', es: 'Puente Nuevo', ru: 'Пуэнте Нуэво', fact: 'Каменный мост над глубоким ущельем. Город будто разрезан пополам.' },
  { id: 'guggenheim', emoji: '🎨', city: 'Бильбао', es: 'Museo Guggenheim', ru: 'Музей Гуггенхайм', fact: 'Музей из блестящих металлических изгибов. Перед ним живёт огромный щенок из цветов.' },
  { id: 'santiago', emoji: '✝️', city: 'Сантьяго-де-Компостела', es: 'Catedral de Santiago', ru: 'Собор Сантьяго', fact: 'Конец пути паломников Camino de Santiago. В соборе качают огромный ботафумейро.' },
  { id: 'teide', emoji: '🌋', city: 'Тенерифе', es: 'El Teide', ru: 'Вулкан Тейде', fact: 'Самый высокий вулкан Испании. Стоит на острове посреди Атлантического океана.' }
];

var FAMILY = [
  { emoji: '👴', es: 'el abuelo', ru: 'дедушка' },
  { emoji: '👵', es: 'la abuela', ru: 'бабушка' },
  { emoji: '👨', es: 'el padre', ru: 'папа' },
  { emoji: '👩', es: 'la madre', ru: 'мама' },
  { emoji: '👦', es: 'el hermano', ru: 'брат' },
  { emoji: '👧', es: 'la hermana', ru: 'сестра' },
  { emoji: '🧔', es: 'el tío', ru: 'дядя' },
  { emoji: '👩‍🦰', es: 'la tía', ru: 'тётя' },
  { emoji: '🧒', es: 'el primo', ru: 'двоюродный брат' },
  { emoji: '🐕', es: 'el perro', ru: 'собака' }
];

var CLOTHES = [
  { emoji: '💃', es: 'el traje de flamenca', ru: 'платье фламенко', note: 'Платье в горошек с оборками — его танцуют фламенко.' },
  { emoji: '🧣', es: 'la mantilla', ru: 'мантилья', note: 'Кружевная накидка на голову, её носят на праздниках и в церковь.' },
  { emoji: '🧥', es: 'el mantón de Manila', ru: 'манильский платок', note: 'Большой платок с бахромой и цветами. Его накидывают на плечи.' },
  { emoji: '🪭', es: 'el abanico', ru: 'веер', note: 'Складной веер — и прохладно, и красивый знак рукой.' },
  { emoji: '👑', es: 'la peineta', ru: 'пейнета', note: 'Высокий гребень, которым держат мантилью.' },
  { emoji: '👒', es: 'el sombrero cordobés', ru: 'кордовская шляпа', note: 'Шляпа с широкими полями и ровной тульей.' },
  { emoji: '🥿', es: 'las alpargatas', ru: 'альпаргаты', note: 'Лёгкие верёвочные туфли, в них удобно гулять в жару.' },
  { emoji: '🎗️', es: 'la faja', ru: 'фаха', note: 'Широкий пояс, который надевают на талию.' },
  { emoji: '🎶', es: 'las castañuelas', ru: 'кастаньеты', note: 'Две деревянные тарелочки, которые щёлкают в ладонях.' }
];

var ZOO = [
  { emoji: '🦁', es: 'el león', ru: 'лев', sound: 'El león dice: ¡grrr!' },
  { emoji: '🐯', es: 'el tigre', ru: 'тигр', sound: 'El tigre dice: ¡grrr!' },
  { emoji: '🐘', es: 'el elefante', ru: 'слон', sound: 'El elefante dice: ¡pruuuf!' },
  { emoji: '🦒', es: 'la jirafa', ru: 'жираф', sound: 'La jirafa come hojas muy altas.' },
  { emoji: '🐒', es: 'el mono', ru: 'обезьяна', sound: 'El mono dice: ¡u-u-ah-ah!' },
  { emoji: '🐻', es: 'el oso', ru: 'медведь', sound: 'El oso dice: ¡grrr!' },
  { emoji: '🐺', es: 'el lobo', ru: 'волк', sound: 'El lobo aúlla: ¡auuuu!' },
  { emoji: '🦊', es: 'el zorro', ru: 'лиса', sound: 'El zorro es muy astuto.' },
  { emoji: '🐧', es: 'el pingüino', ru: 'пингвин', sound: 'El pingüino nada muy rápido.' },
  { emoji: '🐊', es: 'el cocodrilo', ru: 'крокодил', sound: 'El cocodrilo abre mucho la boca.' },
  { emoji: '🦜', es: 'el loro', ru: 'попугай', sound: 'El loro repite: ¡hola, hola!' },
  { emoji: '🐢', es: 'la tortuga', ru: 'черепаха', sound: 'La tortuga camina despacio.' },
  { emoji: '🦓', es: 'la cebra', ru: 'зебра', sound: 'La cebra tiene rayas blancas y negras.' },
  { emoji: '🦛', es: 'el hipopótamo', ru: 'бегемот', sound: 'El hipopótamo vive en el agua.' }
];

var STORY_PROMPTS = [
  { q: 'Где всё начинается?', opts: [
    { es: 'Había una mañana de sol en Madrid.', ru: 'Было солнечное утро в Мадриде.' },
    { es: 'Era una noche de luna en la playa.', ru: 'Была лунная ночь на пляже.' },
    { es: 'Era un día de lluvia en un pueblo pequeño.', ru: 'Был дождливый день в маленьком городке.' }
  ] },
  { q: 'Кто встретился Люсии?', opts: [
    { es: 'Lucía encontró un gato muy hablador.', ru: 'Люсия встретила очень разговорчивого кота.' },
    { es: 'Lucía conoció a un niño con un mapa misterioso.', ru: 'Люсия познакомилась с мальчиком с таинственной картой.' },
    { es: 'Lucía vio un loro brillante en un árbol.', ru: 'Люсия увидела яркого попугая на дереве.' }
  ] },
  { q: 'Куда они пошли?', opts: [
    { es: 'Fueron juntos al parque.', ru: 'Они вместе пошли в парк.' },
    { es: 'Fueron a una panadería con olor a pan.', ru: 'Они пошли в пекарню с запахом хлеба.' },
    { es: 'Fueron al puerto a ver los barcos.', ru: 'Они пошли в порт смотреть на корабли.' }
  ] },
  { q: 'Что они нашли?', opts: [
    { es: 'Encontraron una caja con flores y estrellas.', ru: 'Они нашли коробку с цветами и звёздами.' },
    { es: 'Encontraron un mapa para llegar a una isla.', ru: 'Они нашли карту к острову.' },
    { es: 'Encontraron una canción escrita en un papel.', ru: 'Они нашли песенку, написанную на бумаге.' }
  ] },
  { q: 'Что случилось потом?', opts: [
    { es: 'De pronto empezó a llover, y se escondieron bajo un árbol.', ru: 'Вдруг пошёл дождь, и они спрятались под деревом.' },
    { es: 'De pronto vino un perro y quiso jugar.', ru: 'Вдруг пришла собака и захотела играть.' },
    { es: 'De pronto el cielo se llenó de globos.', ru: 'Вдруг небо наполнилось воздушными шарами.' }
  ] },
  { q: 'Как закончилась история?', opts: [
    { es: 'Al final, Lucía sonrió y dijo: «¡Qué día tan bonito!»', ru: 'В конце Люсия улыбнулась и сказала: «Какой красирый день!»' },
    { es: 'Al final, todos comieron helado y volvieron a casa.', ru: 'В конце все съели мороженое и вернулись домой.' },
    { es: 'Al final, la aventura se convirtió en una canción.', ru: 'В конце приключение превратилось в песенку.' }
  ] }
];

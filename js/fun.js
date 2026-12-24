// Кухня, песенки, быстрые вопросы, аксессуары и домик
var RECIPES = [
  { id: 'tortilla', emoji: '🍳', es: 'Tortilla de patatas', ru: 'Картофельная тортилья', region: 'Вся Испания', time: '40 минут',
    ing: [['patata','картошка'],['huevo','яйцо'],['cebolla','лук'],['aceite','масло'],['sal','соль']],
    steps: ['Почисти картошку и лук, нарежь тонкими ломтиками.', 'Обжарь на масле до мягкости.', 'Взбей яйца с солью и смешай с картошкой.', 'Вылей на сковороду, жарь по 5 минут с каждой стороны.', 'Скажи: ¡Que aproveche! — Приятного аппетита!'],
    tip: 'Настоящую тортилью переворачивают тарелкой.' },
  { id: 'paella', emoji: '🥘', es: 'Paella valenciana', ru: 'Валенсийская паэлья', region: 'Валенсия', time: '1 час',
    ing: [['arroz','рис'],['pollo','курица'],['marisco','морепродукты'],['tomate','помидор'],['azafrán','шафран'],['aceite','масло']],
    steps: ['Обжарь курицу и морепродукты в большой сковороде.', 'Добавь тёртый помидор и шафран.', 'Всыпь рис и залей водой.', 'Вари, не мешая, около 18 минут.', 'Дай паэлье отдохнуть 5 минут под полотенцем.'],
    tip: 'Хрустящая корочка на дне называется socarrat.' },
  { id: 'gazpacho', emoji: '🍅', es: 'Gazpacho andaluz', ru: 'Андалузский гаспачо', region: 'Андалусия', time: '15 минут',
    ing: [['tomate','помидор'],['pepino','огурец'],['pimiento','перец'],['ajo','чеснок'],['aceite','масло'],['vinagre','уксус']],
    steps: ['Порежь все овощи крупными кусками.', 'Положи их в блендер вместе с чесноком.', 'Добавь масло, уксус и соль.', 'Взбей до гладкости и охлади 1 час.', 'Подавай холодным — идеально в жару!'],
    tip: 'Гаспачо — холодный суп, его не варят.' },
  { id: 'churros', emoji: '🍫', es: 'Churros con chocolate', ru: 'Чуррос с шоколадом', region: 'Мадрид', time: '25 минут',
    ing: [['harina','мука'],['agua','вода'],['azúcar','сахар'],['chocolate','шоколад'],['aceite','масло']],
    steps: ['Вскипяти воду с сахаром и добавь муку.', 'Хорошо перемешай до теста.', 'Выдави тесто через кондитерский мешок в горячее масло.', 'Жарь до золотистого цвета.', 'Растопи шоколад и макай чуррос в него.'],
    tip: 'Мадридцы едят чуррос даже ночью — там есть круглосуточные чуррерии.' },
  { id: 'tostada', emoji: '🍞', es: 'Tostada con tomate', ru: 'Тост с помидором', region: 'Андалусия', time: '5 минут',
    ing: [['pan','хлеб'],['tomate','помидор'],['aceite','масло'],['sal','соль']],
    steps: ['Подсуши ломтик хлеба на сухой сковороде.', 'Натри его разрезанным помидором.', 'Полей оливковым маслом и посоли.'],
    tip: 'Это классический завтрак в андалузских кафе.' },
  { id: 'flan', emoji: '🍮', es: 'Flan casero', ru: 'Домашний флан', region: 'Вся Испания', time: '50 минут',
    ing: [['leche','молоко'],['huevo','яйцо'],['azúcar','сахар'],['vainilla','ваниль']],
    steps: ['Сделай карамель из сахара и налей в форму.', 'Взбей молоко, яйца и ваниль.', 'Вылей в форму и запекай на водяной бане 40 минут.', 'Охлади и переверни на тарелку.'],
    tip: 'Флан — самый любимый десерт в испанских семьях.' },
  { id: 'bravas', emoji: '🌶️', es: 'Patatas bravas', ru: 'Пататас бьавас', region: 'Мадрид', time: '30 минут',
    ing: [['patata','картошка'],['tomate','помидор'],['pimentón','паприка'],['aceite','масло']],
    steps: ['Порежь картошку кубиками и обжарь до хруста.', 'Сделай соус из помидора, паприки и масла.', 'Полей картошку соусом и посоли.'],
    tip: 'Это самая популярная тапа в Испании.' },
  { id: 'horchata', emoji: '🥤', es: 'Horchata de chufa', ru: 'Орчата из чуфы', region: 'Валенсия', time: '10 минут + ночь',
    ing: [['chufa','земляной миндаль'],['agua','вода'],['azúcar','сахар']],
    steps: ['Замочи чуфу в воде на ночь.', 'Взбей в блендере и процеди.', 'Добавь сахар и охлади.'],
    tip: 'Орчату пьют холодной в летнюю жару.' }
];

var SONGS = [
  { id: 'elefante', emoji: '🐘', title: 'Un elefante se balanceaba', ru: 'Слонёнок качался',
    lines: [['Un elefante se balanceaba','Слонёнок качался'],['sobre la tela de una araña.','на паутинке паука.'],['Como veía que resistía,','Увидев, что она держит,'],['fue a llamar a otro elefante.','он позвал ещё одного слона.']],
    note: 'Песенка-считалка: каждый круг добавляют ещё одного слона.' },
  { id: 'arroz', emoji: '🍚', title: 'Arroz con leche', ru: 'Рис с молоком',
    lines: [['Arroz con leche, me quiero casar','Рис с молоком — я хочу выйти замуж'],['con una señorita de la capital.','за барышню из столицы.'],['Que sepa coser, que sepa bordar,','Которая умеет шить и вышивать,'],['que sepa abrir la puerta para ir a jugar.','и открыть дверь, чтобы пойти играть.']],
    note: 'Классическая детская песенка Испании.' },
  { id: 'pollitos', emoji: '🐣', title: 'Los pollitos dicen', ru: 'Цыплята говорят',
    lines: [['Los pollitos dicen pío, pío, pío','Цыплята говорят: пио, пио, пио'],['cuando tienen hambre, cuando tienen frío.','когда голодны и когда им холодно.'],['La gallina busca el maíz y el trigo','Курочка ищет кукурузу и пшеницу'],['y les da la comida y les presta abrigo.','и даёт им еду, и согревает их.']],
    note: 'Очень известная песенка про цыплят.' },
  { id: 'cuerpo', emoji: '🧒', title: 'Cabeza, hombros, rodillas y pies', ru: 'Голова, плечи, колени и ноги',
    lines: [['Cabeza, hombros, rodillas y pies','Голова, плечи, колени и ноги'],['rodillas y pies, rodillas y pies.','колени и ноги, колени и ноги.'],['Cabeza, hombros, rodillas y pies','Голова, плечи, колени и ноги'],['y ya sabemos bailar.','и мы уже умеем танцевать.']],
    note: 'Поём и показываем части тела: голова → плечи → колени → ноги.' },
  { id: 'boton', emoji: '🔘', title: 'Debajo un botón', ru: 'Под пуговкой',
    lines: [['Debajo un botón, ton, ton,','Под пуговкой, тон, тон,'],['del señor Martín, tín, tín,','сеньора Мартина, тин, тин,'],['había un ratoncito, tic, tic,','жил маленький мышонок, тик, тик,'],['que al gato encontró, toc, toc.','которого встретил кот, ток, ток.']],
    note: 'Весёлая песенка со звуками — их придумывают на каждое слово.' }
];

var ASK_TOPICS = [
  { id: 'hola', emoji: '👋', q: 'Как поздороваться и познакомиться?', items: [
    ['¡Hola!','Привет!'],['Buenos días','Доброе утро'],['Buenas tardes','Добрый день'],['Buenas noches','Доброй ночи'],
    ['Me llamo…','Меня зовут…'],['¿Cómo te llamas?','Как тебя зовут?'],['Mucho gusto','Очень приятно'],['¿De dónde eres?','Откуда ты?'],['Soy de Rusia','Я из России']
  ], tip: 'На «Mucho gusto» отвечают тем же словом: «Mucho gusto».' },
  { id: 'cafe', emoji: '☕', q: 'Как сделать заказ в кафе?', items: [
    ['Un café, por favor','Кофе, пожалуйста'],['Un agua sin gas','Воду без газа'],['¿Qué me recomienda?','Что вы посоветуете?'],
    ['Un bocadillo de queso, por favor','Бутерброд с сыром, пожалуйста'],['Está delicioso','Это очень вкусно'],['La cuenta, por favor','Счёт, пожалуйста'],['Sin azúcar, por favor','Без сахара, пожалуйста']
  ], tip: 'В Испании «café con leche» — это кофе с молоком.' },
  { id: 'camino', emoji: '🗺️', q: 'Как спросить дорогу?', items: [
    ['¿Dónde está la plaza?','Где площадь?'],['¿Cómo llego al museo?','Как добраться до музея?'],['¿Está lejos?','Это далеко?'],
    ['A la derecha','Направо'],['A la izquierda','Налево'],['Todo recto','Прямо'],['Perdón, ¿es aquí?','Извините, это здесь?']
  ], tip: 'Если не поняла ответ, скажи: «Más despacio, por favor» — «Помедленнее, пожалуйста».' },
  { id: 'tienda', emoji: '🛍️', q: 'Что сказать в магазине?', items: [
    ['¿Cuánto cuesta?','Сколько стоит?'],['Es muy caro','Это очень дорого'],['¿Tiene otro color?','Есть другой цвет?'],
    ['Me lo llevo','Я это беру'],['¿Puedo pagar con tarjeta?','Можно заплатить картой?'],['Solo estoy mirando','Я просто смотрю']
  ], tip: 'Цену в Испании часто пишут с евро после числа: 3 €.' },
  { id: 'nada', emoji: '🤷', q: 'Если я не поняла, что сказать?', items: [
    ['No entiendo','Я не понимаю'],['¿Puedes repetir, por favor?','Можешь повторить, пожалуйста?'],['Más despacio, por favor','Помедленнее, пожалуйста'],
    ['¿Qué significa…?','Что значит…?'],['¿Cómo se dice… en español?','Как сказать… по-испански?'],['No sé','Я не знаю']
  ], tip: 'Начни с «No entiendo» — тебе сразу помогут.' },
  { id: 'amigo', emoji: '😄', q: 'Что сказать другу?', items: [
    ['¡Qué guay!','Как круто!'],['Me encanta','Мне очень нравится'],['¡Vamos!','Пошли!'],['¡Genial!','Отлично!'],
    ['Lo siento','Мне жаль'],['¡Feliz cumpleaños!','С днём рождения!'],['¿Te gusta?','Тебе нравится?'],['¡Qué bien!','Как хорошо!']
  ], tip: 'Испанцы часто добавляют «¡Qué…!»: ¡Qué guay! ¡Qué rico! ¡Qué bonito!' },
  { id: 'escuela', emoji: '🏫', q: 'Фразы для школы', items: [
    ['Buenos días, profesora','Доброе утро, учительница'],['¿Puedo entrar?','Можно войти?'],['¿Qué página?','Какая страница?'],
    ['No he hecho los deberes','Я не сделала домашнее задание'],['No lo sé','Я не знаю'],['¿Puedo salir?','Можно выйти?'],['Es fácil','Это легко']
  ], tip: 'Обращение к учителю — «profesor» или «profesora».' }
];

var ACCESSORIES = [
  { id: 'sombrero', emoji: '👒', name: 'Sombrero', ru: 'шляпа', price: 4 },
  { id: 'gafas', emoji: '🕶️', name: 'Gafas', ru: 'очки', price: 5 },
  { id: 'bufanda', emoji: '🧣', name: 'Bufanda', ru: 'шарф', price: 5 },
  { id: 'lazo', emoji: '🎀', name: 'Lazo', ru: 'бант', price: 4 },
  { id: 'corona', emoji: '👑', name: 'Corona', ru: 'корона', price: 10 },
  { id: 'flor', emoji: '🌸', name: 'Flor', ru: 'цветок', price: 3 }
];

var ROOM_ITEMS = [
  { id: 'cama', emoji: '🛏️', name: 'Cama', ru: 'кровать', price: 6 },
  { id: 'alfombra', emoji: '🟫', name: 'Alfombra', ru: 'ковёр', price: 5 },
  { id: 'planta', emoji: '🪴', name: 'Planta', ru: 'растение', price: 4 },
  { id: 'lampara', emoji: '💡', name: 'Lámpara', ru: 'лампа', price: 4 },
  { id: 'sillon', emoji: '🛋️', name: 'Sillón', ru: 'кресло', price: 7 },
  { id: 'ventana', emoji: '🪟', name: 'Ventana', ru: 'окно', price: 5 },
  { id: 'pisci', emoji: '🎾', name: 'Juguete', ru: 'игрушка', price: 3 },
  { id: 'cuadro', emoji: '🖼️', name: 'Cuadro', ru: 'картина', price: 6 }
];

var LANDMARKS = [
  { id: 'sagrada', img: 'img/landmarks/sagrada.jpg', name: 'Sagrada Família', ru: 'Саграда Фамилия', cityRu: 'Барселона', hint: 'Собор Гауди, который строят больше 140 лет' },
  { id: 'guell', img: 'img/landmarks/guell.jpg', name: 'Park Güell', ru: 'Парк Гуэль', cityRu: 'Барселона', hint: 'Сказочный парк с мозаикой и ящерицей' },
  { id: 'alhambra', img: 'img/landmarks/alhambra.jpg', name: 'Alhambra', ru: 'Альгамбра', cityRu: 'Гранада', hint: 'Дворец-крепость мавров с резными арками' },
  { id: 'plazamayor', img: 'img/landmarks/plazamayor.jpg', name: 'Plaza Mayor', ru: 'Пласа Майор', cityRu: 'Мадрид', hint: 'Главная площадь с арками и балконами' },
  { id: 'mezquita', img: 'img/landmarks/mezquita.jpg', name: 'Mezquita de Córdoba', ru: 'Мескита в Кордове', cityRu: 'Кордова', hint: 'Собор с сотнями красно-белых арок' },
  { id: 'plazasevilla', img: 'img/landmarks/plazasevilla.jpg', name: 'Plaza de España', ru: 'Площадь Испании', cityRu: 'Севилья', hint: 'Площадь с каналами и мостиками' },
  { id: 'acueducto', img: 'img/landmarks/acueducto.jpg', name: 'Acueducto de Segovia', ru: 'Акведук Сеговии', cityRu: 'Сеговия', hint: 'Древний водопровод из каменных блоков без раствора' },
  { id: 'artes', img: 'img/landmarks/artes.jpg', name: 'Ciudad de las Artes y las Ciencias', ru: 'Город искусств и наук', cityRu: 'Валенсия', hint: 'Футуристические белые здания у воды' },
  { id: 'puentenuevo', img: 'img/landmarks/puentenuevo.jpg', name: 'Puente Nuevo', ru: 'Пуэнте Нуэво', cityRu: 'Ронда', hint: 'Мост над глубоким ущельем' },
  { id: 'guggenheim', img: 'img/landmarks/guggenheim.jpg', name: 'Museo Guggenheim', ru: 'Музей Гуггенхайма', cityRu: 'Бильбао', hint: 'Музей из блестящих изогнутых пластин' },
  { id: 'santiago', img: 'img/landmarks/santiago.jpg', name: 'Catedral de Santiago', ru: 'Собор Сантьяго', cityRu: 'Сантьяго-де-Компостела', hint: 'Конечная точка пути паломников' },
  { id: 'teide', img: 'img/landmarks/teide.jpg', name: 'Teide', ru: 'Вулкан Тейде', cityRu: 'Тенерифе', hint: 'Самая высокая гора Испании' }
];

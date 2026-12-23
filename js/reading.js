// Mi español — курс «Весёлое чтение»: данные букв, слогов и слов
var READING_LETTERS = [
  { ch:'a', name:'а', sound:'Говорится просто «а» — рот широко открыт.', ex:'agua', exRu:'вода', anim:'🙌', animTxt:'Будто удивилась: «А-а-а!»', key:'pop' },
  { ch:'b', name:'бэ', sound:'Звук «б» — как губы хлопают.', ex:'boca', exRu:'рот', anim:'🐑', animTxt:'Бэ-э-э! Будто блеет овечка.', key:'bounce' },
  { ch:'c', name:'сэ', sound:'Перед a, o, u — «к», а перед e, i — «с».', ex:'casa', exRu:'дом', anim:'🐍', animTxt:'С-с-с! Будто шипит змея.', key:'slide' },
  { ch:'d', name:'дэ', sound:'Звук «д» — язык стучит в зубки.', ex:'dedo', exRu:'палец', anim:'👠', animTxt:'Д-д-д! Будто каблучки стучат по полу.', key:'tap' },
  { ch:'e', name:'э', sound:'Говорится «э» — как будто переспрашиваешь.', ex:'elefante', exRu:'слон', anim:'🤨', animTxt:'Э-э? Не расслышала!', key:'shake' },
  { ch:'f', name:'эфэ', sound:'Звук «ф» — как будто фыркаешь.', ex:'flor', exRu:'цветок', anim:'🦔', animTxt:'Ф-ф-ф! Будто фыркает ёжик.', key:'puff' },
  { ch:'g', name:'хэ', sound:'Перед e, i — «х», иначе — «г».', ex:'gato', exRu:'кот', anim:'🍵', animTxt:'Х-х-х! Будто дуешь на горячий чай.', key:'puff' },
  { ch:'h', name:'аче', sound:'Важно: «h» вообще не звучит! Она невидимка.', ex:'hola', exRu:'привет', anim:'👻', animTxt:'Рот открыла — а звука нет! hola читается «ола».', key:'fade' },
  { ch:'i', name:'и', sound:'Говорится «и» — как в слове «игла».', ex:'isla', exRu:'остров', anim:'😄', animTxt:'И-и-и! Будто смеёшься.', key:'pop' },
  { ch:'j', name:'хота', sound:'Звук «х» — горлышко напрягается.', ex:'jirafa', exRu:'жираф', anim:'🤧', animTxt:'Х-х-а! Будто кто-то чихнул.', key:'shake' },
  { ch:'k', name:'ка', sound:'Звук «к», но в испанском буква встречается редко.', ex:'kilo', exRu:'килограмм', anim:'😤', animTxt:'Кх-кх! Будто кашлянула.', key:'tap' },
  { ch:'l', name:'эле', sound:'Звук «л» — язык к нёбу.', ex:'luna', exRu:'луна', anim:'🎶', animTxt:'Ла-ла-ла! Будто поёшь песенку.', key:'slide' },
  { ch:'m', name:'эмэ', sound:'Звук «м» — губы сомкнуты.', ex:'mamá', exRu:'мама', anim:'😋', animTxt:'М-м-м! Будто что-то очень вкусное.', key:'bounce' },
  { ch:'n', name:'энэ', sound:'Звук «н» — язык на зубках.', ex:'nube', exRu:'облако', anim:'😒', animTxt:'Н-н-н! Будто недовольно мычишь.', key:'shake' },
  { ch:'ñ', name:'энье', sound:'Мягкое «нь» — как в слове «няня». Это отдельная буква!', ex:'niño', exRu:'ребёнок', anim:'🐣', animTxt:'Нь-нь-нь! Будто малыш дразнится.', key:'bounce' },
  { ch:'o', name:'о', sound:'Говорится «о» — губы круглые.', ex:'oso', exRu:'медведь', anim:'😮', animTxt:'О-о-о! Вот это да!', key:'pop' },
  { ch:'p', name:'пэ', sound:'Звук «п» — губы резко раскрываются.', ex:'pato', exRu:'утка', anim:'🎈', animTxt:'П! Будто лопнул шарик.', key:'pop' },
  { ch:'q', name:'ку', sound:'Всегда идёт с «u», а звучит как «к»: queso — «кесо».', ex:'queso', exRu:'сыр', anim:'🦉', animTxt:'Ку-ку! Будто кукушка.', key:'bounce' },
  { ch:'r', name:'эрэ', sound:'Звук «р» — кончик языка дрожит.', ex:'ratón', exRu:'мышка', anim:'🏍', animTxt:'Р-р-р! Будто рычит моторчик.', key:'shake' },
  { ch:'s', name:'эсэ', sound:'Звук «с» — как будто спускаешь шарик.', ex:'sol', exRu:'солнце', anim:'🎈', animTxt:'С-с-с! Воздух выходит из шарика.', key:'fade' },
  { ch:'t', name:'тэ', sound:'Звук «т» — язык стучит за зубками.', ex:'taza', exRu:'чашка', anim:'⏰', animTxt:'Тик-так! Будто тикают часы.', key:'tap' },
  { ch:'u', name:'у', sound:'Говорится «у» — губы трубочкой.', ex:'uva', exRu:'виноград', anim:'🕯️', animTxt:'У-у-у! Будто дуешь на свечку.', key:'puff' },
  { ch:'v', name:'увэ', sound:'Звучит почти как «б»: vaca — «бака».', ex:'vaca', exRu:'корова', anim:'🐄', animTxt:'В-в-бэ! Будто корова мычит.', key:'bounce' },
  { ch:'w', name:'увэ добле', sound:'Редкая буква, звучит как «у» + «б».', ex:'kiwi', exRu:'киви', anim:'🥝', animTxt:'У-б! Как будто «у» встретила «б».', key:'slide' },
  { ch:'x', name:'экис', sound:'Звучит «кс» — как в «xilófono».', ex:'xilófono', exRu:'ксилофон', anim:'🎹', animTxt:'Кс! Два звука слились в один.', key:'tap' },
  { ch:'y', name:'и грека', sound:'Звучит как «й» — «и грека» значит «и греческая».', ex:'yate', exRu:'яхта', anim:'⛵', animTxt:'Й-й-й! Будто лодка скользит по волнам.', key:'slide' },
  { ch:'z', name:'сэта', sound:'В Испании «z» звучит как «с»: zapato — «сапато».', ex:'zapato', exRu:'ботинок', anim:'🐝', animTxt:'С-с-с! Будто жужжит пчёлка.', key:'fade' }
];

var READING_SYLLABLES = [
  { row:'ma me mi mo mu', title:'С буквой m' },
  { row:'pa pe pi po pu', title:'С буквой p' },
  { row:'la le li lo lu', title:'С буквой l' },
  { row:'sa se si so su', title:'С буквой s' },
  { row:'ta te ti to tu', title:'С буквой t' },
  { row:'na ne ni no nu', title:'С буквой n' },
  { row:'ca que qui co cu', title:'С буквой c и q' },
  { row:'ga gue gui go gu', title:'С буквой g' },
  { row:'ra re ri ro ru', title:'С буквой r' },
  { row:'fa fe fi fo fu', title:'С буквой f' },
  { row:'ja je ji jo ju', title:'С буквой j' },
  { row:'va ve vi vo vu', title:'С буквой v' }
];

var READING_WORDS = [
  ['mamá','мама'],['papá','папа'],['sol','солнце'],['luna','луна'],['mesa','стол'],
  ['gato','кот'],['pato','утка'],['casa','дом'],['niño','ребёнок'],['agua','вода'],
  ['rojo','красный'],['verde','зелёный'],['hola','привет'],['gracias','спасибо'],['adiós','пока']
];

// Mi español — курсы: данные курсов и типов уроков
var COURSE_KINDS = {
  lesson: { name: 'Урок', icon: 'pencil', sub: 'обычный урок' },
  radio:  { name: 'Радио', icon: 'volume-2', sub: 'слушай и выбирай' },
  story:  { name: 'История', icon: 'book-open', sub: 'читаем и отвечаем' },
  talk:   { name: 'Разговор', icon: 'smile', sub: 'фразы и диалоги' },
  game:   { name: 'Мини-игра', icon: 'gamepad-2', sub: 'собери слово' }
};

var COURSES = [
  { id: 'game', name: 'Игровой', emoji: '🎮', desc: 'Учимся через мини-игры: собери слово, угадай по звуку, найди перевод.',
    kinds: ['game','lesson','radio','game','talk'],
    words: [
      ['hola','привет'],['gracias','спасибо'],['por favor','пожалуйста'],['adiós','пока'],['¿cómo estás?','как дела?'],
      ['bien','хорошо'],['mal','плохо'],['sí','да'],['no','нет'],['jugar','играть'],
      ['ganar','выигрывать'],['perder','проигрывать'],['amigo','друг'],['amiga','подруга'],['feliz','счастливый'],
      ['divertido','весёлый'],['otra vez','ещё раз'],['vale','ладно'],['vamos','пойдём'],['genial','классно']
    ] },
  { id: 'serious', name: 'Серьёзный', emoji: '📚', desc: 'Без игр: только задания, слова и правила. Для тех, кто любит учиться всерьёз.',
    kinds: ['lesson','story','talk','lesson','radio'],
    words: [
      ['estudiar','учиться'],['leer','читать'],['escribir','писать'],['hablar','говорить'],['escuchar','слушать'],
      ['pregunta','вопрос'],['respuesta','ответ'],['palabra','слово'],['frase','фраза'],['libro','книга'],
      ['cuaderno','тетрадь'],['lápiz','карандаш'],['clase','урок'],['tarea','домашнее задание'],['examen','экзамен'],
      ['regla','правило'],['idioma','язык'],['gramática','грамматика'],['ejemplo','пример'],['practicar','тренироваться']
    ] },
  { id: 'talk', name: 'Разговорный', emoji: '🗣', desc: 'Готовые фразы и диалоги: поздороваться, познакомиться, попросить и попрощаться.',
    kinds: ['talk','radio','story','talk','lesson'],
    words: [
      ['¡hola!','привет!'],['¿qué tal?','как дела?'],['me llamo…','меня зовут…'],['mucho gusto','очень приятно'],['¿cómo te llamas?','как тебя зовут?'],
      ['lo siento','извини'],['perdón','простите'],['gracias','спасибо'],['de nada','не за что'],['hasta luego','до скорого'],
      ['nos vemos','увидимся'],['¿qué quieres?','что ты хочешь?'],['quiero…','я хочу…'],['me gusta','мне нравится'],['no entiendo','я не понимаю'],
      ['¿puedes repetir?','можешь повторить?'],['claro','конечно'],['por supuesto','разумеется'],['bueno','хорошо'],['hasta mañana','до завтра']
    ] },
  { id: 'kids', name: 'Для малышей', emoji: '🧸', desc: 'Самые простые слова: семья, животные, цвета и числа. С песенками и картинками.',
    kinds: ['game','talk','radio','lesson','story'],
    words: [
      ['mamá','мама'],['papá','папа'],['gato','кот'],['perro','собака'],['sol','солнце'],
      ['luna','луна'],['agua','вода'],['pan','хлеб'],['rojo','красный'],['azul','синий'],
      ['verde','зелёный'],['grande','большой'],['pequeño','маленький'],['uno','один'],['dos','два'],
      ['tres','три'],['hola','привет'],['adiós','пока'],['gracias','спасибо'],['flor','цветок'],
      ['nube','облако'],['¿cómo estás?','как дела?']
    ] },
  { id: 'travel', name: 'Путешествия', emoji: '✈️', desc: 'Аэропорт, отель, кафе и дорога — всё, что пригодится в поездке.',
    kinds: ['talk','radio','lesson','story','game'],
    words: [
      ['viaje','путешествие'],['avión','самолёт'],['tren','поезд'],['billete','билет'],['hotel','отель'],
      ['maleta','чемодан'],['playa','пляж'],['montaña','гора'],['ciudad','город'],['país','страна'],
      ['mapa','карта'],['pasaporte','паспорт'],['aeropuerto','аэропорт'],['estación','вокзал'],['habitación','номер в отеле'],
      ['reserva','бронь'],['¿dónde está…?','где находится…?'],['a la derecha','направо'],['a la izquierda','налево'],['todo recto','прямо']
    ] },
  { id: 'food', name: 'Кухня и еда', emoji: '🍽', desc: 'Заказ в кафе, продукты и любимые блюда: паэлья, тортилья, чуррос.',
    kinds: ['game','talk','radio','lesson','story'],
    words: [
      ['paella','паэлья'],['tortilla','тортилья'],['gazpacho','гаспачо'],['churros','чуррос'],['comer','есть'],
      ['beber','пить'],['huevo','яйцо'],['pescado','рыба'],['carne','мясо'],['queso','сыр'],
      ['pan','хлеб'],['fruta','фрукт'],['verdura','овощ'],['café','кофе'],['agua','вода'],
      ['té','чай'],['azúcar','сахар'],['sal','соль'],['la cuenta','счёт'],['delicioso','вкусный']
    ] },
  { id: 'music', name: 'Музыка и кино', emoji: '🎵', desc: 'Песни, сериалы и любимые фразы — слова, которые звучат каждый день.',
    kinds: ['radio','game','story','talk','lesson'],
    words: [
      ['música','музыка'],['canción','песня'],['cantar','петь'],['bailar','танцевать'],['guitarra','гитара'],
      ['película','фильм'],['cine','кино'],['actor','актёр'],['actriz','актриса'],['historia','история'],
      ['personaje','персонаж'],['concierto','концерт'],['favorito','любимый'],['escenario','сцена'],['bailarín','танцор'],
      ['ritmo','ритм'],['voz','голос'],['emoción','эмоция'],['bonito','красивый'],['famoso','известный']
    ] },
  { id: 'culture', name: 'Культура', emoji: '🏛', desc: 'Праздники, города и традиции испанского мира — история в словах.',
    kinds: ['story','talk','radio','lesson','game'],
    words: [
      ['fiesta','праздник'],['cultura','культура'],['historia','история'],['tradición','традиция'],['museo','музей'],
      ['plaza','площадь'],['iglesia','церковь'],['danza','танец'],['tango','танго'],['flamenco','фламенко'],
      ['país','страна'],['ciudad','город'],['bandera','флаг'],['héroe','герой'],['leyenda','легенда'],
      ['arte','искусство'],['pintor','художник'],['monumento','памятник'],['celebrar','праздновать'],['antiguo','древний']
    ] }
];

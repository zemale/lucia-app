// Mi español — мини-игра, радио, истории и разговоры

var GAME_PLACES = [
  {
    id: 'restaurant', name: 'Ресторан «Ла Паэлья»', emoji: '🍽', cls: 'g-rest',
    decor: [{em:'🪴',x:8,y:34},{em:'🕯️',x:46,y:20},{em:'🍷',x:62,y:32},{em:'🪑',x:16,y:66},{em:'🪑',x:84,y:70}],
    npcs: [
      { id: 'camarero', emoji: '🧑‍🍳', name: 'Официант Пабло', x: 80, y: 46, steps: [
        { say: '¡Hola! ¿Qué quieres comer?', ru: 'Привет! Что ты хочешь есть?', opts: [
          { es: 'Quiero paella, por favor.', ru: 'Я хочу паэлью, пожалуйста.', ok: true },
          { es: 'Soy una mesa.', ru: 'Я стол.' },
          { es: 'Hasta luego.', ru: 'До скорого.' }
        ]},
        { say: '¿Y para beber?', ru: 'А что будешь пить?', opts: [
          { es: 'Agua, por favor.', ru: 'Воду, пожалуйста.', ok: true },
          { es: 'Tengo hambre.', ru: 'Я голодна.' },
          { es: 'Buenos días.', ru: 'Доброе утро.' }
        ]},
        { say: '¡Muy bien! ¿Algo más?', ru: 'Отлично! Что-нибудь ещё?', opts: [
          { es: 'No, gracias. La cuenta, por favor.', ru: 'Нет, спасибо. Счёт, пожалуйста.', ok: true },
          { es: 'Soy un gato.', ru: 'Я кот.' },
          { es: '¿Dónde está el baño?', ru: 'Где туалет?' }
        ]}
      ]},
      { id: 'paco', emoji: '🧔', name: 'Пако', x: 20, y: 52, steps: [
        { say: '¡Hola! Me llamo Paco. ¿Y tú?', ru: 'Привет! Меня зовут Пако. А тебя?', opts: [
          { es: 'Mucho gusto, Paco.', ru: 'Очень приятно, Пако.', ok: true },
          { es: 'Tengo frío.', ru: 'Мне холодно.' },
          { es: 'La cuenta, por favor.', ru: 'Счёт, пожалуйста.' }
        ]},
        { say: '¿Te gusta la comida española?', ru: 'Тебе нравится испанская еда?', opts: [
          { es: 'Sí, me gusta mucho.', ru: 'Да, мне очень нравится.', ok: true },
          { es: 'Soy una silla.', ru: 'Я стул.' },
          { es: '¡Hasta mañana!', ru: 'До завтра!' }
        ]}
      ]},
      { id: 'gato', emoji: '🐈', name: 'Кот Маноло', x: 50, y: 18, steps: [
        { say: 'Miau…', ru: 'Мяу…', opts: [
          { es: '¿Quieres pescado?', ru: 'Хочешь рыбки?', ok: true },
          { es: 'La cuenta, por favor.', ru: 'Счёт, пожалуйста.' },
          { es: 'Buenas noches.', ru: 'Спокойной ночи.' }
        ]},
        { say: '¡Miau miau!', ru: 'Мяу-мяу!', opts: [
          { es: '¡Eres un gato muy guapo!', ru: 'Ты очень красивый кот!', ok: true },
          { es: '¿Dónde está el museo?', ru: 'Где музей?' },
          { es: 'Soy un tren.', ru: 'Я поезд.' }
        ]}
      ]}
    ]
  },
  {
    id: 'hospital', name: 'Больница', emoji: '🏥', cls: 'g-hosp',
    decor: [{em:'🛏️',x:10,y:74},{em:'🩺',x:40,y:22},{em:'💊',x:64,y:26},{em:'🪟',x:50,y:12},{em:'🧸',x:88,y:20}],
    npcs: [
      { id: 'doctora', emoji: '👩‍⚕️', name: 'Доктор Мария', x: 78, y: 44, steps: [
        { say: '¿Qué te duele?', ru: 'Что у тебя болит?', opts: [
          { es: 'Me duele la cabeza.', ru: 'У меня болит голова.', ok: true },
          { es: 'Quiero paella.', ru: 'Я хочу паэлью.' },
          { es: 'Soy profesora.', ru: 'Я учительница.' }
        ]},
        { say: '¿Tienes fiebre?', ru: 'У тебя температура?', opts: [
          { es: 'No, creo que no.', ru: 'Нет, кажется, нет.', ok: true },
          { es: 'Sí, soy un perro.', ru: 'Да, я собака.' },
          { es: 'Gracias por la cuenta.', ru: 'Спасибо за счёт.' }
        ]},
        { say: 'Bebe agua y descansa.', ru: 'Пей воду и отдыхай.', opts: [
          { es: 'Vale, doctora. Gracias.', ru: 'Хорошо, доктор. Спасибо.', ok: true },
          { es: '¡Que aproveche!', ru: 'Приятного аппетита!' },
          { es: 'Hasta mañana, mesa.', ru: 'До завтра, стол.' }
        ]}
      ]},
      { id: 'nino', emoji: '🧒', name: 'Мальчик Луис', x: 24, y: 66, steps: [
        { say: '¡Hola! ¿Cómo estás?', ru: 'Привет! Как дела?', opts: [
          { es: 'Mal, me duele la barriga.', ru: 'Плохо, у меня болит живот.', ok: true },
          { es: 'Soy la doctora.', ru: 'Я доктор.' },
          { es: 'Dos y tres.', ru: 'Два и три.' }
        ]},
        { say: '¡Oh! ¿Quieres un caramelo?', ru: 'Ой! Хочешь конфетку?', opts: [
          { es: 'No, gracias. Estoy enferma.', ru: 'Нет, спасибо. Я болею.', ok: true },
          { es: 'Sí, quiero un coche.', ru: 'Да, я хочу машину.' },
          { es: 'La cuenta, por favor.', ru: 'Счёт, пожалуйста.' }
        ]}
      ]},
      { id: 'enfermera', emoji: '🧑‍⚕️', name: 'Медсестра Клара', x: 54, y: 20, steps: [
        { say: 'Buenos días. ¿Cómo te llamas?', ru: 'Доброе утро. Как тебя зовут?', opts: [
          { es: 'Me llamo Sofía.', ru: 'Меня зовут София.', ok: true },
          { es: 'Estoy en Madrid.', ru: 'Я в Мадриде.' },
          { es: 'Tengo tres años.', ru: 'Мне три года.' }
        ]},
        { say: '¿Vives cerca del hospital?', ru: 'Ты живёшь рядом с больницей?', opts: [
          { es: 'Sí, muy cerca.', ru: 'Да, очень близко.', ok: true },
          { es: 'Sí, quiero agua.', ru: 'Да, я хочу воды.' },
          { es: 'No, soy un hospital.', ru: 'Нет, я больница.' }
        ]}
      ]}
    ]
  },
  {
    id: 'city', name: 'Городская площадь', emoji: '🏙', cls: 'g-city',
    decor: [{em:'⛲',x:50,y:56},{em:'🌳',x:10,y:24},{em:'🌳',x:88,y:26},{em:'🏛️',x:50,y:10},{em:'🌻',x:32,y:80},{em:'🌻',x:72,y:82}],
    npcs: [
      { id: 'vecino', emoji: '🧑', name: 'Сеньор Хуан', x: 24, y: 46, steps: [
        { say: '¡Hola! ¿Buscas el museo?', ru: 'Привет! Ищешь музей?', opts: [
          { es: 'Sí, ¿dónde está?', ru: 'Да, где он?', ok: true },
          { es: 'Tengo tres años.', ru: 'Мне три года.' },
          { es: 'Me gusta bailar flamenco.', ru: 'Я люблю танцевать фламенко.' }
        ]},
        { say: 'Todo recto, junto a la plaza.', ru: 'Прямо, рядом с площадью.', opts: [
          { es: '¡Gracias! Vamos.', ru: 'Спасибо! Пойдём.', ok: true },
          { es: 'La cuenta, por favor.', ru: 'Счёт, пожалуйста.' },
          { es: 'Soy una vaca.', ru: 'Я корова.' }
        ]}
      ]},
      { id: 'vendedora', emoji: '👩', name: 'Роса с чуррос', x: 78, y: 58, steps: [
        { say: '¿Quieres un churro? Son deliciosos.', ru: 'Хочешь чуррос? Они очень вкусные.', opts: [
          { es: '¡Sí, me encantan!', ru: 'Да, я их обожаю!', ok: true },
          { es: 'Soy un libro.', ru: 'Я книга.' },
          { es: 'Buenas noches.', ru: 'Спокойной ночи.' }
        ]},
        { say: 'Dos euros, por favor.', ru: 'Два евро, пожалуйста.', opts: [
          { es: 'Aquí tienes. Gracias.', ru: 'Вот, возьми. Спасибо.', ok: true },
          { es: 'Tengo sueño.', ru: 'Я хочу спать.' },
          { es: 'Tres y cuatro.', ru: 'Три и четыре.' }
        ]}
      ]},
      { id: 'musico', emoji: '🎸', name: 'Музыкант Диего', x: 52, y: 26, steps: [
        { say: '¿Te gusta la música española?', ru: 'Тебе нравится испанская музыка?', opts: [
          { es: 'Sí, ¿tocas tú?', ru: 'Да, а ты играешь?', ok: true },
          { es: 'Me duele la cabeza.', ru: 'У меня болит голова.' },
          { es: 'No soy una ciudad.', ru: 'Я не город.' }
        ]},
        { say: '¡Y también sé bailar flamenco!', ru: 'И ещё я умею танцевать фламенко!', opts: [
          { es: '¡Qué guay! ¡Enséñame!', ru: 'Классно! Научи меня!', ok: true },
          { es: 'La cuenta, por favor.', ru: 'Счёт, пожалуйста.' },
          { es: 'Soy un tren.', ru: 'Я поезд.' }
        ]}
      ]}
    ]
  }
];
var PLACE_ORDER = ['restaurant', 'hospital', 'city'];

var RADIO_SHOWS = [
  { title: 'La mañana de Paco', speaker: 'Пако, кот из Мадрида', lines: [
      { es: '¡Buenos días! Me llamo Paco y soy un gato.', ru: 'Доброе утро! Меня зовут Пако, и я кот.' },
      { es: 'Por la mañana bebo agua y como pescado.', ru: 'Утром я пью воду и ем рыбу.' },
      { es: 'Después voy al parque y hablo con los pájaros.', ru: 'Потом я иду в парк и разговариваю с птицами.' },
      { es: 'Los pájaros no me entienden, pero son muy simpáticos.', ru: 'Птицы меня не понимают, но они очень милые.' }
    ], questions: [
      { q: 'Что Пако пьёт утром?', opts: [ { es: 'agua', ru: 'воду', ok: true }, { es: 'café', ru: 'кофе' }, { es: 'leche', ru: 'молоко' } ] },
      { q: 'Кто такой Пако?', opts: [ { es: 'un gato', ru: 'кот', ok: true }, { es: 'un perro', ru: 'собака' }, { es: 'un profesor', ru: 'учитель' } ] },
      { q: 'Куда он идёт потом?', opts: [ { es: 'al parque', ru: 'в парк', ok: true }, { es: 'al hospital', ru: 'в больницу' }, { es: 'a la playa', ru: 'на пляж' } ] }
    ] },
  { title: 'En el mercado', speaker: 'Разговор на рынке', lines: [
      { es: '— ¡Hola! ¿Qué fruta quieres?', ru: '— Привет! Какой фрукт хочешь?' },
      { es: '— Quiero dos manzanas y un plátano, por favor.', ru: '— Хочу два яблока и банан, пожалуйста.' },
      { es: '— ¿Y esto?', ru: '— А это что?' },
      { es: '— ¡Ay! ¡Eso es un cactus!', ru: '— Ой! Это кактус!' }
    ], questions: [
      { q: 'Что хочет купить покупатель?', opts: [ { es: 'fruta', ru: 'фрукты', ok: true }, { es: 'pescado', ru: 'рыбу' }, { es: 'un libro', ru: 'книгу' } ] },
      { q: 'Сколько яблок он просит?', opts: [ { es: 'dos', ru: 'два', ok: true }, { es: 'tres', ru: 'три' }, { es: 'diez', ru: 'десять' } ] },
      { q: 'Что оказалось «это»?', opts: [ { es: 'un cactus', ru: 'кактус', ok: true }, { es: 'una manzana', ru: 'яблоко' }, { es: 'un gato', ru: 'кот' } ] }
    ] },
  { title: 'El tren a Sevilla', speaker: 'Разговор на вокзале', lines: [
      { es: '— ¡El tren sale a las ocho!', ru: '— Поезд уходит в восемь!' },
      { es: '— Tengo hambre. ¿Hay cafetería?', ru: '— Я голодна. Тут есть кафе?' },
      { es: '— Sí, pero el café cuesta cuatro euros.', ru: '— Да, но кофе стоит четыре евро.' },
      { es: '— ¿Cuatro euros? ¡Prefiero un bocadillo!', ru: '— Четыре евро? Я лучше возьму бутерброд!' }
    ], questions: [
      { q: 'Когда уходит поезд?', opts: [ { es: 'a las ocho', ru: 'в восемь', ok: true }, { es: 'a las cuatro', ru: 'в четыре' }, { es: 'a las once', ru: 'в одиннадцать' } ] },
      { q: 'Сколько стоит кофе?', opts: [ { es: 'cuatro euros', ru: 'четыре евро', ok: true }, { es: 'ocho euros', ru: 'восемь евро' }, { es: 'dos euros', ru: 'два евро' } ] },
      { q: 'Что предпочитает пассажирка?', opts: [ { es: 'un bocadillo', ru: 'бутерброд', ok: true }, { es: 'un café', ru: 'кофе' }, { es: 'nada', ru: 'ничего' } ] }
    ] },
  { title: 'La clase de español', speaker: 'Рассказ про урок испанского', lines: [
      { es: 'Hoy es lunes. A las nueve empieza la clase.', ru: 'Сегодня понедельник. В девять начинается урок.' },
      { es: 'Nuestro profesor se llama Don Juan.', ru: 'Нашего учителя зовут дон Хуан.' },
      { es: 'Él siempre dice: «Agua y sonrisa, es la mejor receta».', ru: 'Он всегда говорит: «Вода и улыбка — лучший рецепт».' },
      { es: 'Hoy hablamos de los países: España tiene el flamenco y México tiene los tacos.', ru: 'Сегодня говорим о странах: в Испании есть фламенко, а в Мексике — тако.' }
    ], questions: [
      { q: 'Как зовут учителя?', opts: [ { es: 'Don Juan', ru: 'дон Хуан', ok: true }, { es: 'Don Paco', ru: 'дон Пако' }, { es: 'Señor Madrid', ru: 'сеньор Мадрид' } ] },
      { q: 'Что он всегда говорит?', opts: [ { es: '«Agua y sonrisa»', ru: '«Вода и улыбка»', ok: true }, { es: '«Tacos y flamenco»', ru: '«Тако и фламенко»' }, { es: '«Cuatro euros»', ru: '«Четыре евро»' } ] },
      { q: 'Что есть в Мексике?', opts: [ { es: 'los tacos', ru: 'тако', ok: true }, { es: 'el flamenco', ru: 'фламенко' }, { es: 'los churros', ru: 'чуррос' } ] }
    ] }
];

var STORY_DIALOGS = [
  { title: 'El examen', lines: [
      { who: '👩‍🏫', es: '¿Cuánto es dos más dos?', ru: 'Сколько будет два плюс два?' },
      { who: '🧒', es: 'Cuatro.', ru: 'Четыре.' },
      { who: '👩‍🏫', es: '¡Muy bien! ¿Y cuánto es cuatro más cuatro?', ru: 'Отлично! А сколько будет четыре плюс четыре?' },
      { who: '🧒', es: '¡Ocho! Pero hoy no tengo calculadora.', ru: 'Восемь! Но сегодня у меня нет калькулятора.' },
      { who: '👩‍🏫', es: '¡Ay! ¡La memoria es mejor que la calculadora!', ru: 'Ой! Память лучше калькулятора!' },
      { who: '🧒', es: 'Sí, pero la memoria no me dice qué hay en mi mochila.', ru: 'Да, но память не говорит, что лежит в моём рюкзаке.' }
    ], questions: [
      { q: 'Сколько два плюс два?', opts: [ { es: 'cuatro', ru: 'четыре', ok: true }, { es: 'ocho', ru: 'восемь' }, { es: 'nada', ru: 'ничего' } ] },
      { q: 'Что нет у ученика?', opts: [ { es: 'una calculadora', ru: 'калькулятора', ok: true }, { es: 'una mochila', ru: 'рюкзака' }, { es: 'un libro', ru: 'книги' } ] },
      { q: 'Что лежит в рюкзаке?', opts: [ { es: 'los tacos', ru: 'тако', ok: true }, { es: 'un gato', ru: 'кот' }, { es: 'una pizza', ru: 'пицца' } ] }
    ] },
  { title: 'El perro y la pelota', lines: [
      { who: '🐶', es: '¿Dónde está mi pelota?', ru: 'Где мой мячик?' },
      { who: '🐈', es: 'No sé. ¿Qué pelota?', ru: 'Не знаю. Какой мячик?' },
      { who: '🐶', es: 'La roja, la de siempre.', ru: 'Красный, тот самый.' },
      { who: '🐈', es: 'Ah… ¿la roja y grande?', ru: 'А… большой красный?' },
      { who: '🐶', es: '¡Sí! ¡La roja y grande!', ru: 'Да! Большой красный!' },
      { who: '🐈', es: 'No me gusta, pero por eso es muy buena almohada.', ru: 'Не люблю его, но зато он очень хорошая подушка.' }
    ], questions: [
      { q: 'Какой мячик ищет пёс?', opts: [ { es: 'rojo y grande', ru: 'большой и красный', ok: true }, { es: 'azul y pequeño', ru: 'маленький и синий' }, { es: 'verde', ru: 'зелёный' } ] },
      { q: 'Что кошка делает с мячиком?', opts: [ { es: 'lo usa de almohada', ru: 'спит на нём как на подушке', ok: true }, { es: 'lo come', ru: 'едет его' }, { es: 'lo vende', ru: 'продаёт его' } ] },
      { q: 'Кто спрятал мячик?', opts: [ { es: 'el gato', ru: 'кот', ok: true }, { es: 'el perro', ru: 'пёс' }, { es: 'la profesora', ru: 'учительница' } ] }
    ] },
  { title: 'En la escuela', lines: [
      { who: '👦', es: '¿Por qué llegas tarde?', ru: 'Почему ты опаздываешь?' },
      { who: '👧', es: 'Porque el perro come mi tarea.', ru: 'Потому что собака съела мою домашку.' },
      { who: '👦', es: '¡Eso es mentira! Tú no tienes perro.', ru: 'Это неправда! У тебя нет собаки.' },
      { who: '👧', es: '¡No! ¡Tú eres mi perro, y siempre dices «miau»!', ru: 'Нет! Ты моя собака и всё время говоришь «мяу»!' },
      { who: '👦', es: '¡Soy una rana, no un perro!', ru: 'Я лягушка, а не собака!' },
      { who: '👧', es: '¡Ja, ja, ja!', ru: 'Ха-ха-ха!' }
    ], questions: [
      { q: 'Почему девочка опаздывает?', opts: [ { es: 'el perro come su tarea', ru: 'собака съела домашку', ok: true }, { es: 'tiene sueño', ru: 'она хочет спать' }, { es: 'busca el museo', ru: 'она ищет музей' } ] },
      { q: 'Кем представился мальчик?', opts: [ { es: 'una rana', ru: 'лягушкой', ok: true }, { es: 'un perro', ru: 'собакой' }, { es: 'un gato', ru: 'котом' } ] },
      { q: 'Какой звук он говорит?', opts: [ { es: 'miau', ru: 'мяу', ok: true }, { es: 'guau', ru: 'гав' }, { es: 'muu', ru: 'му' } ] }
    ] },
  { title: 'Una llamada', lines: [
      { who: '📞', es: '¿Diga? ¿Es la pizzería?', ru: 'Алло? Это пиццерия?' },
      { who: '🍕', es: 'Sí, ¿qué desea?', ru: 'Да, что желаете?' },
      { who: '📞', es: 'Quiero una pizza con todo.', ru: 'Хочу пиццу со всем.' },
      { who: '🍕', es: '¿Con todo? ¿Con piña?', ru: 'Со всем? С ананасом?' },
      { who: '📞', es: '¡Uf! ¡Con piña no! ¡Lo que sea menos piña!', ru: 'Уф! С ананасом — нет! Что угодно, только не ананас!' },
      { who: '🍕', es: 'Una pizza con todo y sin piña. ¿Algo más?', ru: 'Пицца со всем и без ананаса. Что-нибудь ещё?' },
      { who: '📞', es: '¡Sí! Una para mi dragón. Él come fuego… y pizza.', ru: 'Да! Ещё одну для моего дракона. Он ест огонь… и пиццу.' }
    ], questions: [
      { q: 'Куда звонит человек?', opts: [ { es: 'a la pizzería', ru: 'в пиццерию', ok: true }, { es: 'al hospital', ru: 'в больницу' }, { es: 'a la escuela', ru: 'в школу' } ] },
      { q: 'Что он не хочет?', opts: [ { es: 'piña', ru: 'ананас', ok: true }, { es: 'queso', ru: 'сыр' }, { es: 'tomate', ru: 'помидор' } ] },
      { q: 'Кто ещё ест пиццу?', opts: [ { es: 'un dragón', ru: 'дракон', ok: true }, { es: 'un perro', ru: 'собака' }, { es: 'una abuela', ru: 'бабушка' } ] }
    ] }
];

var TALK_SCENES = [
  { title: 'Знакомство', steps: [
      { say: '¡Hola! Me llamo Andrés. ¿Y tú?', ru: 'Привет! Меня зовут Андрес. А тебя?', opts: [
        { es: 'Me llamo Sofía.', ru: 'Меня зовут София.', ok: true }, { es: 'Tengo hambre.', ru: 'Я голодна.' }, { es: 'Hasta mañana.', ru: 'До завтра.' } ] },
      { say: '¿De dónde eres?', ru: 'Откуда ты?', opts: [
        { es: 'Soy de Rusia.', ru: 'Я из России.', ok: true }, { es: 'Soy un perro.', ru: 'Я собака.' }, { es: 'Tres euros.', ru: 'Три евро.' } ] },
      { say: '¿Qué idiomas hablas?', ru: 'На каких языках ты говоришь?', opts: [
        { es: 'Hablo ruso y un poco de español.', ru: 'Говорю по-русски и немного по-испански.', ok: true }, { es: 'Hablo agua.', ru: 'Я говорю вода.' }, { es: 'Hablo tres euros.', ru: 'Я говорю три евро.' } ] },
      { say: '¿Te gusta España?', ru: 'Тебе нравится Испания?', opts: [
        { es: 'Sí, me gusta mucho.', ru: 'Да, мне очень нравится.', ok: true }, { es: 'Sí, es un lunes.', ru: 'Да, это понедельник.' }, { es: 'No, gracias, la cuenta.', ru: 'Нет, спасибо, счёт.' } ] }
    ] },
  { title: 'В кафе', steps: [
      { say: '¡Hola! ¿Qué quieres beber?', ru: 'Привет! Что будешь пить?', opts: [
        { es: 'Agua, por favor.', ru: 'Воду, пожалуйста.', ok: true }, { es: 'Soy un pepino.', ru: 'Я огурец.' }, { es: '¡Buenas noches!', ru: 'Спокойной ночи!' } ] },
      { say: '¿Con hielo?', ru: 'Со льдом?', opts: [
        { es: 'Sí, por favor.', ru: 'Да, пожалуйста.', ok: true }, { es: 'Tengo dos años.', ru: 'Мне два года.' }, { es: 'El museo está allí.', ru: 'Музей там.' } ] },
      { say: '¿Algo de comer?', ru: 'Что-нибудь поесть?', opts: [
        { es: 'Un bocadillo, por favor.', ru: 'Бутерброд, пожалуйста.', ok: true }, { es: 'Soy una mesa.', ru: 'Я стол.' }, { es: 'Hasta luego, tren.', ru: 'До скорого, поезд.' } ] },
      { say: 'Son cinco euros. ¿Efectivo?', ru: 'Пять евро. Наличными?', opts: [
        { es: 'Sí, aquí tienes.', ru: 'Да, вот, возьми.', ok: true }, { es: 'No entiendo el sol.', ru: 'Я не понимаю солнце.' }, { es: 'Quiero bailar.', ru: 'Я хочу танцевать.' } ] }
    ] },
  { title: 'На улице', steps: [
      { say: 'Perdón, ¿dónde está el museo?', ru: 'Извините, где музей?', opts: [
        { es: 'Todo recto, junto a la plaza.', ru: 'Прямо, рядом с площадью.', ok: true }, { es: 'Tengo frío.', ru: 'Мне холодно.' }, { es: 'Soy un gato.', ru: 'Я кот.' } ] },
      { say: '¿Está lejos?', ru: 'Это далеко?', opts: [
        { es: 'No, está cerca.', ru: 'Нет, близко.', ok: true }, { es: 'Sí, quiero agua.', ru: 'Да, я хочу воды.' }, { es: 'No, soy un museo.', ru: 'Нет, я музей.' } ] },
      { say: '¿Hay una parada de autobús?', ru: 'Тут есть автобусная остановка?', opts: [
        { es: 'Sí, a la derecha.', ru: 'Да, направо.', ok: true }, { es: 'La cuenta, por favor.', ru: 'Счёт, пожалуйста.' }, { es: 'Me duele la barriga.', ru: 'У меня болит живот.' } ] },
      { say: '¿El autobús va al centro?', ru: 'Автобус идёт в центр?', opts: [
        { es: 'Sí, va al centro.', ru: 'Да, идёт в центр.', ok: true }, { es: 'No, es un lunes.', ru: 'Нет, это понедельник.' }, { es: 'Gracias por el café.', ru: 'Спасибо за кофе.' } ] }
    ] },
  { title: 'В магазине', steps: [
      { say: '¿Cuánto cuesta la camiseta?', ru: 'Сколько стоит футболка?', opts: [
        { es: 'Diez euros.', ru: 'Десять евро.', ok: true }, { es: 'Tengo tres gatos.', ru: 'У меня три кота.' }, { es: 'Es un hospital.', ru: 'Это больница.' } ] },
      { say: '¿La tiene en azul?', ru: 'Она есть в синем цвете?', opts: [
        { es: 'Sí, aquí está.', ru: 'Да, вот она.', ok: true }, { es: '¡Que aproveche!', ru: 'Приятного аппетита!' }, { es: 'Soy la plaza.', ru: 'Я площадь.' } ] },
      { say: '¿Puedo pagar con tarjeta?', ru: 'Можно заплатить картой?', opts: [
        { es: 'Sí, claro.', ru: 'Да, конечно.', ok: true }, { es: 'No, gracias, hasta luego.', ru: 'Нет, спасибо, до скорого.' }, { es: 'Tengo hambre.', ru: 'Я голодна.' } ] },
      { say: '¿Me lo puede envolver?', ru: 'Можете это завернуть?', opts: [
        { es: 'Por supuesto.', ru: 'Разумеется.', ok: true }, { es: 'Soy un avión.', ru: 'Я самолёт.' }, { es: 'Buenos días, mesa.', ru: 'Доброе утро, стол.' } ] }
    ] }
];

var SCENES = { radio: RADIO_SHOWS, story: STORY_DIALOGS, talk: TALK_SCENES };

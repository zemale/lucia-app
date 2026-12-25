// Mi español — игра: буквы, слова, квиз, лавка, питомцы
(function(){
  var KEY = 'lucia_es_game_v1';
  var S = null;
  var ui = { view: 'home', letterSolved: false, letterWrong: null, letterHint: false, word: null, wordDone: false, quiz: null, trip: null, course: null, lesson: null };
  var bootNotes = [];

  var TRACE_WORDS = [
    { es: 'hola', ru: 'привет' }, { es: 'gato', ru: 'кот' }, { es: 'sol', ru: 'солнце' }, { es: 'mar', ru: 'море' },
    { es: 'pan', ru: 'хлеб' }, { es: 'flor', ru: 'цветок' }, { es: 'luna', ru: 'луна' }, { es: 'agua', ru: 'вода' },
    { es: 'café', ru: 'кофе' }, { es: 'playa', ru: 'пляж' }, { es: 'leche', ru: 'молоко' }, { es: 'queso', ru: 'сыр' }
  ];
  var ALL_WORDS = [];
  THEMES.forEach(function(t){ t.words.forEach(function(w){ ALL_WORDS.push({ es: w[0], ru: w[1], theme: t.name }); }); });

  function pad(n){ return n < 10 ? '0' + n : '' + n; }
  function todayStr(){ var d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function daysBetween(a, b){
    var A = a.split('-'), B = b.split('-');
    return Math.round((Date.UTC(B[0], B[1]-1, B[2]) - Date.UTC(A[0], A[1]-1, A[2])) / 86400000);
  }
  function load(){ try { var s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && typeof s === 'object') return s; } catch(e){} return null; }
  function save(){ try { localStorage.setItem(KEY, JSON.stringify(S)); } catch(e){} }
  function fresh(){ return { flags: 0, xp: 0, streak: 0, last: null, built: {}, letters: 0, words: 0, quizBest: 0, pets: {}, food: {}, active: null, dailyDate: null, dailyIdx: 0, trips: {}, course: null, courseDone: {}, known: {}, mistakes: {}, diary: [], cooked: {}, songs: {}, acc: {}, worn: null, house: {}, landmarks: {}, avatar: { char: 'carmen', outfit: 'sevillana', acc: [] } }; }

  function petDef(id){ for (var i = 0; i < PETS.length; i++) if (PETS[i].id === id) return PETS[i]; return null; }
  function foodDef(id){ for (var i = 0; i < FOODS.length; i++) if (FOODS[i].id === id) return FOODS[i]; return null; }
  function hasPet(id){ return !!(S.pets && S.pets[id]); }
  function petOk(id){ return hasPet(id) && S.pets[id].hunger > 0; }

  function decayPets(){
    var t = todayStr();
    Object.keys(S.pets).forEach(function(id){
      var p = S.pets[id];
      if (p.day !== t) {
        var d = daysBetween(p.day, t);
        if (d > 0) { p.hunger = Math.max(0, p.hunger - 25 * d); p.day = t; }
      }
    });
  }

  function ensureDay(){
    var t = todayStr();
    if (S.last === t) { decayPets(); return; }
    if (S.last) {
      var d = daysBetween(S.last, t);
      if (d === 1) S.streak += 1;
      else if (hasPet('llama') && petOk('llama')) bootNotes.push('Лама спасла твой стрик');
      else if (d === 2 && hasPet('condor') && petOk('condor')) bootNotes.push('Кондор сохранил стрик');
      else S.streak = 1;
    } else S.streak = 1;
    S.last = t;
    decayPets();
    if (hasPet('chihuahua') && petOk('chihuahua')) { S.flags += 1; bootNotes.push('Чиуауа принёс +1 флаг'); }
    if (S.dailyDate !== t) { S.dailyDate = t; S.dailyIdx = Math.floor(Date.now() / 86400000) % ALL_WORDS.length; }
    save();
  }

  function levelInfo(){ var lv = Math.floor(S.xp / 120) + 1; return { lv: lv, cur: S.xp % 120, max: 120 }; }

  var TITLES = [
    { min: 1, name: 'Новичок' },
    { min: 2, name: 'Ученица' },
    { min: 4, name: 'Говорунья' },
    { min: 6, name: 'Рассказчица' },
    { min: 8, name: 'Звезда Испании' }
  ];
  function titleInfo(){
    var lv = levelInfo().lv, t = TITLES[0];
    TITLES.forEach(function(x){ if (lv >= x.min) t = x; });
    return t;
  }
  var FRAMES = [
    { min: 1, cls: 'fr1', name: 'Заря' },
    { min: 3, cls: 'fr2', name: 'Олива' },
    { min: 5, cls: 'fr3', name: 'Фламенко' },
    { min: 8, cls: 'fr4', name: 'Золото' }
  ];
  function frameInfo(){
    var lv = levelInfo().lv, f = FRAMES[0];
    FRAMES.forEach(function(x){ if (lv >= x.min) f = x; });
    return f;
  }
  function badgeList(){
    var known = Object.keys(S.known || {}).length;
    var cooked = Object.keys(S.cooked || {}).length;
    var songs = Object.keys(S.songs || {}).length;
    var trips = Object.keys(S.trips || {}).length;
    var pets = Object.keys(S.pets || {}).length;
    var lessons = 0;
    COURSES.forEach(function(c){ lessons += courseProg(c.id); });
    return [
      { ic: '👣', name: 'Первый шаг', got: S.xp > 0 },
      { ic: '🔥', name: '3 дня подряд', got: S.streak >= 3 },
      { ic: '🌿', name: 'Неделя подряд', got: S.streak >= 7 },
      { ic: '🔤', name: '20 букв', got: S.letters >= 20 },
      { ic: '🧩', name: '20 слов собрано', got: S.words >= 20 },
      { ic: '📚', name: '20 слов знаешь', got: known >= 20 },
      { ic: '🗞️', name: '50 слов знаешь', got: known >= 50 },
      { ic: '🎓', name: '10 уроков', got: lessons >= 10 },
      { ic: '🥘', name: '3 блюда', got: cooked >= 3 },
      { ic: '🐑', name: 'Питомец', got: pets >= 1 },
      { ic: '🎵', name: 'Песня', got: songs >= 1 },
      { ic: '🗺️', name: 'Путешествие', got: trips >= 1 }
    ];
  }

  function addXp(n){
    var bi = leagueInfo().idx;
    var bonus = leagueInfo().L.bonus;
    S.xp += Math.round(n * (1 + bonus / 100));
    var ai = leagueInfo().idx;
    if (ai > bi) S._lgUp = LEAGUES[ai].name;
  }
  function addFlags(n){ S.flags += n; }

  function toast(msg){
    var el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(function(){ el.classList.remove('show'); }, 2100);
  }

  function speak(text){
    try {
      if (!('speechSynthesis' in window)) return;
      var u = new SpeechSynthesisUtterance(text);
      u.lang = 'es-ES'; u.rate = 0.9;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
    } catch(e){}
  }

  function shuffle(a){
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  function wallet(){
    return '<div class="wallet" title="Твои флаги"><span class="flag-es"></span><b>' + S.flags + '</b></div>';
  }
  function pagebar(title, back){
    return '<div class="pagebar">' +
      (back ? '<button class="iconbtn" data-act="go" data-view="' + back + '" aria-label="Назад">' + icon('arrow-left') + '</button>' : '<span class="iconbtn ghost"></span>') +
      '<div class="pagetitle">' + title + '</div>' + wallet() + '</div>';
  }

  // ---------- home ----------
  function renderHome(){
    var w = ALL_WORDS[S.dailyIdx % ALL_WORDS.length];
    var lv = levelInfo();
    var lg = leagueInfo();
    var petCount = Object.keys(S.pets).length;
    var html = pagebar('Mi español');
    html += '<div class="hero">' +
      '<div class="hero-top"><div><div class="hello">¡Hola!</div><div class="sub">Испанский с Люсией</div></div>' +
      '<div class="streak">' + icon('flame') + '<span>' + S.streak + '</span></div></div>' +
      '<button class="hero-ava" data-act="go" data-view="avatar"><span class="ha-pic ' + frameInfo().cls + '">' + AVA.svg(avaState().char, avaState().outfit, avaState().acc) + '</span>' +
      '<span class="ha-tx"><b>' + AVA.chars[avaState().char].name + '<em class="title-chip">' + titleInfo().name + '</em></b><small>' + AVA.outfits[avaState().outfit].name + ' · ур. ' + levelInfo().lv + '</small></span>' +
      '<span class="ha-go">Изменить ›</span></button>' +
      '<div class="hero-lv"><span>Лига «' + lg.L.name + '»</span><span>' + lg.cur + ' / ' + lg.need + ' опыта</span></div>' +
      '<div class="xpbar"><i style="width:' + Math.round(lg.cur / lg.need * 100) + '%"></i></div>' +
      '<button class="hero-league" data-act="go" data-view="leagues"><span class="hl-emb" style="--c1:' + lg.L.c1 + ';--soft:' + lg.L.soft + '">' + lg.L.svg + '</span>' +
      '<span class="hl-tx"><b>' + lg.L.es + '</b><small>' + (lg.next ? 'до лиги «' + lg.next.name + '» ещё ' + lg.left + ' опыта' : 'высшая лига 🌟') + '</small></span>' +
      '<span class="hl-go">Лиги ›</span></button></div>';

    html += '<div class="card daily">' +
      '<div class="eyebrow">Слово дня</div>' +
      '<div class="big-es">' + w.es + '</div><div class="ru">' + w.ru + '</div>' +
      '<button class="speak" data-act="speak" data-text="' + w.es + '">' + icon('volume-2') + '<span>Послушать</span></button></div>';

    html += '<div class="section-title">Игра</div>';
    html += '<div class="gamegrid">' +
      '<button class="gcard" data-act="go" data-view="letters">' +
        '<span class="gico">' + icon('type') + '</span><span class="gname">Буквы</span>' +
        '<span class="gsub">ñ, ll, rr, h — вставь пропущенную</span></button>' +
      '<button class="gcard" data-act="go" data-view="words">' +
        '<span class="gico">' + icon('layers') + '</span><span class="gname">Собери слово</span>' +
        '<span class="gsub">картинка + перевод → слово по буквам</span></button>' +
      '<button class="gcard alt" data-act="quiz-start">' +
        '<span class="gico">' + icon('sparkles') + '</span><span class="gname">Квиз</span>' +
        '<span class="gsub">5 вопросов, лучший результат: ' + S.quizBest + '</span></button>' +
      '<button class="gcard alt" data-act="go" data-view="shop">' +
        '<span class="gico">' + icon('store') + '</span><span class="gname">Лавка</span>' +
        '<span class="gsub">питомцы и корм за флаги</span></button>' +
      '</div>';

    var doneCount = 0;
    Object.keys(TRIPS).forEach(function(k){ if (S.trips && S.trips[k]) doneCount += 1; });
    html += '<button class="mapbtn" data-act="go" data-view="map">' +
      '<span class="mapbtn-ic">' + icon('map-pinned') + '</span>' +
      '<span class="mapbtn-tx"><b>Карта испанского мира</b><small>проживи один день в стране · пройдено ' + doneCount + ' из ' + Object.keys(TRIPS).length + '</small></span>' +
      icon('chevron-right') + '</button>';

    var activeC = courseById(S.course);
    var cdone = activeC ? courseProg(activeC.id) : 0;
    html += '<div class="section-title">Курсы</div>';
    html += '<button class="mapbtn coursebtn" data-act="go" data-view="courses">' +
      '<span class="mapbtn-ic">' + icon('graduation-cap') + '</span>' +
      '<span class="mapbtn-tx"><b>Курсы испанского</b><small>' + (activeC ? activeC.emoji + ' ' + activeC.name + ' · урок ' + Math.min(cdone + 1, activeC.kinds.length) + ' из ' + activeC.kinds.length : '8 курсов на выбор · дерево уроков') + '</small></span>' +
      icon('chevron-right') + '</button>';
    var rdDone = (S.reading && S.reading.done) ? Object.keys(S.reading.done).length : 0;
    html += '<button class="mapbtn" data-act="go" data-view="reading">' +
      '<span class="mapbtn-ic">📖</span>' +
      '<span class="mapbtn-tx"><b>Весёлое чтение</b><small>буквы по одной: звук, микрофон, анимация, прописи · ' + rdDone + ' из ' + READING_LETTERS.length + '</small></span>' +
      icon('chevron-right') + '</button>';
    var dictKnown = ALL_WORDS.length ? dictAll().filter(function(w){ return S.known[w.key]; }).length : 0;
    html += '<button class="mapbtn" data-act="go" data-view="dict">' +
      '<span class="mapbtn-ic">📚</span>' +
      '<span class="mapbtn-tx"><b>Мои слова</b><small>словарь выученных слов с поиском и озвучкой · ' + dictKnown + '</small></span>' +
      icon('chevron-right') + '</button>';
    var misCnt = Object.keys(S.mistakes || {}).length;
    html += '<button class="mapbtn" data-act="go" data-view="mistakes">' +
      '<span class="mapbtn-ic">🎯</span>' +
      '<span class="mapbtn-tx"><b>Ошибки дня</b><small>тренажёр из слов, где ты спотыкалась' + (misCnt ? ' · ' + misCnt : '') + '</small></span>' +
      icon('chevron-right') + '</button>';
    html += '<button class="mapbtn" data-act="go" data-view="trace">' +
      '<span class="mapbtn-ic">✍️</span>' +
      '<span class="mapbtn-tx"><b>Прописи слов</b><small>обводи слова пальцем по контуру · ' + Object.keys(S.trace || {}).length + ' из ' + TRACE_WORDS.length + '</small></span>' +
      icon('chevron-right') + '</button>';
    var cookedCnt = Object.keys(S.cooked || {}).length;
    html += '<button class="mapbtn" data-act="go" data-view="cocina">' +
      '<span class="mapbtn-ic">🍳</span>' +
      '<span class="mapbtn-tx"><b>Испанская кухня</b><small>8 блюд с рецептами и словами продуктов · приготовлено ' + cookedCnt + ' из ' + RECIPES.length + '</small></span>' +
      icon('chevron-right') + '</button>';
    var songsCnt = Object.keys(S.songs || {}).length;
    html += '<button class="mapbtn" data-act="go" data-view="songs">' +
      '<span class="mapbtn-ic">🎵</span>' +
      '<span class="mapbtn-tx"><b>Песенки</b><small>испанские песенки с переводом и озвучкой · ' + songsCnt + ' из ' + SONGS.length + '</small></span>' +
      icon('chevron-right') + '</button>';
    html += '<button class="mapbtn" data-act="go" data-view="ask">' +
      '<span class="mapbtn-ic">💬</span>' +
      '<span class="mapbtn-tx"><b>Спроси у Люсии</b><small>быстрые ответы: фразы, слова и что сказать в разных ситуациях</small></span>' +
      icon('chevron-right') + '</button>';
    var roomCnt = Object.keys(S.house || {}).length;
    html += '<button class="mapbtn" data-act="go" data-view="house">' +
      '<span class="mapbtn-ic">🏠</span>' +
      '<span class="mapbtn-tx"><b>Домик питомца</b><small>укрась комнатку для своих питомцев · ' + roomCnt + ' из ' + ROOM_ITEMS.length + '</small></span>' +
      icon('chevron-right') + '</button>';
    html += '<button class="mapbtn" data-act="go" data-view="memory">' +
      '<span class="mapbtn-ic">🧠</span>' +
      '<span class="mapbtn-tx"><b>Мемори</b><small>найди пары карточек с испанскими словами · побед: ' + Object.keys(S.memWin || {}).length + '</small></span>' +
      icon('chevron-right') + '</button>';
    html += '<button class="mapbtn" data-act="go" data-view="listen">' +
      '<span class="mapbtn-ic">🎧</span>' +
      '<span class="mapbtn-tx"><b>Аудирование</b><small>услышь фразу и выбери картинку · ' + Object.keys(S.listen || {}).length + ' из ' + LISTEN_ITEMS.length + '</small></span>' +
      icon('chevron-right') + '</button>';
    html += '<button class="mapbtn" data-act="go" data-view="phrases">' +
      '<span class="mapbtn-ic">🧩</span>' +
      '<span class="mapbtn-tx"><b>Конструктор фраз</b><small>собери фразу из слов · собрано: ' + Object.keys(S.phrases || {}).length + ' из ' + PHRASES.length + '</small></span>' +
      icon('chevron-right') + '</button>';
    html += '<button class="mapbtn" data-act="go" data-view="dialogs">' +
      '<span class="mapbtn-ic">💬</span>' +
      '<span class="mapbtn-tx"><b>Диалоги</b><small>в кафе, в аэропорту, знакомство · пройдено: ' + Object.keys(S.dialogs || {}).length + ' из ' + DIALOGS.length + '</small></span>' +
      icon('chevron-right') + '</button>';
    html += '<button class="mapbtn" data-act="go" data-view="holidays">' +
      '<span class="mapbtn-ic">🎉</span>' +
      '<span class="mapbtn-tx"><b>Праздники</b><small>Томатина, День мёртвых, Фальяс, Рождество · прочитано: ' + Object.keys(S.holidays || {}).length + ' из ' + HOLIDAYS.length + '</small></span>' +
      icon('chevron-right') + '</button>';
    html += '<button class="mapbtn" data-act="go" data-view="flagquiz">' +
      '<span class="mapbtn-ic">🏳️</span>' +
      '<span class="mapbtn-tx"><b>Флаги стран</b><small>угадай страну по флагу · выучено: ' + Object.keys(S.flagQuiz || {}).length + ' из ' + FLAGDATA.length + '</small></span>' +
      icon('chevron-right') + '</button>';
    html += '<button class="mapbtn" data-act="go" data-view="family">' +
      '<span class="mapbtn-ic">👨‍👩‍👧</span>' +
      '<span class="mapbtn-tx"><b>Семья</b><small>карточки родни по-испански · ' + Object.keys(S.family || {}).length + ' из ' + FAMILY.length + '</small></span>' +
      icon('chevron-right') + '</button>';
    html += '<button class="mapbtn" data-act="go" data-view="clothes">' +
      '<span class="mapbtn-ic">💃</span>' +
      '<span class="mapbtn-tx"><b>Испанская одежда</b><small>платье фламенко, мантилья, веер · ' + Object.keys(S.clothes || {}).length + ' из ' + CLOTHES.length + '</small></span>' +
      icon('chevron-right') + '</button>';
    html += '<button class="mapbtn" data-act="go" data-view="zoo">' +
      '<span class="mapbtn-ic">🦁</span>' +
      '<span class="mapbtn-tx"><b>Зоопарк</b><small>звери по-испански и как они говорят · ' + Object.keys(S.zoo || {}).length + ' из ' + ZOO.length + '</small></span>' +
      icon('chevron-right') + '</button>';
    html += '<button class="mapbtn" data-act="go" data-view="exam">' +
      '<span class="mapbtn-ic">📝</span>' +
      '<span class="mapbtn-tx"><b>Экзамен</b><small>12 вопросов из всего, что ты выучила' + (S.examBest ? ' · лучший: ' + S.examBest + '/12' : '') + '</small></span>' +
      icon('chevron-right') + '</button>';
    html += '<button class="mapbtn" data-act="go" data-view="diploma">' +
      '<span class="mapbtn-ic">🎓</span>' +
      '<span class="mapbtn-tx"><b>Диплом</b><small>твои достижения и прогресс</small></span>' +
      icon('chevron-right') + '</button>';
    var lmCnt = Object.keys(S.landmarks || {}).length;
    html += '<button class="mapbtn" data-act="go" data-view="landmarks">' +
      '<span class="mapbtn-ic">📸</span>' +
      '<span class="mapbtn-tx"><b>Достопримечательности</b><small>угадай место по фото · ' + lmCnt + ' из ' + LANDMARKS.length + '</small></span>' +
      icon('chevron-right') + '</button>';
    html += '<button class="mapbtn statsbtn" data-act="go" data-view="stats">' +
      '<span class="mapbtn-ic">' + icon('trophy') + '</span>' +
      '<span class="mapbtn-tx"><b>Статистика и дневник</b><small>уроки, слова и победы над трудными словами</small></span>' +
      icon('chevron-right') + '</button>';

    html += '<div class="section-title">Твой уголок</div>';
    if (petCount) {
      var homeIcons = Object.keys(S.pets).map(function(pid){ return '<span class="homepet">' + cicon(petDef(pid).icon) + '</span>'; }).join('');
      html += '<button class="widebtn" data-act="go" data-view="shop"><span class="homepets">' + homeIcons + '</span>' +
        '<span>Питомцы: ' + petCount + ' · лавка и корм</span>' + icon('chevron-right') + '</button>';
    } else {
      html += '<button class="widebtn" data-act="go" data-view="shop">' + icon('paw-print') +
        '<span>Питомцев пока нет — в лавку</span>' + icon('chevron-right') + '</button>';
    }

    html += '<div class="stats">' +
      '<div class="stat"><b>' + S.letters + '</b><span>букв</span></div>' +
      '<div class="stat"><b>' + S.words + '</b><span>слов</span></div>' +
      '<div class="stat"><b>' + S.flags + '</b><span>флагов</span></div></div>';

    return html;
  }

  // ---------- map ----------
  function tripDef(id){ return TRIPS[id] || null; }

  function renderMap(){
    var ids = Object.keys(TRIPS);
    var done = 0;
    var doneMap = {};
    ids.forEach(function(id){ if (S.trips && S.trips[id]) { done += 1; doneMap[id] = true; } });
    function decorate(svg){
      ids.forEach(function(id){
        if (!doneMap[id]) return;
        svg = svg.split('class="q ' + id + '"').join('class="q ' + id + ' done"');
        svg = svg.split('class="qlab" data-act="trip-open" data-id="' + id + '"').join('class="qlab done" data-act="trip-open" data-id="' + id + '"');
      });
      return svg;
    }
    var html = pagebar('Карта испанского мира', 'home');
    html += '<div class="mapintro"><span class="mapintro-ic">' + icon('map') + '</span>' +
      '<div><b>Выбери страну на карте</b><small>Нажми на оранжевую страну — и проживи там один день. Пройдено: ' + done + ' / ' + ids.length + '</small></div></div>';
    html += '<div class="maplegend">' +
      '<span><i class="mld mld-q"></i>квест</span>' +
      '<span><i class="mld mld-s"></i>говорят по-испански</span>' +
      '<span><i class="mld mld-w"></i>не говорят</span></div>';
    html += '<div class="mapcard"><div class="mapcard-h"><b>🇪🇸 Испания</b><small>Европа</small></div>' + decorate(MAP_SP) + '</div>';
    html += '<div class="mapcard"><div class="mapcard-h"><b>🌎 Латинская Америка</b><small>нажми на страну</small></div>' + decorate(MAP_LA) + '</div>';
    return html;
  }

  function renderTrip(){
    var t = ui.trip;
    if (!t) return renderMap();
    var tr = TRIPS[t.id];
    var c = null;
    for (var i = 0; i < COUNTRIES.length; i++) if (COUNTRIES[i].id === t.id) c = COUNTRIES[i];
    var total = tr.steps.length;
    var name = c ? c.name : t.id;
    var html = pagebar('Один день: ' + name, 'map');

    if (t.finished) {
      var earned = 3 + (S.trips && S.trips[t.id] ? 0 : 0);
      html += '<div class="card tripend">' +
        '<div class="tripend-flag">' + tr.flag + '</div>' +
        '<div class="tripend-title">¡Un día perfecto!</div>' +
        '<p>Ты прожила один день в стране «' + name + '». Теперь ты знаешь её слова, еду и обычаи.</p>' +
        '<div class="tripend-rew">' + icon('flag-es') + '<b>+3 флага</b> · +10 опыта</div>' +
        '<button class="btn btn-primary" data-act="go" data-view="map">На карту</button></div>';
      return html;
    }

    var st = tr.steps[t.idx];
    html += '<div class="tripprog"><span>Шаг ' + (t.idx + 1) + ' из ' + total + '</span>' +
      '<div class="tripprog-bar"><i style="width:' + Math.round((t.idx) / total * 100) + '%"></i></div>' +
      '<span class="tripprog-time">' + st.time + '</span></div>';

    html += '<div class="card tripcard">' +
      '<div class="tripflag">' + tr.flag + ' <span>' + st.title + '</span></div>' +
      '<p class="tripstory">' + st.story + '</p>' +
      '<div class="tripexp"><div class="tripexp-es">' + st.es + '</div><div class="tripexp-ru">' + st.ru + '</div>' +
        '<button class="speak" data-act="speak" data-text="' + st.es.replace(/"/g, '&quot;') + '">' + icon('volume-2') + '<span>Послушать</span></button></div>' +
      '<div class="tripfact"><span class="tripfact-ic">' + icon('sparkles') + '</span><div>' + st.fact + '</div></div>' +
      '</div>';

    html += '<div class="card tripq"><div class="tripq-q">' + st.q + '</div><div class="opts">';
    st.opts.forEach(function(o, i){
      var cls = 'opt';
      if (t.chosen !== null && t.chosen !== undefined) {
        if (i === st.a) cls += ' correct';
        else if (i === t.chosen) cls += ' wrong';
        else cls += ' disabled';
      } else if (t.wrong === i) { cls += ' wrong'; }
      html += '<button class="' + cls + '" data-act="trip-answer" data-i="' + i + '">' + o + '</button>';
    });
    html += '</div>';
    if (t.chosen !== null && t.chosen !== undefined) {
      html += '<button class="btn btn-primary" data-act="trip-next">' + (t.idx + 1 >= total ? 'Завершить день' : 'Дальше →') + '</button>';
    }
    html += '</div>';
    return html;
  }

  // ---------- letters ----------
  function currentLetter(){ return LETTER_TASKS[S.letters % LETTER_TASKS.length]; }

  function renderLetters(){
    var t = currentLetter();
    var solved = ui.letterSolved;
    var hint = ui.letterHint && hasPet('jaguar') && petOk('jaguar');
    var html = pagebar('Испанские буквы', 'home');
    html += '<div class="lead">Вставь пропущенную букву — и запомни правило.</div>';
    html += '<div class="counter">' + icon('type') + '<span>Задание ' + (S.letters % LETTER_TASKS.length + 1) + ' из ' + LETTER_TASKS.length + '</span></div>';
    html += '<div class="card lettercard">' +
      '<div class="letterword"><span>' + t.before + '</span><span class="slot ' + (solved ? 'is-ok' : (ui.letterWrong ? 'is-bad' : '')) + '">' + (solved ? t.answer : '?') + '</span><span>' + t.after + '</span></div>' +
      '<div class="ru">' + t.ru + '</div></div>';
    html += '<div class="opts">';
    t.opts.forEach(function(o){
      var cls = 'opt';
      if (solved) { if (o === t.answer) cls += ' correct'; else cls += ' disabled'; }
      else if (ui.letterWrong === o) cls += ' wrong';
      html += '<button class="' + cls + '" data-act="letter" data-v="' + o + '">' + o + '</button>';
    });
    html += '</div>';
    if (solved) {
      html += '<div class="feedback ok"><b>' + t.note + '</b><span>+1 флаг</span></div>';
      html += '<button class="btn btn-primary" data-act="letter-next">Следующая буква</button>';
    } else if (hint) {
      html += '<div class="feedback hint">' + icon('sparkles') + '<b>' + t.note + '</b></div>';
    } else if (hasPet('jaguar') && petOk('jaguar')) {
      html += '<button class="btn btn-soft hintbtn" data-act="letter-hint">' + icon('sparkles') + '<span>Подсказка ягуара</span></button>';
    }
    return html;
  }

  // ---------- words ----------
  function initWord(){
    var idx = S.words % BUILD_WORDS.length;
    var w = BUILD_WORDS[idx];
    var chars = w.es.split('');
    var pool = chars.map(function(c, i){ return { c: c, i: i }; });
    ui.word = { idx: idx, w: w, pool: shuffle(pool.slice()), picked: [], wrong: false, done: false };
  }

  function renderWords(){
    if (!ui.word) initWord();
    var st = ui.word, w = st.w;
    var need = w.es.length;
    var html = pagebar('Собери слово', 'home');
    html += '<div class="lead">Посмотри на картинку и перевод — и собери испанское слово.</div>';

    html += '<div class="card piccard">' +
      '<div class="pic">' + icon(w.icon) + '</div>' +
      '<div class="ru big">' + w.ru + '</div></div>';

    html += '<div class="slots">';
    for (var i = 0; i < need; i++) {
      var ch = st.picked[i] !== undefined ? st.pool[st.picked[i]].c : '';
      html += '<span class="slot small ' + (ch ? 'filled' : '') + (st.done ? ' is-ok' : '') + (st.wrong ? ' is-bad' : '') + '">' + (ch || '') + '</span>';
    }
    html += '</div>';

    if (st.done) {
      html += '<div class="feedback ok"><b>¡Muy bien! ' + w.es + ' — ' + w.ru + '</b><span>+2 флага</span></div>';
      html += '<div class="row"><button class="btn btn-ghost" data-act="speak" data-text="' + w.es + '">' + icon('volume-2') + '<span>Послушать</span></button>' +
        '<button class="btn btn-primary" data-act="word-next">Дальше</button></div>';
    } else {
      html += '<button class="btn btn-primary checkbtn" data-act="word-check"' + (st.picked.length < need ? ' disabled' : '') + '>Проверить</button>';
      html += '<div class="letterpool">';
      st.pool.forEach(function(p, i){
        var used = st.picked.indexOf(i) >= 0;
        html += '<button class="tile' + (used ? ' used' : '') + '" data-act="wtile" data-i="' + i + '"' + (used ? ' disabled' : '') + '>' + p.c + '</button>';
      });
      html += '</div>';
      html += '<button class="btn btn-soft clear" data-act="word-clear">' + icon('rotate-ccw') + '<span>Сбросить</span></button>';
    }
    return html;
  }

  // ---------- quiz ----------
  function startQuiz(){
    var pool = shuffle(ALL_WORDS.slice()).slice(0, 5);
    var items = pool.map(function(w){
      var wrong = shuffle(ALL_WORDS.filter(function(x){ return x.ru !== w.ru; })).slice(0, 3);
      var opts = shuffle([w].concat(wrong));
      return { es: w.es, ru: w.ru, opts: opts.map(function(o){ return o.ru; }) };
    });
    ui.quiz = { items: items, idx: 0, score: 0, chosen: null, removed: null, finished: false, gained: 0 };
    ui.view = 'quiz';
    render();
  }

  function renderQuiz(){
    var q = ui.quiz;
    if (!q) { ui.view = 'home'; return renderHome(); }
    var item = q.items[q.idx];
    var html = pagebar('Квиз', 'home');
    if (q.finished) {
      html += '<div class="card result">' +
        '<div class="res-ico">' + icon(q.score >= 4 ? 'award' : 'book-open') + '</div>' +
        '<h2>' + (q.score === 5 ? '¡Perfecto!' : q.score >= 3 ? '¡Muy bien!' : 'Хорошая попытка') + '</h2>' +
        '<div class="score">' + q.score + ' / 5</div>' +
        '<div class="xp">Получено флагов: ' + q.gained + '</div>' +
        '<button class="btn btn-primary" data-act="quiz-start">Ещё раз</button>' +
        '<button class="btn btn-soft" data-act="go" data-view="home">Домой</button></div>';
      return html;
    }
    html += '<div class="lead">Что это значит по-русски?</div>';
    html += '<div class="counter">' + icon('sparkles') + '<span>Вопрос ' + (q.idx + 1) + ' из 5</span></div>';
    html += '<div class="card quizcard"><div class="quizword">' + item.es + '</div>' +
      '<button class="speak" data-act="speak" data-text="' + item.es + '">' + icon('volume-2') + '<span>Послушать</span></button></div>';

    html += '<div class="opts">';
    item.opts.forEach(function(o, i){
      var cls = 'opt';
      var isCorrect = o === item.ru;
      if (q.removed === i) cls += ' disabled';
      if (q.chosen !== null) {
        if (isCorrect) cls += ' correct';
        else if (o === q.chosen) cls += ' wrong';
        else cls += ' disabled';
      }
      html += '<button class="' + cls + '" data-act="quiz-answer" data-i="' + i + '">' + o + '</button>';
    });
    html += '</div>';

    if (q.chosen === null && hasPet('jaguar') && petOk('jaguar') && q.removed === null) {
      html += '<button class="btn btn-soft hintbtn" data-act="quiz-hint">' + icon('sparkles') + '<span>Подсказка ягуара</span></button>';
    }
    if (q.chosen !== null) {
      var ok = q.chosen === item.ru;
      html += '<div class="feedback ' + (ok ? 'ok' : 'bad') + '"><b>' + (ok ? 'Верно! +1 флаг' : 'Правильно: ' + item.ru) + '</b></div>';
      html += '<button class="btn btn-primary" data-act="quiz-next">' + (q.idx === 4 ? 'Итоги' : 'Дальше') + '</button>';
    }
    return html;
  }

  // ---------- shop ----------
  function renderShop(){
    var html = pagebar('Лавка', 'home');
    html += '<div class="lead">Флаги копятся за игру. Трать их на питомцев и корм — всё на одном экране.</div>';

    var ownedIds = Object.keys(S.pets);
    var feedables = FOODS.filter(function(f){ return (S.food[f.id] || 0) > 0; });

    html += '<div class="section-title">Твои питомцы</div>';
    if (!ownedIds.length) {
      html += '<div class="card empty small"><div class="emptyico">' + icon('paw-print') + '</div>' +
        '<p>Пока никого нет. Выбери зверя ниже — он появится здесь, и его можно будет кормить.</p></div>';
    } else {
      html += '<div class="ownlist">';
      ownedIds.forEach(function(pid){
        var p = S.pets[pid], def = petDef(pid);
        html += '<div class="card petcard feedable">' +
          '<div class="pethead"><div class="petmed">' + cicon(def.icon) + '</div>' +
          '<div class="petinfo"><div class="petname">' + def.name + '</div>' +
          '<div class="petsub">' + def.sub + '</div>' +
          '<div class="petsupport">' + icon('sparkles') + '<span>' + def.support + '</span></div></div></div>' +
          '<div class="hungerrow"><span>Сытость</span><b>' + p.hunger + '%</b></div>' +
          '<div class="hunger"><i style="width:' + p.hunger + '%"></i></div>' +
          '<div class="mood' + (p.hunger > 0 ? '' : ' bad') + '">' + moodText(p.hunger) + '</div>';
        if (p.hunger >= 100) {
          html += '<div class="fedok">' + icon('check') + '<span>Сыт — спасибо!</span></div>';
        } else if (!feedables.length) {
          html += '<div class="feedhint">Корм закончился — купи ниже.</div>';
        } else {
          html += '<div class="feedrow">';
          feedables.forEach(function(f){
            html += '<button class="feed" data-act="feed" data-id="' + f.id + '" data-pet="' + pid + '">' +
              cicon(f.icon) + '<span class="feedname">' + f.ru + '</span><span class="feedqty">' + S.food[f.id] + ' шт.</span></button>';
          });
          html += '</div>';
        }
        html += '</div>';
      });
      html += '</div>';
    }

    html += '<div class="section-title">Еда для питомцев</div><div class="foodgrid">';
    FOODS.forEach(function(f){
      var cnt = S.food[f.id] || 0;
      html += '<div class="card foodcard">' +
        '<div class="foodico">' + cicon(f.id) + '</div>' +
        '<div class="foodes">' + f.es + '</div><div class="foodru">' + f.ru + '</div>' +
        '<button class="buybtn small" data-act="buy-food" data-id="' + f.id + '"><span class="flag-es sm"></span>' + f.price + '</button>' +
        (cnt ? '<div class="have">у тебя: ' + cnt + '</div>' : '') +
        '</div>';
    });
    html += '</div>';

    html += '<div class="section-title">Аксессуары для питомцев</div><div class="foodgrid">';
    ACCESSORIES.forEach(function(a){
      var has = !!(S.acc && S.acc[a.id]);
      var worn = S.worn === a.id;
      html += '<div class="card foodcard"><div class="foodico">' + a.emoji + '</div><div class="foodes">' + a.name + '</div><div class="foodru">' + a.ru + '</div>' +
        (has ? '<button class="buybtn small' + (worn ? ' worn' : '') + '" data-act="wear-acc" data-id="' + a.id + '">' + (worn ? 'Надето' : 'Надеть') + '</button>'
             : '<button class="buybtn small" data-act="buy-acc" data-id="' + a.id + '"><span class="flag-es sm"></span>' + a.price + '</button>') + '</div>';
    });
    html += '</div>';

    var waiting = PETS.filter(function(p){ return !hasPet(p.id); });
    if (waiting.length) {
      html += '<div class="section-title">Кого ещё можно взять</div><div class="petlist">';
      waiting.forEach(function(p){
        html += '<div class="card petcard">' +
          '<div class="petmed">' + cicon(p.icon) + '</div>' +
          '<div class="petinfo"><div class="petname">' + p.name + '</div>' +
          '<div class="petsub">' + p.sub + '</div>' +
          '<div class="petdesc">' + p.desc + '</div>' +
          '<div class="petsupport">' + icon('sparkles') + '<span>' + p.support + '</span></div></div>' +
          '<button class="buybtn" data-act="buy-pet" data-id="' + p.id + '"><span class="flag-es sm"></span>' + p.price + '</button>' +
          '</div>';
      });
      html += '</div>';
    }
    return html;
  }

  // ---------- pet ----------
  function activePet(){
    var ids = Object.keys(S.pets);
    if (!ids.length) return null;
    if (S.active && S.pets[S.active]) return S.active;
    S.active = ids[0];
    return S.active;
  }
  function moodText(h){
    if (h >= 80) return 'Сыт и счастлив';
    if (h >= 50) return 'В порядке';
    if (h > 0) return 'Проголодался';
    return 'Голодный — поддержка не работает';
  }

  function renderPet(){
    var id = activePet();
    if (!id) {
      return pagebar('Питомец', 'home') +
        '<div class="card empty">' + '<div class="emptyico">' + icon('paw-print') + '</div>' +
        '<h2>Пока никого нет</h2>' +
        '<p>Заработай флаги в «Буквах» и «Словах» и загляни в лавку.</p>' +
        '<button class="btn btn-primary" data-act="go" data-view="shop">В лавку</button></div>';
    }
    var ids = Object.keys(S.pets);
    var p = S.pets[id], def = petDef(id);
    var html = pagebar('Питомец', 'home');
    if (ids.length > 1) {
      html += '<div class="pettabs">';
      ids.forEach(function(pid){
        var pd = petDef(pid);
        html += '<button class="pettab' + (pid === id ? ' on' : '') + '" data-act="pet-select" data-id="' + pid + '">' + icon(pd.icon) + '</button>';
      });
      html += '</div>';
    }
    html += '<div class="card pethero">' +
      '<div class="petmed big">' + icon(def.icon) + (S.worn && accById(S.worn) ? '<span class="petacc">' + accById(S.worn).emoji + '</span>' : '') + '</div>' +
      '<h2>' + def.name + '</h2><div class="petsub">' + def.sub + '</div>' +
      '<div class="petdesc center">' + def.desc + '</div>' +
      '<div class="hungerlabel"><span>Сытость</span><b>' + p.hunger + '%</b></div>' +
      '<div class="hunger"><i style="width:' + p.hunger + '%"></i></div>' +
      '<div class="mood' + (p.hunger > 0 ? '' : ' bad') + '">' + moodText(p.hunger) + '</div>' +
      '<div class="petsupport big">' + icon('sparkles') + '<span>' + def.support + '</span></div>' +
      '</div>';

    html += '<div class="section-title">Покормить</div>';
    var owned = FOODS.filter(function(f){ return (S.food[f.id] || 0) > 0; });
    if (!owned.length) {
      html += '<div class="card empty small"><p>Еды пока нет.</p><button class="btn btn-soft" data-act="go" data-view="shop">Купить корм</button></div>';
    } else {
      html += '<div class="feedrow">';
      owned.forEach(function(f){
        html += '<button class="feed" data-act="feed" data-id="' + f.id + '">' + icon(f.icon) +
          '<span class="feedname">' + f.ru + '</span><span class="feedqty">' + S.food[f.id] + ' шт.</span></button>';
      });
      html += '</div>';
    }
    return html;
  }

  // ---------- render ----------

  // ---------- courses ----------
  function courseById(id){ for (var i = 0; i < COURSES.length; i++) if (COURSES[i].id === id) return COURSES[i]; return null; }
  function courseProg(id){ return (S.courseDone && S.courseDone[id]) || 0; }
  function cwords(c){ return c.words.map(function(w){ return { es: w[0], ru: w[1], key: w[0] + '|' + w[1] }; }); }
  function diaryAdd(entry){ S.diary.unshift(entry); if (S.diary.length > 40) S.diary.length = 40; }

  function renderCourses(){
    var html = pagebar('Курсы', 'home');
    html += '<div class="mapintro"><span class="mapintro-ic">' + icon('graduation-cap') + '</span><div><b>Выбери курс</b><small>8 курсов · своё дерево уроков · прогресс сохраняется</small></div></div>';
    var rdDone2 = (S.reading && S.reading.done) ? Object.keys(S.reading.done).length : 0;
    html += '<div class="card ccard"><div class="ccard-top"><span class="cemoji">📖</span><div class="ccard-tx"><b>Весёлое чтение</b><small>буквы испанского алфавита: звук → микрофон → анимация → прописи → найди букву</small></div></div>' +
      '<div class="cbar"><i style="width:' + Math.round(rdDone2 / READING_LETTERS.length * 100) + '%"></i></div>' +
      '<div class="ccard-bot"><span>' + rdDone2 + ' / ' + READING_LETTERS.length + ' букв</span>' +
      '<button class="cbtn" data-act="go" data-view="reading">' + (rdDone2 >= READING_LETTERS.length ? 'Повторить' : (rdDone2 ? 'Продолжить' : 'Начать')) + '</button></div></div>';
    COURSES.forEach(function(c){
      var done = courseProg(c.id), total = c.kinds.length, active = S.course === c.id;
      html += '<div class="card ccard' + (active ? ' on' : '') + '">' +
        '<div class="ccard-top"><span class="cemoji">' + c.emoji + '</span><div class="ccard-tx"><b>' + c.name + (active ? ' · сейчас' : '') + '</b><small>' + c.desc + '</small></div></div>' +
        '<div class="cbar"><i style="width:' + Math.round(done / total * 100) + '%"></i></div>' +
        '<div class="ccard-bot"><span>' + done + ' / ' + total + ' уроков</span>' +
        '<button class="cbtn" data-act="course-open" data-id="' + c.id + '">' + (done >= total ? 'Повторить' : (done ? 'Продолжить' : 'Начать')) + '</button></div></div>';
    });
    return html;
  }

  function renderCourse(){
    var c = courseById(ui.course);
    if (!c) return renderCourses();
    var done = courseProg(c.id);
    var html = pagebar(c.emoji + ' ' + c.name, 'courses');
    html += '<div class="mapintro"><span class="mapintro-ic">' + icon('layers') + '</span><div><b>Дерево уроков</b><small>' + c.desc + '</small></div></div>';
    html += '<div class="ctree">';
    c.kinds.forEach(function(kind, i){
      var k = COURSE_KINDS[kind];
      var state = i < done ? 'done' : (i === done ? 'now' : 'lock');
      var sub = state === 'lock' ? 'откроется после урока ' + i : (state === 'done' ? 'пройден — можно повторить' : k.sub);
      html += '<div class="crow ' + state + '">' +
        '<button class="cnode ' + state + '" data-act="lesson-start" data-i="' + i + '"' + (state === 'lock' ? ' disabled' : '') + '>' + icon(k.icon) + '</button>' +
        '<div class="ctx"><b>' + k.name + ' ' + (i + 1) + '</b><small>' + sub + '</small></div>' +
        (state === 'done' ? '<span class="cchk">' + icon('check') + '</span>' : '') +
        '</div>';
    });
    html += '</div>';
    if (done >= c.kinds.length) html += '<div class="card creward"><b>Курс пройден! 🎉</b><small>Можно повторять любой урок — слова останутся в памяти.</small></div>';
    return html;
  }

  function startLesson(cid, li){
    var c = courseById(cid);
    if (!c) return;
    var kind = c.kinds[li];
    var pool = cwords(c);
    var rev = pool.filter(function(w){ return S.mistakes[w.key]; });
    var base = [];
    for (var j = 0; j < 3; j++) base.push(pool[(li * 3 + j) % pool.length]);
    var list = [];
    rev.slice(0, 1).forEach(function(w){ if (list.indexOf(w) < 0) list.push(w); });
    base.forEach(function(w){ if (list.indexOf(w) < 0 && list.length < 4) list.push(w); });
    pool.forEach(function(w){ if (list.length < 3 && list.indexOf(w) < 0) list.push(w); });
    var tasks = [];
    list.forEach(function(w){
      var type = kind;
      var noSpace = w.es.indexOf(' ') < 0 && w.es.indexOf('?') < 0 && w.es.indexOf('¡') < 0 && w.es.length <= 10;
      if (kind === 'game' && !noSpace) type = 'lesson';
      var t;
      if (type === 'game') {
        var letters = w.es.split('').map(function(ch, i){ return { ch: ch, id: i }; });
        var sh = shuffle(letters.slice());
        if (sh.map(function(x){ return x.ch; }).join('') === w.es) sh.reverse();
        t = { type: 'game', word: w, letters: sh, picked: [], wrong: false };
      } else {
        var others = shuffle(pool.filter(function(x){ return x.key !== w.key; })).slice(0, 3);
        var opts = shuffle([w].concat(others));
        t = { type: type, word: w, prompt: (type === 'talk' ? w.ru : w.es), opts: opts, correct: opts.indexOf(w), chosen: null, wrong: null };
      }
      t.review = !!S.mistakes[w.key];
      tasks.push(t);
    });
    if (kind === 'game' || kind === 'radio' || kind === 'story' || kind === 'talk') {
      var sc = { scene: true, cid: cid, li: li, kind: kind, done: false, good: 0, flags: 0 };
      if (kind === 'game') {
        var place = GAME_PLACES[li % GAME_PLACES.length];
        sc.placeId = place.id; sc.px = 50; sc.py = 84; sc.doneNpc = {}; sc.npc = null; sc.step = 0; sc.chosen = null; sc.wrong = null;
      } else {
        sc.sceneIdx = li % SCENES[kind].length; sc.phase = kind === 'talk' ? 'quiz' : 'read'; sc.qIdx = 0; sc.chosen = null; sc.wrong = null;
      }
      ui.lesson = sc; ui.course = cid; ui.view = 'lesson'; render(); return;
    }
    ui.lesson = { cid: cid, li: li, kind: kind, tasks: tasks, idx: 0, done: false, good: 0, flags: 0 };
    ui.course = cid;
    ui.view = 'lesson';
    render();
  }

  function renderLesson(){
    var L = ui.lesson;
    if (!L) return renderCourses();
    if (L.scene) return renderSceneLesson();
    var c = courseById(L.cid);
    var k = COURSE_KINDS[L.kind];
    var total = L.tasks.length;
    var html = pagebar(c.emoji + ' ' + c.name + ' · ' + k.name, 'course');
    if (L.done) {
      var learned = L.tasks.map(function(t){ return t.word.es; }).join(', ');
      html += '<div class="card creward"><div class="big-es">¡Bien!</div>' +
        '<p>Урок пройден: <b>' + k.name + '</b>. Слова: ' + learned + '</p>' +
        '<div class="tripend-rew">' + icon('flag-es') + '<b>+' + L.flags + ' флага</b> · +' + (10 + L.good * 2) + ' опыта</div>' +
        '<button class="btn btn-primary" data-act="course-open" data-id="' + L.cid + '">К дереву уроков</button>' +
        '<button class="btn btn-ghost" data-act="go" data-view="courses">Все курсы</button></div>';
      return html;
    }
    var t = L.tasks[L.idx];
    html += '<div class="lprog">' + L.tasks.map(function(x, i){
      return '<i class="' + (i < L.idx ? 'ok' : (i === L.idx ? 'cur' : '')) + '"></i>';
    }).join('') + '</div>';
    html += '<div class="card lcard">';
    html += '<div class="leyebrow">' + c.emoji + ' ' + k.name + ' · ' + (L.idx + 1) + ' из ' + total + (t.review ? ' · повторение' : '') + '</div>';
    if (t.type === 'game') {
      var slots = '';
      for (var si = 0; si < t.word.es.length; si++) {
        var got = t.picked[si] !== undefined ? t.letters[t.picked[si]].ch : '';
        slots += '<span class="lslot' + (got ? ' got' : '') + '">' + got + '</span>';
      }
      html += '<div class="lprompt">Собери слово: <b>' + t.word.ru + '</b></div>';
      html += '<div class="lslots">' + slots + '</div>';
      html += '<div class="lletters">' + t.letters.map(function(l, i){
        var used = t.picked.indexOf(i) >= 0;
        return '<button class="lletter' + (used ? ' used' : '') + '" data-act="lesson-letter" data-i="' + i + '"' + (used || (t.chosen !== null && t.chosen !== undefined) ? ' disabled' : '') + '>' + l.ch + '</button>';
      }).join('') + '</div>';
    } else {
      if (t.type === 'talk') {
        html += '<div class="ltalk">Ты хочешь сказать: <b>«' + t.prompt + '»</b></div>';
      } else if (t.type === 'story') {
        html += '<div class="lstory">📖 Маленькая история: ты в Испании, и новый друг говорит тебе <b>«' + t.word.es + '»</b>. Что это значит?</div>';
      } else if (t.type === 'radio') {
        html += '<div class="lprompt">📻 Радио: <b>' + t.word.es + '</b> <button class="speak lspeak" data-act="speak" data-text="' + t.word.es.replace(/"/g, '&quot;') + '">' + icon('volume-2') + '<span>Послушать</span></button></div>';
      } else {
        html += '<div class="lprompt">Что значит <b>' + t.word.es + '</b>?</div>';
      }
      html += '<div class="opts">';
      t.opts.forEach(function(o, i){
        var label = t.type === 'talk' ? o.es : o.ru;
        var cls = 'opt';
        if (t.chosen !== null && t.chosen !== undefined) {
          if (i === t.correct) cls += ' correct';
          else if (i === t.chosen) cls += ' wrong';
          else cls += ' disabled';
        } else if (t.wrong === i) cls += ' wrong';
        html += '<button class="' + cls + '" data-act="lesson-answer" data-i="' + i + '">' + label + '</button>';
      });
      html += '</div>';
    }
    if (t.chosen !== null && t.chosen !== undefined) {
      var ok = t.chosen === t.correct;
      var right = t.type === 'talk' || t.type === 'game' ? t.word.es : t.word.ru;
      html += '<div class="lfb ' + (ok ? 'ok' : 'no') + '">' + (ok ? '¡Muy bien! +1 флаг' : 'Правильно: ' + right) + '</div>';
      html += '<button class="btn btn-primary" data-act="lesson-next">' + (L.idx + 1 >= total ? 'Завершить урок' : 'Дальше →') + '</button>';
    } else if (t.type === 'game' && t.wrong) {
      html += '<div class="lfb no">Не то слово — попробуй ещё</div>';
    }
    html += '</div>';
    return html;
  }

  function finishScene(L){
    if (L.done) return;
    L.done = true;
    var prevDone = courseProg(L.cid);
    if (L.li >= prevDone) { S.courseDone[L.cid] = L.li + 1; addFlags(2 + L.good); addXp(15 + L.good * 2); }
    else addXp(5);
    S.course = L.cid;
    var c = courseById(L.cid), k = COURSE_KINDS[L.kind];
    diaryAdd({ date: todayStr(), text: 'Прошла «' + k.name + '» в курсе «' + c.name + '»' + (L.good ? ' — без ошибок почти! +' + L.good : ''), known: Object.keys(S.known).length });
    save();
  }

  function renderSceneLesson(){
    var L = ui.lesson;
    var c = courseById(L.cid), k = COURSE_KINDS[L.kind];
    var html = pagebar(c.emoji + ' ' + c.name + ' · ' + k.name, 'course');
    if (L.done) {
      html += '<div class="card creward"><div class="big-es">¡Bien!</div>' +
        '<p><b>' + k.name + '</b> пройдена!</p>' +
        '<div class="tripend-rew">' + icon('flag-es') + '<b>+' + (2 + L.good) + ' флага</b> · +' + (15 + L.good * 2) + ' опыта</div>' +
        '<button class="btn btn-primary" data-act="course-open" data-id="' + L.cid + '">К дереву уроков</button>' +
        '<button class="btn btn-ghost" data-act="go" data-view="courses">Все курсы</button></div>';
      return html;
    }
    if (L.kind === 'game') {
      var place = null;
      GAME_PLACES.forEach(function(p){ if (p.id === L.placeId) place = p; });
      if (!place) place = GAME_PLACES[0];
      var pid = activePet();
      var petEm = '🐾';
      if (pid) { var pd = petDef(pid); if (pd) petEm = cicon(pid); }
      var petIds = Object.keys(S.pets);
      if (!petIds.length && GAME_PLACES) petEm = '🧒';
      html += '<div class="card lcard gcard">';
      html += '<div class="leyebrow">' + place.emoji + ' ' + place.name + '</div>';
      if (petIds.length > 1) {
        html += '<div class="gpetpick">Питомец: ';
        petIds.forEach(function(id){
          var d = petDef(id);
          html += '<button class="gpet' + (pid === id ? ' on' : '') + '" data-act="scene-pet" data-id="' + id + '" title="' + (d ? d.name : id) + '">' + cicon(id) + '</button>';
        });
        html += '</div>';
      }
      html += '<div class="gfield ' + place.cls + '">';
      place.decor.forEach(function(d){ html += '<span class="gdecor" style="left:' + d.x + '%;top:' + d.y + '%">' + d.em + '</span>'; });
      place.npcs.forEach(function(n){
        var dn = !!L.doneNpc[n.id];
        var dist = Math.abs(L.px - n.x) + Math.abs(L.py - n.y);
        html += '<button class="gnpc' + (dn ? ' done' : '') + (dist <= 16 && !dn ? ' near' : '') + '" style="left:' + n.x + '%;top:' + n.y + '%" data-act="scene-talk" data-id="' + n.id + '">' +
          '<span class="gnpc-em">' + n.emoji + '</span><span class="gnpc-nm">' + n.name + '</span>' + (dn ? '<span class="gnpc-ok">✓</span>' : '') + '</button>';
      });
      html += '<span class="gpet-sprite" style="left:' + L.px + '%;top:' + L.py + '%">' + petEm + '</span>';
      html += '</div>';
      if (L.npc) {
        var npc = null;
        place.npcs.forEach(function(n){ if (n.id === L.npc) npc = n; });
        var st = npc.steps[L.step];
        html += '<div class="gdialog"><div class="gdlg-name">' + npc.emoji + ' ' + npc.name + '</div>' +
          '<div class="gdlg-say">' + st.say + ' <button class="speak gspeak" data-act="speak" data-text="' + st.say.replace(/"/g, '&quot;') + '">' + icon('volume-2') + '</button></div>' +
          '<div class="gdlg-ru">' + st.ru + '</div><div class="opts">';
        st.opts.forEach(function(o, i){
          var cls = 'opt';
          html += '<button class="' + cls + '" data-act="scene-opt" data-i="' + i + '" data-npc="' + npc.id + '"><b>' + o.es + '</b><small>' + o.ru + '</small></button>';
        });
        html += '</div></div>';
      } else {
        var left = place.npcs.filter(function(n){ return !L.doneNpc[n.id]; }).length;
        html += '<div class="ghint">' + (left ? 'Подойди к персонажу и нажми на него — он заговорит 💬' : 'Все разговоры пройдены!') + '</div>';
        html += '<div class="gpad">' +
          '<button data-act="scene-move" data-dx="0" data-dy="-10" aria-label="Вверх">↑</button>' +
          '<div class="gpad-row"><button data-act="scene-move" data-dx="-10" data-dy="0" aria-label="Влево">←</button>' +
          '<button data-act="scene-move" data-dx="10" data-dy="0" aria-label="Вправо">→</button></div>' +
          '<button data-act="scene-move" data-dx="0" data-dy="10" aria-label="Вниз">↓</button></div>';
        if (!left) html += '<button class="btn btn-primary" data-act="scene-finish">Завершить урок</button>';
      }
      html += '</div>';
      return html;
    }
    var list = SCENES[L.kind] || [];
    var sc = list[L.sceneIdx] || list[0];
    html += '<div class="card lcard">';
    html += '<div class="leyebrow">' + k.name + ' · ' + (L.kind === 'talk' ? 'сцена ' : '') + sc.title + '</div>';
    if (L.phase === 'read') {
      html += '<div class="sread">';
      sc.lines.forEach(function(ln){
        html += '<div class="sline">' + (ln.who ? '<span class="swho">' + ln.who + '</span>' : '') +
          '<div class="stx"><span class="ses">' + ln.es + '</span>' +
          (L.kind === 'radio' ? ' <button class="speak lspeak" data-act="speak" data-text="' + ln.es.replace(/"/g, '&quot;') + '">' + icon('volume-2') + '</button>' : '') +
          '<small>' + ln.ru + '</small></div></div>';
      });
      html += '</div>';
      html += '<button class="btn btn-primary" data-act="scene-toread">' + (L.kind === 'radio' ? 'Всё понятно — к вопросам' : 'Прочитала — к вопросам') + '</button>';
    } else if (L.kind === 'talk') {
      var st2 = sc.steps[L.qIdx];
      html += '<div class="gdialog"><div class="gdlg-say">' + st2.say + ' <button class="speak gspeak" data-act="speak" data-text="' + st2.say.replace(/"/g, '&quot;') + '">' + icon('volume-2') + '</button></div>' +
        '<div class="gdlg-ru">' + st2.ru + '</div><div class="opts">';
      st2.opts.forEach(function(o, i){
        var cls = 'opt';
        if (L.chosen !== null && L.chosen !== undefined) { if (o.ok) cls += ' correct'; else if (L.wrong === i) cls += ' wrong'; else cls += ' disabled'; }
        else if (L.wrong === i) cls += ' wrong';
        html += '<button class="' + cls + '" data-act="scene-answer" data-i="' + i + '"><b>' + o.es + '</b><small>' + o.ru + '</small></button>';
      });
      html += '</div></div>';
      if (L.chosen !== null && L.chosen !== undefined) html += '<button class="btn btn-primary" data-act="scene-nextq">Дальше →</button>';
    } else {
      var q = sc.questions[L.qIdx];
      html += '<div class="sprog">Вопрос ' + (L.qIdx + 1) + ' из ' + sc.questions.length + '</div>';
      html += '<div class="lprompt">' + q.q + '</div><div class="opts">';
      q.opts.forEach(function(o, i){
        var cls = 'opt';
        if (L.chosen !== null && L.chosen !== undefined) { if (o.ok) cls += ' correct'; else if (L.wrong === i) cls += ' wrong'; else cls += ' disabled'; }
        else if (L.wrong === i) cls += ' wrong';
        html += '<button class="' + cls + '" data-act="scene-answer" data-i="' + i + '"><b>' + o.es + '</b> <small>' + o.ru + '</small></button>';
      });
      html += '</div>';
      if (L.chosen !== null && L.chosen !== undefined) html += '<button class="btn btn-primary" data-act="scene-nextq">' + (L.qIdx + 1 >= sc.questions.length ? 'Завершить' : 'Дальше →') + '</button>';
    }
    html += '</div>';
    return html;
  }


  // ---------- extras: kitchen, songs, ask, house ----------
  function recipeById(id){ for (var i = 0; i < RECIPES.length; i++) if (RECIPES[i].id === id) return RECIPES[i]; return null; }
  function landmarkById(id){ for (var i = 0; i < LANDMARKS.length; i++) if (LANDMARKS[i].id === id) return LANDMARKS[i]; return null; }
  function lmOptions(idx){
    var n = LANDMARKS.length, L = LANDMARKS[idx], ids = {}, list = [L];
    ids[L.id] = 1;
    for (var k = 1; list.length < 4 && k < n; k++) {
      var cand = LANDMARKS[(idx + k * 3 + 1) % n];
      if (!ids[cand.id]) { ids[cand.id] = 1; list.push(cand); }
    }
    var out = [], order = [2, 0, 3, 1];
    for (var j = 0; j < 4; j++) out.push(list[(order[j] + idx) % 4]);
    return out;
  }
  function songById(id){ for (var i = 0; i < SONGS.length; i++) if (SONGS[i].id === id) return SONGS[i]; return null; }
  function accById(id){ for (var i = 0; i < ACCESSORIES.length; i++) if (ACCESSORIES[i].id === id) return ACCESSORIES[i]; return null; }
  function roomById(id){ for (var i = 0; i < ROOM_ITEMS.length; i++) if (ROOM_ITEMS[i].id === id) return ROOM_ITEMS[i]; return null; }
  function escAttr(t){ return String(t).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;'); }

  function renderCocina(){
    var html = pagebar('Испанская кухня', 'home');
    var rec = ui.recipe ? recipeById(ui.recipe) : null;
    if (rec) {
      var cooked = !!(S.cooked && S.cooked[rec.id]);
      html += '<div class="card rec-hero"><div class="rec-emo">' + rec.emoji + '</div><h2>' + rec.es + '</h2>' +
        '<div class="rec-ru">' + rec.ru + '</div><div class="rec-meta"><span>' + rec.region + '</span><span>' + rec.time + '</span></div></div>';
      html += '<div class="section-title">Продукты</div><div class="inglist">';
      rec.ing.forEach(function(it){
        html += '<button class="ingrow" data-act="speak" data-text="' + escAttr(it[0]) + '"><span class="ask-ic">🔊</span><b>' + it[0] + '</b><small>' + it[1] + '</small></button>';
      });
      html += '</div><div class="section-title">Как готовить</div><div class="card steps"><ol>';
      rec.steps.forEach(function(st){ html += '<li>' + st + '</li>'; });
      html += '</ol></div><div class="card rectip">' + icon('sparkles') + '<span>' + rec.tip + '</span></div>';
      if (cooked) html += '<div class="rd-okmsg center-ok">' + icon('check') + '<span>Уже приготовила — ¡Buen provecho!</span></div>';
      else html += '<button class="btn btn-primary" data-act="cook-done" data-id="' + rec.id + '">Приготовила! +3 флага</button>';
      html += '<button class="btn btn-soft" data-act="cook-back">К другим рецептам</button>';
      return html;
    }
    html += '<div class="lead">8 испанских блюд. Открой рецепт, послушай продукты по-испански и приготовь — за каждое блюдо +3 флага.</div>';
    html += '<div class="recgrid">';
    RECIPES.forEach(function(rc){
      var done = !!(S.cooked && S.cooked[rc.id]);
      html += '<button class="card reccard' + (done ? ' done' : '') + '" data-act="cook-open" data-id="' + rc.id + '">' +
        '<span class="recc-emo">' + rc.emoji + '</span><b>' + rc.es + '</b><small>' + rc.ru + '</small>' +
        '<span class="recc-state">' + (done ? '✓ готовила' : rc.time) + '</span></button>';
    });
    html += '</div>';
    return html;
  }

  function renderSongs(){
    var html = pagebar('Песенки', 'home');
    var sg = ui.song ? songById(ui.song) : null;
    if (sg) {
      var heard = !!(S.songs && S.songs[sg.id]);
      html += '<div class="card rec-hero"><div class="rec-emo">' + sg.emoji + '</div><h2>' + sg.title + '</h2><div class="rec-ru">' + sg.ru + '</div></div>';
      html += '<div class="songlines">';
      sg.lines.forEach(function(ln){
        html += '<button class="songline" data-act="speak" data-text="' + escAttr(ln[0]) + '"><span class="ask-ic">🔊</span><div><b>' + ln[0] + '</b><small>' + ln[1] + '</small></div></button>';
      });
      html += '</div><div class="card rectip">' + icon('sparkles') + '<span>' + sg.note + '</span></div>';
      if (heard) html += '<div class="rd-okmsg center-ok">' + icon('check') + '<span>Уже послушала</span></div>';
      else html += '<button class="btn btn-primary" data-act="song-done" data-id="' + sg.id + '">Прослушала! +2 флага</button>';
      html += '<button class="btn btn-soft" data-act="song-back">К песенкам</button>';
      return html;
    }
    html += '<div class="lead">Традиционные испанские песенки. Нажми на строчку — Люсия прочитает её вслух, а под ней перевод.</div>';
    html += '<div class="recgrid">';
    SONGS.forEach(function(x){
      var done = !!(S.songs && S.songs[x.id]);
      html += '<button class="card reccard' + (done ? ' done' : '') + '" data-act="song-open" data-id="' + x.id + '">' +
        '<span class="recc-emo">' + x.emoji + '</span><b>' + x.title + '</b><small>' + x.ru + '</small>' +
        '<span class="recc-state">' + (done ? '✓ послушала' : x.lines.length + ' строчки') + '</span></button>';
    });
    html += '</div>';
    return html;
  }

  function askSearchHtml(q){
    q = (q || '').trim().toLowerCase();
    if (!q) return '';
    var rows = [];
    ASK_TOPICS.forEach(function(t){ t.items.forEach(function(it){
      if (rows.length < 14 && (it[0].toLowerCase().indexOf(q) >= 0 || it[1].toLowerCase().indexOf(q) >= 0)) rows.push(it);
    }); });
    dictAll().forEach(function(w){
      if (rows.length < 14 && (w.es.toLowerCase().indexOf(q) >= 0 || w.ru.toLowerCase().indexOf(q) >= 0)) rows.push([w.es, w.ru]);
    });
    if (!rows.length) return '<div class="card empty small"><p>Ничего не нашла. Попробуй другое слово.</p></div>';
    var out = '<div class="asklist">';
    rows.forEach(function(it){
      out += '<button class="ingrow" data-act="speak" data-text="' + escAttr(it[0]) + '"><span class="ask-ic">🔊</span><b>' + it[0] + '</b><small>' + it[1] + '</small></button>';
    });
    return out + '</div>';
  }

  function renderAsk(){
    var html = pagebar('Спроси у Люсии', 'home');
    var t = null;
    if (ui.askTopic) ASK_TOPICS.forEach(function(x){ if (x.id === ui.askTopic) t = x; });
    if (t) {
      html += '<div class="card ask-head"><div class="ask-emo">' + t.emoji + '</div><h2>' + t.q + '</h2></div>';
      html += '<div class="asklist">';
      t.items.forEach(function(it){
        html += '<button class="ingrow" data-act="speak" data-text="' + escAttr(it[0]) + '"><span class="ask-ic">🔊</span><b>' + it[0] + '</b><small>' + it[1] + '</small></button>';
      });
      html += '</div><div class="card rectip">' + icon('sparkles') + '<span>' + t.tip + '</span></div>';
      html += '<button class="btn btn-soft" data-act="ask-back">Другие вопросы</button>';
      return html;
    }
    html += '<div class="lead">Люсия уже ответила на частые вопросы — выбирай тему. Или найди слово или фразу поиском.</div>';
    html += '<input id="ask-q" class="dict-q" placeholder="Найди слово или фразу" value="' + escAttr(ui.askQ || '') + '">';
    html += '<div id="ask-res">' + askSearchHtml(ui.askQ) + '</div>';
    html += '<div class="askgrid">';
    ASK_TOPICS.forEach(function(x){
      html += '<button class="card askcard" data-act="ask-open" data-id="' + x.id + '"><span class="ask-emo">' + x.emoji + '</span><b>' + x.q + '</b><small>' + x.items.length + ' фраз</small></button>';
    });
    html += '</div>';
    return html;
  }

  // ---------- Праздники ----------
  function holById(id){ for (var i = 0; i < HOLIDAYS.length; i++) if (HOLIDAYS[i].id === id) return HOLIDAYS[i]; return null; }
  function renderHolidays(){
    var html = pagebar('🎉 Праздники', 'home');
    if (!ui.hol) {
      html += '<div class="lead">Испанские праздники — шумно, ярко и вкусно. Выбери один и прочитай.</div><div class="dlg-list">';
      HOLIDAYS.forEach(function(h){
        var done = !!(S.holidays && S.holidays[h.id]);
        html += '<button class="mapbtn dlg-row' + (done ? ' done' : '') + '" data-act="hol-open" data-id="' + h.id + '">' +
          '<span class="mapbtn-ic">' + h.emoji + '</span>' +
          '<span class="mapbtn-tx"><b>' + h.title + '</b><small>' + h.ru + ' · ' + h.when + (done ? ' · прочитан' : '') + '</small></span>' +
          icon('chevron-right') + '</button>';
      });
      html += '</div>';
      return html;
    }
    var H = holById(ui.hol); if (!H) { ui.hol = null; return renderHolidays(); }
    html += '<div class="lead">' + H.ru + ' · ' + H.place + ' · ' + H.when + '</div>';
    html += '<div class="card hol-card">';
    H.lines.forEach(function(l){ html += '<div class="hol-line">' + l + '</div>'; });
    html += '<div class="phr-bank hol-words">';
    H.words.forEach(function(w){
      html += '<button class="phr-word" data-act="speak" data-text="' + escAttr(w[0]) + '">' + w[0] + ' · <small>' + w[1] + '</small></button>';
    });
    html += '</div>';
    html += '<div class="hol-q"><b>' + H.quiz.q + '</b><div class="dlg-opts">';
    H.quiz.opts.forEach(function(o, i){
      var cls = '', dis = '';
      if (ui.holAns !== null && ui.holAns !== undefined) {
        dis = ' disabled';
        if (i === H.quiz.ok) cls = ' ok';
        else if (i === ui.holAns) cls = ' bad';
      }
      html += '<button class="dlg-opt' + cls + '" data-act="hol-ans" data-i="' + i + '"' + dis + '><span>' + o + '</span></button>';
    });
    html += '</div></div>';
    if (ui.holAns !== null && ui.holAns !== undefined) {
      if (ui.holAns === H.quiz.ok) html += '<div class="phr-res ok">Верно! Праздник прочитан +3 флага</div>';
      else html += '<div class="phr-res bad">Пока не то — попробуй ещё раз</div>';
    }
    html += '<div class="phr-btns"><button class="btn btn-ghost" data-act="hol-back">К праздникам</button></div>';
    html += '</div>';
    return html;
  }

  // ---------- Флаги ----------
  function flagOpts(id){
    var ids = FLAGDATA.map(function(f){ return f.id; });
    var others = shuffle(ids.filter(function(x){ return x !== id; })).slice(0, 3);
    others.push(id); shuffle(others);
    return others;
  }
  function renderFlagQuiz(){
    if (!ui.flagsQ) {
      ui.flagsQ = { pos: 0, order: shuffle(FLAGDATA.map(function(_, i){ return i; })), opts: null, chosen: null };
    }
    var F = ui.flagsQ;
    var html = pagebar('🏳️ Флаги стран', 'home');
    if (F.pos >= F.order.length) {
      html += '<div class="card rec-hero"><div class="rec-emo">🏳️</div><h2>Все флаги выучены!</h2>' +
        '<div class="rec-ru">Стран: ' + FLAGDATA.length + '</div>' +
        '<button class="btn btn-primary" data-act="flag-restart">Ещё раз</button></div>';
      return html;
    }
    var f = FLAGDATA[F.order[F.pos]];
    if (!F.opts) F.opts = flagOpts(f.id);
    html += '<div class="lead">Чей это флаг? ' + (F.pos + 1) + ' из ' + F.order.length + '.</div>';
    html += '<div class="card flag-card"><div class="flag-big">' + f.flag + '</div>';
    if (F.chosen !== null) {
      if (F.chosen === f.id) {
        html += '<div class="phr-res ok">Да! Это ' + f.name + '.</div>';
        html += '<div class="phr-btns"><button class="btn btn-primary" data-act="flag-next">' + (F.pos + 1 >= F.order.length ? 'Готово' : 'Дальше →') + '</button></div>';
      } else {
        html += '<div class="phr-res bad">Не угадала — это ' + f.name + '. Попробуй ещё?</div>';
        html += '<div class="phr-btns"><button class="btn btn-primary" data-act="flag-next">Дальше →</button></div>';
      }
    } else {
      html += '<div class="dlg-opts">';
      F.opts.forEach(function(oid){
        var o = null; for (var i = 0; i < FLAGDATA.length; i++) if (FLAGDATA[i].id === oid) o = FLAGDATA[i];
        html += '<button class="dlg-opt" data-act="flag-ans" data-id="' + oid + '"><span>' + o.name + '</span></button>';
      });
      html += '</div>';
    }
    html += '</div>';
    return html;
  }

  // ---------- Семья ----------
  function renderFamily(){
    if (!ui.fam) {
      ui.fam = { pos: 0, order: shuffle(FAMILY.map(function(_, i){ return i; })), shown: false };
    }
    var Fm = ui.fam;
    var html = pagebar('👨‍👩‍👧 Семья', 'home');
    if (Fm.pos >= Fm.order.length) {
      html += '<div class="card rec-hero"><div class="rec-emo">👨‍👩‍👧</div><h2>Вся семья на месте!</h2>' +
        '<div class="rec-ru">Слов: ' + FAMILY.length + '</div>' +
        '<button class="btn btn-primary" data-act="fam-restart">Ещё раз</button></div>';
      return html;
    }
    var it = FAMILY[Fm.order[Fm.pos]];
    html += '<div class="lead">Кто это? ' + (Fm.pos + 1) + ' из ' + Fm.order.length + '.</div>';
    html += '<div class="card fam-card"><div class="fam-emo">' + it.emoji + '</div>';
    if (!Fm.shown) {
      html += '<div class="phr-btns"><button class="btn btn-primary" data-act="fam-show">Показать слово</button></div>';
    } else {
      html += '<div class="fam-word">' + it.es + '</div><div class="fam-ru">' + it.ru + '</div>';
      html += '<div class="phr-btns"><button class="btn btn-primary" data-act="fam-next">' + (Fm.pos + 1 >= Fm.order.length ? 'Готово' : 'Дальше →') + '</button>' +
        '<button class="btn btn-ghost" data-act="speak" data-text="' + escAttr(it.es) + '">' + icon('volume-2') + '</button></div>';
    }
    html += '</div>';
    return html;
  }

  // ---------- Одежда ----------
  function renderClothes(){
    var html = pagebar('💃 Испанская одежда', 'home');
    html += '<div class="lead">Нажми на слово — Люсия его произнесёт. Когда запомнишь, жми «Выучила».</div>';
    CLOTHES.forEach(function(c, i){
      var done = !!(S.clothes && S.clothes[i]);
      html += '<div class="card cl-card' + (done ? ' done' : '') + '">';
      html += '<div class="cl-head"><span class="cl-emo">' + c.emoji + '</span><div><b>' + c.es + '</b><small>' + c.ru + '</small></div></div>';
      html += '<div class="cl-note">' + c.note + '</div>';
      html += '<div class="phr-btns"><button class="btn btn-ghost" data-act="speak" data-text="' + escAttr(c.es) + '">' + icon('volume-2') + '</button>' +
        '<button class="btn ' + (done ? 'btn-ghost' : 'btn-primary') + '" data-act="cl-learn" data-i="' + i + '">' + (done ? '✓ Выучено' : 'Выучила') + '</button></div>';
      html += '</div>';
    });
    return html;
  }

  // ---------- Зоопарк ----------
  function renderZoo(){
    var html = pagebar('🦁 Зоопарк', 'home');
    html += '<div class="lead">Звери и их голоса по-испански. Нажми на звук, чтобы услышать.</div>';
    html += '<div class="zoo-grid">';
    ZOO.forEach(function(z, i){
      var done = !!(S.zoo && S.zoo[i]);
      html += '<button class="card zoo-card' + (done ? ' done' : '') + '" data-act="zoo-say" data-i="' + i + '">' +
        '<span class="zoo-emo">' + z.emoji + '</span><b>' + z.es + '</b><small>' + z.ru + '</small></button>';
    });
    html += '</div>';
    return html;
  }

  // ---------- Экзамен ----------
  function examOpts(vals, right){
    var others = vals.filter(function(v){ return v !== right; });
    shuffle(others);
    var opts = others.slice(0, 3); opts.push(right); shuffle(opts);
    return { opts: opts, ok: opts.indexOf(right) };
  }
  function examPool(){
    var pool = [];
    FAMILY.forEach(function(f){
      var e = examOpts(FAMILY.map(function(x){ return x.es; }), f.es);
      pool.push({ q: f.emoji + ' Как по-испански «' + f.ru + '»?', opts: e.opts, ok: e.ok });
    });
    ZOO.forEach(function(z){
      var e = examOpts(ZOO.map(function(x){ return x.es; }), z.es);
      pool.push({ q: z.emoji + ' Как по-испански «' + z.ru + '»?', opts: e.opts, ok: e.ok });
    });
    FLAGDATA.forEach(function(f){
      var e = examOpts(FLAGDATA.map(function(x){ return x.name; }), f.name);
      pool.push({ q: 'Чей это флаг? ' + f.flag, opts: e.opts, ok: e.ok });
    });
    LANDMARKS.forEach(function(l){
      var e = examOpts(LANDMARKS.map(function(x){ return x.city; }), l.city);
      pool.push({ q: 'В каком городе ' + l.ru + '?', opts: e.opts, ok: e.ok });
    });
    HOLIDAYS.forEach(function(h){
      var e = examOpts(HOLIDAYS.map(function(x){ return x.title; }), h.title);
      pool.push({ q: 'Какой праздник: «' + h.ru + '»?', opts: e.opts, ok: e.ok });
    });
    CLOTHES.forEach(function(c){
      var e = examOpts(CLOTHES.map(function(x){ return x.ru; }), c.ru);
      pool.push({ q: c.emoji + ' Что такое «' + c.es + '»?', opts: e.opts, ok: e.ok });
    });
    return pool;
  }
  function renderExam(){
    if (!ui.exam) {
      var pool = shuffle(examPool()).slice(0, 12);
      ui.exam = { qs: pool, pos: 0, chosen: null, score: 0 };
    }
    var E = ui.exam;
    var html = pagebar('📝 Экзамен', 'home');
    if (E.pos >= E.qs.length) {
      var best = S.examBest || 0;
      var rec = E.score > best;
      if (rec) { S.examBest = E.score; if (E.score >= 10) addFlags(5); else addFlags(2); }
      save();
      html += '<div class="card rec-hero"><div class="rec-emo">📝</div><h2>' + E.score + ' из ' + E.qs.length + '</h2>' +
        '<div class="rec-ru">' + (rec ? (E.score >= 10 ? 'Новый рекорд! +5 флагов' : 'Новый рекорд! +2 флага') : 'Лучший результат: ' + (S.examBest || 0)) + '</div>' +
        '<button class="btn btn-primary" data-act="exam-restart">Ещё раз</button></div>';
      return html;
    }
    var Q = E.qs[E.pos];
    html += '<div class="lead">Вопрос ' + (E.pos + 1) + ' из ' + E.qs.length + ' · правильно: ' + E.score + '.</div>';
    html += '<div class="card exam-card"><div class="exam-q">' + Q.q + '</div>';
    if (E.chosen !== null) {
      if (E.chosen === Q.ok) html += '<div class="phr-res ok">Верно!</div>';
      else html += '<div class="phr-res bad">Правильно: ' + Q.opts[Q.ok] + '</div>';
      html += '<div class="phr-btns"><button class="btn btn-primary" data-act="exam-next">' + (E.pos + 1 >= E.qs.length ? 'Результат' : 'Дальше →') + '</button></div>';
    } else {
      html += '<div class="dlg-opts">';
      Q.opts.forEach(function(o, i){
        html += '<button class="dlg-opt" data-act="exam-ans" data-i="' + i + '"><span>' + o + '</span></button>';
      });
      html += '</div>';
    }
    html += '</div>';
    return html;
  }

  // ---------- Диплом ----------
  function renderDiploma(){
    var lv = levelInfo();
    var html = pagebar('🎓 Диплом', 'home');
    html += '<div class="card dip-card">';
    html += '<div class="dip-title">Диплом ученицы</div>';
    html += '<div class="dip-name">София</div>';
    html += '<div class="dip-sub">испанский с Люсией · уровень ' + lv.lv + '</div>';
    html += '<div class="dip-stats">';
    html += '<div><b>' + S.letters + '</b><span>букв</span></div>';
    html += '<div><b>' + S.words + '</b><span>слов</span></div>';
    html += '<div><b>' + S.xp + '</b><span>опыта</span></div>';
    html += '<div><b>' + S.flags + '</b><span>флагов</span></div>';
    html += '</div>';
    html += '<div class="dip-list">';
    html += '<div><span>Достопримечательности</span><b>' + Object.keys(S.landmarks || {}).length + ' / ' + LANDMARKS.length + '</b></div>';
    html += '<div><span>Флаги стран</span><b>' + Object.keys(S.flagQuiz || {}).length + ' / ' + FLAGDATA.length + '</b></div>';
    html += '<div><span>Праздники</span><b>' + Object.keys(S.holidays || {}).length + ' / ' + HOLIDAYS.length + '</b></div>';
    html += '<div><span>Диалоги</span><b>' + Object.keys(S.dialogs || {}).length + ' / ' + DIALOGS.length + '</b></div>';
    html += '<div><span>Фразы</span><b>' + Object.keys(S.phrases || {}).length + ' / ' + PHRASES.length + '</b></div>';
    html += '<div><span>Кухня</span><b>' + Object.keys(S.cooked || {}).length + ' / ' + RECIPES.length + '</b></div>';
    html += '<div><span>Экзамен</span><b>' + (S.examBest || 0) + ' / 12</b></div>';
    html += '</div>';
    html += '<div class="dip-date">Дата: ' + new Date().toLocaleDateString('ru-RU') + '</div>';
    html += '</div>';
    return html;
  }

  // ---------- Конструктор фраз ----------
  function phrPool(P){ var arr = P.w.map(function(w, i){ return { w: w, idx: i }; }); shuffle(arr); return arr; }
  function renderPhrases(){
    if (!ui.phr) {
      var order = PHRASES.map(function(_, i){ return i; });
      ui.phr = { pos: 0, order: order, pool: null, picked: [], solved: false, wrong: false };
    }
    var Q = ui.phr;
    var html = pagebar('🧩 Конструктор фраз', 'home');
    if (Q.pos >= Q.order.length) {
      html += '<div class="card rec-hero"><div class="rec-emo">📝</div><h2>Все фразы собраны!</h2><div class="rec-ru">Фраз: ' + PHRASES.length + '</div>' +
        '<button class="btn btn-primary" data-act="phr-restart">Ещё раз</button></div>';
      return html;
    }
    var idx = Q.order[Q.pos], P = PHRASES[idx];
    if (!Q.pool) { Q.pool = phrPool(P); Q.picked = []; Q.solved = false; Q.wrong = false; }
    html += '<div class="lead">Собери фразу по переводу. ' + (Q.pos + 1) + ' из ' + Q.order.length + '.</div>';
    html += '<div class="card phr-card">';
    html += '<div class="phr-ru">' + P.ru + '</div>';
    html += '<div class="phr-line">';
    if (!Q.picked.length) html += '<span class="phr-empty">Нажимай на слова ниже…</span>';
    Q.picked.forEach(function(i){
      html += '<button class="phr-chip" data-act="phr-unpick" data-i="' + i + '">' + P.w[i] + '</button>';
    });
    html += '</div>';
    html += '<div class="phr-bank">';
    Q.pool.forEach(function(it){
      if (Q.picked.indexOf(it.idx) >= 0) return;
      html += '<button class="phr-word" data-act="phr-pick" data-i="' + it.idx + '">' + it.w + '</button>';
    });
    html += '</div>';
    if (Q.solved) {
      html += '<div class="phr-res ok">✅ ' + P.w.join(' ') + '</div>';
      html += '<div class="phr-btns"><button class="btn btn-primary" data-act="phr-next">' + (Q.pos + 1 >= Q.order.length ? 'Готово' : 'Дальше →') + '</button></div>';
    } else {
      if (Q.wrong) html += '<div class="phr-res bad">Пока не так — поменяй слова местами и попробуй снова</div>';
      html += '<div class="phr-btns"><button class="btn btn-primary" data-act="phr-check"' + (Q.picked.length === P.w.length ? '' : ' disabled') + '>Проверить</button>' +
        '<button class="btn btn-ghost" data-act="phr-clear">Сбросить</button></div>';
    }
    html += '</div>';
    return html;
  }

  // ---------- Диалоги ----------
  function dlgById(id){ for (var i = 0; i < DIALOGS.length; i++) if (DIALOGS[i].id === id) return DIALOGS[i]; return null; }
  function renderDialogs(){
    var html = pagebar('💬 Диалоги', 'home');
    if (!ui.dlg) {
      html += '<div class="lead">Выбери ситуацию и отвечай по-испански — как в жизни.</div><div class="dlg-list">';
      DIALOGS.forEach(function(d, i){
        var done = !!(S.dialogs && S.dialogs[d.id]);
        html += '<button class="mapbtn dlg-row' + (done ? ' done' : '') + '" data-act="dlg-open" data-id="' + d.id + '">' +
          '<span class="mapbtn-ic">' + d.emoji + '</span>' +
          '<span class="mapbtn-tx"><b>' + d.title + '</b><small>' + d.sub + (done ? ' · пройден' : '') + '</small></span>' +
          icon('chevron-right') + '</button>';
      });
      html += '</div>';
      return html;
    }
    var d = dlgById(ui.dlg); if (!d) { ui.dlg = null; return renderDialogs(); }
    var step = d.steps[ui.dlgStep];
    if (!step) {
      var was = !!(S.dialogs && S.dialogs[d.id]);
      if (!was) { if (!S.dialogs) S.dialogs = {}; S.dialogs[d.id] = true; addFlags(3); addXp(5); save(); }
      html += '<div class="card rec-hero"><div class="rec-emo">' + d.emoji + '</div><h2>Диалог пройден!</h2><div class="rec-ru">' + d.title + (was ? '' : ' · +3 флага') + '</div>' +
        '<button class="btn btn-primary" data-act="dlg-back">К списку</button></div>';
      return html;
    }
    html += '<div class="lead">' + d.title + ' · ' + d.sub + '</div>';
    html += '<div class="card dlg-card">';
    html += '<div class="dlg-say"><button class="dlg-play" data-act="speak" data-text="' + escAttr(step.es) + '">' + icon('volume-2') + '</button><div><b>' + step.es + '</b><small>' + step.ru + '</small></div></div>';
    html += '<div class="dlg-opts">';
    step.opts.forEach(function(o, i){
      var bad = ui.dlgBad === i;
      html += '<button class="dlg-opt' + (bad ? ' bad' : '') + '" data-act="dlg-ans" data-i="' + i + '"><span>' + o.es + '</span><small>' + o.ru + '</small></button>';
    });
    html += '</div>';
    if (ui.dlgTip) html += '<div class="dlg-tip">' + ui.dlgTip + '</div>';
    html += '<div class="phr-btns"><button class="btn btn-ghost" data-act="dlg-back">Выйти</button></div>';
    html += '</div>';
    return html;
  }

  // ---------- Мемори ----------
  function memNewRound(){
    var pool = MEM_WORDS.slice(); shuffle(pool);
    var pick = pool.slice(0, 6);
    var cards = [];
    pick.forEach(function(w, i){ cards.push({ pid: i, emoji: w.emoji, es: w.es, ru: w.ru }); cards.push({ pid: i, emoji: w.emoji, es: w.es, ru: w.ru }); });
    shuffle(cards);
    ui.mem = { cards: cards, open: [], found: {}, moves: 0, busy: false, done: false, gained: 0 };
  }
  function renderMemory(){
    if (!ui.mem) memNewRound();
    var M = ui.mem;
    var html = pagebar('🧠 Мемори', 'home');
    html += '<div class="lead">Открывай по две карточки и находи пары: картинка + испанское слово. Найди все 6 пар. Ходов: ' + M.moves + '</div>';
    html += '<div class="memgrid">';
    M.cards.forEach(function(c, i){
      var op = M.open.indexOf(i) >= 0;
      var done = !!M.found[c.pid];
      if (done) html += '<div class="memcard done"><span class="mem-emo">' + c.emoji + '</span><small>' + c.es + '</small></div>';
      else if (op) html += '<button class="memcard open" data-act="mem-flip" data-i="' + i + '"><span class="mem-emo">' + c.emoji + '</span><small>' + c.es + '</small></button>';
      else html += '<button class="memcard" data-act="mem-flip" data-i="' + i + '"><span class="mem-emo">❓</span></button>';
    });
    html += '</div>';
    if (M.done) {
      html += '<div class="card rec-hero"><div class="rec-emo">🎉</div><h2>Все пары найдены!</h2><div class="rec-ru">Ходов: ' + M.moves + ' · +' + M.gained + ' флагов</div>' +
        '<button class="btn btn-primary" data-act="mem-new">Ещё круг</button></div>';
    }
    return html;
  }

  // ---------- Аудирование ----------
  function listenOpts(idx){
    var it = LISTEN_ITEMS[idx];
    var all = [it.emoji].concat(it.opts);
    shuffle(all);
    return all;
  }
  function renderListen(){
    if (!ui.listen) {
      var all = LISTEN_ITEMS.map(function(_, i){ return i; });
      ui.listen = { order: all, pos: 0, opts: null, chosen: null, wrong: [] };
    }
    var L = ui.listen;
    if (L.pos >= L.order.length) {
      var html = pagebar('🎧 Аудирование', 'home');
      html += '<div class="card rec-hero"><div class="rec-emo">🏅</div><h2>Ты прослушала все фразы!</h2><div class="rec-ru">Пройдено: ' + LISTEN_ITEMS.length + ' из ' + LISTEN_ITEMS.length + '</div>' +
        '<button class="btn btn-primary" data-act="listen-restart">Ещё раз</button></div>';
      return html;
    }
    var idx = L.order[L.pos];
    var it = LISTEN_ITEMS[idx];
    if (!L.opts) L.opts = listenOpts(idx);
    var html = pagebar('🎧 Аудирование', 'home');
    html += '<div class="lead">Нажми «Послушать» и выбери картинку, которая подходит к фразе. ' + (L.pos + 1) + ' из ' + L.order.length + '.</div>';
    html += '<div class="card listen-card"><button class="listen-play" data-act="speak" data-text="' + escAttr(it.es) + '">' + icon('volume-2') + '<span>Послушать</span></button>';
    if (L.chosen === 'ok') {
      html += '<div class="listen-res ok">Верно! <b>' + it.es + '</b> — ' + it.ru + '</div>';
      html += '<button class="btn btn-primary" data-act="listen-next">' + (L.pos + 1 >= L.order.length ? 'Готово' : 'Дальше →') + '</button>';
    } else {
      html += '<div class="listen-opts">';
      L.opts.forEach(function(em, i){
        var bad = L.wrong.indexOf(i) >= 0;
        html += '<button class="listen-opt' + (bad ? ' bad' : '') + '" data-act="listen-ans" data-em="' + em + '">' + em + '</button>';
      });
      html += '</div>';
    }
    html += '</div>';
    return html;
  }

  function renderLandmarks(){
    var html = pagebar('Достопримечательности', 'home');
    if (ui.lm !== null && ui.lm !== undefined) {
      var L = LANDMARKS[ui.lm];
      if (!L) { ui.lm = null; return renderLandmarks(); }
      var opts = lmOptions(ui.lm);
      var solved = !!ui.lmSolved;
      html += '<div class="card lm-card"><div class="lm-pic"><img src="' + L.img + '" alt="' + escAttr(L.ru) + '"></div>';
      html += '<div class="lm-q">Что это за место?</div><div class="lm-opts">';
      opts.forEach(function(o, i){
        var cls = 'lm-opt';
        if (ui.lmWrong && ui.lmWrong.indexOf(i) >= 0) cls += ' bad';
        if (solved && o.id === L.id) cls += ' ok';
        html += '<button class="' + cls + '" data-act="lm-ans" data-i="' + i + '"' + ((solved || (ui.lmWrong && ui.lmWrong.indexOf(i) >= 0)) ? ' disabled' : '') + '>' + o.ru + '</button>';
      });
      html += '</div>';
      if (solved) {
        html += '<div class="lm-fact"><b>' + L.name + '</b> — ' + L.hint + '. Город: ' + L.cityRu + '.</div>';
        html += '<button class="btn btn-primary" data-act="lm-next">' + ((ui.lm + 1 >= LANDMARKS.length) ? 'Готово' : 'Следующее место →') + '</button>';
      } else {
        html += '<div class="lm-hint">Посмотри на фото и выбери название. Ошибки не страшны — попробуй ещё.</div>';
      }
      html += '<button class="btn btn-soft" data-act="lm-back">К списку</button></div>';
      return html;
    }
    var doneCnt = Object.keys(S.landmarks || {}).length;
    html += '<div class="lead">12 самых известных мест Испании. Угадай достопримечательность по фото — за каждую верную +2 флага. Пройдено ' + doneCnt + ' из ' + LANDMARKS.length + '.</div>';
    html += '<div class="lmgrid">';
    LANDMARKS.forEach(function(L, i){
      var done = !!(S.landmarks && S.landmarks[L.id]);
      html += '<button class="card lmcard' + (done ? ' done' : '') + '" data-act="lm-open" data-i="' + i + '">' +
        '<img src="' + L.img + '" alt="' + escAttr(L.ru) + '">' +
        '<span class="lmtx"><b>' + (done ? L.ru : 'Что это?') + '</b><small>' + (done ? L.cityRu : 'угадай место') + '</small></span></button>';
    });
    html += '</div>';
    return html;
  }

  function renderHouse(){
    var html = pagebar('Домик питомца', 'home');
    var ids = Object.keys(S.pets || {});
    var acc = S.worn ? accById(S.worn) : null;
    html += '<div class="lead">Комнатка для твоих питомцев. Покупай мебель за флаги — она сразу появится здесь.</div>';
    html += '<div class="room"><div class="room-items">';
    ROOM_ITEMS.forEach(function(x){ if (S.house && S.house[x.id]) html += '<span class="room-item">' + x.emoji + '</span>'; });
    html += '</div><div class="room-pets">';
    if (ids.length) ids.forEach(function(pid){
      var d = petDef(pid);
      html += '<span class="room-pet">' + cicon(d.icon) + (acc ? '<span class="room-acc">' + acc.emoji + '</span>' : '') + '</span>';
    });
    else html += '<span class="room-empty">Пока никого…</span>';
    html += '</div></div>';
    html += '<div class="section-title">Мебель и уют</div><div class="foodgrid">';
    ROOM_ITEMS.forEach(function(x){
      var has = !!(S.house && S.house[x.id]);
      html += '<div class="card foodcard"><div class="foodico">' + x.emoji + '</div><div class="foodes">' + x.name + '</div><div class="foodru">' + x.ru + '</div>' +
        (has ? '<div class="have">уже в домике</div>' : '<button class="buybtn small" data-act="buy-room" data-id="' + x.id + '"><span class="flag-es sm"></span>' + x.price + '</button>') + '</div>';
    });
    html += '</div>';
    return html;
  }

  function renderStats(){
    var totalDone = 0;
    COURSES.forEach(function(c){ totalDone += courseProg(c.id); });
    var knownCount = Object.keys(S.known).length;
    var mistakes = Object.keys(S.mistakes);
    var firstKnown = S.diary.length ? (S.diary[S.diary.length - 1].known || 0) : knownCount;
    var html = pagebar('Статистика', 'home');
    html += '<div class="sgrid">' +
      '<div class="scard"><b>' + totalDone + '</b><span>уроков пройдено</span></div>' +
      '<div class="scard"><b>' + S.streak + '</b><span>дней подряд</span></div>' +
      '<div class="scard"><b>' + knownCount + '</b><span>слов и фраз знаешь</span></div>' +
      '<div class="scard"><b>' + mistakes.length + '</b><span>слов на повторении</span></div></div>';
    html += '<div class="card vcard"><div class="eyebrow">Словарный запас</div>' +
      '<div class="vline"><span>было: ' + firstKnown + '</span><b>теперь: ' + knownCount + '</b></div>' +
      '<div class="cbar"><i style="width:' + Math.min(100, knownCount * 2) + '%"></i></div>' +
      (knownCount > firstKnown ? '<div class="vnote">+' + (knownCount - firstKnown) + ' новых слов с первого урока</div>' : '<div class="vnote">Пройди урок — и словарный запас начнёт расти</div>') +
      '</div>';
    if (mistakes.length) {
      html += '<div class="card vcard"><div class="eyebrow">Повторяем</div><div class="mwords">' + mistakes.slice(0, 12).map(function(key){
        var parts = key.split('|');
        return '<span class="mword">' + parts[0] + ' — ' + parts[1] + '</span>';
      }).join('') + '</div></div>';
    }
    html += '<div class="section-title">Дневник</div>';
    if (!S.diary.length) html += '<div class="card vcard"><small>Пока пусто. Пройди первый урок — тут появится запись о том, что ты выучила.</small></div>';
    else S.diary.forEach(function(e){
      html += '<div class="card den"><div class="ddate">' + e.date + '</div><div class="dtext">' + e.text + '</div></div>';
    });
    return html;
  }

  // ---------- Лиги: оливковая ветвь ----------
  var LEAGUES = [{"key": "sprout", "name": "Росток", "es": "El Brote", "min": 0, "max": 500, "bonus": 5, "c1": "#7ED957", "c2": "#2F7A33", "soft": "#E9FADF", "ink": "#2E6B2F", "perks": ["+5% опыта за все задания", "Сундук раз в день: 5–15 флагов", "Рамка и титул «Росток»"], "svg": "<svg viewBox=\"0 0 120 120\"><defs><radialGradient id=\"og\" cx=\"35%\" cy=\"28%\" r=\"80%\"><stop offset=\"0%\" stop-color=\"#FFC46B\"/><stop offset=\"55%\" stop-color=\"#FF9A1F\"/><stop offset=\"100%\" stop-color=\"#F07C00\"/></radialGradient><radialGradient id=\"pg\" cx=\"50%\" cy=\"30%\" r=\"80%\"><stop offset=\"0%\" stop-color=\"#FFE566\"/><stop offset=\"100%\" stop-color=\"#FFB800\"/></radialGradient><radialGradient id=\"bg\" cx=\"40%\" cy=\"35%\" r=\"75%\"><stop offset=\"0%\" stop-color=\"#8A5A2B\"/><stop offset=\"100%\" stop-color=\"#4A2A12\"/></radialGradient><radialGradient id=\"rg\" cx=\"34%\" cy=\"28%\" r=\"82%\"><stop offset=\"0%\" stop-color=\"#FF7A93\"/><stop offset=\"50%\" stop-color=\"#E21F4B\"/><stop offset=\"100%\" stop-color=\"#8F0E2C\"/></radialGradient></defs><g>\n  <ellipse cx=\"60\" cy=\"101\" rx=\"30\" ry=\"8\" fill=\"#2B1B10\" opacity=\".10\"/>\n  <path d=\"M38 98 Q60 88 82 98 Z\" fill=\"#B57B44\"/>\n  <path d=\"M60 98 C60 82 60 72 60 56\" stroke=\"#2F7A33\" stroke-width=\"6.5\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M60 72 C46 71 36 60 33 47 C48 47 58 57 60 72 Z\" fill=\"#6FD457\"/>\n  <path d=\"M60 62 C74 60 85 49 88 36 C73 37 61 47 60 62 Z\" fill=\"#3FA034\"/>\n</g></svg>"}, {"key": "olive", "name": "Олива", "es": "La Oliva", "min": 500, "max": 1200, "bonus": 10, "c1": "#B9C94A", "c2": "#5F7320", "soft": "#F2F6D8", "ink": "#50621C", "perks": ["+10% опыта за все задания", "Сундук раз в день: 10–25 флагов", "Недельный челлендж ×1,5", "Оливковая рамка и титул «Олива»"], "svg": "<svg viewBox=\"0 0 120 120\"><defs><radialGradient id=\"og\" cx=\"35%\" cy=\"28%\" r=\"80%\"><stop offset=\"0%\" stop-color=\"#FFC46B\"/><stop offset=\"55%\" stop-color=\"#FF9A1F\"/><stop offset=\"100%\" stop-color=\"#F07C00\"/></radialGradient><radialGradient id=\"pg\" cx=\"50%\" cy=\"30%\" r=\"80%\"><stop offset=\"0%\" stop-color=\"#FFE566\"/><stop offset=\"100%\" stop-color=\"#FFB800\"/></radialGradient><radialGradient id=\"bg\" cx=\"40%\" cy=\"35%\" r=\"75%\"><stop offset=\"0%\" stop-color=\"#8A5A2B\"/><stop offset=\"100%\" stop-color=\"#4A2A12\"/></radialGradient><radialGradient id=\"rg\" cx=\"34%\" cy=\"28%\" r=\"82%\"><stop offset=\"0%\" stop-color=\"#FF7A93\"/><stop offset=\"50%\" stop-color=\"#E21F4B\"/><stop offset=\"100%\" stop-color=\"#8F0E2C\"/></radialGradient></defs><g>\n  <ellipse cx=\"60\" cy=\"101\" rx=\"30\" ry=\"8\" fill=\"#2B1B10\" opacity=\".10\"/>\n  <path d=\"M26 88 C44 78 70 66 96 34\" stroke=\"#7A5A2E\" stroke-width=\"6\" fill=\"none\" stroke-linecap=\"round\"/>\n  <g fill=\"#5E8C2B\">\n    <ellipse cx=\"36\" cy=\"76\" rx=\"14\" ry=\"6\" transform=\"rotate(-48 36 76)\"/>\n    <ellipse cx=\"58\" cy=\"68\" rx=\"14\" ry=\"6\" transform=\"rotate(32 58 68)\"/>\n    <ellipse cx=\"54\" cy=\"52\" rx=\"14\" ry=\"6\" transform=\"rotate(-52 54 52)\"/>\n    <ellipse cx=\"80\" cy=\"46\" rx=\"13\" ry=\"5.6\" transform=\"rotate(34 80 46)\"/>\n    <ellipse cx=\"78\" cy=\"28\" rx=\"13\" ry=\"5.6\" transform=\"rotate(-44 78 28)\"/>\n    <ellipse cx=\"94\" cy=\"14\" rx=\"11\" ry=\"5\" transform=\"rotate(28 94 14)\"/>\n  </g>\n  <g>\n    <ellipse cx=\"44\" cy=\"88\" rx=\"13\" ry=\"9.5\" fill=\"#6B7F2A\"/>\n    <ellipse cx=\"73\" cy=\"66\" rx=\"12\" ry=\"9\" fill=\"#7C4B6E\"/>\n    <ellipse cx=\"68\" cy=\"40\" rx=\"11.5\" ry=\"8.5\" fill=\"#6B7F2A\"/>\n    <ellipse cx=\"40\" cy=\"84\" rx=\"4.5\" ry=\"3\" fill=\"#fff\" opacity=\".35\"/>\n    <ellipse cx=\"70\" cy=\"62\" rx=\"4\" ry=\"2.7\" fill=\"#fff\" opacity=\".30\"/>\n    <ellipse cx=\"65\" cy=\"37\" rx=\"4\" ry=\"2.6\" fill=\"#fff\" opacity=\".32\"/>\n  </g>\n</g></svg>"}, {"key": "orange", "name": "Апельсин", "es": "La Naranja", "min": 1200, "max": 2200, "bonus": 15, "c1": "#FFB13B", "c2": "#F06A00", "soft": "#FFF0DA", "ink": "#A64B06", "perks": ["+15% опыта за все задания", "Сундук раз в день: 15–35 флагов", "Задания дня: +5 флагов", "Апельсиновая рамка и титул «Апельсин»"], "svg": "<svg viewBox=\"0 0 120 120\"><defs><radialGradient id=\"og\" cx=\"35%\" cy=\"28%\" r=\"80%\"><stop offset=\"0%\" stop-color=\"#FFC46B\"/><stop offset=\"55%\" stop-color=\"#FF9A1F\"/><stop offset=\"100%\" stop-color=\"#F07C00\"/></radialGradient><radialGradient id=\"pg\" cx=\"50%\" cy=\"30%\" r=\"80%\"><stop offset=\"0%\" stop-color=\"#FFE566\"/><stop offset=\"100%\" stop-color=\"#FFB800\"/></radialGradient><radialGradient id=\"bg\" cx=\"40%\" cy=\"35%\" r=\"75%\"><stop offset=\"0%\" stop-color=\"#8A5A2B\"/><stop offset=\"100%\" stop-color=\"#4A2A12\"/></radialGradient><radialGradient id=\"rg\" cx=\"34%\" cy=\"28%\" r=\"82%\"><stop offset=\"0%\" stop-color=\"#FF7A93\"/><stop offset=\"50%\" stop-color=\"#E21F4B\"/><stop offset=\"100%\" stop-color=\"#8F0E2C\"/></radialGradient></defs><g>\n  <ellipse cx=\"60\" cy=\"102\" rx=\"30\" ry=\"8\" fill=\"#2B1B10\" opacity=\".10\"/>\n  <path d=\"M60 36 C60 26 62 20 68 14\" stroke=\"#7A5A2E\" stroke-width=\"6\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M68 16 C80 8 96 10 104 20 C92 30 76 28 68 16 Z\" fill=\"#3FA034\"/>\n  <circle cx=\"60\" cy=\"66\" r=\"34\" fill=\"url(#og)\"/>\n  <ellipse cx=\"47\" cy=\"52\" rx=\"11\" ry=\"7.5\" transform=\"rotate(-30 47 52)\" fill=\"#fff\" opacity=\".33\"/>\n  <g>\n    <circle cx=\"86\" cy=\"36\" r=\"6\" fill=\"#fff\"/>\n    <circle cx=\"86\" cy=\"36\" r=\"2.2\" fill=\"#FFC21A\"/>\n    <circle cx=\"99\" cy=\"42\" r=\"5\" fill=\"#fff\"/>\n    <circle cx=\"99\" cy=\"42\" r=\"1.9\" fill=\"#FFC21A\"/>\n  </g>\n</g></svg>"}, {"key": "sunflower", "name": "Подсолнух", "es": "El Girasol", "min": 2200, "max": 3600, "bonus": 20, "c1": "#FFD93B", "c2": "#D99400", "soft": "#FFF7CF", "ink": "#8A6100", "perks": ["+20% опыта за все задания", "Сундук раз в день: 25–50 флагов", "+1 подсказка в экзамене", "Солнечная рамка и титул «Подсолнух»"], "svg": "<svg viewBox=\"0 0 120 120\"><defs><radialGradient id=\"og\" cx=\"35%\" cy=\"28%\" r=\"80%\"><stop offset=\"0%\" stop-color=\"#FFC46B\"/><stop offset=\"55%\" stop-color=\"#FF9A1F\"/><stop offset=\"100%\" stop-color=\"#F07C00\"/></radialGradient><radialGradient id=\"pg\" cx=\"50%\" cy=\"30%\" r=\"80%\"><stop offset=\"0%\" stop-color=\"#FFE566\"/><stop offset=\"100%\" stop-color=\"#FFB800\"/></radialGradient><radialGradient id=\"bg\" cx=\"40%\" cy=\"35%\" r=\"75%\"><stop offset=\"0%\" stop-color=\"#8A5A2B\"/><stop offset=\"100%\" stop-color=\"#4A2A12\"/></radialGradient><radialGradient id=\"rg\" cx=\"34%\" cy=\"28%\" r=\"82%\"><stop offset=\"0%\" stop-color=\"#FF7A93\"/><stop offset=\"50%\" stop-color=\"#E21F4B\"/><stop offset=\"100%\" stop-color=\"#8F0E2C\"/></radialGradient></defs><g>\n  <ellipse cx=\"60\" cy=\"102\" rx=\"30\" ry=\"8\" fill=\"#2B1B10\" opacity=\".10\"/>\n  <path d=\"M60 96 C60 82 60 74 60 62\" stroke=\"#3E8E41\" stroke-width=\"6.5\" fill=\"none\" stroke-linecap=\"round\"/>\n  <path d=\"M60 86 C48 84 40 76 37 66 C50 66 58 74 60 86 Z\" fill=\"#4FA83E\"/>\n  <path d=\"M60 80 C72 78 80 70 83 60 C70 60 62 68 60 80 Z\" fill=\"#3FA034\"/>\n  <g><ellipse cx=\"60\" cy=\"14\" rx=\"8.5\" ry=\"19\" transform=\"rotate(0 60 62)\" fill=\"url(#pg)\"/><ellipse cx=\"60\" cy=\"14\" rx=\"8.5\" ry=\"19\" transform=\"rotate(30 60 62)\" fill=\"url(#pg)\"/><ellipse cx=\"60\" cy=\"14\" rx=\"8.5\" ry=\"19\" transform=\"rotate(60 60 62)\" fill=\"url(#pg)\"/><ellipse cx=\"60\" cy=\"14\" rx=\"8.5\" ry=\"19\" transform=\"rotate(90 60 62)\" fill=\"url(#pg)\"/><ellipse cx=\"60\" cy=\"14\" rx=\"8.5\" ry=\"19\" transform=\"rotate(120 60 62)\" fill=\"url(#pg)\"/><ellipse cx=\"60\" cy=\"14\" rx=\"8.5\" ry=\"19\" transform=\"rotate(150 60 62)\" fill=\"url(#pg)\"/><ellipse cx=\"60\" cy=\"14\" rx=\"8.5\" ry=\"19\" transform=\"rotate(180 60 62)\" fill=\"url(#pg)\"/><ellipse cx=\"60\" cy=\"14\" rx=\"8.5\" ry=\"19\" transform=\"rotate(210 60 62)\" fill=\"url(#pg)\"/><ellipse cx=\"60\" cy=\"14\" rx=\"8.5\" ry=\"19\" transform=\"rotate(240 60 62)\" fill=\"url(#pg)\"/><ellipse cx=\"60\" cy=\"14\" rx=\"8.5\" ry=\"19\" transform=\"rotate(270 60 62)\" fill=\"url(#pg)\"/><ellipse cx=\"60\" cy=\"14\" rx=\"8.5\" ry=\"19\" transform=\"rotate(300 60 62)\" fill=\"url(#pg)\"/><ellipse cx=\"60\" cy=\"14\" rx=\"8.5\" ry=\"19\" transform=\"rotate(330 60 62)\" fill=\"url(#pg)\"/></g>\n  <circle cx=\"60\" cy=\"62\" r=\"22\" fill=\"url(#bg)\"/>\n  <g><circle cx=\"48.0\" cy=\"50.0\" r=\"2.3\" fill=\"#4A2A12\" opacity=\".75\"/><circle cx=\"55.5\" cy=\"50.0\" r=\"2.3\" fill=\"#4A2A12\" opacity=\".75\"/><circle cx=\"63.0\" cy=\"50.0\" r=\"2.3\" fill=\"#4A2A12\" opacity=\".75\"/><circle cx=\"70.5\" cy=\"50.0\" r=\"2.3\" fill=\"#4A2A12\" opacity=\".75\"/><circle cx=\"51.5\" cy=\"57.2\" r=\"2.3\" fill=\"#4A2A12\" opacity=\".75\"/><circle cx=\"59.0\" cy=\"57.2\" r=\"2.3\" fill=\"#4A2A12\" opacity=\".75\"/><circle cx=\"66.5\" cy=\"57.2\" r=\"2.3\" fill=\"#4A2A12\" opacity=\".75\"/><circle cx=\"74.0\" cy=\"57.2\" r=\"2.3\" fill=\"#4A2A12\" opacity=\".75\"/><circle cx=\"48.0\" cy=\"64.4\" r=\"2.3\" fill=\"#4A2A12\" opacity=\".75\"/><circle cx=\"55.5\" cy=\"64.4\" r=\"2.3\" fill=\"#4A2A12\" opacity=\".75\"/><circle cx=\"63.0\" cy=\"64.4\" r=\"2.3\" fill=\"#4A2A12\" opacity=\".75\"/><circle cx=\"70.5\" cy=\"64.4\" r=\"2.3\" fill=\"#4A2A12\" opacity=\".75\"/><circle cx=\"51.5\" cy=\"71.6\" r=\"2.3\" fill=\"#4A2A12\" opacity=\".75\"/><circle cx=\"59.0\" cy=\"71.6\" r=\"2.3\" fill=\"#4A2A12\" opacity=\".75\"/><circle cx=\"66.5\" cy=\"71.6\" r=\"2.3\" fill=\"#4A2A12\" opacity=\".75\"/><circle cx=\"74.0\" cy=\"71.6\" r=\"2.3\" fill=\"#4A2A12\" opacity=\".75\"/></g>\n</g></svg>"}, {"key": "granada", "name": "Гранат", "es": "La Granada", "min": 3600, "max": 5000, "bonus": 30, "c1": "#F0416C", "c2": "#8F0E2C", "soft": "#FFE1E8", "ink": "#8A0F2B", "perks": ["+30% опыта за все задания", "Сундук раз в день: 40–80 флагов", "×2 к награде за задания дня", "Гранатовая рамка, титул «¡Maestra!» и значок"], "svg": "<svg viewBox=\"0 0 120 120\"><defs><radialGradient id=\"og\" cx=\"35%\" cy=\"28%\" r=\"80%\"><stop offset=\"0%\" stop-color=\"#FFC46B\"/><stop offset=\"55%\" stop-color=\"#FF9A1F\"/><stop offset=\"100%\" stop-color=\"#F07C00\"/></radialGradient><radialGradient id=\"pg\" cx=\"50%\" cy=\"30%\" r=\"80%\"><stop offset=\"0%\" stop-color=\"#FFE566\"/><stop offset=\"100%\" stop-color=\"#FFB800\"/></radialGradient><radialGradient id=\"bg\" cx=\"40%\" cy=\"35%\" r=\"75%\"><stop offset=\"0%\" stop-color=\"#8A5A2B\"/><stop offset=\"100%\" stop-color=\"#4A2A12\"/></radialGradient><radialGradient id=\"rg\" cx=\"34%\" cy=\"28%\" r=\"82%\"><stop offset=\"0%\" stop-color=\"#FF7A93\"/><stop offset=\"50%\" stop-color=\"#E21F4B\"/><stop offset=\"100%\" stop-color=\"#8F0E2C\"/></radialGradient></defs><g>\n  <ellipse cx=\"60\" cy=\"102\" rx=\"30\" ry=\"8\" fill=\"#2B1B10\" opacity=\".10\"/>\n  <path d=\"M48 34 L50 18 L56 26 L60 12 L64 26 L70 18 L72 34 Z\" fill=\"#A61233\"/>\n  <path d=\"M60 34 C92 34 98 62 96 76 C94 96 78 102 60 102 C42 102 26 96 24 76 C22 62 28 34 60 34 Z\" fill=\"url(#rg)\"/>\n  <path d=\"M46 46 C38 52 34 62 35 72\" stroke=\"#fff\" stroke-width=\"5\" opacity=\".22\" fill=\"none\" stroke-linecap=\"round\"/>\n  <g>\n    <circle cx=\"62\" cy=\"66\" r=\"15\" fill=\"#FFE1E8\" opacity=\".94\"/>\n    <circle cx=\"56\" cy=\"62\" r=\"4\" fill=\"#B0123A\"/><circle cx=\"66\" cy=\"60\" r=\"4\" fill=\"#C2183F\"/>\n    <circle cx=\"62\" cy=\"69\" r=\"4.4\" fill=\"#A61233\"/><circle cx=\"69\" cy=\"70\" r=\"3.8\" fill=\"#C2183F\"/>\n    <circle cx=\"56\" cy=\"72\" r=\"3.4\" fill=\"#C2183F\"/>\n    <circle cx=\"56\" cy=\"61\" r=\"1.3\" fill=\"#fff\" opacity=\".6\"/><circle cx=\"61\" cy=\"68\" r=\"1.4\" fill=\"#fff\" opacity=\".6\"/>\n  </g>\n  <g>\n    <circle cx=\"86\" cy=\"42\" r=\"3\" fill=\"#fff\" opacity=\".7\"/>\n    <circle cx=\"94\" cy=\"58\" r=\"2\" fill=\"#fff\" opacity=\".55\"/>\n    <circle cx=\"30\" cy=\"44\" r=\"2.4\" fill=\"#fff\" opacity=\".55\"/>\n  </g>\n</g></svg>"}];


  function leagueInfo(){
    var idx = 0;
    for (var i = 0; i < LEAGUES.length; i++) { if (S.xp >= LEAGUES[i].min) idx = i; }
    var L = LEAGUES[idx], next = LEAGUES[idx + 1] || null;
    var need = L.max - L.min, cur = Math.min(need, S.xp - L.min);
    return { idx: idx, L: L, cur: cur, need: need, next: next, left: next ? Math.max(0, next.min - S.xp) : 0 };
  }

  function renderLeagues(){
    var li = leagueInfo();
    var vi = li.idx;
    if (ui.lg) {
      for (var k = 0; k < LEAGUES.length; k++) if (LEAGUES[k].key === ui.lg) vi = k;
    }
    var L = LEAGUES[vi];
    var isCur = vi === li.idx;
    var html = pagebar('🌿 Лиги', 'home');
    html += '<div class="lg-card" style="--c1:' + L.c1 + ';--c2:' + L.c2 + ';--soft:' + L.soft + ';--ink:' + L.ink + '">';
    html += '<div class="lg-hero"><div class="lg-glow"></div>';
    html += '<div class="lg-emb">' + L.svg + '</div>';
    html += '<div class="lg-lvl">' + (vi + 1) + ' ступень · из ' + LEAGUES.length + '</div>';
    html += '<div class="lg-nm">' + L.name + '</div><div class="lg-es">' + L.es + '</div></div>';
    if (isCur) {
      html += '<div class="lg-prog"><div class="lg-prow"><span>Опыт лиги</span><b>' + li.cur + ' / ' + li.need + '</b></div>' +
        '<div class="lg-bar"><i style="width:' + Math.round(li.cur / li.need * 100) + '%"></i></div>' +
        '<div class="lg-hint">' + (li.next ? 'Ещё +' + li.left + ' опыта до лиги «' + li.next.name + '»' : 'Ты на последней ступени 🏆') + '</div></div>';
    } else if (vi > li.idx) {
      html += '<div class="lg-lock">Откроется на ' + L.min + ' опыта · у тебя ' + S.xp + '</div>';
    } else {
      html += '<div class="lg-done">Ступень пройдена ✓</div>';
    }
    html += '<div class="lg-perks"><div class="lg-pt">Что даёт лига</div>';
    L.perks.forEach(function(p){ html += '<div class="lg-perk"><i></i><span>' + p + '</span></div>'; });
    html += '</div></div>';
    var nx = LEAGUES[vi + 1];
    if (nx) {
      html += '<div class="lg-nextcard" style="--c1:' + nx.c1 + ';--c2:' + nx.c2 + ';--soft:' + nx.soft + '"><div class="lg-nextemb">' + nx.svg + '</div>' +
        '<div class="lg-nexttx"><small>Следующая лига</small><b>' + nx.name + ' <i>· ' + nx.es + '</i></b><span>от ' + nx.min + ' опыта</span></div></div>';
    } else {
      html += '<div class="lg-nextcard crown" style="--soft:' + L.soft + '"><div class="lg-nexttx"><small>Финал</small><b>Ты на вершине — ¡Enhorabuena!</b><span>Дальше только практика и удовольствие</span></div></div>';
    }
    html += '<div class="lg-ladder">';
    LEAGUES.forEach(function(x, i){
      var st = i < li.idx ? 'done' : (i === li.idx ? 'on' : 'lock');
      html += '<button class="lg-step ' + st + (i === vi ? ' sel' : '') + '" style="--c1:' + x.c1 + ';--c2:' + x.c2 + ';--soft:' + x.soft + '" data-act="league-view" data-key="' + x.key + '">' +
        '<span class="lg-dot">' + (i < li.idx ? '✓' : x.svg) + '</span>' +
        '<span class="lg-step-nm">' + x.name + '</span></button>';
    });
    html += '</div>';
    return html;
  }

  var TABS = [
    { view: 'home', icon: 'house', label: 'Дом' },
    { view: 'letters', icon: 'type', label: 'Буквы' },
    { view: 'words', icon: 'layers', label: 'Слова' },
    { view: 'shop', icon: 'store', label: 'Лавка' }
  ];

  // ---------- avatar ----------
  function avaState(){
    if (!S.avatar || !AVA.chars[S.avatar.char]) S.avatar = { char: 'carmen', outfit: 'sevillana', acc: [] };
    if (!AVA.outfits[S.avatar.outfit]) S.avatar.outfit = 'sevillana';
    if (!Array.isArray(S.avatar.acc)) S.avatar.acc = [];
    return S.avatar;
  }
  function renderAvatar(){
    var a = avaState();
    var html = pagebar('Моя аватарка', 'home');
    var ti = titleInfo(), fi = frameInfo();
    html += '<div class="ava-stage ' + fi.cls + '">' + AVA.svg(a.char, a.outfit, a.acc) + '</div>';
    html += '<div class="ava-lvline"><span class="title-chip big">' + ti.name + '</span><span class="ava-frname">рамка «' + fi.name + '» · ур. ' + levelInfo().lv + '</span></div>';
    var bl = badgeList();
    var got = bl.filter(function(b){ return b.got; }).length;
    html += '<div class="section-title">Значки · ' + got + ' из ' + bl.length + '</div><div class="badges">';
    bl.forEach(function(b){
      html += '<span class="badge' + (b.got ? ' on' : '') + '"><i>' + b.ic + '</i><small>' + b.name + '</small></span>';
    });
    html += '</div>';
    html += '<div class="section-title">Персонаж</div><div class="ava-row ava-chars">';
    Object.keys(AVA.chars).forEach(function(id){
      html += '<button class="ava-char' + (a.char === id ? ' on' : '') + '" data-act="ava-char" data-id="' + id + '">' +
        '<span class="ava-mini">' + AVA.svg(id, a.outfit, []) + '</span><span class="ava-cn">' + AVA.chars[id].name + '</span></button>';
    });
    html += '</div>';
    html += '<div class="section-title">Наряд</div><div class="ava-row ava-outs">';
    Object.keys(AVA.outfits).forEach(function(id){
      var o = AVA.outfits[id];
      html += '<button class="ava-out' + (a.outfit === id ? ' on' : '') + '" data-act="ava-out" data-id="' + id + '" style="--c1:' + o.bgA + ';--c2:' + o.bgB + ';--dress:' + o.dress + '">' +
        '<i></i><span>' + o.name + '</span></button>';
    });
    html += '</div>';
    html += '<div class="section-title">Аксессуары</div><div class="ava-row ava-accs">';
    Object.keys(AVA.accessories).forEach(function(id){
      var on = a.acc.indexOf(id) >= 0;
      html += '<button class="ava-acc' + (on ? ' on' : '') + '" data-act="ava-acc" data-id="' + id + '"><span class="ava-ck">' + (on ? '✓' : '+') + '</span>' + AVA.accessories[id] + '</button>';
    });
    html += '</div><div class="ava-hint">Всё сохраняется само — аватарку видно на главной.</div>';
    return html;
  }

  function render(){
    var app = document.getElementById('app');
    var html = '';
    if (ui.view === 'home') html = renderHome();
    else if (ui.view === 'letters') html = renderLetters();
    else if (ui.view === 'words') html = renderWords();
    else if (ui.view === 'quiz') html = renderQuiz();
    else if (ui.view === 'shop' || ui.view === 'pet') html = renderShop();
    else if (ui.view === 'map') html = renderMap();
    else if (ui.view === 'trip') html = renderTrip();
    else if (ui.view === 'courses') html = renderCourses();
    else if (ui.view === 'course') html = renderCourse();
    else if (ui.view === 'lesson') html = renderLesson();
    else if (ui.view === 'reading') html = renderReading();
    else if (ui.view === 'reading-letter') html = renderReadingLetter();
    else if (ui.view === 'reading-syllables') html = renderReadingSyllables();
    else if (ui.view === 'dict') html = renderDict();
    else if (ui.view === 'mistakes') html = renderMistakes();
    else if (ui.view === 'trace') html = renderTrace();
    else if (ui.view === 'cocina') html = renderCocina();
    else if (ui.view === 'songs') html = renderSongs();
    else if (ui.view === 'ask') html = renderAsk();
    else if (ui.view === 'house') html = renderHouse();
    else if (ui.view === 'landmarks') html = renderLandmarks();
    else if (ui.view === 'memory') html = renderMemory();
    else if (ui.view === 'listen') html = renderListen();
    else if (ui.view === 'phrases') html = renderPhrases();
    else if (ui.view === 'dialogs') html = renderDialogs();
    else if (ui.view === 'holidays') html = renderHolidays();
    else if (ui.view === 'flagquiz') html = renderFlagQuiz();
    else if (ui.view === 'family') html = renderFamily();
    else if (ui.view === 'clothes') html = renderClothes();
    else if (ui.view === 'zoo') html = renderZoo();
    else if (ui.view === 'exam') html = renderExam();
    else if (ui.view === 'diploma') html = renderDiploma();
    else if (ui.view === 'leagues') html = renderLeagues();
    else if (ui.view === 'avatar') html = renderAvatar();
    else if (ui.view === 'stats') html = renderStats();
    else html = renderHome();
    app.innerHTML = html;
    if (ui.view === 'reading-letter' && ui.rd && ui.rd.step === 3) rdInitCanvas();
    if (ui.view === 'trace') trInitCanvas();

    var tabs = document.getElementById('tabs');
    var activeTab = ui.view === 'quiz' ? 'home' : ui.view;
    tabs.innerHTML = TABS.map(function(t){
      return '<button class="tab' + (t.view === activeTab ? ' on' : '') + '" data-act="tab" data-view="' + t.view + '">' +
        icon(t.icon) + '<span>' + t.label + '</span></button>';
    }).join('');
    window.scrollTo(0, 0);
    if (S._lgUp) { var lgName = S._lgUp; S._lgUp = null; save(); toast('🌿 Новая лига: ' + lgName + '!'); }
  }

  function go(view){
    if (view === 'letters') { ui.letterSolved = false; ui.letterWrong = null; ui.letterHint = false; }
    if (view === 'words') { ui.word = null; }
    if (view === 'pet') view = 'shop';
    if (view === 'map') ui.trip = null;
    if (view === 'reading') ui.rd = null;
    if (view === 'dict') ui.dictQ = '';
    if (view === 'mistakes') ui.mis = null;
    if (view === 'trace') { ui.trace = 0; ui.traceStrokes = 0; }
    if (view === 'cocina') ui.recipe = null;
    if (view === 'songs') ui.song = null;
    if (view === 'ask') { ui.askTopic = null; ui.askQ = ''; }
    if (view === 'landmarks') { ui.lm = null; ui.lmWrong = []; ui.lmSolved = false; }
    if (view === 'memory') ui.mem = null;
    if (view === 'listen') ui.listen = null;
    if (view === 'phrases') ui.phr = null;
    if (view === 'dialogs') { ui.dlg = null; ui.dlgStep = 0; ui.dlgBad = null; ui.dlgTip = null; }
    if (view === 'holidays') { ui.hol = null; ui.holAns = null; }
    if (view === 'flagquiz') ui.flagsQ = null;
    if (view === 'family') ui.fam = null;
    if (view === 'exam') ui.exam = null;
    if (view === 'leagues') ui.lg = null;
    ui.view = view;
    render();
  }


  // ---------- Весёлое чтение ----------
  function rdEsc(s){ return String(s).replace(/[&<>"]/g, function(c){ return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]; }); }
  function rdState(){ if (!S.reading) S.reading = { done: {} }; if (!S.reading.done) S.reading.done = {}; return S.reading; }

  function renderReading(){
    var r = rdState();
    var doneCount = READING_LETTERS.filter(function(l){ return r.done[l.ch]; }).length;
    var allDone = doneCount >= READING_LETTERS.length;
    var html = pagebar('📖 Весёлое чтение', 'courses');
    html += '<div class="rd-note">У каждой буквы свой урок: послушай звук → скажи в микрофон → посмотри анимацию → обведи → найди букву. Пройдено ' + doneCount + ' из ' + READING_LETTERS.length + '.</div>';
    html += '<div class="rd-grid">';
    READING_LETTERS.forEach(function(l, i){
      var done = !!r.done[l.ch];
      html += '<button class="rd-node' + (done ? ' done' : '') + '" data-act="rd-open" data-i="' + i + '">' +
        (done ? '<span class="rd-node-ok">' + icon('check') + '</span>' : '') +
        '<span class="rd-node-ch">' + l.ch + '</span><span class="rd-node-nm">' + l.name + '</span></button>';
    });
    html += '</div>';
    html += '<div class="section-title">Слоги и слова</div>';
    html += '<div class="rd-syl' + (allDone ? '' : ' lock') + '">' +
      '<span class="rd-syl-ic">' + (allDone ? '🧩' : '🔒') + '</span>' +
      '<div class="rd-syl-tx"><b>Слоги и первые слова</b><small>' + (allDone ? 'ma me mi mo mu — слушай и повторяй' : 'откроются, когда пройдёшь все буквы') + '</small></div>' +
      '<button class="cbtn" data-act="rd-syllables"' + (allDone ? '' : ' disabled') + '>Начать</button></div>';
    return html;
  }

  function renderReadingLetter(){
    var idx = ui.rd ? ui.rd.i : 0;
    var L = READING_LETTERS[idx];
    if (!L) return renderReading();
    var html = pagebar(L.ch + ' · буква', 'reading');
    var stepName = ['Звук','Голос','Ассоциация','Прописи','Найди букву','Готово'][ui.rd.step] || '';
    html += '<div class="rd-steps"><span class="rd-steps-t">' + (idx + 1) + ' из ' + READING_LETTERS.length + ' · ' + stepName + '</span><div class="rd-dots">' + [0,1,2,3,4].map(function(i){ return '<i class="' + (i < ui.rd.step ? 'on' : (i === ui.rd.step ? 'now' : '')) + '"></i>'; }).join('') + '</div></div>';

    if (ui.rd.step === 0) {
      html += '<div class="card rd-card">' +
        '<div class="rd-big">' + L.ch + '</div>' +
        '<div class="rd-name">' + L.name + '</div>' +
        '<div class="rd-sound">' + L.sound + '</div>' +
        '<button class="rd-play" data-act="speak" data-text="' + rdEsc(L.ch) + '">' + icon('volume-2') + 'Послушать букву</button>' +
        '<button class="rd-ex" data-act="speak" data-text="' + rdEsc(L.ex) + '">' + icon('volume-2') + '<b>' + L.ex + '</b><span>— ' + L.exRu + '</span></button>' +
        '<button class="btn btn-primary" data-act="rd-step" data-step="1">Дальше →</button></div>';
    } else if (ui.rd.step === 1) {
      html += '<div class="card rd-card">' +
        '<div class="rd-big rd-big-sm">' + L.ch + '</div>' +
        '<div class="rd-sound">Скажи букву вслух — «' + L.name + '». Нажми кнопку и повтори.</div>' +
        '<button class="rd-play" data-act="speak" data-text="' + rdEsc(L.ch) + '">' + icon('volume-2') + 'Послушать ещё раз</button>' +
        '<button class="rd-mic' + (ui.rd.micState === 'listen' ? ' on' : '') + '" data-act="rd-mic">🎤 ' + (ui.rd.micState === 'listen' ? 'Слушаю...' : 'Сказать в микрофон') + '</button>' +
        (ui.rd.micState === 'said' ? '<div class="rd-said">Я услышала: <b>' + rdEsc(ui.rd.micText) + '</b> 👏 +1 флаг</div>' : '') +
        (ui.rd.micState === 'no' ? '<div class="rd-hint">Микрофон не сработал — не беда: скажи вслух и жми «Дальше».</div>' : '') +
        '<div class="rd-hint">Микрофон спросит разрешение. Не хочешь — просто нажми «Дальше».</div>' +
        '<button class="btn btn-primary" data-act="rd-step" data-step="2">Дальше →</button></div>';
    } else if (ui.rd.step === 2) {
      html += '<div class="card rd-card">' +
        '<div class="rd-anim k-' + L.key + '"><span>' + L.anim + '</span></div>' +
        '<div class="rd-big rd-big-sm">' + L.ch + '</div>' +
        '<div class="rd-assoc">' + L.animTxt + '</div>' +
        '<div class="rd-sound">' + L.sound + '</div>' +
        '<button class="rd-play" data-act="speak" data-text="' + rdEsc(L.ch) + '">' + icon('volume-2') + 'Послушать</button>' +
        '<button class="btn btn-primary" data-act="rd-step" data-step="3">Дальше →</button></div>';
    } else if (ui.rd.step === 3) {
      html += '<div class="card rd-card">' +
        '<div class="rd-trace-ttl">Обведи букву «' + L.ch + '» пальцем</div>' +
        '<div class="rd-tracewrap" id="rd-tracewrap"><span class="rd-ghost">' + L.ch + '</span><canvas id="rd-canvas"></canvas></div>' +
        '<div class="rd-tracebtns"><button class="btn btn-ghost half" data-act="rd-step" data-step="3">Стереть</button>' +
        '<button class="btn btn-primary half" id="rd-trace-done" data-act="rd-step" data-step="4" disabled>Готово →</button></div>' +
        '<div class="rd-hint">Проведи по контуру буквы — как в прописях.</div></div>';
    } else if (ui.rd.step === 4) {
      var opts = ui.rd.find || [];
      html += '<div class="card rd-card">' +
        '<div class="rd-qtop">Найди букву</div>' +
        '<div class="rd-qask">Где буква «' + L.ch + '»?</div>' +
        '<div class="rd-find">' + opts.map(function(ch){
          var cls = 'rd-fopt';
          if (ui.rd.findPicked === ch) cls += ch === L.ch ? ' good' : ' bad';
          return '<button class="' + cls + '" data-act="rd-find" data-ch="' + rdEsc(ch) + '">' + ch + '</button>';
        }).join('') + '</div>' +
        (ui.rd.findPicked && ui.rd.findPicked !== L.ch ? '<div class="rd-hint">Это не «' + L.ch + '» — попробуй ещё!</div>' : '') +
        '</div>';
    } else {
      html += '<div class="card rd-done">' +
        '<div class="rd-done-emo">' + L.anim + '</div>' +
        '<b>' + L.ch + ' — пройдена!</b>' +
        '<div class="rd-rewards"><span>+' + (ui.rd.earned || 2) + ' флага</span><span>+6 опыта</span></div>' +
        '<p>Ты услышала, сказала, обвела и нашла букву «' + L.ch + '» (' + L.name + ').</p>' +
        (idx + 1 < READING_LETTERS.length ? '<button class="btn btn-primary" data-act="rd-next">Следующая буква: ' + READING_LETTERS[idx + 1].ch + ' →</button>' : '') +
        '<button class="btn btn-ghost" data-act="rd-open" data-i="' + idx + '">Повторить букву</button>' +
        '<button class="btn btn-ghost" data-act="go" data-view="reading">К списку букв</button></div>';
    }
    return html;
  }

  function rdInitCanvas(){
    var wrap = document.getElementById('rd-tracewrap');
    var cv = document.getElementById('rd-canvas');
    if (!wrap || !cv) return;
    var w = wrap.clientWidth || 300, h = wrap.clientHeight || 230;
    cv.width = w; cv.height = h;
    var ctx = cv.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, w, h);
    ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#FF5A1F';
    var drawing = false, last = null;
    function pos(e){ var r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
    function enable(){
      var b = document.getElementById('rd-trace-done');
      if (b) b.disabled = (ui.rd.strokes || 0) < 25;
    }
    cv.onpointerdown = function(e){
      e.preventDefault(); drawing = true; last = pos(e);
      ctx.beginPath(); ctx.arc(last.x, last.y, 8, 0, Math.PI * 2); ctx.fillStyle = '#FF5A1F'; ctx.fill();
      ui.rd.strokes = (ui.rd.strokes || 0) + 1; enable();
      try { cv.setPointerCapture(e.pointerId); } catch(err){}
    };
    cv.onpointermove = function(e){
      if (!drawing) return; e.preventDefault(); var p = pos(e);
      ctx.beginPath(); ctx.moveTo(last.x, last.y); ctx.lineTo(p.x, p.y); ctx.stroke();
      last = p; ui.rd.strokes = (ui.rd.strokes || 0) + 1; enable();
    };
    cv.onpointerup = function(){ drawing = false; last = null; };
    cv.onpointercancel = function(){ drawing = false; last = null; };
    enable();
  }

  function rdBuildFind(idx){
    var L = READING_LETTERS[idx];
    var pool = READING_LETTERS.filter(function(x){ return x.ch !== L.ch; });
    var opts = shuffle(pool.slice()).slice(0, 3);
    opts.push(L);
    ui.rd.find = shuffle(opts).map(function(x){ return x.ch; });
    ui.rd.findPicked = null;
  }

  function rdMic(){
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { ui.rd.micState = 'no'; render(); toast('Микрофон тут не поддерживается — скажи вслух'); return; }
    try {
      var rec = new SR();
      rec.lang = 'es-ES'; rec.interimResults = false; rec.maxAlternatives = 1;
      ui.rd.micState = 'listen'; render();
      rec.onresult = function(e){
        var txt = '';
        try { txt = (e.results[0][0].transcript || '').trim(); } catch(err){}
        ui.rd.micText = txt; ui.rd.micState = 'said';
        if (!ui.rd.micBonus) { ui.rd.micBonus = true; addFlags(1); }
        save(); render();
      };
      rec.onerror = function(){ ui.rd.micState = 'no'; render(); };
      rec.onend = function(){ if (ui.rd && ui.rd.micState === 'listen') { ui.rd.micState = 'no'; render(); } };
      rec.start();
    } catch(e){ ui.rd.micState = 'no'; render(); }
  }

  function rdComplete(L, idx){
    var r = rdState();
    var first = !r.done[L.ch];
    r.done[L.ch] = true;
    if (first) {
      addFlags(2); addXp(6); S.letters = (S.letters || 0) + 1;
      diaryAdd({ date: todayStr(), text: 'Весёлое чтение: прошла букву «' + L.ch + '» (' + L.name + ')', known: Object.keys(S.known).length });
    }
    ui.rd.earned = first ? 2 : 0;
    save();
    ui.rd.step = 5;
    render();
    toast(first ? 'Буква «' + L.ch + '» пройдена! +2 флага' : 'Повтор засчитан 👌');
  }

  function renderReadingSyllables(){
    var r = rdState();
    if (!r.rows) r.rows = {};
    var html = pagebar('Слоги и слова', 'reading');
    html += '<div class="rd-note">Слушай слог, повторяй вслух и нажимай на строчку — она станет зелёной.</div>';
    html += '<div class="rd-rows">';
    READING_SYLLABLES.forEach(function(s, i){
      html += '<button class="rd-row" data-act="rd-row" data-i="' + i + '" style="' + (r.rows[i] ? 'background:#D2F7EE' : '') + '">' +
        icon('volume-2') + '<b>' + s.row + '</b><small>' + s.title + '</small></button>';
    });
    html += '</div>';
    html += '<div class="section-title">Первые слова</div><div class="rd-rows">';
    READING_WORDS.forEach(function(w){
      html += '<button class="rd-row" data-act="speak" data-text="' + rdEsc(w[0]) + '" style="background:#FFF2BD">' +
        icon('volume-2') + '<b>' + w[0] + '</b><small>' + w[1] + '</small></button>';
    });
    html += '</div>';
    return html;
  }


  // ---------- Словарь, ошибки, прописи ----------
  function dictAll(){
    var seen = {}, out = [];
    function add(es, ru){ var k = es + '|' + ru; if (seen[k]) return; seen[k] = 1; out.push({ es: es, ru: ru, key: k }); }
    ALL_WORDS.forEach(function(w){ add(w.es, w.ru); });
    COURSES.forEach(function(c){ c.words.forEach(function(w){ add(w[0], w[1]); }); });
    return out;
  }

  function renderDict(){
    var all = dictAll();
    var known = all.filter(function(w){ return S.known[w.key]; });
    var q = (ui.dictQ || '').toLowerCase();
    var list = (ui.dictTab === 'all' ? all : known);
    if (q) list = all.filter(function(w){ return w.es.toLowerCase().indexOf(q) >= 0 || w.ru.toLowerCase().indexOf(q) >= 0; });
    var html = pagebar('📚 Мои слова', 'home');
    html += '<div class="dict-tabs"><button class="dict-tab' + (ui.dictTab === 'all' ? '' : ' on') + '" data-act="dict-tab" data-t="known">Знаю · ' + known.length + '</button>' +
      '<button class="dict-tab' + (ui.dictTab === 'all' ? ' on' : '') + '" data-act="dict-tab" data-t="all">Все слова · ' + all.length + '</button></div>';
    html += '<input id="dict-q" class="dict-q" type="search" placeholder="Найти слово..." value="' + rdEsc(ui.dictQ || '') + '">';
    if (!list.length) {
      html += '<div class="rd-note">' + (known.length ? 'Ничего не нашлось — попробуй другое слово.' : 'Тут появятся слова, которые ты выучишь в уроках и играх.') + '</div>';
    } else {
      html += '<div id="dict-list"><div class="dict-list">';
      list.forEach(function(w){
        html += '<div class="dict-row">' +
          '<button class="dict-play" data-act="speak" data-text="' + rdEsc(w.es) + '">' + icon('volume-2') + '</button>' +
          '<div class="dict-tx"><b>' + rdEsc(w.es) + '</b><small>' + rdEsc(w.ru) + '</small></div>' +
          (S.mistakes[w.key] ? '<span class="dict-flag">повтор</span>' : (S.known[w.key] ? '<span class="dict-ok">' + icon('check') + '</span>' : '')) +
          '</div>';
      });
      html += '</div>';
    }
    return html;
  }


  function renderDictInput(){
    var app = document.getElementById('app');
    if (!app || ui.view !== 'dict') return;
    var q = (ui.dictQ || '').toLowerCase();
    var all = dictAll();
    var list = q ? all.filter(function(w){ return w.es.toLowerCase().indexOf(q) >= 0 || w.ru.toLowerCase().indexOf(q) >= 0; }) : (ui.dictTab === 'all' ? all : all.filter(function(w){ return S.known[w.key]; }));
    var box = document.getElementById('dict-list');
    if (!box) return;
    var h = '';
    if (!list.length) h = '<div class="rd-note">Ничего не нашлось — попробуй другое слово.</div>';
    else { h = '<div class="dict-list">'; list.forEach(function(w){ h += '<div class="dict-row"><button class="dict-play" data-act="speak" data-text="' + rdEsc(w.es) + '">' + icon('volume-2') + '</button><div class="dict-tx"><b>' + rdEsc(w.es) + '</b><small>' + rdEsc(w.ru) + '</small></div>' + (S.mistakes[w.key] ? '<span class="dict-flag">повтор</span>' : (S.known[w.key] ? '<span class="dict-ok">' + icon('check') + '</span>' : '')) + '</div>'; }); h += '</div>'; }
    box.innerHTML = h;
  }

  function dictByKey(key){ var all = dictAll(); for (var i = 0; i < all.length; i++) if (all[i].key === key) return all[i]; return null; }

  function startMistakes(){
    var keys = Object.keys(S.mistakes || {});
    var words = [];
    keys.forEach(function(k){ var w = dictByKey(k); if (w) words.push(w); });
    if (!words.length) { toast('Трудных слов пока нет 👌'); return; }
    words = shuffle(words).slice(0, 8);
    var all = dictAll();
    var items = words.map(function(w){
      var wrong = shuffle(all.filter(function(x){ return x.key !== w.key && x.ru !== w.ru; })).slice(0, 3);
      var opts = shuffle([w].concat(wrong));
      return { w: w, opts: opts, correct: opts.indexOf(w) };
    });
    ui.mis = { items: items, idx: 0, chosen: null, wrong: null, done: false, gained: 0 };
    ui.view = 'mistakes'; render();
  }

  function renderMistakes(){
    if (!ui.mis) {
      var cnt = Object.keys(S.mistakes || {}).length;
      var html = pagebar('🎯 Ошибки дня', 'home');
      html += '<div class="rd-note">' + (cnt ? 'Здесь собраны слова, в которых ты спотыкалась. Пройди их — и они исчезнут из списка.' : 'Пока трудных слов нет. Когда ошибёшься в уроке или квизе — слово попадёт сюда, и мы его выучим.') + '</div>';
      if (cnt) html += '<div class="card rd-card"><div class="rd-big rd-big-sm">' + cnt + '</div><div class="rd-sound">слов ждут повтора</div><button class="btn btn-primary" data-act="mis-start">Тренировать</button></div>';
      return html;
    }
    var m = ui.mis, it = m.items[m.idx];
    if (!it) { ui.mis = null; return renderMistakes(); }
    var html2 = pagebar('🎯 Ошибки дня', 'home');
    html2 += '<div class="rd-steps"><span class="rd-steps-t">' + (m.idx + 1) + ' из ' + m.items.length + '</span><div class="cbar"><i style="width:' + Math.round(m.idx / m.items.length * 100) + '%"></i></div></div>';
    if (m.done) {
      html2 += '<div class="card rd-done"><div class="rd-done-emo">🎉</div><b>Тренировка пройдена!</b>' +
        '<div class="rd-rewards"><span>+' + m.gained + ' флагов</span></div>' +
        '<p>Повторяй снова, если захочешь — трудные слова останутся в памяти.</p>' +
        '<button class="btn btn-primary" data-act="go" data-view="home">На главную</button></div>';
      return html2;
    }
    html2 += '<div class="card rd-card"><div class="rd-qtop">Как это по-испански?</div>' +
      '<div class="rd-qask">' + rdEsc(it.w.ru) + '</div><div class="rd-find">';
    it.opts.forEach(function(o, i){
      var cls = 'rd-fopt';
      if (m.chosen === i) cls += (i === it.correct ? ' good' : ' bad');
      html2 += '<button class="' + cls + '" data-act="mis-ans" data-i="' + i + '">' + rdEsc(o.es) + '</button>';
    });
    html2 += '</div>';
    if (m.wrong !== null && m.chosen === null) html2 += '<div class="rd-hint">Не то — попробуй ещё!</div>';
    html2 += '</div>';
    return html2;
  }

  function renderTrace(){
    var list = TRACE_WORDS;
    if (ui.trace === undefined || ui.trace === null) ui.trace = 0;
    if (ui.trace >= list.length) ui.trace = list.length - 1;
    var w = list[ui.trace];
    var doneCount = 0;
    list.forEach(function(x){ if (S.trace && S.trace[x]) doneCount += 1; });
    var html = pagebar('✍️ Прописи слов', 'home');
    html += '<div class="rd-note">Обведи слово пальцем по контуру. Слово считается пройденным, когда ты его полностью обвела. Пройдено ' + doneCount + ' из ' + list.length + '.</div>';
    html += '<div class="rd-steps"><span class="rd-steps-t">' + (ui.trace + 1) + ' из ' + list.length + ' · ' + w.es + ' — ' + w.ru + '</span></div>';
    html += '<div class="card rd-card">' +
      '<button class="rd-play" data-act="speak" data-text="' + rdEsc(w.es) + '">' + icon('volume-2') + w.es + '</button>' +
      '<div class="rd-tracewrap tr-wrap" id="tr-wrap"><span class="rd-ghost tr-ghost">' + w.es + '</span><canvas id="tr-canvas"></canvas></div>' +
      '<div class="rd-tracebtns"><button class="btn btn-ghost half" data-act="trace-clear">Стереть</button>' +
      '<button class="btn btn-primary half" id="tr-done" data-act="trace-done" disabled>Готово →</button></div>'
      + (S.trace && S.trace[w.es] ? '<div class="rd-okmsg">Слово уже освоено ✔</div>' : '') +
      '</div>';
    html += '<div class="row"><button class="btn btn-ghost half" data-act="trace-prev">← Назад</button>' +
      '<button class="btn btn-primary half" data-act="trace-next">Дальше →</button></div>';
    return html;
  }

  function trInitCanvas(){
    var wrap = document.getElementById('tr-wrap');
    var cv = document.getElementById('tr-canvas');
    if (!wrap || !cv) return;
    var w = wrap.clientWidth || 300, h = wrap.clientHeight || 200;
    cv.width = w; cv.height = h;
    var ctx = cv.getContext('2d');
    if (!ctx) return;
    ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#FF5A1F';
    var drawing = false, last = null;
    ui.traceStrokes = 0;
    function pos(e){ var r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
    function enable(){ var b = document.getElementById('tr-done'); if (b) b.disabled = (ui.traceStrokes || 0) < 60; }
    cv.onpointerdown = function(e){ e.preventDefault(); drawing = true; last = pos(e); ctx.beginPath(); ctx.arc(last.x, last.y, 7, 0, Math.PI * 2); ctx.fillStyle = '#FF5A1F'; ctx.fill(); ui.traceStrokes++; enable(); try { cv.setPointerCapture(e.pointerId); } catch(err){} };
    cv.onpointermove = function(e){ if (!drawing) return; e.preventDefault(); var p = pos(e); ctx.beginPath(); ctx.moveTo(last.x, last.y); ctx.lineTo(p.x, p.y); ctx.stroke(); last = p; ui.traceStrokes++; enable(); };
    cv.onpointerup = function(){ drawing = false; last = null; };
    cv.onpointercancel = function(){ drawing = false; last = null; };
    enable();
  }

  function trClear(){
    var cv = document.getElementById('tr-canvas');
    if (cv && cv.getContext) { var ctx = cv.getContext('2d'); ctx.clearRect(0, 0, cv.width, cv.height); }
    ui.traceStrokes = 0;
    var b = document.getElementById('tr-done'); if (b) b.disabled = true;
  }

  // ---------- actions ----------
  function onAction(act, el){
    if (act === 'tab' || act === 'go') { go(el.dataset.view); return; }
    if (act === 'ava-char') { var av1 = avaState(); av1.char = el.dataset.id; save(); render(); return; }
    if (act === 'ava-out') { var av2 = avaState(); av2.outfit = el.dataset.id; save(); render(); return; }
    if (act === 'ava-acc') { var av3 = avaState(); var aid = el.dataset.id; var ai = av3.acc.indexOf(aid); if (ai >= 0) av3.acc.splice(ai, 1); else av3.acc.push(aid); save(); render(); return; }
    if (act === 'speak') { speak(el.dataset.text); return; }
    if (act === 'rd-open') {
      ui.rd = { i: parseInt(el.dataset.i, 10) || 0, step: 0, micState: 'idle', micText: '', find: null, findPicked: null, strokes: 0, earned: 0 };
      ui.view = 'reading-letter'; render(); return;
    }
    if (act === 'rd-step') {
      if (!ui.rd) return;
      var st = parseInt(el.dataset.step, 10);
      if (st === 3) { ui.rd.strokes = 0; }
      if (st === 4) rdBuildFind(ui.rd.i);
      ui.rd.step = st; render(); return;
    }
    if (act === 'rd-mic') { if (!ui.rd) return; rdMic(); return; }
    if (act === 'rd-find') {
      if (!ui.rd) return;
      var ch = el.dataset.ch;
      var LL = READING_LETTERS[ui.rd.i];
      if (ch === LL.ch) { rdComplete(LL, ui.rd.i); }
      else { ui.rd.findPicked = ch; render(); toast('Не эта буква — попробуй ещё'); }
      return;
    }
    if (act === 'rd-next') {
      if (!ui.rd) return;
      var ni = ui.rd.i + 1;
      if (ni >= READING_LETTERS.length) { ui.view = 'reading'; ui.rd = null; render(); return; }
      ui.rd = { i: ni, step: 0, micState: 'idle', micText: '', find: null, findPicked: null, strokes: 0, earned: 0 };
      render(); return;
    }
    if (act === 'rd-syllables') { ui.view = 'reading-syllables'; render(); return; }
    if (act === 'dict-tab') { ui.dictTab = el.dataset.t; render(); return; }
    if (act === 'mis-start') { startMistakes(); return; }
    if (act === 'mis-ans') {
      var M = ui.mis; if (!M || M.done || M.chosen !== null) return;
      var mi = parseInt(el.dataset.i, 10);
      if (mi === M.items[M.idx].correct) {
        M.chosen = mi; M.gained += 1; addFlags(1); addXp(2);
        if (S.mistakes[M.items[M.idx].w.key]) delete S.mistakes[M.items[M.idx].w.key];
        if (!S.known[M.items[M.idx].w.key]) S.known[M.items[M.idx].w.key] = true;
        save(); render();
        setTimeout(function(){ if (ui.mis === M && !M.done) { M.idx += 1; M.chosen = null; M.wrong = null; if (M.idx >= M.items.length) { M.done = true; toast('Все трудные слова пройдены! 🎉'); } render(); } }, 600);
      } else { M.wrong = mi; render(); toast('Не это слово — попробуй ещё'); }
      return;
    }
    if (act === 'trace-prev') { ui.trace = Math.max(0, ui.trace - 1); render(); return; }
    if (act === 'trace-next') { ui.trace = Math.min(TRACE_WORDS.length - 1, ui.trace + 1); render(); return; }
    if (act === 'trace-clear') { trClear(); return; }
    if (act === 'trace-done') {
      var tw = TRACE_WORDS[ui.trace];
      if (tw) {
        var was = !!(S.trace && S.trace[tw.es]);
        S.trace[tw.es] = true;
        if (!was) { addFlags(2); addXp(5); toast('Слово «' + tw.es + '» обведено! +2 флага'); }
        save();
      }
      if (ui.trace + 1 < TRACE_WORDS.length) { ui.trace += 1; render(); }
      else render();
      return;
    }

    if (act === 'cook-open') { ui.recipe = el.dataset.id; render(); return; }
    if (act === 'cook-back') { ui.recipe = null; render(); return; }
    if (act === 'cook-done') {
      var rid = el.dataset.id;
      if (!S.cooked) S.cooked = {};
      if (!S.cooked[rid]) { S.cooked[rid] = true; addFlags(3); addXp(4); save(); toast('Блюдо готово! +3 флага'); }
      render(); return;
    }
    if (act === 'song-open') { ui.song = el.dataset.id; render(); return; }
    if (act === 'song-back') { ui.song = null; render(); return; }
    if (act === 'song-done') {
      var sid = el.dataset.id;
      if (!S.songs) S.songs = {};
      if (!S.songs[sid]) { S.songs[sid] = true; addFlags(2); addXp(3); save(); toast('Песенка прослушана! +2 флага'); }
      render(); return;
    }
    if (act === 'ask-open') { ui.askTopic = el.dataset.id; render(); return; }
    if (act === 'ask-back') { ui.askTopic = null; render(); return; }
    if (act === 'buy-acc') {
      var ab = accById(el.dataset.id);
      if (!ab || (S.acc && S.acc[ab.id])) return;
      if (S.flags < ab.price) { toast('Не хватает флагов: нужно ' + ab.price); return; }
      S.flags -= ab.price; if (!S.acc) S.acc = {}; S.acc[ab.id] = true; S.worn = ab.id;
      save(); toast(ab.ru + ' куплена — она уже на питомце'); render(); return;
    }
    if (act === 'wear-acc') {
      S.worn = (S.worn === el.dataset.id) ? null : el.dataset.id;
      save(); render(); return;
    }
    if (act === 'buy-room') {
      var rb = roomById(el.dataset.id);
      if (!rb || (S.house && S.house[rb.id])) return;
      if (S.flags < rb.price) { toast('Не хватает флагов: нужно ' + rb.price); return; }
      S.flags -= rb.price; if (!S.house) S.house = {}; S.house[rb.id] = true;
      save(); toast(rb.ru + ' — уже в домике!'); render(); return;
    }
    if (act === 'lm-open') {
      ui.lm = parseInt(el.dataset.i, 10) || 0; ui.lmWrong = []; ui.lmSolved = false; render(); return;
    }
    if (act === 'lm-back') { ui.lm = null; ui.lmWrong = []; ui.lmSolved = false; render(); return; }
    if (act === 'lm-ans') {
      if (ui.lm === null || ui.lm === undefined || ui.lmSolved) return;
      var LM = LANDMARKS[ui.lm]; if (!LM) return;
      var li = parseInt(el.dataset.i, 10);
      var lo = lmOptions(ui.lm)[li];
      if (!lo) return;
      if (lo.id === LM.id) {
        ui.lmSolved = true;
        if (!S.landmarks) S.landmarks = {};
    avaState();
    if (S.lg === undefined) S.lg = null;
    if (!S.memWin) S.memWin = {};
    if (!S.listen) S.listen = {};
    if (!S.phrases) S.phrases = {};
    if (!S.dialogs) S.dialogs = {};
    if (!S.holidays) S.holidays = {};
    if (!S.flagQuiz) S.flagQuiz = {};
    if (!S.family) S.family = {};
    if (!S.clothes) S.clothes = {};
    if (!S.zoo) S.zoo = {};
        if (!S.landmarks[LM.id]) { S.landmarks[LM.id] = true; addFlags(2); addXp(4); save(); toast('Верно! +2 флага'); }
        else { save(); toast('Верно!'); }
        render();
      } else {
        if (!ui.lmWrong) ui.lmWrong = [];
        if (ui.lmWrong.indexOf(li) < 0) ui.lmWrong.push(li);
        render(); toast('Не это место — попробуй ещё');
      }
      return;
    }
    if (act === 'lm-next') {
      if (ui.lm === null || ui.lm === undefined) return;
      if (ui.lm + 1 >= LANDMARKS.length) { ui.lm = null; ui.lmWrong = []; ui.lmSolved = false; render(); return; }
      ui.lm += 1; ui.lmWrong = []; ui.lmSolved = false; render(); return;
    }

    if (act === 'mem-flip') {
      var M = ui.mem; if (!M || M.done || M.busy) return;
      var ci = parseInt(el.dataset.i, 10);
      if (M.open.indexOf(ci) >= 0) return;
      if (M.found[M.cards[ci].pid]) return;
      M.open.push(ci);
      if (M.open.length === 2) {
        M.moves += 1; M.busy = true;
        var a = M.cards[M.open[0]], b = M.cards[M.open[1]];
        if (a.pid === b.pid) {
          M.found[a.pid] = true; M.open = []; M.busy = false;
          if (Object.keys(M.found).length === 6) {
            M.done = true;
            if (!S.memWin) S.memWin = {};
            var key = todayStr();
            S.memWin[key] = (S.memWin[key] || 0) + 1;
            var gain = 4; M.gained = gain; addFlags(gain); addXp(6); save(); toast('Все пары! +4 флага');
          }
          render();
        } else {
          render();
          setTimeout(function(){ if (ui.mem === M) { M.open = []; M.busy = false; render(); } }, 800);
        }
      } else render();
      return;
    }
    if (act === 'mem-new') { ui.mem = null; render(); return; }
    if (act === 'listen-ans') {
      var L = ui.listen; if (!L || L.chosen) return;
      var li = L.order[L.pos]; var item = LISTEN_ITEMS[li];
      var picked = el.dataset.em;
      if (picked === item.emoji) {
        L.chosen = 'ok';
        if (!S.listen) S.listen = {};
        if (!S.listen[item.es]) { S.listen[item.es] = true; addFlags(1); addXp(3); save(); toast('Верно! +1 флаг'); }
        else { save(); toast('Верно!'); }
        render();
      } else {
        if (!L.wrong) L.wrong = [];
        if (L.wrong.indexOf(L.opts.indexOf(picked)) < 0) L.wrong.push(L.opts.indexOf(picked));
        render(); toast('Не эта картинка — послушай ещё');
      }
      return;
    }
    if (act === 'listen-next') {
      var LN2 = ui.listen; if (!LN2) return;
      LN2.pos += 1; LN2.opts = null; LN2.chosen = null; LN2.wrong = [];
      render(); return;
    }
    if (act === 'listen-restart') { ui.listen = null; render(); return; }

    if (act === 'phr-pick') {
      var Q = ui.phr; if (!Q || Q.solved) return;
      var pi = parseInt(el.dataset.i, 10);
      if (Q.picked.indexOf(pi) >= 0) return;
      Q.picked.push(pi); Q.wrong = false; render(); return;
    }
    if (act === 'phr-unpick') {
      var QU = ui.phr; if (!QU || QU.solved) return;
      var pu = parseInt(el.dataset.i, 10);
      QU.picked = QU.picked.filter(function(x){ return x !== pu; });
      QU.wrong = false; render(); return;
    }
    if (act === 'phr-clear') { var QC = ui.phr; if (!QC || QC.solved) return; QC.picked = []; QC.wrong = false; render(); return; }
    if (act === 'phr-check') {
      var QK = ui.phr; if (!QK || QK.solved) return;
      var P2 = PHRASES[QK.order[QK.pos]];
      if (QK.picked.length !== P2.w.length) return;
      var got = QK.picked.map(function(i){ return P2.w[i]; }).join(' ');
      if (got === P2.w.join(' ')) {
        QK.solved = true;
        if (!S.phrases) S.phrases = {};
        var key2 = P2.w.join(' ');
        if (!S.phrases[key2]) { S.phrases[key2] = true; addFlags(2); addXp(4); save(); toast('Верно! +2 флага'); }
        else { save(); toast('Верно!'); }
        speak(P2.w.join(' '));
      } else { QK.wrong = true; }
      render(); return;
    }
    if (act === 'phr-next') {
      var QN = ui.phr; if (!QN) return;
      QN.pos += 1; QN.pool = null; QN.picked = []; QN.solved = false; QN.wrong = false; render(); return;
    }
    if (act === 'phr-restart') { ui.phr = null; render(); return; }
    if (act === 'dlg-open') { ui.dlg = el.dataset.id; ui.dlgStep = 0; ui.dlgBad = null; ui.dlgTip = null; render(); return; }
    if (act === 'dlg-back') { ui.dlg = null; ui.dlgStep = 0; ui.dlgBad = null; ui.dlgTip = null; render(); return; }
    if (act === 'dlg-ans') {
      if (!ui.dlg) return;
      var DD = dlgById(ui.dlg); if (!DD) return;
      var ST = DD.steps[ui.dlgStep]; if (!ST) return;
      var di = parseInt(el.dataset.i, 10);
      var op = ST.opts[di]; if (!op) return;
      if (op.ok) {
        ui.dlgBad = null; ui.dlgTip = null; ui.dlgStep += 1;
        if (ui.dlgStep >= DD.steps.length) { speak('¡Muy bien!'); }
        render();
      } else {
        ui.dlgBad = di; ui.dlgTip = op.tip || 'Попробуй другой вариант.';
        render(); toast('Не совсем — посмотри подсказку');
      }
      return;
    }

    if (act === 'hol-open') { ui.hol = el.dataset.id; ui.holAns = null; render(); return; }
    if (act === 'hol-back') { ui.hol = null; ui.holAns = null; render(); return; }
    if (act === 'hol-ans') {
      var HH = holById(ui.hol); if (!HH) return;
      var hi = parseInt(el.dataset.i, 10);
      ui.holAns = hi;
      if (hi === HH.quiz.ok && !(S.holidays && S.holidays[HH.id])) {
        if (!S.holidays) S.holidays = {};
        S.holidays[HH.id] = true; addFlags(3); addXp(5); save(); toast('Верно! +3 флага');
      }
      render(); return;
    }
    if (act === 'flag-ans') {
      var FQ = ui.flagsQ; if (!FQ) return;
      var fdef = FLAGDATA[FQ.order[FQ.pos]]; if (!fdef) return;
      var chosen = el.dataset.id;
      FQ.chosen = chosen;
      if (chosen === fdef.id) {
        if (!S.flagQuiz) S.flagQuiz = {};
        if (!S.flagQuiz[fdef.id]) { S.flagQuiz[fdef.id] = true; addFlags(1); addXp(2); save(); toast('Верно! +1 флаг'); }
        else save();
      }
      render(); return;
    }
    if (act === 'flag-next') {
      var FN = ui.flagsQ; if (!FN) return;
      FN.pos += 1; FN.opts = null; FN.chosen = null; render(); return;
    }
    if (act === 'flag-restart') { ui.flagsQ = null; render(); return; }
    if (act === 'fam-show') { if (ui.fam) { ui.fam.shown = true;
      var fit = FAMILY[ui.fam.order[ui.fam.pos]]; if (fit) speak(fit.es); }
      render(); return; }
    if (act === 'fam-next') {
      var FM = ui.fam; if (!FM) return;
      var it2 = FAMILY[FM.order[FM.pos]];
      if (!S.family) S.family = {};
      if (!S.family[FM.order[FM.pos]]) { S.family[FM.order[FM.pos]] = true; addFlags(1); addXp(2); save(); }
      FM.pos += 1; FM.shown = false; render(); return;
    }
    if (act === 'fam-restart') { ui.fam = null; render(); return; }
    if (act === 'cl-learn') {
      var ci = parseInt(el.dataset.i, 10);
      if (!S.clothes) S.clothes = {};
      if (!S.clothes[ci]) { S.clothes[ci] = true; addFlags(1); addXp(2); save(); toast('Запомнила! +1 флаг'); }
      render(); return;
    }
    if (act === 'zoo-say') {
      var zi = parseInt(el.dataset.i, 10);
      var z = ZOO[zi]; if (!z) return;
      speak(z.sound || z.es);
      if (!S.zoo) S.zoo = {};
      if (!S.zoo[zi]) { S.zoo[zi] = true; addFlags(1); addXp(2); save(); }
      render(); return;
    }
    if (act === 'exam-ans') {
      var EX = ui.exam; if (!EX) return;
      var ei = parseInt(el.dataset.i, 10);
      if (EX.chosen !== null) return;
      EX.chosen = ei;
      if (ei === EX.qs[EX.pos].ok) EX.score += 1;
      render(); return;
    }
    if (act === 'exam-next') {
      var EN = ui.exam; if (!EN) return;
      EN.pos += 1; EN.chosen = null; render(); return;
    }
    if (act === 'exam-restart') { ui.exam = null; render(); return; }

    if (act === 'rd-row') {
      var ri = parseInt(el.dataset.i, 10);
      var r = rdState(); if (!r.rows) r.rows = {};
      r.rows[ri] = true; save();
      speak(READING_SYLLABLES[ri].row);
      render(); return;
    }

    if (act === 'course-open') {
      var cid = el.dataset.id;
      if (!courseById(cid)) return;
      S.course = cid; save();
      ui.course = cid; ui.lesson = null; ui.view = 'course'; render(); return;
    }
    if (act === 'lesson-start') {
      startLesson(ui.course || S.course, parseInt(el.dataset.i, 10)); return;
    }
    if (act === 'lesson-answer') {
      var LL = ui.lesson; if (!LL || LL.done) return;
      var lt = LL.tasks[LL.idx];
      if (lt.chosen !== null && lt.chosen !== undefined) return;
      var ai2 = parseInt(el.dataset.i, 10);
      if (ai2 === lt.correct) {
        lt.chosen = ai2;
        if (!lt.mistakeNow) { LL.flags += 1; addFlags(1); addXp(2); LL.good += 1; }
        if (!S.known[lt.word.key]) S.known[lt.word.key] = true;
        if (S.mistakes[lt.word.key]) { delete S.mistakes[lt.word.key]; lt.fixed = true; }
        save(); render();
      } else {
        lt.wrong = ai2; lt.mistakeNow = true;
        S.mistakes[lt.word.key] = (S.mistakes[lt.word.key] || 0) + 1;
        save(); render(); toast('Не эта — попробуй ещё');
      }
      return;
    }
    if (act === 'lesson-letter') {
      var LG = ui.lesson; if (!LG || LG.done) return;
      var tg = LG.tasks[LG.idx];
      if (!tg || tg.type !== 'game' || (tg.chosen !== null && tg.chosen !== undefined)) return;
      var li2 = parseInt(el.dataset.i, 10);
      if (tg.picked.indexOf(li2) >= 0) return;
      tg.picked.push(li2);
      var got = tg.picked.map(function(i){ return tg.letters[i].ch; }).join('');
      if (got.length === tg.word.es.length) {
        if (got === tg.word.es) {
          tg.correct = 1; tg.chosen = 1;
          if (!tg.mistakeNow) { LG.flags += 1; addFlags(1); addXp(2); LG.good += 1; }
          if (!S.known[tg.word.key]) S.known[tg.word.key] = true;
          if (S.mistakes[tg.word.key]) { delete S.mistakes[tg.word.key]; tg.fixed = true; }
          save();
        } else {
          tg.mistakeNow = true; tg.wrong = true; tg.picked = [];
          S.mistakes[tg.word.key] = (S.mistakes[tg.word.key] || 0) + 1;
          save(); toast('Не то слово — попробуй ещё');
        }
      }
      render(); return;
    }
    if (act === 'lesson-next') {
      var LN = ui.lesson; if (!LN) return;
      if (LN.idx + 1 >= LN.tasks.length) {
        var prevDone = courseProg(LN.cid);
        if (LN.li >= prevDone) {
          S.courseDone[LN.cid] = LN.li + 1; LN.flags += 2; addFlags(2); addXp(15 + LN.good * 2);
        } else addXp(5);
        S.course = LN.cid;
        var c2 = courseById(LN.cid), k2 = COURSE_KINDS[LN.kind];
        var esList = LN.tasks.map(function(x){ return x.word.es; }).join(', ');
        var knownNow = Object.keys(S.known).length;
        diaryAdd({ date: todayStr(), text: 'Прошла урок «' + k2.name + '» в курсе «' + c2.name + '»: ' + esList, known: knownNow });
        var fixedWords = LN.tasks.filter(function(x){ return x.fixed; }).map(function(x){ return '<i>' + x.word.es + '</i>'; });
        if (fixedWords.length) diaryAdd({ date: todayStr(), text: 'Раньше не знала ' + fixedWords.join(', ') + ' — теперь знаешь!', known: knownNow });
        LN.done = true; save(); render(); return;
      }
      LN.idx += 1; render(); return;
    }

    if (act === 'letter') {
      if (ui.letterSolved) return;
      var t = currentLetter(), v = el.dataset.v;
      if (v === t.answer) {
        ui.letterSolved = true; S.letters += 1; addFlags(1);
        addXp(10 + (hasPet('flamenco') && petOk('flamenco') ? 2 : 0));
        if (hasPet('colibri') && petOk('colibri') && S.letters % 2 === 0) { addFlags(1); toast('+2 флага: колибри помогла'); }
        else { save(); render(); toast('+1 флаг'); }
        if (hasPet('colibri') && petOk('colibri') && S.letters % 2 === 0) { save(); render(); }
      } else {
        ui.letterWrong = v; render();
        toast('Не эта буква — попробуй ещё');
      }
      return;
    }
    if (act === 'letter-next') { ui.letterSolved = false; ui.letterWrong = null; ui.letterHint = false; render(); return; }
    if (act === 'letter-hint') { ui.letterHint = true; render(); return; }

    if (act === 'wtile') {
      var st = ui.word;
      if (!st || st.done) return;
      var i = parseInt(el.dataset.i, 10);
      if (st.picked.indexOf(i) >= 0) return;
      st.picked.push(i);
      if (st.picked.length === st.w.es.length) {
        var built = st.picked.map(function(k){ return st.pool[k].c; }).join('');
        if (built === st.w.es) {
          st.done = true; st.wrong = false;
          S.words += 1; S.built[st.w.es] = true;
          var gain = 2 + (hasPet('loro') && petOk('loro') ? 1 : 0);
          addFlags(gain); addXp(15);
          if (hasPet('tortuga') && petOk('tortuga') && S.words % 3 === 0) { addFlags(1); toast('Черепаха: +1 флаг за 3 слова'); }
          else toast('+' + gain + ' флага');
          save();
        } else {
          st.wrong = true;
          toast('Не совсем — попробуй ещё');
          setTimeout(function(){ if (ui.word) { ui.word.picked = []; ui.word.wrong = false; render(); } }, 650);
        }
      }
      render();
      return;
    }
    if (act === 'word-clear') { if (ui.word && !ui.word.done) { ui.word.picked = []; ui.word.wrong = false; render(); } return; }
    if (act === 'word-check') {
      var st2 = ui.word;
      if (!st2 || st2.done) return;
      if (st2.picked.length < st2.w.es.length) return;
      var built2 = st2.picked.map(function(k){ return st2.pool[k].c; }).join('');
      if (built2 === st2.w.es) {
        st2.done = true;
        S.words += 1; S.built[st2.w.es] = true;
        var g = 2 + (hasPet('loro') && petOk('loro') ? 1 : 0);
        addFlags(g); addXp(15);
        if (hasPet('tortuga') && petOk('tortuga') && S.words % 3 === 0) { addFlags(1); toast('Черепаха: +1 флаг за 3 слова'); }
        else toast('+' + g + ' флага');
        save();
      } else {
        st2.wrong = true; toast('Не совсем — попробуй ещё');
        setTimeout(function(){ if (ui.word) { ui.word.picked = []; ui.word.wrong = false; render(); } }, 650);
      }
      render();
      return;
    }
    if (act === 'word-next') { ui.word = null; render(); return; }

    if (act === 'league-view') { ui.lg = el.dataset.key; render(); return; }
    if (act === 'quiz-start') { startQuiz(); return; }
    if (act === 'quiz-hint') {
      var q = ui.quiz;
      if (!q || q.chosen !== null) return;
      var item = q.items[q.idx];
      var wrongIdx = item.opts.map(function(o, i){ return { o: o, i: i }; }).filter(function(x){ return x.o !== item.ru; });
      if (wrongIdx.length) {
        var pick = wrongIdx[Math.floor(Math.random() * wrongIdx.length)];
        q.removed = pick.i;
        render();
      }
      return;
    }
    if (act === 'quiz-answer') {
      var q2 = ui.quiz;
      if (!q2 || q2.chosen !== null) return;
      var item2 = q2.items[q2.idx];
      var i2 = parseInt(el.dataset.i, 10);
      q2.chosen = item2.opts[i2];
      if (q2.chosen === item2.ru) {
        q2.score += 1;
        var xp = Math.round(15 * (hasPet('pinguino') && petOk('pinguino') ? 1.2 : 1));
        addXp(xp); addFlags(1); q2.gained += 1;
        save();
        render();
      } else {
        render();
      }
      return;
    }
    if (act === 'quiz-next') {
      var q3 = ui.quiz;
      if (q3.idx === 4) {
        q3.finished = true;
        if (q3.score > S.quizBest) S.quizBest = q3.score;
        if (q3.score === 5) { addFlags(3); q3.gained += 3; }
        if (hasPet('tucan') && petOk('tucan')) { addFlags(1); q3.gained += 1; }
        save(); render();
      } else { q3.idx += 1; q3.chosen = null; q3.removed = null; render(); }
      return;
    }

    if (act === 'buy-pet') {
      var idp = el.dataset.id, defp = petDef(idp);
      if (hasPet(idp)) return;
      if (S.flags < defp.price) { toast('Не хватает флагов: нужно ' + defp.price); return; }
      S.flags -= defp.price;
      S.pets[idp] = { hunger: 100, day: todayStr() };
      S.active = idp;
      save(); toast(defp.name + ' теперь с тобой'); render();
      return;
    }
    if (act === 'buy-food') {
      var idf = el.dataset.id, deff = foodDef(idf);
      if (S.flags < deff.price) { toast('Не хватает флагов'); return; }
      S.flags -= deff.price;
      S.food[idf] = (S.food[idf] || 0) + 1;
      save(); toast(deff.ru + ' — в сумке'); render();
      return;
    }
    if (act === 'pet-select') { S.active = el.dataset.id; save(); render(); return; }
    if (act === 'feed') {
      var idPet = el.dataset.pet || activePet(), fdef = foodDef(el.dataset.id);
      if (!idPet || !fdef) return;
      var pet = S.pets[idPet];
      if ((S.food[fdef.id] || 0) <= 0) return;
      if (pet.hunger >= 100) { toast('Питомец уже сыт'); return; }
      S.food[fdef.id] -= 1;
      pet.hunger = Math.min(100, pet.hunger + fdef.fill);
      pet.day = todayStr();
      if (hasPet('capibara') && petOk('capibara')) addFlags(1);
      save(); toast(petDef(idPet).name + ': +' + fdef.fill + ' сытости'); render();
      return;
    }

    if (act === 'trip-open') {
      var tid = el.dataset.id;
      if (!TRIPS[tid]) return;
      ui.trip = { id: tid, idx: 0, chosen: null, wrong: null, finished: false };
      ui.view = 'trip'; render(); return;
    }
    if (act === 'trip-answer') {
      var tt = ui.trip; if (!tt || tt.chosen !== null && tt.chosen !== undefined) return;
      var tst = TRIPS[tt.id].steps[tt.idx];
      var ai = parseInt(el.dataset.i, 10);
      if (ai === tst.a) {
        tt.chosen = ai; tt.wrong = null;
        addFlags(1); addXp(5); save(); render();
        toast('+1 флаг');
      } else {
        tt.wrong = ai; render();
        toast('Не эта — попробуй ещё');
      }
      return;
    }
    if (act === 'scene-move') {
      var LG2 = ui.lesson; if (!LG2 || !LG2.scene || LG2.done) return;
      var nx = LG2.px + parseInt(el.dataset.dx, 10), ny = LG2.py + parseInt(el.dataset.dy, 10);
      LG2.px = Math.max(6, Math.min(94, nx)); LG2.py = Math.max(14, Math.min(88, ny));
      render(); return;
    }
    if (act === 'scene-pet') { S.active = el.dataset.id; save(); render(); return; }
    if (act === 'scene-talk') {
      var LS = ui.lesson; if (!LS || !LS.scene || LS.kind !== 'game' || LS.done) return;
      var place2 = null; GAME_PLACES.forEach(function(p){ if (p.id === LS.placeId) place2 = p; });
      var nid = el.dataset.id, np = null;
      place2.npcs.forEach(function(n){ if (n.id === nid) np = n; });
      if (!np || LS.doneNpc[np.id]) return;
      if (Math.abs(LS.px - np.x) + Math.abs(LS.py - np.y) > 16) { toast('Подойди поближе 👣'); return; }
      LS.npc = np.id; LS.step = 0; LS.chosen = null; LS.wrong = null; render(); return;
    }
    if (act === 'scene-opt') {
      var GD = ui.lesson; if (!GD || GD.kind !== 'game' || !GD.npc || GD.done) return;
      var pl3 = null; GAME_PLACES.forEach(function(p){ if (p.id === GD.placeId) pl3 = p; });
      var np3 = null; pl3.npcs.forEach(function(n){ if (n.id === GD.npc) np3 = n; });
      var st3 = np3.steps[GD.step];
      var oi = parseInt(el.dataset.i, 10), picked = st3.opts[oi];
      if (!picked.ok) { GD.wrong = oi; toast('Не подходит — попробуй ещё'); render(); return; }
      GD.wrong = null; GD.chosen = oi; render();
      var isLast = GD.step + 1 >= np3.steps.length;
      setTimeout(function(){
        if (ui.lesson !== GD) return;
        if (isLast) { GD.doneNpc[np3.id] = true; GD.npc = null; GD.step = 0; GD.good += 1; addFlags(1); save(); render(); toast('Разговор закончен! +1 флаг'); }
        else { GD.step += 1; GD.chosen = null; render(); }
      }, 900);
      return;
    }
    if (act === 'scene-finish') {
      var GF = ui.lesson; if (!GF || !GF.scene || GF.done) return;
      finishScene(GF); render(); return;
    }
    if (act === 'scene-toread') { var GR = ui.lesson; if (!GR || !GR.scene) return; GR.phase = 'quiz'; GR.qIdx = 0; GR.chosen = null; GR.wrong = null; render(); return; }
    if (act === 'scene-answer') {
      var GA = ui.lesson; if (!GA || !GA.scene || GA.done) return;
      if (GA.chosen !== null && GA.chosen !== undefined) return;
      var ai3 = parseInt(el.dataset.i, 10);
      if (GA.kind === 'talk') {
        var scT = SCENES.talk[GA.sceneIdx];
        var stT = scT.steps[GA.qIdx];
        if (!stT.opts[ai3].ok) { GA.wrong = ai3; toast('Не то — попробуй ещё'); render(); return; }
        GA.wrong = null; GA.chosen = ai3; GA.good += 1; addFlags(1); save(); render(); return;
      }
      var scQ = SCENES[GA.kind][GA.sceneIdx];
      var qA = scQ.questions[GA.qIdx];
      if (!qA.opts[ai3].ok) { GA.wrong = ai3; toast('Не то — попробуй ещё'); render(); return; }
      GA.wrong = null; GA.chosen = ai3; GA.good += 1; addFlags(1); save(); render(); return;
    }
    if (act === 'scene-nextq') {
      var GN = ui.lesson; if (!GN || !GN.scene || GN.done) return;
      var totalQ = GN.kind === 'talk' ? SCENES.talk[GN.sceneIdx].steps.length : SCENES[GN.kind][GN.sceneIdx].questions.length;
      if (GN.qIdx + 1 >= totalQ) { finishScene(GN); render(); return; }
      GN.qIdx += 1; GN.chosen = null; GN.wrong = null; render(); return;
    }
    if (act === 'trip-next') {
      var t2 = ui.trip; if (!t2) return;
      var total2 = TRIPS[t2.id].steps.length;
      if (t2.idx + 1 >= total2) {
        t2.finished = true;
        if (!S.trips) S.trips = {};
        if (!S.trips[t2.id]) { S.trips[t2.id] = true; addFlags(3); addXp(10); }
        save(); render(); return;
      }
      t2.idx += 1; t2.chosen = null; t2.wrong = null;
      render(); return;
    }
  }

  document.addEventListener('input', function(e){
    if (e.target && e.target.id === 'dict-q') { ui.dictQ = e.target.value; renderDictInput(); }
    if (e.target && e.target.id === 'ask-q') { ui.askQ = e.target.value; var ar = document.getElementById('ask-res'); if (ar) ar.innerHTML = askSearchHtml(ui.askQ); }
  });

  document.addEventListener('click', function(e){
    var el = e.target.closest ? e.target.closest('[data-act]') : null;
    if (!el) return;
    onAction(el.dataset.act, el);
  });

  function boot(){
    S = load() || fresh();
    if (!S.pets) S.pets = {};
    if (!S.food) S.food = {};
    if (!S.built) S.built = {};
    if (!S.courseDone) S.courseDone = {};
    if (!S.known) S.known = {};
    if (!S.mistakes) S.mistakes = {};
    if (!S.diary) S.diary = [];
    if (S.course === undefined) S.course = null;
    if (!S.reading) S.reading = { done: {} };
    if (!S.reading.done) S.reading.done = {};
    if (!S.trace) S.trace = {};
    if (!S.cooked) S.cooked = {};
    if (!S.songs) S.songs = {};
    if (!S.acc) S.acc = {};
    if (S.worn === undefined) S.worn = null;
    if (!S.house) S.house = {};
    if (!S.landmarks) S.landmarks = {};
    ensureDay();
    render();
    if (bootNotes.length) setTimeout(function(){ toast(bootNotes.join(' · ')); }, 500);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

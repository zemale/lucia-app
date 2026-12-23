// Mi español — игра: буквы, слова, квиз, лавка, питомцы
(function(){
  var KEY = 'lucia_es_game_v1';
  var S = null;
  var ui = { view: 'home', letterSolved: false, letterWrong: null, letterHint: false, word: null, wordDone: false, quiz: null, trip: null };
  var bootNotes = [];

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
  function fresh(){ return { flags: 0, xp: 0, streak: 0, last: null, built: {}, letters: 0, words: 0, quizBest: 0, pets: {}, food: {}, active: null, dailyDate: null, dailyIdx: 0, trips: {} }; }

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

  function addXp(n){ S.xp += n; }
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
    var petCount = Object.keys(S.pets).length;
    var html = pagebar('Mi español');
    html += '<div class="hero">' +
      '<div class="hero-top"><div><div class="hello">¡Hola!</div><div class="sub">Испанский с Люсией</div></div>' +
      '<div class="streak">' + icon('flame') + '<span>' + S.streak + '</span></div></div>' +
      '<div class="hero-lv"><span>Уровень ' + lv.lv + '</span><span>' + lv.cur + ' / ' + lv.max + ' опыта</span></div>' +
      '<div class="xpbar"><i style="width:' + Math.round(lv.cur / lv.max * 100) + '%"></i></div></div>';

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
      '<div class="petmed big">' + icon(def.icon) + '</div>' +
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
  var TABS = [
    { view: 'home', icon: 'house', label: 'Дом' },
    { view: 'letters', icon: 'type', label: 'Буквы' },
    { view: 'words', icon: 'layers', label: 'Слова' },
    { view: 'shop', icon: 'store', label: 'Лавка' }
  ];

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
    else html = renderHome();
    app.innerHTML = html;

    var tabs = document.getElementById('tabs');
    var activeTab = ui.view === 'quiz' ? 'home' : ui.view;
    tabs.innerHTML = TABS.map(function(t){
      return '<button class="tab' + (t.view === activeTab ? ' on' : '') + '" data-act="tab" data-view="' + t.view + '">' +
        icon(t.icon) + '<span>' + t.label + '</span></button>';
    }).join('');
    window.scrollTo(0, 0);
  }

  function go(view){
    if (view === 'letters') { ui.letterSolved = false; ui.letterWrong = null; ui.letterHint = false; }
    if (view === 'words') { ui.word = null; }
    if (view === 'pet') view = 'shop';
    if (view === 'map') ui.trip = null;
    ui.view = view;
    render();
  }

  // ---------- actions ----------
  function onAction(act, el){
    if (act === 'tab' || act === 'go') { go(el.dataset.view); return; }
    if (act === 'speak') { speak(el.dataset.text); return; }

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
    ensureDay();
    render();
    if (bootNotes.length) setTimeout(function(){ toast(bootNotes.join(' · ')); }, 500);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

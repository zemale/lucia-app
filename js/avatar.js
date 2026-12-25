
(function(){
  var SKIN = { carmen: {s:'#E7B58E', d:'#D39A72'}, sol: {s:'#F8D9BE', d:'#E9C0A0'}, pili: {s:'#FBE4CE', d:'#EFC9AC'} };
  var HAIR = { carmen: {m:'#3A2318', l:'#56382A'}, sol: {m:'#6B3E22', l:'#8C5A36'}, pili: {m:'#F0C14F', l:'#FFDD86'} };
  var SK = { carmen:'#E7B58E', sol:'#F8D9BE', pili:'#FBE4CE' };
  var HD = { carmen:'#3A2318', sol:'#6B3E22', pili:'#F0C14F' };

  var OUTFITS = {
    sevillana: { name:'Севильяна', bgA:'#FFE7C2', bgB:'#FFC985', dress:'#FFF7EC', dot:'#E5202E', ruf:'#E5202E', ruf2:'#FFF7EC' },
    flamenca:  { name:'Фламенка',  bgA:'#FFDCCF', bgB:'#FF9B7E', dress:'#D7263D', dot:'#1E1417', ruf:'#1E1417', ruf2:'#F5C518' },
    gitana:    { name:'Хитана',    bgA:'#FFF1BE', bgB:'#FFD35C', dress:'#FFC300', dot:'#E5202E', ruf:'#FFFFFF', ruf2:'#E5202E' },
    noche:     { name:'Ночь',      bgA:'#E3D9FF', bgB:'#B29BE8', dress:'#231B2E', dot:'#C9A54E', ruf:'#C9A54E', ruf2:'#493A5E' }
  };

  function hair(which, layer, hue){
    var c = hue, hi = HAIR[which] ? HAIR[which].l : '#8C5A36';
    if (layer === 'back') {
      if (which === 'pili') return '<path d="M55 92 C50 40 150 40 145 92 C147 116 141 130 134 138 L66 138 C59 130 53 116 55 92 Z" fill="'+c+'"/>';
      if (which === 'carmen') return '<path d="M56 88 C50 36 150 36 144 88 C152 112 154 140 148 168 C142 156 136 150 132 156 L68 156 C64 150 58 156 52 168 C46 140 48 112 56 88 Z" fill="'+c+'"/>';
      return '<path d="M58 88 C52 38 148 38 142 88 C146 108 144 128 138 140 C132 128 128 124 124 128 L76 128 C72 124 68 128 62 140 C56 128 54 108 58 88 Z" fill="'+c+'"/>';
    }
    if (layer === 'front') {
      if (which === 'pili') return '<path d="M65 88 C62 46 138 46 135 88 C132 76 124 70 114 72 C104 74 96 74 86 72 C76 70 68 76 65 88 Z" fill="'+c+'"/><path d="M65 88 C64 60 74 50 88 48 C80 58 76 72 76 86 Z" fill="'+hi+'" opacity=".55"/>';
      if (which === 'carmen') return '<path d="M66 86 C68 52 100 46 100 46 C100 46 132 52 134 86 C126 70 112 66 100 74 C88 66 74 70 66 86 Z" fill="'+c+'"/><path d="M66 86 C68 62 78 50 92 48 C84 58 78 72 78 86 Z" fill="'+hi+'" opacity=".45"/>';
      return '<path d="M66 86 C66 48 100 44 100 44 C100 44 134 48 134 86 C128 72 116 68 104 70 C94 72 82 70 74 74 C70 78 68 82 66 86 Z" fill="'+c+'"/><path d="M66 86 C66 60 76 48 90 46 C82 58 76 70 76 84 Z" fill="'+hi+'" opacity=".5"/>';
    }
    return '';
  }

  function outfitLayer(id){
    var o = OUTFITS[id] || OUTFITS.sevillana;
    var s = '';
    // shoulders / dress
    s += '<path d="M34 200 C36 160 64 144 100 144 C136 144 164 160 166 200 Z" fill="'+o.dress+'"/>';
    // dots pattern
    var dots = [[62,172],[86,160],[112,166],[138,158],[52,190],[74,186],[98,178],[124,188],[146,180],[160,196],[42,176],[110,196]];
    s += dots.map(function(p){ return '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="3.2" fill="'+o.dot+'" opacity=".85"/>'; }).join('');
    // ruffle neckline
    s += '<path d="M62 150 C72 138 84 146 96 138 C108 130 120 146 134 148 C142 150 146 160 144 168 C132 158 118 158 100 160 C84 162 70 158 60 166 C56 160 58 154 62 150 Z" fill="'+o.ruf+'"/>';
    // inner trim
    s += '<path d="M70 158 C80 150 90 154 100 150 C110 146 120 152 130 154" stroke="'+o.ruf2+'" stroke-width="3" fill="none" stroke-linecap="round" opacity=".9"/>';
    // sparkle gold line
    s += '<path d="M48 186 C60 176 72 178 84 172" stroke="'+o.ruf2+'" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".8"/>';
    return s;
  }

  function accessory(id){
    if (id === 'flor') {
      return '<g transform="translate(62 60) rotate(-18)">' +
        '<path d="M10 14 C14 26 18 34 20 42" stroke="#3FA034" stroke-width="4" fill="none" stroke-linecap="round"/>' +
        '<path d="M13 28 C22 22 30 26 34 34 C26 36 18 34 13 28 Z" fill="#4DB33A"/>' +
        '<g fill="#E5202E">' +
          '<ellipse cx="0" cy="-10" rx="6.5" ry="10"/><ellipse cx="10" cy="-4" rx="10" ry="6.5" transform="rotate(30 10 -4)"/>' +
          '<ellipse cx="6" cy="10" rx="6.5" ry="10" transform="rotate(150 6 10)"/><ellipse cx="-7" cy="6" rx="6.5" ry="10" transform="rotate(210 -7 6)"/>' +
          '<ellipse cx="-10" cy="-5" rx="10" ry="6.5" transform="rotate(-30 -10 -5)"/>' +
        '</g><circle cx="0" cy="0" r="4.5" fill="#FF6B7A"/></g>';
    }
    if (id === 'peineta') {
      return '<g><path d="M70 55 C74 28 126 28 130 55 C120 42 80 42 70 55 Z" fill="#E8B23A"/>' +
        '<path d="M70 55 C74 30 126 30 130 55 L130 52 C126 27 74 27 70 52 Z" fill="#FFF0B8" opacity=".6"/>' +
        [0,1,2,3,4].map(function(i){ var x=84+i*8; return '<path d="M'+x+' 50 L'+(x-1)+' 34" stroke="#E8B23A" stroke-width="3" stroke-linecap="round"/>'; }).join('') +
        '<circle cx="100" cy="34" r="4.5" fill="#FFF0B8"/>' +
        '<circle cx="84" cy="44" r="2.6" fill="#FF5A7A"/><circle cx="116" cy="44" r="2.6" fill="#FF5A7A"/></g>';
    }
    if (id === 'mantilla') {
      return '<path d="M52 96 C44 46 156 46 148 96 C154 130 158 160 160 180 L40 180 C42 160 46 130 52 96 Z" fill="#1C1522" opacity=".86"/>' +
        '<path d="M56 96 C50 56 150 56 144 96" stroke="#D9C08A" stroke-width="2.4" fill="none" opacity=".8"/>' +
        '<g fill="#D9C08A" opacity=".55"><circle cx="60" cy="120" r="2.2"/><circle cx="70" cy="146" r="2.2"/><circle cx="54" cy="160" r="2.2"/><circle cx="140" cy="120" r="2.2"/><circle cx="130" cy="146" r="2.2"/><circle cx="146" cy="160" r="2.2"/><circle cx="62" cy="84" r="2"/><circle cx="138" cy="84" r="2"/></g>';
    }
    if (id === 'abanico') {
      return '<g transform="translate(158 150) rotate(18)">' +
        '<path d="M0 0 L-26 -14 A30 30 0 0 1 22 -20 Z" fill="#E5202E" opacity=".92"/>' +
        '<path d="M0 0 L-22 -8 A28 28 0 0 1 4 -26 Z" fill="#FFC300" opacity=".9"/>' +
        '<path d="M0 0 L-4 -26 A28 28 0 0 1 18 -20 Z" fill="#E5202E" opacity=".9"/>' +
        '<path d="M0 0 L-26 -14 M0 0 L-12 -24 M0 0 L4 -27 M0 0 L18 -21" stroke="#7A5A2E" stroke-width="1.6" opacity=".7"/>' +
        '<circle cx="0" cy="0" r="3.4" fill="#7A5A2E"/></g>';
    }
    if (id === 'pendientes') {
      return '<g fill="none" stroke="#F2C14E" stroke-width="3"><circle cx="55" cy="112" r="8"/><circle cx="145" cy="112" r="8"/></g>' +
        '<circle cx="55" cy="120" r="3" fill="#E5202E"/><circle cx="145" cy="120" r="3" fill="#E5202E"/>';
    }
    return '';
  }

  window.AVA = {
    chars: { carmen:{name:'Кармен'}, sol:{name:'Соледад'}, pili:{name:'Пили'} },
    outfits: OUTFITS,
    accessories: { flor:'Красный цветок', peineta:'Пейнета', mantilla:'Мантилья', abanico:'Веер', pendientes:'Серьги-кольца' },
    svg: function(ch, out, accs){
      out = out || 'sevillana'; accs = accs || [];
      var o = OUTFITS[out], skin = SK[ch] || SK.carmen, hc = HD[ch] || HD.carmen;
      var s = '<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">';
      s += '<defs><radialGradient id="bg" cx="50%" cy="32%" r="80%"><stop offset="0%" stop-color="'+o.bgA+'"/><stop offset="100%" stop-color="'+o.bgB+'"/></radialGradient></defs>';
      s += '<circle cx="100" cy="100" r="100" fill="url(#bg)"/>';
      s += '<circle cx="100" cy="100" r="100" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="3"/>';
      if (accs.indexOf('mantilla') >= 0) s += accessory('mantilla');
      s += hair(ch, 'back', hc);
      // neck
      s += '<rect x="90" y="118" width="20" height="26" rx="8" fill="'+skin+'"/>';
      s += outfitLayer(out);
      s += '<path d="M88 124 C94 132 106 132 112 124 C110 132 106 138 100 138 C94 138 90 132 88 124 Z" fill="'+skin+'" opacity=".7"/>';
      // ears
      s += '<ellipse cx="64" cy="96" rx="7" ry="10" fill="'+skin+'"/><ellipse cx="136" cy="96" rx="7" ry="10" fill="'+skin+'"/>';
      // head
      s += '<ellipse cx="100" cy="92" rx="34" ry="37" fill="'+skin+'"/>';
      // face
      s += '<g fill="#2B1B10"><ellipse cx="86" cy="95" rx="4.4" ry="5.6"/><ellipse cx="114" cy="95" rx="4.4" ry="5.6"/></g>';
      s += '<circle cx="87.5" cy="93" r="1.5" fill="#fff"/><circle cx="115.5" cy="93" r="1.5" fill="#fff"/>';
      s += '<path d="M80 85 C84 82 89 82 92 84" stroke="#2B1B10" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".75"/>';
      s += '<path d="M120 85 C116 82 111 82 108 84" stroke="#2B1B10" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".75"/>';
      s += '<ellipse cx="77" cy="105" rx="7" ry="4" fill="#FF7A93" opacity=".35"/><ellipse cx="123" cy="105" rx="7" ry="4" fill="#FF7A93" opacity=".35"/>';
      s += '<path d="M100 103 C99 106 98 107 100 108" stroke="'+ (SK[ch]==='#E7B58E' ? '#C98A62' : '#D9A98A') +'" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".8"/>';
      s += '<path d="M93 114 C97 119 103 119 107 114" stroke="#B33A3A" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
      if (ch === 'pili') s += '<g fill="#D9A05B" opacity=".6"><circle cx="82" cy="104" r="1.1"/><circle cx="88" cy="108" r="1.1"/><circle cx="112" cy="104" r="1.1"/><circle cx="118" cy="108" r="1.1"/><circle cx="100" cy="102" r="1"/></g>';
      s += hair(ch, 'front', hc);
      if (accs.indexOf('peineta') >= 0) s += accessory('peineta');
      if (accs.indexOf('flor') >= 0) s += accessory('flor');
      if (accs.indexOf('pendientes') >= 0) s += accessory('pendientes');
      if (accs.indexOf('abanico') >= 0) s += accessory('abanico');
      s += '</svg>';
      return s;
    }
  };
})();

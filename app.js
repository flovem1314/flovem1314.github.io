var S = {
  eggState:[0,0,0,0,0,0],
  eggBase:0,
  cardCat:'all',
  cardIdx:0,
  stars:0,
  learnCat:0,
  learnPageNo:0,
  learnIdx:0,
  findDiff:2,
  findTarget:null,
  findOptions:[],
  findScore:0,
  goIdx:2,
  goStep:0,
  magicN:0
};

var PER_PAGE = 6;

function $(id){ return document.getElementById(id); }

function icon(key, cls){
  var src = (window.ICON_IMG && ICON_IMG[key]) ? ICON_IMG[key] : '';
  return '<img class="ico ' + (cls||'') + '" src="' + src + '" alt="">';
}

/* 墨水屏清屏 */
var flashTimer = null;
function flash(){
  var o = $('flash');
  o.style.background = '#000';
  o.style.display = 'block';
  if(flashTimer){ clearTimeout(flashTimer); }
  flashTimer = setTimeout(function(){
    o.style.background = '#fff';
    flashTimer = setTimeout(function(){
      o.style.display = 'none';
      o.style.background = '#000';
    }, 110);
  }, 130);
}

function nav(v){
  var list = ['home','egg','card','learn','find','go','magic'];
  for(var i=0;i<list.length;i++){
    var el = $('v-' + list[i]);
    if(el){ el.className = (list[i] === v) ? 'view' : 'view hidden'; }
  }
  if(v === 'egg'){ renderEggs(); }
  if(v === 'card'){ renderCard(); }
  if(v === 'learn'){ renderLearnCats(); learnShowCats(); }
  if(v === 'find'){ findRound(); }
  if(v === 'go'){ renderGo(); }
  flash();
}

function rnd(n){ return Math.floor(Math.random() * n); }
function shuffle(a){
  for(var i=a.length-1;i>0;i--){ var j=rnd(i+1); var t=a[i]; a[i]=a[j]; a[j]=t; }
  return a;
}

/* ============ 首页 ============ */
function learnTotal(){
  var n = 0;
  for(var i=0;i<CATS.length;i++){ n += CATS[i].items.length; }
  return n;
}

var MODS = [
  {v:'egg',   k:'egg',      n:'孵动物蛋', s:EGG_ANIMALS.length + ' 只动物 · 敲两下'},
  {v:'card',  k:'bubble',   n:'亲子任务卡', s:'学说话 · 做动作'},
  {v:'learn', k:'cat',      n:'认一认',    s:CATS.length + ' 大类 · ' + learnTotal() + ' 张图'},
  {v:'find',  k:'hand',     n:'找谁呀',    s:'大人念，宝宝指'},
  {v:'go',    k:'firetruck',n:'嘀嘀出发',  s:'按喇叭，往前开'},
  {v:'magic', k:'star',     n:'点点变魔法', s:'随便戳，冒星星'}
];

function renderHome(){
  var h = '';
  for(var i=0;i<MODS.length;i++){
    var m = MODS[i];
    h += '<div class="cell"><div class="card" onclick="nav(\'' + m.v + '\')"><div class="in">' +
         '<div class="ibx">' + icon(m.k) + '</div>' +
         '<div class="nm">' + m.n + '</div>' +
         '<div class="sub">' + m.s + '</div>' +
         '</div></div></div>';
  }
  $('homeGrid').innerHTML = h;
}

/* ============ 1 孵动物蛋（66 只，一屏 6 个蛋，分批翻） ============ */
function eggPages(){ return Math.ceil(EGG_ANIMALS.length / PER_PAGE); }

function renderEggs(){
  if(S.eggBase >= EGG_ANIMALS.length){ S.eggBase = 0; }
  var html = '';
  for(var i=0;i<PER_PAGE;i++){
    var gi = S.eggBase + i;
    if(gi >= EGG_ANIMALS.length){
      html += '<div class="cell"><div class="card"><div class="in"></div></div></div>';
      continue;
    }
    var a = EGG_ANIMALS[gi], st = S.eggState[i], inner = '';
    if(st === 0){
      inner = '<div class="ibx">' + icon('egg') + '</div><div class="nm">点我敲一敲</div><div class="sub">谁在里面？</div>';
    } else if(st === 1){
      inner = '<div class="ibx">' + icon('eggCrack') + '</div><div class="nm">再敲一下</div><div class="sub">蛋壳裂开了</div>';
    } else {
      inner = '<div class="ibx">' + icon(a.k) + '</div><div class="nm">' + a.n + '</div>' +
              '<div class="sub">' + a.en + '<br>' + a.s + '</div>';
    }
    html += '<div class="cell"><div class="card" onclick="tapEgg(' + i + ')"><div class="in">' + inner + '</div></div></div>';
  }
  $('eggGrid').innerHTML = html;
  $('eggBanner').innerHTML = '第 ' + (Math.floor(S.eggBase / PER_PAGE) + 1) + '/' + eggPages() + ' 批 · 点蛋，敲一敲';
}

function eggBatch(d){
  var n = eggPages();
  var p = Math.floor(S.eggBase / PER_PAGE) + d;
  if(p < 0){ p = n - 1; }
  if(p >= n){ p = 0; }
  S.eggBase = p * PER_PAGE;
  S.eggState = [0,0,0,0,0,0];
  renderEggs();
  flash();
}

function tapEgg(i){
  var st = S.eggState[i];
  S.eggState[i] = (st < 2) ? st + 1 : 0;
  renderEggs();
  var a = EGG_ANIMALS[S.eggBase + i], now = S.eggState[i], txt;
  if(now === 1){ txt = '蛋壳裂开啦！再敲一下，看看是谁'; }
  else if(now === 2){ txt = a.n + ' 出来啦！' + a.en + '，' + a.s; }
  else { txt = '再把' + a.n + '放回蛋里，敲一敲试试'; }
  var allOut = true;
  for(var j=0;j<S.eggState.length;j++){ if(S.eggState[j] !== 2){ allOut = false; } }
  if(allOut){ txt = '6 只小动物都出来啦！一起学它们叫'; }
  $('eggBanner').innerHTML = txt;
}

/* ============ 2 亲子任务卡 ============ */
function cardList(){
  if(S.cardCat === 'speak'){ return SPEAK_CARDS; }
  if(S.cardCat === 'act'){ return ACT_CARDS; }
  return SPEAK_CARDS.concat(ACT_CARDS);
}

function setCat(c){
  S.cardCat = c; S.cardIdx = 0;
  var ids = ['all','speak','act'];
  for(var i=0;i<ids.length;i++){ $('tab-' + ids[i]).className = (ids[i] === c) ? 'on' : ''; }
  renderCard();
}

function renderCard(){
  var list = cardList();
  if(S.cardIdx >= list.length){ S.cardIdx = 0; }
  var c = list[S.cardIdx];
  var isAct = (ACT_CARDS.indexOf(c) >= 0);

  var stHtml = '';
  for(var i=0;i<6;i++){
    stHtml += '<img src="' + ICON_IMG[(i < S.stars ? 'starFill' : 'star')] + '" alt="">';
  }
  $('cardStars').innerHTML = stHtml;
  $('cardIcon').innerHTML = icon(isAct ? 'hand' : 'bubble');
  $('cardEn').innerHTML = c.en || '';
  $('cardCn').innerHTML = c.w;
  $('cardTip').innerHTML = (S.stars >= 6 ? '★ 集满 6 颗星，给宝宝一个大大的熊抱 ★<br>' : '') + c.tip;
}

function nextCard(done){
  if(done){
    S.stars = S.stars + 1;
    if(S.stars > 6){ S.stars = 6; }
  }
  S.cardIdx = S.cardIdx + 1;
  if(S.cardIdx >= cardList().length){ S.cardIdx = 0; }
  renderCard();
}

/* ============ 3 认一认 ============ */
function renderLearnCats(){
  var h = '';
  for(var i=0;i<CATS.length;i++){
    var c = CATS[i];
    h += '<div class="cell"><div class="card" onclick="openCat(' + i + ')"><div class="in">' +
         '<div class="ibx">' + icon(c.items[0].k) + '</div>' +
         '<div class="nm">' + c.name + '</div>' +
         '<div class="catnum">' + c.items.length + ' 种</div>' +
         '</div></div></div>';
  }
  $('learnCatGrid').innerHTML = h;
}

function learnShowCats(){
  $('learnCats').className = '';
  $('learnListWrap').className = 'hidden';
  $('learnDetail').className = 'hidden';
}

function openCat(i){
  S.learnCat = i; S.learnPageNo = 0;
  $('learnCats').className = 'hidden';
  $('learnListWrap').className = '';
  $('learnDetail').className = 'hidden';
  renderLearnList();
  flash();
}

function renderLearnList(){
  var c = CATS[S.learnCat];
  var pages = Math.ceil(c.items.length / PER_PAGE);
  if(S.learnPageNo >= pages){ S.learnPageNo = pages - 1; }
  if(S.learnPageNo < 0){ S.learnPageNo = 0; }
  $('learnCatName').innerHTML = c.name + ' · 第 ' + (S.learnPageNo + 1) + '/' + pages + ' 页';
  var h = '';
  var start = S.learnPageNo * PER_PAGE;
  for(var j=start;j<Math.min(start + PER_PAGE, c.items.length);j++){
    var it = c.items[j];
    h += '<div class="cell"><div class="card" onclick="openItem(' + j + ')"><div class="in">' +
         '<div class="ibx">' + icon(it.k) + '</div>' +
         '<div class="nm">' + it.n + '</div>' +
         '</div></div></div>';
  }
  $('learnList').innerHTML = h;
}

function learnPage(d){
  S.learnPageNo = S.learnPageNo + d;
  var pages = Math.ceil(CATS[S.learnCat].items.length / PER_PAGE);
  if(S.learnPageNo >= pages){ S.learnPageNo = 0; }
  if(S.learnPageNo < 0){ S.learnPageNo = pages - 1; }
  renderLearnList();
  flash();
}

function learnBack(){
  learnShowCats();
  flash();
}

function openItem(j){
  S.learnIdx = j;
  var it = CATS[S.learnCat].items[j];
  $('ldIcon').innerHTML = icon(it.k);
  $('ldName').innerHTML = it.n;
  $('ldEn').innerHTML = it.en || '';
  $('learnListWrap').className = 'hidden';
  $('learnDetail').className = '';
}

function learnPrev(){
  var n = CATS[S.learnCat].items.length;
  S.learnIdx = (S.learnIdx - 1 + n) % n;
  openItem(S.learnIdx);
}

function learnNext(){
  var n = CATS[S.learnCat].items.length;
  S.learnIdx = (S.learnIdx + 1) % n;
  openItem(S.learnIdx);
}

/* ============ 4 找谁呀 ============ */
function setDiff(d){
  S.findDiff = d;
  $('fd2').className = (d === 2) ? 'on' : '';
  $('fd3').className = (d === 3) ? 'on' : '';
  findRound();
}

function findRound(){
  var t = FIND_POOL[rnd(FIND_POOL.length)];
  S.findTarget = t;
  var opts = [t], guard = 0;
  while(opts.length < S.findDiff && guard < 400){
    guard++;
    var c = FIND_POOL[rnd(FIND_POOL.length)];
    var dup = false;
    for(var i=0;i<opts.length;i++){ if(opts[i].k === c.k){ dup = true; } }
    if(!dup){ opts.push(c); }
  }
  shuffle(opts);
  S.findOptions = opts;
  $('findBanner').innerHTML = '找一找：' + t.n;
  renderFind();
}

function renderFind(){
  var h = '';
  var w = (S.findDiff === 2) ? 50 : 33.33;
  for(var i=0;i<S.findOptions.length;i++){
    var it = S.findOptions[i];
    h += '<div class="cell" style="width:' + w + '%"><div class="card" onclick="pickFind(\'' + it.k + '\')">' +
         '<div class="in"><div class="ibx">' + icon(it.k) + '</div></div></div></div>';
  }
  $('findGrid').innerHTML = h;
  $('findTip').innerHTML = '已经找到 ' + S.findScore + ' 个';
}

function pickFind(k){
  if(!S.findTarget){ return; }
  if(k === S.findTarget.k){
    S.findScore = S.findScore + 1;
    $('findBanner').innerHTML = '★ 对啦！这是' + S.findTarget.n;
    $('findTip').innerHTML = '已经找到 ' + S.findScore + ' 个';
    setTimeout(function(){ findRound(); }, 900);
  } else {
    var wrong = '';
    for(var i=0;i<S.findOptions.length;i++){
      if(S.findOptions[i].k === k){ wrong = S.findOptions[i].n; }
    }
    $('findBanner').innerHTML = '这是' + wrong + '，再找找' + S.findTarget.n;
  }
}

function findScoreClear(){
  S.findScore = 0;
  findRound();
}

/* ============ 5 嘀嘀出发 ============ */
function renderGo(){
  var g = GO_LIST[S.goIdx];
  $('goName').innerHTML = g.n;
  renderGoScene();
}

function goPick(d){
  S.goIdx = (S.goIdx + d + GO_LIST.length) % GO_LIST.length;
  S.goStep = 0;
  renderGo();
  $('goBanner').innerHTML = GO_LIST[S.goIdx].n + '呼噜呼噜，准备出发';
}

function renderGoScene(){
  var g = GO_LIST[S.goIdx];
  $('goVeh').style.left = (2 + S.goStep * 11) + '%';
  $('goVeh').innerHTML = icon(g.k);
  var dots = '';
  for(var i=0;i<5;i++){ dots += '<b class="' + (i < S.goStep ? 'on' : '') + '"></b>'; }
  $('goDots').innerHTML = dots;
}

function honk(){
  var g = GO_LIST[S.goIdx];
  $('goBanner').innerHTML = '「' + HONKS[rnd(HONKS.length)] + '」' + g.n + '按了一下喇叭';
}

function goAhead(){
  var g = GO_LIST[S.goIdx];
  if(S.goStep < 5){ S.goStep = S.goStep + 1; }
  renderGoScene();
  if(S.goStep >= 5){ $('goBanner').innerHTML = '到站啦！' + g.n + '停下来休息，辛苦啦'; }
  else if(S.goStep === 0){ $('goBanner').innerHTML = g.n + '还在停车场，按一下往前开'; }
  else { $('goBanner').innerHTML = g.n + '往前走了一步，还剩 ' + (5 - S.goStep) + ' 步到小旗子'; }
}

/* ============ 6 点点变魔法 ============ */
function magicTap(e){
  var board = $('magicBoard');
  var rect = board.getBoundingClientRect();
  var x, y;
  if(e && e.touches && e.touches.length){
    x = e.touches[0].clientX - rect.left; y = e.touches[0].clientY - rect.top;
  } else if(e){
    x = e.clientX - rect.left; y = e.clientY - rect.top;
  } else { x = 100; y = 100; }

  var kinds = ['star','heart','flower'];
  var el = document.createElement('div');
  el.className = 'sh';
  el.style.left = x + 'px';
  el.style.top = y + 'px';
  el.innerHTML = icon(kinds[rnd(kinds.length)]);
  board.appendChild(el);

  var hint = $('magicHint');
  if(hint){ hint.style.display = 'none'; }
  S.magicN = S.magicN + 1;
}

function magicClear(){
  var board = $('magicBoard');
  var kids = board.getElementsByTagName('div');
  var kill = [];
  for(var i=0;i<kids.length;i++){ if(kids[i].className === 'sh'){ kill.push(kids[i]); } }
  for(var j=0;j<kill.length;j++){ board.removeChild(kill[j]); }
  var hint = $('magicHint');
  if(hint){ hint.style.display = ''; }
  S.magicN = 0;
}

/* ============ 启动 ============ */
renderHome();
renderEggs();
renderCard();
renderLearnCats();
findRound();
renderGo();

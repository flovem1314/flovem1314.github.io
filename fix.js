/* 宝宝乐园 · 修复补丁（v=7）
   1. 车头朝向统一朝右
   2. 车名框改成可点的「车辆选择框」
   3. 魔法页清屏真正清掉图案
   4. 老 Kindle 上点标题也能回首页（兜底）
*/
(function(){
  /* 这批图里车头/作业面朝左的，显示时镜像一下，统一朝右 */
  var FLIP = {
    car:1, train:1, firetruck:1, excavator:1, loader:1, bus:1, ambulance:1
  };

  function mirror(img){
    if(!img){ return; }
    img.style.webkitTransform = 'scaleX(-1)';
    img.style.transform = 'scaleX(-1)';
  }

  /* ---------- 1 车头方向 ---------- */
  window.renderGoScene = function(){
    var g = GO_LIST[S.goIdx];
    var veh = document.getElementById('goVeh');
    veh.style.left = (2 + S.goStep * 11) + '%';
    veh.innerHTML = icon(g.k);
    if(FLIP[g.k]){ mirror(veh.getElementsByTagName('img')[0]); }
    var dots = '';
    for(var i=0;i<5;i++){ dots += '<b class="' + (i < S.goStep ? 'on' : '') + '"></b>'; }
    document.getElementById('goDots').innerHTML = dots;
  };

  /* ---------- 2 车辆选择框 ---------- */
  window.renderGo = function(){
    var g = GO_LIST[S.goIdx];
    var el = document.getElementById('goName');
    el.innerHTML = g.n + ' ▾';
    el.style.border = '3px solid #000';
    el.style.borderRadius = '14px';
    el.style.cursor = 'pointer';
    el.onclick = function(){ window.goTogglePicker(); };
    renderGoScene();
    window.goClosePicker();
  };

  window.goBuildPicker = function(){
    if(document.getElementById('goPicker')){ return; }
    var v = document.getElementById('v-go');
    var p = document.createElement('div');
    p.id = 'goPicker';
    p.style.cssText = 'position:absolute;left:1.6%;right:1.6%;top:11.2%;bottom:12.4%;' +
      'background:#fff;border:3px solid #000;border-radius:14px;z-index:60;overflow:hidden;display:none';
    var h = '<div style="position:absolute;left:0;right:0;top:0;height:10%;border-bottom:3px solid #000;' +
            'text-align:center;font-size:19px;font-weight:bold;line-height:2.6">点一辆车，就换成它</div>';
    h += '<div style="position:absolute;left:0;right:0;top:10%;bottom:0;font-size:0">';
    for(var i=0;i<GO_LIST.length;i++){
      var k = GO_LIST[i].k;
      h += '<div data-i="' + i + '" style="display:inline-block;width:25%;height:30%;vertical-align:top;' +
           'text-align:center;border:1px solid #bbb">' +
           '<img src="' + ICON_IMG[k] + '" style="max-width:86%;max-height:58%;width:auto;height:auto;margin-top:8px;' +
           (FLIP[k] ? '-webkit-transform:scaleX(-1);transform:scaleX(-1);' : '') + '">' +
           '<div style="font-size:15px;font-weight:bold;margin-top:2px;line-height:1.1">' + GO_LIST[i].n + '</div>' +
           '</div>';
    }
    h += '</div>';
    p.innerHTML = h;
    p.onclick = function(e){
      var t = e.target;
      while(t && t !== p){
        if(t.getAttribute && t.getAttribute('data-i') !== null){ break; }
        t = t.parentNode;
      }
      if(t && t !== p && t.getAttribute && t.getAttribute('data-i') !== null){
        S.goIdx = parseInt(t.getAttribute('data-i'), 10);
        S.goStep = 0;
        renderGo();
        document.getElementById('goBanner').innerHTML = GO_LIST[S.goIdx].n + '呼噜呼噜，准备出发';
        flash();
      }
    };
    v.appendChild(p);
  };

  window.goTogglePicker = function(){
    var p = document.getElementById('goPicker');
    if(!p){ window.goBuildPicker(); p = document.getElementById('goPicker'); }
    p.style.display = (p.style.display === 'block') ? 'none' : 'block';
  };

  window.goClosePicker = function(){
    var p = document.getElementById('goPicker');
    if(p){ p.style.display = 'none'; }
  };

  /* ---------- 3 魔法页清屏 ---------- */
  window.magicClearNow = function(){
    magicClear();
    flash();
  };

  /* ---------- 4 兜底：点标题条也能回首页 ---------- */
  window.addEventListener('load', function(){
    var ds = document.getElementsByTagName('div');
    for(var i=0;i<ds.length;i++){
      if(ds[i].className === 'tmid'){
        ds[i].style.cursor = 'pointer';
        ds[i].onclick = function(){ nav('home'); };
      }
    }
  });
})();

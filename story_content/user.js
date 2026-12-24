window.InitUserScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
var getKeyDown = player.getKeyDown;
var keydown = player.keydown;
var keyup = player.keyup;
var jumpToSlide = player.jumpToSlide;
var jumpToScene = player.jumpToScene;
var jumpToNextSlide = player.jumpToNextSlide;
var jumpToPreviousSlide = player.jumpToPreviousSlide;
var replayTimeline = player.replayTimeline;
var showLayer = player.showLayer;
var hideLayer = player.hideLayer;
var pauseTimeline = player.pauseTimeline;
var resumeTimeline = player.resumeTimeline;
var seekTimeline = player.seekTimeline;
window.Script1 = function(triggerObject)
{
  (function(){var N=window.NX=window.NX||{why:{},held:[]},P=GetPlayer();N.why={};N.held=[];
N.L=function(){var l=DS.windowManager.getCurrentWindowSlide().slideLayers();l=l.models||l;return l.filter(function(x){return x.isBaseLayer()||x.isOpen;});};
N.A=function(){var r=null,b=null;N.L().forEach(function(x){if(x.isBaseLayer())b=x;else if(x.timeline().duration()>4000)r=x;});return r||b;};
N.any=function(){for(var k in N.why)return true;return false;};
N.hold=function(k,on){try{if(on){if(!N.any())N.held=[];N.why[k]=1;N.L().forEach(function(x){if(x.getIsTimelinePlaying()){N.held.push(x);x.pauseTimeline();}});}
else if(N.why[k]){delete N.why[k];if(!N.any()){N.held.forEach(function(x){if(x.isBaseLayer()||x.isOpen)x.resumeTimeline();});N.held=[];}}}catch(e){}};
N.seek=function(f){try{var a=N.A(),t=a.timeline();t.onSeekStart();t.progress(f);t.onSeekEnd();if(!N.any()&&f<.99)a.resumeTimeline();}catch(e){}};
N.st=null;N.still=function(){var b=N.L().filter(function(x){return x.isBaseLayer();})[0];if(!b||N.st===b)return;N.st=b;
var end=function(){var t=b.timeline();return t.elapsedTime()>=t.duration()-150;},walk=function(o){try{var a=o.animations&&o.animations();(a&&(a.models||a)||[]).forEach(function(m){if(m.nx)return;m.nx=1;var g=m.getConfig;
m.getConfig=function(){var r=g.apply(this,arguments);return end()?(function Z(o){var n=Array.isArray(o)?[]:{},k;for(k in o)n[k]=k==='duration'?o[k]/600:/^(tweens|tweenAttrs|position|alpha|[0-9]+)$/.test(k)&&o[k]?Z(o[k]):o[k];return n;})(r):r;};});}catch(e){}try{var k=o.objects&&o.objects();(k&&(k.models||k)||[]).forEach(walk);}catch(e){}};var c=b.objects();(c.models||c).forEach(walk);};
if(!N.on){N.on=1;document.addEventListener('visibilitychange',function(){N.hold('tab',document.hidden);});
var box=function(){var r=null;[].forEach.call(document.querySelectorAll('[data-acc-text="seek_track"]'),function(e){var b=e.getBoundingClientRect();if(b.width>50)r=b;});return r;},drag=0;
var go=function(e){var r=box();if(r)N.seek(Math.max(0,Math.min(.995,(r.right-e.clientX)/r.width)));};
document.addEventListener('pointerdown',function(e){var r=box();try{if(r&&N.A().nxSeen&&!N.why.menu&&e.clientX>=r.left-4&&e.clientX<=r.right+4&&Math.abs(e.clientY-(r.top+r.bottom)/2)<14){drag=1;go(e);}}catch(x){}},true);
document.addEventListener('pointermove',function(e){if(drag)go(e);},true);document.addEventListener('pointerup',function(){drag=0;},true);
var s=document.createElement('style');s.textContent='html,body{background:#fff !important}.caption-container .caption{bottom:14% !important}.caption-container .caption p{font:600 1.5em/1.5 "IBM Plex Sans Arabic",Tahoma,sans-serif !important;direction:rtl;padding:6px 18px !important;margin:0 !important}';document.head.appendChild(s);}
var me=(window.NX_LOOP=(window.NX_LOOP||0)+1),last='';function mm(v){v=Math.floor(v/1000);return Math.floor(v/60)+':'+('0'+v%60).slice(-2);}
update(function(){if(me!==window.NX_LOOP)return;try{var a=N.A(),t=a.timeline(),d=t.duration(),e=Math.min(d,t.elapsedTime());if(e>=d-150)a.nxSeen=1;N.still();
if(N.why.user&&N.L().some(function(x){return x.getIsTimelinePlaying();})){delete N.why.user;N.held=[];P.SetVar('P_Paused',false);}
object('6BvX9exsWpT').x=1374-840*e/d;var s=mm(e)+' / '+mm(d);if(s!==last){last=s;P.SetVar('P_Time',s);}}catch(x){}});})();
}

window.Script2 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',1);
}

window.Script3 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',1);
}

window.Script4 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',1);
}

window.Script5 = function(triggerObject)
{
  if(window.NX)NX.hold('user',0);
}

window.Script6 = function(triggerObject)
{
  if(window.NX)NX.hold('user',1);
}

window.Script7 = function(triggerObject)
{
  try{var a=DS.appState;if(0){if(a.currentVolume()>0)window.NX_VOL=a.currentVolume();a.setVolume(0);}else a.setVolume(window.NX_VOL||0.8);}catch(e){}
}

window.Script8 = function(triggerObject)
{
  try{var a=DS.appState;if(1){if(a.currentVolume()>0)window.NX_VOL=a.currentVolume();a.setVolume(0);}else a.setVolume(window.NX_VOL||0.8);}catch(e){}
}

window.Script9 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',0);
}

window.Script10 = function(triggerObject)
{
  window.open('NACD-U3_unit-content.pdf','_blank');
}

window.Script11 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',0);
}

window.Script12 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',0);
}

window.Script13 = function(triggerObject)
{
  (function(){var N=window.NX=window.NX||{why:{},held:[]},P=GetPlayer();N.why={};N.held=[];
N.L=function(){var l=DS.windowManager.getCurrentWindowSlide().slideLayers();l=l.models||l;return l.filter(function(x){return x.isBaseLayer()||x.isOpen;});};
N.A=function(){var r=null,b=null;N.L().forEach(function(x){if(x.isBaseLayer())b=x;else if(x.timeline().duration()>4000)r=x;});return r||b;};
N.any=function(){for(var k in N.why)return true;return false;};
N.hold=function(k,on){try{if(on){if(!N.any())N.held=[];N.why[k]=1;N.L().forEach(function(x){if(x.getIsTimelinePlaying()){N.held.push(x);x.pauseTimeline();}});}
else if(N.why[k]){delete N.why[k];if(!N.any()){N.held.forEach(function(x){if(x.isBaseLayer()||x.isOpen)x.resumeTimeline();});N.held=[];}}}catch(e){}};
N.seek=function(f){try{var a=N.A(),t=a.timeline();t.onSeekStart();t.progress(f);t.onSeekEnd();if(!N.any()&&f<.99)a.resumeTimeline();}catch(e){}};
N.st=null;N.still=function(){var b=N.L().filter(function(x){return x.isBaseLayer();})[0];if(!b||N.st===b)return;N.st=b;
var end=function(){var t=b.timeline();return t.elapsedTime()>=t.duration()-150;},walk=function(o){try{var a=o.animations&&o.animations();(a&&(a.models||a)||[]).forEach(function(m){if(m.nx)return;m.nx=1;var g=m.getConfig;
m.getConfig=function(){var r=g.apply(this,arguments);return end()?(function Z(o){var n=Array.isArray(o)?[]:{},k;for(k in o)n[k]=k==='duration'?o[k]/600:/^(tweens|tweenAttrs|position|alpha|[0-9]+)$/.test(k)&&o[k]?Z(o[k]):o[k];return n;})(r):r;};});}catch(e){}try{var k=o.objects&&o.objects();(k&&(k.models||k)||[]).forEach(walk);}catch(e){}};var c=b.objects();(c.models||c).forEach(walk);};
if(!N.on){N.on=1;document.addEventListener('visibilitychange',function(){N.hold('tab',document.hidden);});
var box=function(){var r=null;[].forEach.call(document.querySelectorAll('[data-acc-text="seek_track"]'),function(e){var b=e.getBoundingClientRect();if(b.width>50)r=b;});return r;},drag=0;
var go=function(e){var r=box();if(r)N.seek(Math.max(0,Math.min(.995,(r.right-e.clientX)/r.width)));};
document.addEventListener('pointerdown',function(e){var r=box();try{if(r&&N.A().nxSeen&&!N.why.menu&&e.clientX>=r.left-4&&e.clientX<=r.right+4&&Math.abs(e.clientY-(r.top+r.bottom)/2)<14){drag=1;go(e);}}catch(x){}},true);
document.addEventListener('pointermove',function(e){if(drag)go(e);},true);document.addEventListener('pointerup',function(){drag=0;},true);
var s=document.createElement('style');s.textContent='html,body{background:#fff !important}.caption-container .caption{bottom:14% !important}.caption-container .caption p{font:600 1.5em/1.5 "IBM Plex Sans Arabic",Tahoma,sans-serif !important;direction:rtl;padding:6px 18px !important;margin:0 !important}';document.head.appendChild(s);}
var me=(window.NX_LOOP=(window.NX_LOOP||0)+1),last='';function mm(v){v=Math.floor(v/1000);return Math.floor(v/60)+':'+('0'+v%60).slice(-2);}
update(function(){if(me!==window.NX_LOOP)return;try{var a=N.A(),t=a.timeline(),d=t.duration(),e=Math.min(d,t.elapsedTime());if(e>=d-150)a.nxSeen=1;N.still();
if(N.why.user&&N.L().some(function(x){return x.getIsTimelinePlaying();})){delete N.why.user;N.held=[];P.SetVar('P_Paused',false);}
object('6CoUJ4y1oPP').x=1374-840*e/d;var s=mm(e)+' / '+mm(d);if(s!==last){last=s;P.SetVar('P_Time',s);}}catch(x){}});})();
}

window.Script14 = function(triggerObject)
{
  // NACD-U3-S01A: Execute JavaScript trigger on btn_save and btn_retry. URL = the web app of the sheet "NACD-U3 Learners".
(function () {
  var URL = 'https://script.google.com/macros/s/AKfycbwCBf1REXu7QGYm7FAJobIMINA46-k85r2SFb8PwsLflTTPTYd9lkImLvqkQTc_HQ3kfw/exec';
  var p = GetPlayer();
  p.SetVar('L_Status', 'saving'); // so that a second "fail" still counts as a change
  // the same id on every retry, so a slow first try never makes two rows; cleared after a save, so «إعادة المحور» adds a new row
  window.nacdRowId = window.nacdRowId || Date.now() + '-' + Math.random().toString(36).slice(2);
  var done = false;
  function end(s) { if (!done) { done = true; clearTimeout(t); if (s === 'ok') window.nacdRowId = null; p.SetVar('L_Status', s); } }
  var t = setTimeout(function () { end('fail'); }, 8000);
  fetch(URL, {
    method: 'POST', // no custom headers: Google's web app does not answer a CORS preflight
    body: JSON.stringify({ id: window.nacdRowId, name: p.GetVar('L_Name'), relation: p.GetVar('L_Relation'), age: p.GetVar('L_ChildAge') })
  }).then(function (r) { return r.json(); })
    .then(function (r) { end(r.ok ? 'ok' : 'fail'); })
    .catch(function () { end('fail'); });
})();
}

window.Script15 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',1);
}

window.Script16 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',1);
}

window.Script17 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',1);
}

window.Script18 = function(triggerObject)
{
  if(window.NX)NX.hold('user',0);
}

window.Script19 = function(triggerObject)
{
  if(window.NX)NX.hold('user',1);
}

window.Script20 = function(triggerObject)
{
  try{var a=DS.appState;if(0){if(a.currentVolume()>0)window.NX_VOL=a.currentVolume();a.setVolume(0);}else a.setVolume(window.NX_VOL||0.8);}catch(e){}
}

window.Script21 = function(triggerObject)
{
  try{var a=DS.appState;if(1){if(a.currentVolume()>0)window.NX_VOL=a.currentVolume();a.setVolume(0);}else a.setVolume(window.NX_VOL||0.8);}catch(e){}
}

window.Script22 = function(triggerObject)
{
  // NACD-U3-S01A: Execute JavaScript trigger on btn_save and btn_retry. URL = the web app of the sheet "NACD-U3 Learners".
(function () {
  var URL = 'https://script.google.com/macros/s/AKfycbwCBf1REXu7QGYm7FAJobIMINA46-k85r2SFb8PwsLflTTPTYd9lkImLvqkQTc_HQ3kfw/exec';
  var p = GetPlayer();
  p.SetVar('L_Status', 'saving'); // so that a second "fail" still counts as a change
  // the same id on every retry, so a slow first try never makes two rows; cleared after a save, so «إعادة المحور» adds a new row
  window.nacdRowId = window.nacdRowId || Date.now() + '-' + Math.random().toString(36).slice(2);
  var done = false;
  function end(s) { if (!done) { done = true; clearTimeout(t); if (s === 'ok') window.nacdRowId = null; p.SetVar('L_Status', s); } }
  var t = setTimeout(function () { end('fail'); }, 8000);
  fetch(URL, {
    method: 'POST', // no custom headers: Google's web app does not answer a CORS preflight
    body: JSON.stringify({ id: window.nacdRowId, name: p.GetVar('L_Name'), relation: p.GetVar('L_Relation'), age: p.GetVar('L_ChildAge') })
  }).then(function (r) { return r.json(); })
    .then(function (r) { end(r.ok ? 'ok' : 'fail'); })
    .catch(function () { end('fail'); });
})();
}

window.Script23 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',0);
}

window.Script24 = function(triggerObject)
{
  window.open('NACD-U3_unit-content.pdf','_blank');
}

window.Script25 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',0);
}

window.Script26 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',0);
}

window.Script27 = function(triggerObject)
{
  (function(){var N=window.NX=window.NX||{why:{},held:[]},P=GetPlayer();N.why={};N.held=[];
N.L=function(){var l=DS.windowManager.getCurrentWindowSlide().slideLayers();l=l.models||l;return l.filter(function(x){return x.isBaseLayer()||x.isOpen;});};
N.A=function(){var r=null,b=null;N.L().forEach(function(x){if(x.isBaseLayer())b=x;else if(x.timeline().duration()>4000)r=x;});return r||b;};
N.any=function(){for(var k in N.why)return true;return false;};
N.hold=function(k,on){try{if(on){if(!N.any())N.held=[];N.why[k]=1;N.L().forEach(function(x){if(x.getIsTimelinePlaying()){N.held.push(x);x.pauseTimeline();}});}
else if(N.why[k]){delete N.why[k];if(!N.any()){N.held.forEach(function(x){if(x.isBaseLayer()||x.isOpen)x.resumeTimeline();});N.held=[];}}}catch(e){}};
N.seek=function(f){try{var a=N.A(),t=a.timeline();t.onSeekStart();t.progress(f);t.onSeekEnd();if(!N.any()&&f<.99)a.resumeTimeline();}catch(e){}};
N.st=null;N.still=function(){var b=N.L().filter(function(x){return x.isBaseLayer();})[0];if(!b||N.st===b)return;N.st=b;
var end=function(){var t=b.timeline();return t.elapsedTime()>=t.duration()-150;},walk=function(o){try{var a=o.animations&&o.animations();(a&&(a.models||a)||[]).forEach(function(m){if(m.nx)return;m.nx=1;var g=m.getConfig;
m.getConfig=function(){var r=g.apply(this,arguments);return end()?(function Z(o){var n=Array.isArray(o)?[]:{},k;for(k in o)n[k]=k==='duration'?o[k]/600:/^(tweens|tweenAttrs|position|alpha|[0-9]+)$/.test(k)&&o[k]?Z(o[k]):o[k];return n;})(r):r;};});}catch(e){}try{var k=o.objects&&o.objects();(k&&(k.models||k)||[]).forEach(walk);}catch(e){}};var c=b.objects();(c.models||c).forEach(walk);};
if(!N.on){N.on=1;document.addEventListener('visibilitychange',function(){N.hold('tab',document.hidden);});
var box=function(){var r=null;[].forEach.call(document.querySelectorAll('[data-acc-text="seek_track"]'),function(e){var b=e.getBoundingClientRect();if(b.width>50)r=b;});return r;},drag=0;
var go=function(e){var r=box();if(r)N.seek(Math.max(0,Math.min(.995,(r.right-e.clientX)/r.width)));};
document.addEventListener('pointerdown',function(e){var r=box();try{if(r&&N.A().nxSeen&&!N.why.menu&&e.clientX>=r.left-4&&e.clientX<=r.right+4&&Math.abs(e.clientY-(r.top+r.bottom)/2)<14){drag=1;go(e);}}catch(x){}},true);
document.addEventListener('pointermove',function(e){if(drag)go(e);},true);document.addEventListener('pointerup',function(){drag=0;},true);
var s=document.createElement('style');s.textContent='html,body{background:#fff !important}.caption-container .caption{bottom:14% !important}.caption-container .caption p{font:600 1.5em/1.5 "IBM Plex Sans Arabic",Tahoma,sans-serif !important;direction:rtl;padding:6px 18px !important;margin:0 !important}';document.head.appendChild(s);}
var me=(window.NX_LOOP=(window.NX_LOOP||0)+1),last='';function mm(v){v=Math.floor(v/1000);return Math.floor(v/60)+':'+('0'+v%60).slice(-2);}
update(function(){if(me!==window.NX_LOOP)return;try{var a=N.A(),t=a.timeline(),d=t.duration(),e=Math.min(d,t.elapsedTime());if(e>=d-150)a.nxSeen=1;N.still();
if(N.why.user&&N.L().some(function(x){return x.getIsTimelinePlaying();})){delete N.why.user;N.held=[];P.SetVar('P_Paused',false);}
object('6CoUJ4y1oPP').x=1374-840*e/d;var s=mm(e)+' / '+mm(d);if(s!==last){last=s;P.SetVar('P_Time',s);}}catch(x){}});})();
}

window.Script28 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',1);
}

window.Script29 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',1);
}

window.Script30 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',1);
}

window.Script31 = function(triggerObject)
{
  if(window.NX)NX.hold('user',0);
}

window.Script32 = function(triggerObject)
{
  if(window.NX)NX.hold('user',1);
}

window.Script33 = function(triggerObject)
{
  try{var a=DS.appState;if(0){if(a.currentVolume()>0)window.NX_VOL=a.currentVolume();a.setVolume(0);}else a.setVolume(window.NX_VOL||0.8);}catch(e){}
}

window.Script34 = function(triggerObject)
{
  try{var a=DS.appState;if(1){if(a.currentVolume()>0)window.NX_VOL=a.currentVolume();a.setVolume(0);}else a.setVolume(window.NX_VOL||0.8);}catch(e){}
}

window.Script35 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',0);
}

window.Script36 = function(triggerObject)
{
  window.open('NACD-U3_unit-content.pdf','_blank');
}

window.Script37 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',0);
}

window.Script38 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',0);
}

window.Script39 = function(triggerObject)
{
  (function(){var N=window.NX=window.NX||{why:{},held:[]},P=GetPlayer();N.why={};N.held=[];
N.L=function(){var l=DS.windowManager.getCurrentWindowSlide().slideLayers();l=l.models||l;return l.filter(function(x){return x.isBaseLayer()||x.isOpen;});};
N.A=function(){var r=null,b=null;N.L().forEach(function(x){if(x.isBaseLayer())b=x;else if(x.timeline().duration()>4000)r=x;});return r||b;};
N.any=function(){for(var k in N.why)return true;return false;};
N.hold=function(k,on){try{if(on){if(!N.any())N.held=[];N.why[k]=1;N.L().forEach(function(x){if(x.getIsTimelinePlaying()){N.held.push(x);x.pauseTimeline();}});}
else if(N.why[k]){delete N.why[k];if(!N.any()){N.held.forEach(function(x){if(x.isBaseLayer()||x.isOpen)x.resumeTimeline();});N.held=[];}}}catch(e){}};
N.seek=function(f){try{var a=N.A(),t=a.timeline();t.onSeekStart();t.progress(f);t.onSeekEnd();if(!N.any()&&f<.99)a.resumeTimeline();}catch(e){}};
N.st=null;N.still=function(){var b=N.L().filter(function(x){return x.isBaseLayer();})[0];if(!b||N.st===b)return;N.st=b;
var end=function(){var t=b.timeline();return t.elapsedTime()>=t.duration()-150;},walk=function(o){try{var a=o.animations&&o.animations();(a&&(a.models||a)||[]).forEach(function(m){if(m.nx)return;m.nx=1;var g=m.getConfig;
m.getConfig=function(){var r=g.apply(this,arguments);return end()?(function Z(o){var n=Array.isArray(o)?[]:{},k;for(k in o)n[k]=k==='duration'?o[k]/600:/^(tweens|tweenAttrs|position|alpha|[0-9]+)$/.test(k)&&o[k]?Z(o[k]):o[k];return n;})(r):r;};});}catch(e){}try{var k=o.objects&&o.objects();(k&&(k.models||k)||[]).forEach(walk);}catch(e){}};var c=b.objects();(c.models||c).forEach(walk);};
if(!N.on){N.on=1;document.addEventListener('visibilitychange',function(){N.hold('tab',document.hidden);});
var box=function(){var r=null;[].forEach.call(document.querySelectorAll('[data-acc-text="seek_track"]'),function(e){var b=e.getBoundingClientRect();if(b.width>50)r=b;});return r;},drag=0;
var go=function(e){var r=box();if(r)N.seek(Math.max(0,Math.min(.995,(r.right-e.clientX)/r.width)));};
document.addEventListener('pointerdown',function(e){var r=box();try{if(r&&N.A().nxSeen&&!N.why.menu&&e.clientX>=r.left-4&&e.clientX<=r.right+4&&Math.abs(e.clientY-(r.top+r.bottom)/2)<14){drag=1;go(e);}}catch(x){}},true);
document.addEventListener('pointermove',function(e){if(drag)go(e);},true);document.addEventListener('pointerup',function(){drag=0;},true);
var s=document.createElement('style');s.textContent='html,body{background:#fff !important}.caption-container .caption{bottom:14% !important}.caption-container .caption p{font:600 1.5em/1.5 "IBM Plex Sans Arabic",Tahoma,sans-serif !important;direction:rtl;padding:6px 18px !important;margin:0 !important}';document.head.appendChild(s);}
var me=(window.NX_LOOP=(window.NX_LOOP||0)+1),last='';function mm(v){v=Math.floor(v/1000);return Math.floor(v/60)+':'+('0'+v%60).slice(-2);}
update(function(){if(me!==window.NX_LOOP)return;try{var a=N.A(),t=a.timeline(),d=t.duration(),e=Math.min(d,t.elapsedTime());if(e>=d-150)a.nxSeen=1;N.still();
if(N.why.user&&N.L().some(function(x){return x.getIsTimelinePlaying();})){delete N.why.user;N.held=[];P.SetVar('P_Paused',false);}
object('6CoUJ4y1oPP').x=1374-840*e/d;var s=mm(e)+' / '+mm(d);if(s!==last){last=s;P.SetVar('P_Time',s);}}catch(x){}});})();
}

window.Script40 = function(triggerObject)
{
  setTimeout(function(){try{NX.seek(.985);}catch(e){}},120);
}

window.Script41 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',1);
}

window.Script42 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',1);
}

window.Script43 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',1);
}

window.Script44 = function(triggerObject)
{
  if(window.NX)NX.hold('user',0);
}

window.Script45 = function(triggerObject)
{
  if(window.NX)NX.hold('user',1);
}

window.Script46 = function(triggerObject)
{
  try{var a=DS.appState;if(0){if(a.currentVolume()>0)window.NX_VOL=a.currentVolume();a.setVolume(0);}else a.setVolume(window.NX_VOL||0.8);}catch(e){}
}

window.Script47 = function(triggerObject)
{
  try{var a=DS.appState;if(1){if(a.currentVolume()>0)window.NX_VOL=a.currentVolume();a.setVolume(0);}else a.setVolume(window.NX_VOL||0.8);}catch(e){}
}

window.Script48 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',0);
}

window.Script49 = function(triggerObject)
{
  window.open('NACD-U3_unit-content.pdf','_blank');
}

window.Script50 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',0);
}

window.Script51 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',0);
}

window.Script52 = function(triggerObject)
{
  (function(){var N=window.NX=window.NX||{why:{},held:[]},P=GetPlayer();N.why={};N.held=[];
N.L=function(){var l=DS.windowManager.getCurrentWindowSlide().slideLayers();l=l.models||l;return l.filter(function(x){return x.isBaseLayer()||x.isOpen;});};
N.A=function(){var r=null,b=null;N.L().forEach(function(x){if(x.isBaseLayer())b=x;else if(x.timeline().duration()>4000)r=x;});return r||b;};
N.any=function(){for(var k in N.why)return true;return false;};
N.hold=function(k,on){try{if(on){if(!N.any())N.held=[];N.why[k]=1;N.L().forEach(function(x){if(x.getIsTimelinePlaying()){N.held.push(x);x.pauseTimeline();}});}
else if(N.why[k]){delete N.why[k];if(!N.any()){N.held.forEach(function(x){if(x.isBaseLayer()||x.isOpen)x.resumeTimeline();});N.held=[];}}}catch(e){}};
N.seek=function(f){try{var a=N.A(),t=a.timeline();t.onSeekStart();t.progress(f);t.onSeekEnd();if(!N.any()&&f<.99)a.resumeTimeline();}catch(e){}};
N.st=null;N.still=function(){var b=N.L().filter(function(x){return x.isBaseLayer();})[0];if(!b||N.st===b)return;N.st=b;
var end=function(){var t=b.timeline();return t.elapsedTime()>=t.duration()-150;},walk=function(o){try{var a=o.animations&&o.animations();(a&&(a.models||a)||[]).forEach(function(m){if(m.nx)return;m.nx=1;var g=m.getConfig;
m.getConfig=function(){var r=g.apply(this,arguments);return end()?(function Z(o){var n=Array.isArray(o)?[]:{},k;for(k in o)n[k]=k==='duration'?o[k]/600:/^(tweens|tweenAttrs|position|alpha|[0-9]+)$/.test(k)&&o[k]?Z(o[k]):o[k];return n;})(r):r;};});}catch(e){}try{var k=o.objects&&o.objects();(k&&(k.models||k)||[]).forEach(walk);}catch(e){}};var c=b.objects();(c.models||c).forEach(walk);};
if(!N.on){N.on=1;document.addEventListener('visibilitychange',function(){N.hold('tab',document.hidden);});
var box=function(){var r=null;[].forEach.call(document.querySelectorAll('[data-acc-text="seek_track"]'),function(e){var b=e.getBoundingClientRect();if(b.width>50)r=b;});return r;},drag=0;
var go=function(e){var r=box();if(r)N.seek(Math.max(0,Math.min(.995,(r.right-e.clientX)/r.width)));};
document.addEventListener('pointerdown',function(e){var r=box();try{if(r&&N.A().nxSeen&&!N.why.menu&&e.clientX>=r.left-4&&e.clientX<=r.right+4&&Math.abs(e.clientY-(r.top+r.bottom)/2)<14){drag=1;go(e);}}catch(x){}},true);
document.addEventListener('pointermove',function(e){if(drag)go(e);},true);document.addEventListener('pointerup',function(){drag=0;},true);
var s=document.createElement('style');s.textContent='html,body{background:#fff !important}.caption-container .caption{bottom:14% !important}.caption-container .caption p{font:600 1.5em/1.5 "IBM Plex Sans Arabic",Tahoma,sans-serif !important;direction:rtl;padding:6px 18px !important;margin:0 !important}';document.head.appendChild(s);}
var me=(window.NX_LOOP=(window.NX_LOOP||0)+1),last='';function mm(v){v=Math.floor(v/1000);return Math.floor(v/60)+':'+('0'+v%60).slice(-2);}
update(function(){if(me!==window.NX_LOOP)return;try{var a=N.A(),t=a.timeline(),d=t.duration(),e=Math.min(d,t.elapsedTime());if(e>=d-150)a.nxSeen=1;N.still();
if(N.why.user&&N.L().some(function(x){return x.getIsTimelinePlaying();})){delete N.why.user;N.held=[];P.SetVar('P_Paused',false);}
object('6CoUJ4y1oPP').x=1374-840*e/d;var s=mm(e)+' / '+mm(d);if(s!==last){last=s;P.SetVar('P_Time',s);}}catch(x){}});})();
}

window.Script53 = function(triggerObject)
{
  [60,350,700].forEach(function(t){setTimeout(function(){try{var o=object('6HM4p04NBSU');o.x=903;o.y=576;}catch(e){}},t);});
}

window.Script54 = function(triggerObject)
{
  [60,350,700].forEach(function(t){setTimeout(function(){try{var o=object('6HM4p04NBSU');o.x=903;o.y=576;}catch(e){}},t);});
}

window.Script55 = function(triggerObject)
{
  [60,350,700].forEach(function(t){setTimeout(function(){try{var o=object('6HM4p04NBSU');o.x=903;o.y=576;}catch(e){}},t);});
}

window.Script56 = function(triggerObject)
{
  [60,350,700].forEach(function(t){setTimeout(function(){try{var o=object('5UkA4nwtT23');o.x=687;o.y=576;}catch(e){}},t);});
}

window.Script57 = function(triggerObject)
{
  [60,350,700].forEach(function(t){setTimeout(function(){try{var o=object('5UkA4nwtT23');o.x=687;o.y=576;}catch(e){}},t);});
}

window.Script58 = function(triggerObject)
{
  [60,350,700].forEach(function(t){setTimeout(function(){try{var o=object('5UkA4nwtT23');o.x=687;o.y=576;}catch(e){}},t);});
}

window.Script59 = function(triggerObject)
{
  [60,350,700].forEach(function(t){setTimeout(function(){try{var o=object('5VdJlJdkOtn');o.x=471;o.y=576;}catch(e){}},t);});
}

window.Script60 = function(triggerObject)
{
  [60,350,700].forEach(function(t){setTimeout(function(){try{var o=object('5VdJlJdkOtn');o.x=471;o.y=576;}catch(e){}},t);});
}

window.Script61 = function(triggerObject)
{
  [60,350,700].forEach(function(t){setTimeout(function(){try{var o=object('5VdJlJdkOtn');o.x=471;o.y=576;}catch(e){}},t);});
}

window.Script62 = function(triggerObject)
{
  [60,350,700].forEach(function(t){setTimeout(function(){try{var o=object('5yWHk2sALBQ');o.x=129;o.y=576;}catch(e){}},t);});
}

window.Script63 = function(triggerObject)
{
  [60,350,700].forEach(function(t){setTimeout(function(){try{var o=object('5yWHk2sALBQ');o.x=129;o.y=576;}catch(e){}},t);});
}

window.Script64 = function(triggerObject)
{
  [60,350,700].forEach(function(t){setTimeout(function(){try{var o=object('5yWHk2sALBQ');o.x=129;o.y=576;}catch(e){}},t);});
}

window.Script65 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',1);
}

window.Script66 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',1);
}

window.Script67 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',1);
}

window.Script68 = function(triggerObject)
{
  if(window.NX)NX.hold('user',0);
}

window.Script69 = function(triggerObject)
{
  if(window.NX)NX.hold('user',1);
}

window.Script70 = function(triggerObject)
{
  try{var a=DS.appState;if(0){if(a.currentVolume()>0)window.NX_VOL=a.currentVolume();a.setVolume(0);}else a.setVolume(window.NX_VOL||0.8);}catch(e){}
}

window.Script71 = function(triggerObject)
{
  try{var a=DS.appState;if(1){if(a.currentVolume()>0)window.NX_VOL=a.currentVolume();a.setVolume(0);}else a.setVolume(window.NX_VOL||0.8);}catch(e){}
}

window.Script72 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',0);
}

window.Script73 = function(triggerObject)
{
  window.open('NACD-U3_unit-content.pdf','_blank');
}

window.Script74 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',0);
}

window.Script75 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',0);
}

window.Script76 = function(triggerObject)
{
  (function(){var N=window.NX=window.NX||{why:{},held:[]},P=GetPlayer();N.why={};N.held=[];
N.L=function(){var l=DS.windowManager.getCurrentWindowSlide().slideLayers();l=l.models||l;return l.filter(function(x){return x.isBaseLayer()||x.isOpen;});};
N.A=function(){var r=null,b=null;N.L().forEach(function(x){if(x.isBaseLayer())b=x;else if(x.timeline().duration()>4000)r=x;});return r||b;};
N.any=function(){for(var k in N.why)return true;return false;};
N.hold=function(k,on){try{if(on){if(!N.any())N.held=[];N.why[k]=1;N.L().forEach(function(x){if(x.getIsTimelinePlaying()){N.held.push(x);x.pauseTimeline();}});}
else if(N.why[k]){delete N.why[k];if(!N.any()){N.held.forEach(function(x){if(x.isBaseLayer()||x.isOpen)x.resumeTimeline();});N.held=[];}}}catch(e){}};
N.seek=function(f){try{var a=N.A(),t=a.timeline();t.onSeekStart();t.progress(f);t.onSeekEnd();if(!N.any()&&f<.99)a.resumeTimeline();}catch(e){}};
N.st=null;N.still=function(){var b=N.L().filter(function(x){return x.isBaseLayer();})[0];if(!b||N.st===b)return;N.st=b;
var end=function(){var t=b.timeline();return t.elapsedTime()>=t.duration()-150;},walk=function(o){try{var a=o.animations&&o.animations();(a&&(a.models||a)||[]).forEach(function(m){if(m.nx)return;m.nx=1;var g=m.getConfig;
m.getConfig=function(){var r=g.apply(this,arguments);return end()?(function Z(o){var n=Array.isArray(o)?[]:{},k;for(k in o)n[k]=k==='duration'?o[k]/600:/^(tweens|tweenAttrs|position|alpha|[0-9]+)$/.test(k)&&o[k]?Z(o[k]):o[k];return n;})(r):r;};});}catch(e){}try{var k=o.objects&&o.objects();(k&&(k.models||k)||[]).forEach(walk);}catch(e){}};var c=b.objects();(c.models||c).forEach(walk);};
if(!N.on){N.on=1;document.addEventListener('visibilitychange',function(){N.hold('tab',document.hidden);});
var box=function(){var r=null;[].forEach.call(document.querySelectorAll('[data-acc-text="seek_track"]'),function(e){var b=e.getBoundingClientRect();if(b.width>50)r=b;});return r;},drag=0;
var go=function(e){var r=box();if(r)N.seek(Math.max(0,Math.min(.995,(r.right-e.clientX)/r.width)));};
document.addEventListener('pointerdown',function(e){var r=box();try{if(r&&N.A().nxSeen&&!N.why.menu&&e.clientX>=r.left-4&&e.clientX<=r.right+4&&Math.abs(e.clientY-(r.top+r.bottom)/2)<14){drag=1;go(e);}}catch(x){}},true);
document.addEventListener('pointermove',function(e){if(drag)go(e);},true);document.addEventListener('pointerup',function(){drag=0;},true);
var s=document.createElement('style');s.textContent='html,body{background:#fff !important}.caption-container .caption{bottom:14% !important}.caption-container .caption p{font:600 1.5em/1.5 "IBM Plex Sans Arabic",Tahoma,sans-serif !important;direction:rtl;padding:6px 18px !important;margin:0 !important}';document.head.appendChild(s);}
var me=(window.NX_LOOP=(window.NX_LOOP||0)+1),last='';function mm(v){v=Math.floor(v/1000);return Math.floor(v/60)+':'+('0'+v%60).slice(-2);}
update(function(){if(me!==window.NX_LOOP)return;try{var a=N.A(),t=a.timeline(),d=t.duration(),e=Math.min(d,t.elapsedTime());if(e>=d-150)a.nxSeen=1;N.still();
if(N.why.user&&N.L().some(function(x){return x.getIsTimelinePlaying();})){delete N.why.user;N.held=[];P.SetVar('P_Paused',false);}
object('6CoUJ4y1oPP').x=1374-840*e/d;var s=mm(e)+' / '+mm(d);if(s!==last){last=s;P.SetVar('P_Time',s);}}catch(x){}});})();
}

window.Script77 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',1);
}

window.Script78 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',1);
}

window.Script79 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',1);
}

window.Script80 = function(triggerObject)
{
  if(window.NX)NX.hold('user',0);
}

window.Script81 = function(triggerObject)
{
  if(window.NX)NX.hold('user',1);
}

window.Script82 = function(triggerObject)
{
  try{var a=DS.appState;if(0){if(a.currentVolume()>0)window.NX_VOL=a.currentVolume();a.setVolume(0);}else a.setVolume(window.NX_VOL||0.8);}catch(e){}
}

window.Script83 = function(triggerObject)
{
  try{var a=DS.appState;if(1){if(a.currentVolume()>0)window.NX_VOL=a.currentVolume();a.setVolume(0);}else a.setVolume(window.NX_VOL||0.8);}catch(e){}
}

window.Script84 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',0);
}

window.Script85 = function(triggerObject)
{
  window.open('NACD-U3_unit-content.pdf','_blank');
}

window.Script86 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',0);
}

window.Script87 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',0);
}

window.Script88 = function(triggerObject)
{
  (function(){var N=window.NX=window.NX||{why:{},held:[]},P=GetPlayer();N.why={};N.held=[];
N.L=function(){var l=DS.windowManager.getCurrentWindowSlide().slideLayers();l=l.models||l;return l.filter(function(x){return x.isBaseLayer()||x.isOpen;});};
N.A=function(){var r=null,b=null;N.L().forEach(function(x){if(x.isBaseLayer())b=x;else if(x.timeline().duration()>4000)r=x;});return r||b;};
N.any=function(){for(var k in N.why)return true;return false;};
N.hold=function(k,on){try{if(on){if(!N.any())N.held=[];N.why[k]=1;N.L().forEach(function(x){if(x.getIsTimelinePlaying()){N.held.push(x);x.pauseTimeline();}});}
else if(N.why[k]){delete N.why[k];if(!N.any()){N.held.forEach(function(x){if(x.isBaseLayer()||x.isOpen)x.resumeTimeline();});N.held=[];}}}catch(e){}};
N.seek=function(f){try{var a=N.A(),t=a.timeline();t.onSeekStart();t.progress(f);t.onSeekEnd();if(!N.any()&&f<.99)a.resumeTimeline();}catch(e){}};
N.st=null;N.still=function(){var b=N.L().filter(function(x){return x.isBaseLayer();})[0];if(!b||N.st===b)return;N.st=b;
var end=function(){var t=b.timeline();return t.elapsedTime()>=t.duration()-150;},walk=function(o){try{var a=o.animations&&o.animations();(a&&(a.models||a)||[]).forEach(function(m){if(m.nx)return;m.nx=1;var g=m.getConfig;
m.getConfig=function(){var r=g.apply(this,arguments);return end()?(function Z(o){var n=Array.isArray(o)?[]:{},k;for(k in o)n[k]=k==='duration'?o[k]/600:/^(tweens|tweenAttrs|position|alpha|[0-9]+)$/.test(k)&&o[k]?Z(o[k]):o[k];return n;})(r):r;};});}catch(e){}try{var k=o.objects&&o.objects();(k&&(k.models||k)||[]).forEach(walk);}catch(e){}};var c=b.objects();(c.models||c).forEach(walk);};
if(!N.on){N.on=1;document.addEventListener('visibilitychange',function(){N.hold('tab',document.hidden);});
var box=function(){var r=null;[].forEach.call(document.querySelectorAll('[data-acc-text="seek_track"]'),function(e){var b=e.getBoundingClientRect();if(b.width>50)r=b;});return r;},drag=0;
var go=function(e){var r=box();if(r)N.seek(Math.max(0,Math.min(.995,(r.right-e.clientX)/r.width)));};
document.addEventListener('pointerdown',function(e){var r=box();try{if(r&&N.A().nxSeen&&!N.why.menu&&e.clientX>=r.left-4&&e.clientX<=r.right+4&&Math.abs(e.clientY-(r.top+r.bottom)/2)<14){drag=1;go(e);}}catch(x){}},true);
document.addEventListener('pointermove',function(e){if(drag)go(e);},true);document.addEventListener('pointerup',function(){drag=0;},true);
var s=document.createElement('style');s.textContent='html,body{background:#fff !important}.caption-container .caption{bottom:14% !important}.caption-container .caption p{font:600 1.5em/1.5 "IBM Plex Sans Arabic",Tahoma,sans-serif !important;direction:rtl;padding:6px 18px !important;margin:0 !important}';document.head.appendChild(s);}
var me=(window.NX_LOOP=(window.NX_LOOP||0)+1),last='';function mm(v){v=Math.floor(v/1000);return Math.floor(v/60)+':'+('0'+v%60).slice(-2);}
update(function(){if(me!==window.NX_LOOP)return;try{var a=N.A(),t=a.timeline(),d=t.duration(),e=Math.min(d,t.elapsedTime());if(e>=d-150)a.nxSeen=1;N.still();
if(N.why.user&&N.L().some(function(x){return x.getIsTimelinePlaying();})){delete N.why.user;N.held=[];P.SetVar('P_Paused',false);}
object('6CoUJ4y1oPP').x=1374-840*e/d;var s=mm(e)+' / '+mm(d);if(s!==last){last=s;P.SetVar('P_Time',s);}}catch(x){}});})();
}

window.Script89 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',1);
}

window.Script90 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',1);
}

window.Script91 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',1);
}

window.Script92 = function(triggerObject)
{
  if(window.NX)NX.hold('user',0);
}

window.Script93 = function(triggerObject)
{
  if(window.NX)NX.hold('user',1);
}

window.Script94 = function(triggerObject)
{
  try{var a=DS.appState;if(0){if(a.currentVolume()>0)window.NX_VOL=a.currentVolume();a.setVolume(0);}else a.setVolume(window.NX_VOL||0.8);}catch(e){}
}

window.Script95 = function(triggerObject)
{
  try{var a=DS.appState;if(1){if(a.currentVolume()>0)window.NX_VOL=a.currentVolume();a.setVolume(0);}else a.setVolume(window.NX_VOL||0.8);}catch(e){}
}

window.Script96 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',0);
}

window.Script97 = function(triggerObject)
{
  window.open('NACD-U3_unit-content.pdf','_blank');
}

window.Script98 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',0);
}

window.Script99 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',0);
}

window.Script100 = function(triggerObject)
{
  (function(){var N=window.NX=window.NX||{why:{},held:[]},P=GetPlayer();N.why={};N.held=[];
N.L=function(){var l=DS.windowManager.getCurrentWindowSlide().slideLayers();l=l.models||l;return l.filter(function(x){return x.isBaseLayer()||x.isOpen;});};
N.A=function(){var r=null,b=null;N.L().forEach(function(x){if(x.isBaseLayer())b=x;else if(x.timeline().duration()>4000)r=x;});return r||b;};
N.any=function(){for(var k in N.why)return true;return false;};
N.hold=function(k,on){try{if(on){if(!N.any())N.held=[];N.why[k]=1;N.L().forEach(function(x){if(x.getIsTimelinePlaying()){N.held.push(x);x.pauseTimeline();}});}
else if(N.why[k]){delete N.why[k];if(!N.any()){N.held.forEach(function(x){if(x.isBaseLayer()||x.isOpen)x.resumeTimeline();});N.held=[];}}}catch(e){}};
N.seek=function(f){try{var a=N.A(),t=a.timeline();t.onSeekStart();t.progress(f);t.onSeekEnd();if(!N.any()&&f<.99)a.resumeTimeline();}catch(e){}};
N.st=null;N.still=function(){var b=N.L().filter(function(x){return x.isBaseLayer();})[0];if(!b||N.st===b)return;N.st=b;
var end=function(){var t=b.timeline();return t.elapsedTime()>=t.duration()-150;},walk=function(o){try{var a=o.animations&&o.animations();(a&&(a.models||a)||[]).forEach(function(m){if(m.nx)return;m.nx=1;var g=m.getConfig;
m.getConfig=function(){var r=g.apply(this,arguments);return end()?(function Z(o){var n=Array.isArray(o)?[]:{},k;for(k in o)n[k]=k==='duration'?o[k]/600:/^(tweens|tweenAttrs|position|alpha|[0-9]+)$/.test(k)&&o[k]?Z(o[k]):o[k];return n;})(r):r;};});}catch(e){}try{var k=o.objects&&o.objects();(k&&(k.models||k)||[]).forEach(walk);}catch(e){}};var c=b.objects();(c.models||c).forEach(walk);};
if(!N.on){N.on=1;document.addEventListener('visibilitychange',function(){N.hold('tab',document.hidden);});
var box=function(){var r=null;[].forEach.call(document.querySelectorAll('[data-acc-text="seek_track"]'),function(e){var b=e.getBoundingClientRect();if(b.width>50)r=b;});return r;},drag=0;
var go=function(e){var r=box();if(r)N.seek(Math.max(0,Math.min(.995,(r.right-e.clientX)/r.width)));};
document.addEventListener('pointerdown',function(e){var r=box();try{if(r&&N.A().nxSeen&&!N.why.menu&&e.clientX>=r.left-4&&e.clientX<=r.right+4&&Math.abs(e.clientY-(r.top+r.bottom)/2)<14){drag=1;go(e);}}catch(x){}},true);
document.addEventListener('pointermove',function(e){if(drag)go(e);},true);document.addEventListener('pointerup',function(){drag=0;},true);
var s=document.createElement('style');s.textContent='html,body{background:#fff !important}.caption-container .caption{bottom:14% !important}.caption-container .caption p{font:600 1.5em/1.5 "IBM Plex Sans Arabic",Tahoma,sans-serif !important;direction:rtl;padding:6px 18px !important;margin:0 !important}';document.head.appendChild(s);}
var me=(window.NX_LOOP=(window.NX_LOOP||0)+1),last='';function mm(v){v=Math.floor(v/1000);return Math.floor(v/60)+':'+('0'+v%60).slice(-2);}
update(function(){if(me!==window.NX_LOOP)return;try{var a=N.A(),t=a.timeline(),d=t.duration(),e=Math.min(d,t.elapsedTime());if(e>=d-150)a.nxSeen=1;N.still();
if(N.why.user&&N.L().some(function(x){return x.getIsTimelinePlaying();})){delete N.why.user;N.held=[];P.SetVar('P_Paused',false);}
object('6CoUJ4y1oPP').x=1374-840*e/d;var s=mm(e)+' / '+mm(d);if(s!==last){last=s;P.SetVar('P_Time',s);}}catch(x){}});})();
}

window.Script101 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',1);
}

window.Script102 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',1);
}

window.Script103 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',1);
}

window.Script104 = function(triggerObject)
{
  if(window.NX)NX.hold('user',0);
}

window.Script105 = function(triggerObject)
{
  if(window.NX)NX.hold('user',1);
}

window.Script106 = function(triggerObject)
{
  try{var a=DS.appState;if(0){if(a.currentVolume()>0)window.NX_VOL=a.currentVolume();a.setVolume(0);}else a.setVolume(window.NX_VOL||0.8);}catch(e){}
}

window.Script107 = function(triggerObject)
{
  try{var a=DS.appState;if(1){if(a.currentVolume()>0)window.NX_VOL=a.currentVolume();a.setVolume(0);}else a.setVolume(window.NX_VOL||0.8);}catch(e){}
}

window.Script108 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',0);
}

window.Script109 = function(triggerObject)
{
  window.open('NACD-U3_unit-content.pdf','_blank');
}

window.Script110 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',0);
}

window.Script111 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',0);
}

window.Script112 = function(triggerObject)
{
  (function(){var N=window.NX=window.NX||{why:{},held:[]},P=GetPlayer();N.why={};N.held=[];
N.L=function(){var l=DS.windowManager.getCurrentWindowSlide().slideLayers();l=l.models||l;return l.filter(function(x){return x.isBaseLayer()||x.isOpen;});};
N.A=function(){var r=null,b=null;N.L().forEach(function(x){if(x.isBaseLayer())b=x;else if(x.timeline().duration()>4000)r=x;});return r||b;};
N.any=function(){for(var k in N.why)return true;return false;};
N.hold=function(k,on){try{if(on){if(!N.any())N.held=[];N.why[k]=1;N.L().forEach(function(x){if(x.getIsTimelinePlaying()){N.held.push(x);x.pauseTimeline();}});}
else if(N.why[k]){delete N.why[k];if(!N.any()){N.held.forEach(function(x){if(x.isBaseLayer()||x.isOpen)x.resumeTimeline();});N.held=[];}}}catch(e){}};
N.seek=function(f){try{var a=N.A(),t=a.timeline();t.onSeekStart();t.progress(f);t.onSeekEnd();if(!N.any()&&f<.99)a.resumeTimeline();}catch(e){}};
N.st=null;N.still=function(){var b=N.L().filter(function(x){return x.isBaseLayer();})[0];if(!b||N.st===b)return;N.st=b;
var end=function(){var t=b.timeline();return t.elapsedTime()>=t.duration()-150;},walk=function(o){try{var a=o.animations&&o.animations();(a&&(a.models||a)||[]).forEach(function(m){if(m.nx)return;m.nx=1;var g=m.getConfig;
m.getConfig=function(){var r=g.apply(this,arguments);return end()?(function Z(o){var n=Array.isArray(o)?[]:{},k;for(k in o)n[k]=k==='duration'?o[k]/600:/^(tweens|tweenAttrs|position|alpha|[0-9]+)$/.test(k)&&o[k]?Z(o[k]):o[k];return n;})(r):r;};});}catch(e){}try{var k=o.objects&&o.objects();(k&&(k.models||k)||[]).forEach(walk);}catch(e){}};var c=b.objects();(c.models||c).forEach(walk);};
if(!N.on){N.on=1;document.addEventListener('visibilitychange',function(){N.hold('tab',document.hidden);});
var box=function(){var r=null;[].forEach.call(document.querySelectorAll('[data-acc-text="seek_track"]'),function(e){var b=e.getBoundingClientRect();if(b.width>50)r=b;});return r;},drag=0;
var go=function(e){var r=box();if(r)N.seek(Math.max(0,Math.min(.995,(r.right-e.clientX)/r.width)));};
document.addEventListener('pointerdown',function(e){var r=box();try{if(r&&N.A().nxSeen&&!N.why.menu&&e.clientX>=r.left-4&&e.clientX<=r.right+4&&Math.abs(e.clientY-(r.top+r.bottom)/2)<14){drag=1;go(e);}}catch(x){}},true);
document.addEventListener('pointermove',function(e){if(drag)go(e);},true);document.addEventListener('pointerup',function(){drag=0;},true);
var s=document.createElement('style');s.textContent='html,body{background:#fff !important}.caption-container .caption{bottom:14% !important}.caption-container .caption p{font:600 1.5em/1.5 "IBM Plex Sans Arabic",Tahoma,sans-serif !important;direction:rtl;padding:6px 18px !important;margin:0 !important}';document.head.appendChild(s);}
var me=(window.NX_LOOP=(window.NX_LOOP||0)+1),last='';function mm(v){v=Math.floor(v/1000);return Math.floor(v/60)+':'+('0'+v%60).slice(-2);}
update(function(){if(me!==window.NX_LOOP)return;try{var a=N.A(),t=a.timeline(),d=t.duration(),e=Math.min(d,t.elapsedTime());if(e>=d-150)a.nxSeen=1;N.still();
if(N.why.user&&N.L().some(function(x){return x.getIsTimelinePlaying();})){delete N.why.user;N.held=[];P.SetVar('P_Paused',false);}
object('6CoUJ4y1oPP').x=1374-840*e/d;var s=mm(e)+' / '+mm(d);if(s!==last){last=s;P.SetVar('P_Time',s);}}catch(x){}});})();
}

window.Script113 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',1);
}

window.Script114 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',1);
}

window.Script115 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',1);
}

window.Script116 = function(triggerObject)
{
  if(window.NX)NX.hold('user',0);
}

window.Script117 = function(triggerObject)
{
  if(window.NX)NX.hold('user',1);
}

window.Script118 = function(triggerObject)
{
  try{var a=DS.appState;if(0){if(a.currentVolume()>0)window.NX_VOL=a.currentVolume();a.setVolume(0);}else a.setVolume(window.NX_VOL||0.8);}catch(e){}
}

window.Script119 = function(triggerObject)
{
  try{var a=DS.appState;if(1){if(a.currentVolume()>0)window.NX_VOL=a.currentVolume();a.setVolume(0);}else a.setVolume(window.NX_VOL||0.8);}catch(e){}
}

window.Script120 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',0);
}

window.Script121 = function(triggerObject)
{
  window.open('NACD-U3_unit-content.pdf','_blank');
}

window.Script122 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',0);
}

window.Script123 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',0);
}

window.Script124 = function(triggerObject)
{
  (function(){var N=window.NX=window.NX||{why:{},held:[]},P=GetPlayer();N.why={};N.held=[];
N.L=function(){var l=DS.windowManager.getCurrentWindowSlide().slideLayers();l=l.models||l;return l.filter(function(x){return x.isBaseLayer()||x.isOpen;});};
N.A=function(){var r=null,b=null;N.L().forEach(function(x){if(x.isBaseLayer())b=x;else if(x.timeline().duration()>4000)r=x;});return r||b;};
N.any=function(){for(var k in N.why)return true;return false;};
N.hold=function(k,on){try{if(on){if(!N.any())N.held=[];N.why[k]=1;N.L().forEach(function(x){if(x.getIsTimelinePlaying()){N.held.push(x);x.pauseTimeline();}});}
else if(N.why[k]){delete N.why[k];if(!N.any()){N.held.forEach(function(x){if(x.isBaseLayer()||x.isOpen)x.resumeTimeline();});N.held=[];}}}catch(e){}};
N.seek=function(f){try{var a=N.A(),t=a.timeline();t.onSeekStart();t.progress(f);t.onSeekEnd();if(!N.any()&&f<.99)a.resumeTimeline();}catch(e){}};
N.st=null;N.still=function(){var b=N.L().filter(function(x){return x.isBaseLayer();})[0];if(!b||N.st===b)return;N.st=b;
var end=function(){var t=b.timeline();return t.elapsedTime()>=t.duration()-150;},walk=function(o){try{var a=o.animations&&o.animations();(a&&(a.models||a)||[]).forEach(function(m){if(m.nx)return;m.nx=1;var g=m.getConfig;
m.getConfig=function(){var r=g.apply(this,arguments);return end()?(function Z(o){var n=Array.isArray(o)?[]:{},k;for(k in o)n[k]=k==='duration'?o[k]/600:/^(tweens|tweenAttrs|position|alpha|[0-9]+)$/.test(k)&&o[k]?Z(o[k]):o[k];return n;})(r):r;};});}catch(e){}try{var k=o.objects&&o.objects();(k&&(k.models||k)||[]).forEach(walk);}catch(e){}};var c=b.objects();(c.models||c).forEach(walk);};
if(!N.on){N.on=1;document.addEventListener('visibilitychange',function(){N.hold('tab',document.hidden);});
var box=function(){var r=null;[].forEach.call(document.querySelectorAll('[data-acc-text="seek_track"]'),function(e){var b=e.getBoundingClientRect();if(b.width>50)r=b;});return r;},drag=0;
var go=function(e){var r=box();if(r)N.seek(Math.max(0,Math.min(.995,(r.right-e.clientX)/r.width)));};
document.addEventListener('pointerdown',function(e){var r=box();try{if(r&&N.A().nxSeen&&!N.why.menu&&e.clientX>=r.left-4&&e.clientX<=r.right+4&&Math.abs(e.clientY-(r.top+r.bottom)/2)<14){drag=1;go(e);}}catch(x){}},true);
document.addEventListener('pointermove',function(e){if(drag)go(e);},true);document.addEventListener('pointerup',function(){drag=0;},true);
var s=document.createElement('style');s.textContent='html,body{background:#fff !important}.caption-container .caption{bottom:14% !important}.caption-container .caption p{font:600 1.5em/1.5 "IBM Plex Sans Arabic",Tahoma,sans-serif !important;direction:rtl;padding:6px 18px !important;margin:0 !important}';document.head.appendChild(s);}
var me=(window.NX_LOOP=(window.NX_LOOP||0)+1),last='';function mm(v){v=Math.floor(v/1000);return Math.floor(v/60)+':'+('0'+v%60).slice(-2);}
update(function(){if(me!==window.NX_LOOP)return;try{var a=N.A(),t=a.timeline(),d=t.duration(),e=Math.min(d,t.elapsedTime());if(e>=d-150)a.nxSeen=1;N.still();
if(N.why.user&&N.L().some(function(x){return x.getIsTimelinePlaying();})){delete N.why.user;N.held=[];P.SetVar('P_Paused',false);}
object('6CoUJ4y1oPP').x=1374-840*e/d;var s=mm(e)+' / '+mm(d);if(s!==last){last=s;P.SetVar('P_Time',s);}}catch(x){}});})();
}

window.Script125 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',1);
}

window.Script126 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',1);
}

window.Script127 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',1);
}

window.Script128 = function(triggerObject)
{
  if(window.NX)NX.hold('user',0);
}

window.Script129 = function(triggerObject)
{
  if(window.NX)NX.hold('user',1);
}

window.Script130 = function(triggerObject)
{
  try{var a=DS.appState;if(0){if(a.currentVolume()>0)window.NX_VOL=a.currentVolume();a.setVolume(0);}else a.setVolume(window.NX_VOL||0.8);}catch(e){}
}

window.Script131 = function(triggerObject)
{
  try{var a=DS.appState;if(1){if(a.currentVolume()>0)window.NX_VOL=a.currentVolume();a.setVolume(0);}else a.setVolume(window.NX_VOL||0.8);}catch(e){}
}

window.Script132 = function(triggerObject)
{
  try{var o=object('6DNM3O70Y3J');gsap.fromTo(o,{scaleX:4},{scaleX:100,duration:.35,ease:'power2.out'});}catch(e){}
}

window.Script133 = function(triggerObject)
{
  try{var o=object('6DNM3O70Y3J');gsap.fromTo(o,{scaleX:4},{scaleX:100,duration:.35,ease:'power2.out'});}catch(e){}
}

window.Script134 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',0);
}

window.Script135 = function(triggerObject)
{
  window.open('NACD-U3_unit-content.pdf','_blank');
}

window.Script136 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',0);
}

window.Script137 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',0);
}

window.Script138 = function(triggerObject)
{
  (function(){var N=window.NX=window.NX||{why:{},held:[]},P=GetPlayer();N.why={};N.held=[];
N.L=function(){var l=DS.windowManager.getCurrentWindowSlide().slideLayers();l=l.models||l;return l.filter(function(x){return x.isBaseLayer()||x.isOpen;});};
N.A=function(){var r=null,b=null;N.L().forEach(function(x){if(x.isBaseLayer())b=x;else if(x.timeline().duration()>4000)r=x;});return r||b;};
N.any=function(){for(var k in N.why)return true;return false;};
N.hold=function(k,on){try{if(on){if(!N.any())N.held=[];N.why[k]=1;N.L().forEach(function(x){if(x.getIsTimelinePlaying()){N.held.push(x);x.pauseTimeline();}});}
else if(N.why[k]){delete N.why[k];if(!N.any()){N.held.forEach(function(x){if(x.isBaseLayer()||x.isOpen)x.resumeTimeline();});N.held=[];}}}catch(e){}};
N.seek=function(f){try{var a=N.A(),t=a.timeline();t.onSeekStart();t.progress(f);t.onSeekEnd();if(!N.any()&&f<.99)a.resumeTimeline();}catch(e){}};
N.st=null;N.still=function(){var b=N.L().filter(function(x){return x.isBaseLayer();})[0];if(!b||N.st===b)return;N.st=b;
var end=function(){var t=b.timeline();return t.elapsedTime()>=t.duration()-150;},walk=function(o){try{var a=o.animations&&o.animations();(a&&(a.models||a)||[]).forEach(function(m){if(m.nx)return;m.nx=1;var g=m.getConfig;
m.getConfig=function(){var r=g.apply(this,arguments);return end()?(function Z(o){var n=Array.isArray(o)?[]:{},k;for(k in o)n[k]=k==='duration'?o[k]/600:/^(tweens|tweenAttrs|position|alpha|[0-9]+)$/.test(k)&&o[k]?Z(o[k]):o[k];return n;})(r):r;};});}catch(e){}try{var k=o.objects&&o.objects();(k&&(k.models||k)||[]).forEach(walk);}catch(e){}};var c=b.objects();(c.models||c).forEach(walk);};
if(!N.on){N.on=1;document.addEventListener('visibilitychange',function(){N.hold('tab',document.hidden);});
var box=function(){var r=null;[].forEach.call(document.querySelectorAll('[data-acc-text="seek_track"]'),function(e){var b=e.getBoundingClientRect();if(b.width>50)r=b;});return r;},drag=0;
var go=function(e){var r=box();if(r)N.seek(Math.max(0,Math.min(.995,(r.right-e.clientX)/r.width)));};
document.addEventListener('pointerdown',function(e){var r=box();try{if(r&&N.A().nxSeen&&!N.why.menu&&e.clientX>=r.left-4&&e.clientX<=r.right+4&&Math.abs(e.clientY-(r.top+r.bottom)/2)<14){drag=1;go(e);}}catch(x){}},true);
document.addEventListener('pointermove',function(e){if(drag)go(e);},true);document.addEventListener('pointerup',function(){drag=0;},true);
var s=document.createElement('style');s.textContent='html,body{background:#fff !important}.caption-container .caption{bottom:14% !important}.caption-container .caption p{font:600 1.5em/1.5 "IBM Plex Sans Arabic",Tahoma,sans-serif !important;direction:rtl;padding:6px 18px !important;margin:0 !important}';document.head.appendChild(s);}
var me=(window.NX_LOOP=(window.NX_LOOP||0)+1),last='';function mm(v){v=Math.floor(v/1000);return Math.floor(v/60)+':'+('0'+v%60).slice(-2);}
update(function(){if(me!==window.NX_LOOP)return;try{var a=N.A(),t=a.timeline(),d=t.duration(),e=Math.min(d,t.elapsedTime());if(e>=d-150)a.nxSeen=1;N.still();
if(N.why.user&&N.L().some(function(x){return x.getIsTimelinePlaying();})){delete N.why.user;N.held=[];P.SetVar('P_Paused',false);}
object('6CoUJ4y1oPP').x=1374-840*e/d;var s=mm(e)+' / '+mm(d);if(s!==last){last=s;P.SetVar('P_Time',s);}}catch(x){}});})();
}

window.Script139 = function(triggerObject)
{
  [80,250,500,900].forEach(function(t){setTimeout(function(){[['6YpKGswgRkW',1004.25,426],['6foRpiDvnvw',703.5,426],['6MQRS3I5Lhd',402.75,426],['6M2zScxg1k8',102,426],['5eERsQ3kzi4',1004.25,573],['5YYgOEuo7qU',703.5,573],['6PfxAjsjTqZ',402.75,573],['5lqy9OYBeyG',102,573],].forEach(function(a){try{var o=object(a[0]);o.x=a[1]+1;o.y=a[2]+1;o.x=a[1];o.y=a[2];}catch(e){}});},t);});
}

window.Script140 = function(triggerObject)
{
  [60,350,700].forEach(function(t){setTimeout(function(){try{var o=object('6YpKGswgRkW');o.x=1004.25;o.y=426;}catch(e){}},t);});
}

window.Script141 = function(triggerObject)
{
  [60,350,700].forEach(function(t){setTimeout(function(){try{var o=object('6YpKGswgRkW');o.x=1004.25;o.y=426;}catch(e){}},t);});
}

window.Script142 = function(triggerObject)
{
  [60,350,700].forEach(function(t){setTimeout(function(){try{var o=object('6YpKGswgRkW');o.x=1004.25;o.y=426;}catch(e){}},t);});
}

window.Script143 = function(triggerObject)
{
  [60,350,700].forEach(function(t){setTimeout(function(){try{var o=object('6foRpiDvnvw');o.x=703.5;o.y=426;}catch(e){}},t);});
}

window.Script144 = function(triggerObject)
{
  [60,350,700].forEach(function(t){setTimeout(function(){try{var o=object('6foRpiDvnvw');o.x=703.5;o.y=426;}catch(e){}},t);});
}

window.Script145 = function(triggerObject)
{
  [60,350,700].forEach(function(t){setTimeout(function(){try{var o=object('6foRpiDvnvw');o.x=703.5;o.y=426;}catch(e){}},t);});
}

window.Script146 = function(triggerObject)
{
  [60,350,700].forEach(function(t){setTimeout(function(){try{var o=object('6MQRS3I5Lhd');o.x=402.75;o.y=426;}catch(e){}},t);});
}

window.Script147 = function(triggerObject)
{
  [60,350,700].forEach(function(t){setTimeout(function(){try{var o=object('6MQRS3I5Lhd');o.x=402.75;o.y=426;}catch(e){}},t);});
}

window.Script148 = function(triggerObject)
{
  [60,350,700].forEach(function(t){setTimeout(function(){try{var o=object('6MQRS3I5Lhd');o.x=402.75;o.y=426;}catch(e){}},t);});
}

window.Script149 = function(triggerObject)
{
  [60,350,700].forEach(function(t){setTimeout(function(){try{var o=object('6M2zScxg1k8');o.x=102;o.y=426;}catch(e){}},t);});
}

window.Script150 = function(triggerObject)
{
  [60,350,700].forEach(function(t){setTimeout(function(){try{var o=object('6M2zScxg1k8');o.x=102;o.y=426;}catch(e){}},t);});
}

window.Script151 = function(triggerObject)
{
  [60,350,700].forEach(function(t){setTimeout(function(){try{var o=object('6M2zScxg1k8');o.x=102;o.y=426;}catch(e){}},t);});
}

window.Script152 = function(triggerObject)
{
  [60,350,700].forEach(function(t){setTimeout(function(){try{var o=object('5eERsQ3kzi4');o.x=1004.25;o.y=573;}catch(e){}},t);});
}

window.Script153 = function(triggerObject)
{
  [60,350,700].forEach(function(t){setTimeout(function(){try{var o=object('5eERsQ3kzi4');o.x=1004.25;o.y=573;}catch(e){}},t);});
}

window.Script154 = function(triggerObject)
{
  [60,350,700].forEach(function(t){setTimeout(function(){try{var o=object('5eERsQ3kzi4');o.x=1004.25;o.y=573;}catch(e){}},t);});
}

window.Script155 = function(triggerObject)
{
  [60,350,700].forEach(function(t){setTimeout(function(){try{var o=object('5YYgOEuo7qU');o.x=703.5;o.y=573;}catch(e){}},t);});
}

window.Script156 = function(triggerObject)
{
  [60,350,700].forEach(function(t){setTimeout(function(){try{var o=object('5YYgOEuo7qU');o.x=703.5;o.y=573;}catch(e){}},t);});
}

window.Script157 = function(triggerObject)
{
  [60,350,700].forEach(function(t){setTimeout(function(){try{var o=object('5YYgOEuo7qU');o.x=703.5;o.y=573;}catch(e){}},t);});
}

window.Script158 = function(triggerObject)
{
  [60,350,700].forEach(function(t){setTimeout(function(){try{var o=object('6PfxAjsjTqZ');o.x=402.75;o.y=573;}catch(e){}},t);});
}

window.Script159 = function(triggerObject)
{
  [60,350,700].forEach(function(t){setTimeout(function(){try{var o=object('6PfxAjsjTqZ');o.x=402.75;o.y=573;}catch(e){}},t);});
}

window.Script160 = function(triggerObject)
{
  [60,350,700].forEach(function(t){setTimeout(function(){try{var o=object('6PfxAjsjTqZ');o.x=402.75;o.y=573;}catch(e){}},t);});
}

window.Script161 = function(triggerObject)
{
  [60,350,700].forEach(function(t){setTimeout(function(){try{var o=object('5lqy9OYBeyG');o.x=102;o.y=573;}catch(e){}},t);});
}

window.Script162 = function(triggerObject)
{
  [60,350,700].forEach(function(t){setTimeout(function(){try{var o=object('5lqy9OYBeyG');o.x=102;o.y=573;}catch(e){}},t);});
}

window.Script163 = function(triggerObject)
{
  [60,350,700].forEach(function(t){setTimeout(function(){try{var o=object('5lqy9OYBeyG');o.x=102;o.y=573;}catch(e){}},t);});
}

window.Script164 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',1);
}

window.Script165 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',1);
}

window.Script166 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',1);
}

window.Script167 = function(triggerObject)
{
  if(window.NX)NX.hold('user',0);
}

window.Script168 = function(triggerObject)
{
  if(window.NX)NX.hold('user',1);
}

window.Script169 = function(triggerObject)
{
  try{var a=DS.appState;if(0){if(a.currentVolume()>0)window.NX_VOL=a.currentVolume();a.setVolume(0);}else a.setVolume(window.NX_VOL||0.8);}catch(e){}
}

window.Script170 = function(triggerObject)
{
  try{var a=DS.appState;if(1){if(a.currentVolume()>0)window.NX_VOL=a.currentVolume();a.setVolume(0);}else a.setVolume(window.NX_VOL||0.8);}catch(e){}
}

window.Script171 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',0);
}

window.Script172 = function(triggerObject)
{
  window.open('NACD-U3_unit-content.pdf','_blank');
}

window.Script173 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',0);
}

window.Script174 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',0);
}

window.Script175 = function(triggerObject)
{
  (function(){var N=window.NX=window.NX||{why:{},held:[]},P=GetPlayer();N.why={};N.held=[];
N.L=function(){var l=DS.windowManager.getCurrentWindowSlide().slideLayers();l=l.models||l;return l.filter(function(x){return x.isBaseLayer()||x.isOpen;});};
N.A=function(){var r=null,b=null;N.L().forEach(function(x){if(x.isBaseLayer())b=x;else if(x.timeline().duration()>4000)r=x;});return r||b;};
N.any=function(){for(var k in N.why)return true;return false;};
N.hold=function(k,on){try{if(on){if(!N.any())N.held=[];N.why[k]=1;N.L().forEach(function(x){if(x.getIsTimelinePlaying()){N.held.push(x);x.pauseTimeline();}});}
else if(N.why[k]){delete N.why[k];if(!N.any()){N.held.forEach(function(x){if(x.isBaseLayer()||x.isOpen)x.resumeTimeline();});N.held=[];}}}catch(e){}};
N.seek=function(f){try{var a=N.A(),t=a.timeline();t.onSeekStart();t.progress(f);t.onSeekEnd();if(!N.any()&&f<.99)a.resumeTimeline();}catch(e){}};
N.st=null;N.still=function(){var b=N.L().filter(function(x){return x.isBaseLayer();})[0];if(!b||N.st===b)return;N.st=b;
var end=function(){var t=b.timeline();return t.elapsedTime()>=t.duration()-150;},walk=function(o){try{var a=o.animations&&o.animations();(a&&(a.models||a)||[]).forEach(function(m){if(m.nx)return;m.nx=1;var g=m.getConfig;
m.getConfig=function(){var r=g.apply(this,arguments);return end()?(function Z(o){var n=Array.isArray(o)?[]:{},k;for(k in o)n[k]=k==='duration'?o[k]/600:/^(tweens|tweenAttrs|position|alpha|[0-9]+)$/.test(k)&&o[k]?Z(o[k]):o[k];return n;})(r):r;};});}catch(e){}try{var k=o.objects&&o.objects();(k&&(k.models||k)||[]).forEach(walk);}catch(e){}};var c=b.objects();(c.models||c).forEach(walk);};
if(!N.on){N.on=1;document.addEventListener('visibilitychange',function(){N.hold('tab',document.hidden);});
var box=function(){var r=null;[].forEach.call(document.querySelectorAll('[data-acc-text="seek_track"]'),function(e){var b=e.getBoundingClientRect();if(b.width>50)r=b;});return r;},drag=0;
var go=function(e){var r=box();if(r)N.seek(Math.max(0,Math.min(.995,(r.right-e.clientX)/r.width)));};
document.addEventListener('pointerdown',function(e){var r=box();try{if(r&&N.A().nxSeen&&!N.why.menu&&e.clientX>=r.left-4&&e.clientX<=r.right+4&&Math.abs(e.clientY-(r.top+r.bottom)/2)<14){drag=1;go(e);}}catch(x){}},true);
document.addEventListener('pointermove',function(e){if(drag)go(e);},true);document.addEventListener('pointerup',function(){drag=0;},true);
var s=document.createElement('style');s.textContent='html,body{background:#fff !important}.caption-container .caption{bottom:14% !important}.caption-container .caption p{font:600 1.5em/1.5 "IBM Plex Sans Arabic",Tahoma,sans-serif !important;direction:rtl;padding:6px 18px !important;margin:0 !important}';document.head.appendChild(s);}
var me=(window.NX_LOOP=(window.NX_LOOP||0)+1),last='';function mm(v){v=Math.floor(v/1000);return Math.floor(v/60)+':'+('0'+v%60).slice(-2);}
update(function(){if(me!==window.NX_LOOP)return;try{var a=N.A(),t=a.timeline(),d=t.duration(),e=Math.min(d,t.elapsedTime());if(e>=d-150)a.nxSeen=1;N.still();
if(N.why.user&&N.L().some(function(x){return x.getIsTimelinePlaying();})){delete N.why.user;N.held=[];P.SetVar('P_Paused',false);}
object('6CoUJ4y1oPP').x=1374-840*e/d;var s=mm(e)+' / '+mm(d);if(s!==last){last=s;P.SetVar('P_Time',s);}}catch(x){}});})();
}

window.Script176 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',1);
}

window.Script177 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',1);
}

window.Script178 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',1);
}

window.Script179 = function(triggerObject)
{
  if(window.NX)NX.hold('user',0);
}

window.Script180 = function(triggerObject)
{
  if(window.NX)NX.hold('user',1);
}

window.Script181 = function(triggerObject)
{
  try{var a=DS.appState;if(0){if(a.currentVolume()>0)window.NX_VOL=a.currentVolume();a.setVolume(0);}else a.setVolume(window.NX_VOL||0.8);}catch(e){}
}

window.Script182 = function(triggerObject)
{
  try{var a=DS.appState;if(1){if(a.currentVolume()>0)window.NX_VOL=a.currentVolume();a.setVolume(0);}else a.setVolume(window.NX_VOL||0.8);}catch(e){}
}

window.Script183 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',0);
}

window.Script184 = function(triggerObject)
{
  window.open('NACD-U3_unit-content.pdf','_blank');
}

window.Script185 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',0);
}

window.Script186 = function(triggerObject)
{
  if(window.NX)NX.hold('menu',0);
}

};

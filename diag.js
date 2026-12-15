// Nur für den Test-Server: zeigt Messwerte zur Fensterhöhe und markiert Ränder.
(function () {
  var root = document.documentElement;
  var desc = Object.getOwnPropertyDescriptor(Element.prototype, 'clientHeight');
  function nativeH() { return desc && desc.get ? desc.get.call(root) : -1; }
  var probe = document.createElement('div');
  probe.style.cssText = 'position:fixed;visibility:hidden;pointer-events:none;' +
    'padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)';
  var lvh = document.createElement('div');
  lvh.style.cssText = 'position:absolute;visibility:hidden;width:1px;height:100lvh;top:0;left:0';
  var box = document.createElement('div');
  box.style.cssText = 'position:fixed;left:4px;right:4px;top:calc(env(safe-area-inset-top) + 64px);z-index:99999;' +
    'background:rgba(0,0,0,.8);color:#0f0;font:11px/1.35 ui-monospace,monospace;padding:6px;' +
    'border:1px solid #0f0;pointer-events:none;white-space:pre-wrap';
  var red = document.createElement('div');
  red.style.cssText = 'position:fixed;left:0;right:0;bottom:0;height:6px;background:#f0f;z-index:99999;pointer-events:none';
  var cyan = document.createElement('div');
  cyan.style.cssText = 'position:absolute;left:30%;right:30%;height:6px;background:#0ff;z-index:99999;pointer-events:none';
  function px(v) { return Math.round(parseFloat(v) || 0); }
  function rectH(sel) {
    var e = document.querySelector(sel);
    if (!e) return '-';
    var r = e.getBoundingClientRect();
    return Math.round(r.top) + '..' + Math.round(r.bottom);
  }
  function upd() {
    var cs = getComputedStyle(probe);
    var vv = window.visualViewport;
    var s = window.screen;
    var mm = function (q) { return window.matchMedia && matchMedia(q).matches ? 'ja' : 'nein'; };
    cyan.style.top = (Math.max(s.width, s.height) - 6) + 'px';
    box.textContent =
      'DIAG v3  ' + new Date().toLocaleTimeString() + '\n' +
      'standalone=' + window.navigator.standalone +
      '  dm-standalone=' + mm('(display-mode: standalone)') +
      '  dm-browser=' + mm('(display-mode: browser)') + '\n' +
      'screen=' + s.width + 'x' + s.height + '  dpr=' + window.devicePixelRatio + '\n' +
      'clientH nativ=' + nativeH() + '  clientH gelesen=' + root.clientHeight + '\n' +
      'innerH=' + window.innerHeight + '  outerH=' + window.outerHeight +
      '  vv.h=' + (vv ? Math.round(vv.height) : '-') + '  vv.top=' + (vv ? Math.round(vv.offsetTop) : '-') + '\n' +
      '100lvh=' + Math.round(lvh.getBoundingClientRect().height) + '\n' +
      'safe top/bot=' + px(cs.paddingTop) + '/' + px(cs.paddingBottom) + '\n' +
      '--app-h=' + root.style.getPropertyValue('--app-h') +
      '  body.class=' + document.body.className + '\n' +
      'body=' + rectH('body') + '  view=' + rectH('flutter-view') + '\n' +
      'canvas=' + rectH('flutter-view canvas') + '  https=' + (location.protocol === 'https:') +
      '  sw=' + (navigator.serviceWorker ? (navigator.serviceWorker.controller ? 'aktiv' : 'nein') : '-') + '\n' +
      'Magenta = unten laut Browser, Cyan = unten laut screen';
  }
  function start() {
    document.body.appendChild(probe);
    document.body.appendChild(lvh);
    document.documentElement.appendChild(box);
    document.documentElement.appendChild(red);
    document.documentElement.appendChild(cyan);
    upd();
    setInterval(upd, 1000);
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();

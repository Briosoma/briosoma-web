/*! BríoSoma web · page */
(function(){var s=document.createElement("style");s.id="bs-base-css";s.textContent="/* Br\u00edoSoma \u00b7 base para las p\u00e1ginas propias dentro de Ipanema */\nhtml.bs-custom body{background:#FFFFFF}\nhtml.bs-custom .js-header,html.bs-custom #ns-section-footer,html.bs-custom .btn-whatsapp,html.bs-custom .js-nubesdk-slot[data-slot=\"after_header\"]{display:none!important}\nhtml.bs-custom #MainContent{padding:0!important;margin:0!important;max-width:none!important}\nhtml.bs-custom #MainContent > section.section-custom-container,html.bs-custom #MainContent .section-custom-container{padding:0!important;margin:0!important;max-width:none!important;width:100%!important}\n#bs-root{width:100%;font-family:Montserrat,Arial,sans-serif;color:#36454F;-webkit-text-size-adjust:100%}\n#bs-root *{box-sizing:border-box}\n#bs-root a{color:#17382C}\n#bs-root img,#bs-root video{max-width:100%}\n#bs-root button{font-family:Montserrat,Arial,sans-serif}\n#bs-root h1,#bs-root h2,#bs-root h3{letter-spacing:normal;text-transform:none}\n#bs-root details>summary{list-style:none}\n#bs-root details>summary::-webkit-details-marker{display:none}\n.bs-hidden-form{position:absolute!important;left:-9999px!important;width:1px;height:1px;overflow:hidden}\n/* Ficha: el formulario nativo queda en la p\u00e1gina (para el carrito y la medici\u00f3n) pero no se ve */\nhtml.bs-custom:not(.bs-product) #MainContent>section:not(#ns-section-bs){display:none!important}\nhtml.bs-product #MainContent>section:not(#ns-section-bs){position:absolute!important;left:-10000px!important;top:0!important;width:1px!important;height:1px!important;overflow:hidden!important}\n/* P\u00e1ginas sin versi\u00f3n de compu: columna centrada y prolija */\n@media (min-width:900px){\n  #bs-root.bs-frame{background:#F8F7DE;padding:0 0 0}\n  #bs-root.bs-frame>.bs-page{max-width:560px!important;margin:0 auto!important;box-shadow:0 0 0 1px #E6E4CF}\n}\n/* Fichas sin dise\u00f1o de compu (NOCTIS, Protocolo): mismo contenido, armado en dos columnas como FOCUS */\n@media (min-width:900px){\n  #bs-root.bs-wide>.bs-page{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);column-gap:56px;max-width:1240px!important;margin:0 auto!important;padding:0 48px;align-items:start}\n  #bs-root.bs-wide>.bs-page>*{grid-column:1/-1;min-width:0}\n  #bs-root.bs-wide>.bs-page>header{margin:0 -48px;padding-left:48px!important;padding-right:48px!important}\n  #bs-root.bs-wide>.bs-page>section:nth-child(2){grid-column:1;grid-row:2/span 3;position:static!important;padding-top:24px!important}\n  #bs-root.bs-wide>.bs-page>section:nth-child(2)>div:first-child{height:620px!important;border-radius:24px;overflow:hidden}\n  #bs-root.bs-wide>.bs-page>section:nth-child(2)>div:nth-child(2){padding-left:0!important;padding-right:0!important}\n  #bs-root.bs-wide>.bs-page>section:nth-child(2)>div:nth-child(2)>*{height:110px!important}\n  #bs-root.bs-wide>.bs-page>section:nth-child(3),#bs-root.bs-wide>.bs-page>section:nth-child(4),#bs-root.bs-wide>.bs-page>section:nth-child(5){grid-column:2;margin-left:0!important;margin-right:0!important}\n  #bs-root.bs-wide>.bs-page>section:nth-child(3){padding-top:32px!important}\n  #bs-root.bs-wide>.bs-page>section:nth-child(3) h1{font-size:40px!important;line-height:1.15!important}\n  #bs-root.bs-wide>.bs-page>section:nth-child(n+6){padding-left:0!important;padding-right:0!important;margin-top:24px}\n  #bs-root.bs-wide>.bs-page>section h2{font-size:30px!important}\n  #bs-root.bs-wide>.bs-page>footer{margin:40px -48px 0;padding-left:48px!important;padding-right:48px!important}\n  #bs-root.bs-wide>.bs-page>[aria-label=\"Barra flotante de compra\"]{max-width:620px;justify-self:center;width:100%}\n  #bs-root.bs-wide section[aria-label=\"Qu\u00e9 tiene\"]:has(>video){display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:32px;row-gap:12px;align-items:start}\n  #bs-root.bs-wide section[aria-label=\"Qu\u00e9 tiene\"]:has(>video)>h2,#bs-root.bs-wide section[aria-label=\"Qu\u00e9 tiene\"]:has(>video)>p{grid-column:1/-1}\n  #bs-root.bs-wide section[aria-label=\"Qu\u00e9 tiene\"]:has(>video)>video{grid-column:1;grid-row:3/span 6;position:sticky;top:16px}\n  #bs-root.bs-wide section[aria-label=\"Qu\u00e9 tiene\"]:has(>video)>video{max-height:640px;object-fit:cover;border-radius:20px}\n  #bs-root.bs-wide section[aria-label=\"Qu\u00e9 tiene\"]:has(>video)>div{grid-column:2}\n  #bs-root.bs-wide>.bs-page>footer input,#bs-root.bs-wide>.bs-page>footer form,#bs-root.bs-wide>.bs-page>footer button,#bs-root.bs-wide>.bs-page>footer a[href=\"#\"]{max-width:520px}\n}\n\n#bs-root a.bs-brand{display:inline-flex!important;align-items:center;gap:6px}\n#bs-root .bs-logo{display:inline-block;flex:none;width:31px;height:34px;background:url(https://acdn-us.mitiendanube.com/stores/006/489/242/themes/common/logo-1674692596-1754143441-31fa6df597d9d757ac51f993d1ee68c71754143441-480-0.webp) no-repeat;background-size:89px 36px;background-position:-14px -1px}\n@media(min-width:900px){#bs-root .bs-logo{width:37px;height:40px;background-size:104px 42px;background-position:-16.5px -1px}}\n\n#bs-root img[style*=\"object-fit: fill\"],#bs-root img[style*=\"object-fit:fill\"]{object-fit:contain!important}\n@media(min-width:900px){\n  #bs-root section[aria-label=\"Galer\u00eda\"]>div{height:auto!important;aspect-ratio:4/3}\n  #bs-root.bs-wide section[aria-label=\"Galer\u00eda\"]{grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:16px!important}\n  #bs-root section[aria-label=\"Galer\u00eda\"] img,#bs-root section[aria-label=\"Galer\u00eda\"] video{object-position:50% 30%}\n  #bs-root section[aria-label=\"Galer\u00eda\"]>div[style*=\"grid-column: 1 / -1\"]{aspect-ratio:16/9}\n  #bs-root section[aria-label=\"Galer\u00eda\"]>div[style*=\"grid-column: 1 / -1\"] video{object-position:50% 40%}\n  #bs-root section[aria-label=\"Galer\u00eda\"]>div[style*=\"grid-column: 1 / -1\"]>div:last-child{right:auto!important;left:24px!important;bottom:24px!important;max-width:440px;padding:16px 20px!important}\n  #bs-root section[aria-label=\"Galer\u00eda\"]>div[style*=\"grid-column: 1 / -1\"]>div:last-child>span:first-child{font-size:19px!important}\n  #bs-root section[aria-label=\"Galer\u00eda\"]>div[style*=\"grid-column: 1 / -1\"]>div:last-child>span:last-child{font-size:13px!important}\n  #bs-root section[aria-label=\"Galer\u00eda\"]>div[style*=\"grid-column: 1 / -1\"]>div:nth-child(2){right:24px!important;top:24px!important;padding:12px 16px!important}\n  #bs-root section[aria-label=\"Galer\u00eda\"]>div[style*=\"grid-column: 1 / -1\"]>div:nth-child(2)>span:first-child{font-size:12px!important}\n  #bs-root section[aria-label=\"Galer\u00eda\"]>div[style*=\"grid-column: 1 / -1\"]>div:nth-child(2)>span:last-child{font-size:17px!important}\n  #bs-root article[style*=\"flex:0 0 78%\"] img{height:240px!important}\n  #bs-root.bs-wide article[style*=\"flex:0 0 78%\"]{flex:0 0 340px!important}\n  #bs-root.bs-wide section[aria-label=\"Qu\u00e9 esperar\"] img,#bs-root.bs-wide section[aria-label=\"Qu\u00e9 esperar\"] video,\n  #bs-root.bs-wide section[aria-label=\"Tu d\u00eda en 24 horas\"] img,#bs-root.bs-wide section[aria-label=\"Tu d\u00eda en 24 horas\"] video{height:auto!important;max-height:none!important;aspect-ratio:16/9;width:100%!important;max-width:860px;margin-left:auto!important;margin-right:auto!important;object-fit:cover;object-position:50% 30%;border-radius:16px!important}\n  #bs-root.bs-wide section[aria-label^=\"Complet\u00e1\"] img,#bs-root.bs-wide section[aria-label^=\"Complet\u00e1\"] video{height:300px!important}\n  #bs-root img[alt^=\"Foto de\"]{height:240px!important}\n  #bs-root img[alt^=\"Pantalla del resultado\"]{object-fit:contain!important}\n  #bs-root.bs-wide section[aria-label=\"Qu\u00e9 tiene\"]:has(>div>video){display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:32px;row-gap:0!important;align-items:start}\n  #bs-root.bs-wide section[aria-label=\"Qu\u00e9 tiene\"]:has(>div>video)>*{grid-column:2;margin-bottom:12px!important}\n  #bs-root.bs-wide section[aria-label=\"Qu\u00e9 tiene\"]:has(>div>video)>h2{grid-column:1/-1}\n  #bs-root.bs-wide section[aria-label=\"Qu\u00e9 tiene\"]:has(>div>video)>div:has(>video){grid-column:1;grid-row:2/span 60;align-self:start;position:sticky;top:16px}\n  #bs-root.bs-wide section[aria-label=\"Qu\u00e9 tiene\"]:has(>div>video)>div>video{width:100%;max-height:640px;object-fit:cover;display:block}\n  #bs-root.bs-wide section[aria-label=\"Qu\u00e9 esperar\"] div:has(>img),#bs-root.bs-wide section[aria-label=\"Qu\u00e9 esperar\"] div:has(>video),#bs-root.bs-wide section[aria-label=\"Tu d\u00eda en 24 horas\"] div:has(>img),#bs-root.bs-wide section[aria-label=\"Tu d\u00eda en 24 horas\"] div:has(>video){height:auto!important;background:transparent!important}\n}\n#bs-root img[alt^=\"Dibujo\"]{object-fit:contain!important}\n@media(min-width:900px){\n  #bs-root.bs-wide>.bs-page>section:nth-child(n+6)[style*=\"background\"]:not([style*=\"background: #FFFFFF\"]):not([style*=\"background:#FFFFFF\"]),\n  #bs-root.bs-wide>.bs-page>section:nth-child(n+6)[style*=\"border:\"],#bs-root.bs-wide>.bs-page>section:nth-child(n+6)[style*=\"border: \"]{padding:28px 32px!important;border-radius:20px}\n  #bs-root.bs-wide>.bs-page>section:nth-child(n+6)[style*=\"border:\"],#bs-root.bs-wide>.bs-page>section:nth-child(n+6)[style*=\"border: \"]{margin-left:0!important;margin-right:0!important}\n}\n@media(min-width:900px){\n  #bs-root.bs-wide>.bs-page>section:nth-child(2)>div:nth-child(2){display:none!important}\n}\n@media(min-width:900px){\n  #bs-root.bs-wide>.bs-page>section[aria-label=\"Preguntas\"]{grid-column:1!important}\n  #bs-root.bs-wide>.bs-page>section[aria-label=\"Preguntas\"]+section:is([aria-label=\"Complet\u00e1 tu noche\"],[aria-label=\"Por separado\"]){grid-column:2!important;padding-top:16px!important}\n  #bs-root.bs-wide>.bs-page>section:is([aria-label=\"Complet\u00e1 tu noche\"],[aria-label=\"Por separado\"]) h2{font-size:30px!important}\n  #bs-root.bs-wide>.bs-page>section:is([aria-label=\"Complet\u00e1 tu noche\"],[aria-label=\"Por separado\"]) div[style*=\"height: 130px\"]{height:220px!important}\n}\n/* Fichas de producto en celular: sin miniaturas bajo la foto principal (se repiten en la galer\u00eda) */\n@media(max-width:899px){\n  #bs-root>.bs-page>section:nth-child(2)>div:nth-child(2)[style*=\"grid-template-columns: repeat(4\"]{display:none!important}\n}\n\n#bs-root header.bs-hd-m{display:grid!important;grid-template-columns:96px 1fr 96px;align-items:center}\n#bs-root header.bs-hd-m>.bs-brand{justify-self:center}\n#bs-root header.bs-hd-m>div{justify-self:end}\n#bs-root .bs-burger{width:44px;height:44px;display:flex;align-items:center;justify-content:center;border-radius:22px;border:0;background:#F8F7DE;color:#17382C;cursor:pointer;padding:0}\n@media(min-width:900px){#bs-root .bs-burger{display:none!important}}\n#bs-root header:first-of-type{position:sticky!important;top:0;z-index:1000;background-color:#FFFFFF}\nbody:has(>.draft-bar) #bs-root header:first-of-type{top:52px}\n/* P\u00e1ginas sin dise\u00f1o propio: contenido nativo dentro del marco nuevo */\n#bs-native-slot{font-size:16px;line-height:1.6;color:#36454F;overflow-wrap:anywhere}\n#bs-native-slot>section:not(.bsg-sec),#bs-native-slot section:not(.bsg-sec){padding-left:0!important;padding-right:0!important;margin-left:0!important;margin-right:0!important;max-width:none!important;width:auto!important;background:transparent!important}\n#bs-native-slot>section:not(.bsg-sec){padding-top:8px!important;padding-bottom:8px!important}\n#bs-native-slot .container,#bs-native-slot .container-fluid,#bs-native-slot [class*=\"container\"]{max-width:none!important;padding-left:0!important;padding-right:0!important;margin-left:0!important;margin-right:0!important}\n#bs-native-slot .row{margin-left:0!important;margin-right:0!important}\n#bs-native-slot [class*=\"col-\"]{padding-left:0!important;padding-right:0!important;max-width:100%!important;flex:0 0 100%!important}\n#bs-native-slot h1,#bs-native-slot .h1{font-family:Lora,Georgia,serif!important;font-weight:600!important;font-size:28px!important;line-height:1.2!important;color:#17382C!important;text-transform:none!important;letter-spacing:normal!important;margin:8px 0 12px!important}\n#bs-native-slot h2,#bs-native-slot h3,#bs-native-slot h4,#bs-native-slot .h2,#bs-native-slot .h3{font-family:Lora,Georgia,serif!important;font-weight:600!important;color:#17382C!important;text-transform:none!important;letter-spacing:normal!important;line-height:1.25!important}\n#bs-native-slot h2,#bs-native-slot .h2{font-size:22px!important}\n#bs-native-slot h3,#bs-native-slot .h3{font-size:19px!important}\n#bs-native-slot p,#bs-native-slot li{font-family:Montserrat,Arial,sans-serif;font-size:16px;line-height:1.6}\n#bs-native-slot a{color:#17382C;text-decoration:underline}\n#bs-native-slot img{max-width:100%!important;height:auto!important;border-radius:12px}\n#bs-native-slot .breadcrumbs,#bs-native-slot .breadcrumb,#bs-native-slot [class*=\"breadcrumb\"]{font-size:13px!important;text-transform:none!important;margin-bottom:6px}\n#bs-native-slot .btn,#bs-native-slot button[type=\"submit\"],#bs-native-slot input[type=\"submit\"]{border-radius:26px!important;background:#17382C!important;color:#FFFFFF!important;border-color:#17382C!important;text-transform:none!important;letter-spacing:normal!important;font-family:Montserrat,Arial,sans-serif!important;font-weight:600!important;min-height:48px}\n#bs-native-slot input[type=\"text\"],#bs-native-slot input[type=\"email\"],#bs-native-slot input[type=\"tel\"],#bs-native-slot textarea{border-radius:10px!important;font-size:16px!important}\n\n/* Chequeo del ciclo (.bsg): conserva sus fondos; en \"Noche\" (fondo oscuro) t\u00edtulos y links claros */\n#bs-native-slot .bsg-noche h2,#bs-native-slot .bsg-noche h3{color:#FFFFFF!important}\n#bs-native-slot .bsg-noche p,#bs-native-slot .bsg-noche li{color:#E9EDE3}\n#bs-native-slot .bsg-noche a:not(.bsg-btn){color:#CFE0C9}\n";document.head.appendChild(s);var l=document.createElement("link");l.rel="stylesheet";l.href="https://fonts.googleapis.com/css2?family=Lora:wght@500;600&family=Montserrat:wght@400;500;600;700&display=swap";document.head.appendChild(l);})();
/* BríoSoma web · runtime mínimo para las páginas del diseño (plantillas con {{ }}, sc-for, sc-if).
   Renderiza una plantilla + una clase de lógica (state, setState, renderVals) y actualiza el DOM sin
   recrear lo que no cambió (así los videos no se reinician). Sin dependencias. */
(function () {
  'use strict';
  if (window.BS && window.BS.version) return;
  var BS = window.BS = window.BS || {};
  BS.version = '1';
  BS.pages = BS.pages || {};
  var SVG = 'http://www.w3.org/2000/svg';

  function DCLogic(props) { this.props = props || {}; this.state = {}; }
  DCLogic.prototype.setState = function (p) {
    var n = typeof p === 'function' ? p(this.state) : p;
    for (var k in n) this.state[k] = n[k];
    if (this.__render) this.__render();
  };
  DCLogic.prototype.renderVals = function () { return {}; };
  window.DCLogic = DCLogic;

  var RE = /\{\{\s*([^}]+?)\s*\}\}/g;
  function get(scope, expr) {
    expr = expr.trim();
    if (expr === 'true') return true;
    if (expr === 'false') return false;
    if (/^-?\d+(\.\d+)?$/.test(expr)) return Number(expr);
    var parts = expr.split('.'), v = scope;
    for (var i = 0; i < parts.length; i++) { if (v == null) return undefined; v = v[parts[i]]; }
    return v;
  }
  function interp(str, scope) {
    var only = str.match(/^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/);
    if (only) return get(scope, only[1]);
    return str.replace(RE, function (_, e) { var v = get(scope, e); return v == null ? '' : String(v); });
  }
  function child(scope, name, val, i) { var s = Object.create(scope); s[name] = val; s.$index = i; return s; }

  /* Devuelve una lista de "vnodes" planos: {t:'#text', v} o {t:tag, ns, a:{}, on:{}, c:[]} */
  function build(node, scope, inSvg) {
    var out = [];
    if (node.nodeType === 3) { out.push({ t: '#text', v: node.nodeValue.indexOf('{{') < 0 ? node.nodeValue : String(interp(node.nodeValue, scope) == null ? '' : interp(node.nodeValue, scope)) }); return out; }
    if (node.nodeType !== 1) return out;
    var tag = node.tagName.toLowerCase();
    var kids = node.content ? node.content.childNodes : node.childNodes;
    if (tag === 'sc-for') {
      var list = interp(node.getAttribute('list') || '', scope) || [];
      var as = node.getAttribute('as') || 'item';
      for (var i = 0; i < list.length; i++) {
        var s = child(scope, as, list[i], i);
        for (var j = 0; j < kids.length; j++) out = out.concat(build(kids[j], s, inSvg));
      }
      return out;
    }
    if (tag === 'sc-if') {
      if (interp(node.getAttribute('value') || '', scope)) for (var k = 0; k < kids.length; k++) out = out.concat(build(kids[k], scope, inSvg));
      return out;
    }
    var svg = inSvg || tag === 'svg';
    var v = { t: tag, ns: svg ? SVG : null, a: {}, on: {}, c: [] };
    for (var a = 0; a < node.attributes.length; a++) {
      var at = node.attributes[a], name = at.name, val = at.value;
      if (/^hint-/.test(name)) continue;
      if (/^on[a-z]+$/.test(name) && val.indexOf('{{') >= 0) { v.on[name.slice(2)] = interp(val, scope); continue; }
      var r = val.indexOf('{{') >= 0 ? interp(val, scope) : val;
      if (r === false || r == null) continue;
      if (r === true) r = '';
      v.a[name] = String(r);
    }
    /* Videos diferidos: el archivo baja recién cuando el video está por entrar en pantalla (ver BS.afterRender) */
    if (tag === 'video' && v.a.src && !('data-eager' in v.a)) { v.a['data-bssrc'] = v.a.src; delete v.a.src; v.a.preload = 'none'; if (v.a.poster) { v.a['data-bsposter'] = v.a.poster; delete v.a.poster; } }
    if (tag === 'img' && !('loading' in v.a) && !('data-eager' in v.a)) { v.a.loading = 'lazy'; v.a.decoding = 'async'; }
    for (var m = 0; m < kids.length; m++) v.c = v.c.concat(build(kids[m], scope, svg));
    out.push(v);
    return out;
  }

  function create(v) {
    if (v.t === '#text') return document.createTextNode(v.v);
    var el = v.ns ? document.createElementNS(v.ns, v.t) : document.createElement(v.t);
    patchAttrs(el, v);
    for (var i = 0; i < v.c.length; i++) el.appendChild(create(v.c[i]));
    if ('data-bs-keep' in v.a) el.__bsKept = true;
    return el;
  }
  function patchAttrs(el, v) {
    var prev = el.__bsA || {};
    for (var k in prev) if (!(k in v.a)) el.removeAttribute(k);
    for (var n in v.a) {
      if (prev[n] !== v.a[n] || el.getAttribute(n) !== v.a[n]) {
        try { el.setAttribute(n, v.a[n]); } catch (e) {}
      }
    }
    el.__bsA = v.a;
    el.__bsOn = el.__bsOn || {};
    for (var ev in v.on) {
      if (!(ev in el.__bsOn)) {
        (function (evName) {
          el.addEventListener(evName, function (e) {
            var fn = el.__bsOn[evName];
            if (typeof fn === 'function') {
              if (evName === 'click' && el.tagName === 'A' && (el.getAttribute('href') || '#') === '#') e.preventDefault();
              fn(e);
            }
          });
        })(ev);
      }
      el.__bsOn[ev] = v.on[ev];
    }
    for (var old in el.__bsOn) if (!(old in v.on)) el.__bsOn[old] = null;
  }
  function same(el, v) {
    if (v.t === '#text') return el.nodeType === 3;
    return el.nodeType === 1 && el.tagName.toLowerCase() === v.t && (v.t !== 'video' || (el.getAttribute('data-bssrc') || el.getAttribute('src')) === (v.a['data-bssrc'] || v.a.src));
  }
  function morph(parent, vs) {
    var cur = parent.firstChild, i = 0;
    for (; i < vs.length; i++) {
      var v = vs[i];
      if (!cur) { parent.appendChild(create(v)); continue; }
      if (!same(cur, v)) { var n = create(v); parent.replaceChild(n, cur); cur = n.nextSibling; continue; }
      if (v.t === '#text') { if (cur.nodeValue !== v.v) cur.nodeValue = v.v; }
      else { patchAttrs(cur, v); if (!('data-bs-keep' in v.a) || !cur.__bsKept) { morph(cur, v.c); if ('data-bs-keep' in v.a) cur.__bsKept = true; } }
      cur = cur.nextSibling;
    }
    while (cur) { var nx = cur.nextSibling; parent.removeChild(cur); cur = nx; }
  }

  BS.register = function (name, def) { BS.pages[name] = def; };
  BS.mount = function (el, name, props) {
    var def = BS.pages[name];
    if (!def || !el) return null;
    var tpl = document.createElement('template');
    tpl.innerHTML = def.tpl;
    var Logic = def.logic(DCLogic, BS);
    var inst = new Logic(props || {});
    var scheduled = false;
    inst.__render = function () {
      if (scheduled) return;
      scheduled = true;
      (window.requestAnimationFrame || setTimeout)(function () { scheduled = false; draw(); });
    };
    function draw() {
      var vals = inst.renderVals ? inst.renderVals() : {};
      var scope = Object.create(vals);
      var vs = [];
      var ch = tpl.content.childNodes;
      for (var i = 0; i < ch.length; i++) vs = vs.concat(build(ch[i], scope, false));
      morph(el, vs);
      if (BS.afterRender) BS.afterRender(el);
    }
    draw();
    if (inst.componentDidMount) { try { inst.componentDidMount(); } catch (e) { if (window.console) console.error('[BríoSoma]', e); } }
    el.__bsInst = inst;
    return inst;
  };
})();

/* BríoSoma web · datos de la tienda, carrito, medición y elección de página. */
(function () {
  'use strict';
  var BS = window.BS;
  /* 21 noches: ocultar los links a /programa-… y /bases-21-… que Tiendanube pueda agregar al menú o al pie
     (nativos o propios). Solo dentro de encabezado, pie y menús: un link en una nota del blog no se toca. */
  try {
    if (!document.getElementById('bsp-oculta-menu')) {
      var oc = document.createElement('style');
      oc.id = 'bsp-oculta-menu';
      oc.textContent = 'header li:has(> a[href*="/programa-"],> a[href*="/bases-21-"]),header a[href*="/programa-"],header a[href*="/bases-21-"],footer li:has(> a[href*="/programa-"],> a[href*="/bases-21-"]),footer a[href*="/programa-"],footer a[href*="/bases-21-"],nav li:has(> a[href*="/programa-"],> a[href*="/bases-21-"]),nav a[href*="/programa-"],nav a[href*="/bases-21-"],[class*="menu"] li:has(> a[href*="/programa-"],> a[href*="/bases-21-"]),[class*="menu"] a[href*="/programa-"],[class*="menu"] a[href*="/bases-21-"],[class*="footer"] li:has(> a[href*="/programa-"],> a[href*="/bases-21-"]),[class*="footer"] a[href*="/programa-"],[class*="footer"] a[href*="/bases-21-"]{display:none!important}';
      (document.head || document.documentElement).appendChild(oc);
    }
  } catch (e) {}
  var WA = '5491121686310';
  BS.WA = WA;
  BS.IDS = {
    focus: { product: 291991043, variant: 1306214174, url: '/productos/briosoma-focus-suplemento-concentracion/', name: 'FOCUS' },
    noctis: { product: 337833430, variant: 1501657527, url: '/productos/briosoma-noctis/', name: 'NOCTIS' },
    proto: { product: 344503668, variant: 1525747298, url: '/productos/protocolo-circadiano/', name: 'Protocolo Circadiano' }
  };
  /* Precio por frasco (o por pack del Protocolo) si no se puede leer el de la tienda */
  BS.PRICE = { focus: 45000, noctis: 45000, proto: 81000 };
  BS.OFF = { 1: 0, 2: 5, 3: 12 }; /* debe coincidir con "Descuentos por cantidad" de la tienda */

  BS.LINKS = {
    'Home.dc.html': '/', 'HomePC.dc.html': '/',
    'Main.dc.html': BS.IDS.focus.url, 'MainPC.dc.html': BS.IDS.focus.url,
    'NOCTIS.dc.html': BS.IDS.noctis.url, 'Protocolo.dc.html': BS.IDS.proto.url,
    'Chequeo.dc.html': '/chequeo-descanso/', 'Energia.dc.html': '/chequeo-energia/', 'Ritmo.dc.html': '/chequeo-ritmo/',
    'Movimiento.dc.html': '/chequeo-movimiento/', 'Alimentacion.dc.html': '/chequeo-alimentacion/', 'Estres.dc.html': '/chequeo-estres/',
    'Vinculos.dc.html': '/chequeo-vinculos/', 'AlcoholTabaco.dc.html': '/chequeo-alcohol-tabaco/', 'MisChequeos.dc.html': '/mis-chequeos/',
    'Ciencia.dc.html': '/blog/', 'Nota.dc.html': '/blog/'
  };

  function keyOfProduct(id) {
    id = Number(id);
    for (var k in BS.IDS) if (BS.IDS[k].product === id) return k;
    return null;
  }
  BS.keyOfProduct = keyOfProduct;

  BS.fmt = function (n) { return 'ARS ' + Math.round(n).toLocaleString('es-AR'); };

  /* Precio actual de un frasco: lo toma de la ficha si estamos en ella */
  BS.unitPrice = function (key) {
    try {
      if (window.LS && LS.product && keyOfProduct(LS.product.id) === key && LS.variants && LS.variants[0]) {
        var v = LS.variants[0];
        var p = v.promotional_price_number || v.price_number;
        if (p) { BS.PRICE[key] = p; return p; }
      }
    } catch (e) {}
    return BS.PRICE[key];
  };
  BS.planPrice = function (key, qty) {
    var u = BS.unitPrice(key);
    var total = u * qty * (1 - BS.OFF[qty] / 100);
    return { total: total, perDay: total / (30 * qty) };
  };

  /* ---------- Carrito ---------- */
  BS.cartCount = function () {
    try {
      var c = window.LS && LS.cart;
      if (c && typeof c.items_count === 'number') return c.items_count;
      var el = document.querySelector('.js-cart-widget-amount, .js-cart-items-count, [data-component="cart-amount"]');
      if (el) return parseInt(el.textContent, 10) || 0;
    } catch (e) {}
    return 0;
  };
  BS.openCart = function () {
    var b = document.querySelector('button[data-target="#modal-cart"], [data-toggle="#modal-cart"]');
    if (b) { b.click(); return; }
    location.href = '/comprar/';
  };
  function nativeForm() {
    return document.querySelector('.js-product-detail .js-product-form, #single-product .js-product-form, form.js-product-form.product-form');
  }
  /* Agrega key x qty. En la ficha del mismo producto usa el formulario nativo (dispara los eventos
     de Meta/Google de Tiendanube). Si no, arma un formulario igual y lo envía. */
  BS.add = function (key, qty, origen) {
    qty = qty || 1;
    var ids = BS.IDS[key];
    if (!ids) return;
    BS.track('select_pack', { item: key, qty: qty, origen: origen || '' });
    var f = null;
    if (window.LS && LS.product && keyOfProduct(LS.product.id) === key) f = nativeForm();
    if (!f) {
      f = document.getElementById('bs-form-' + key);
      if (!f) {
        f = document.createElement('form');
        f.id = 'bs-form-' + key;
        f.className = 'js-product-form bs-hidden-form';
        f.method = 'post'; f.action = '/comprar/';
        f.innerHTML = '<input type="hidden" name="add_to_cart" value="' + ids.product + '">' +
          '<input type="hidden" name="variant_id" value="' + ids.variant + '">' +
          '<input type="number" name="quantity" value="1" class="js-quantity-input">' +
          '<input type="submit" class="js-addtocart js-prod-submit-form" value="Agregar">';
        (document.querySelector('#bs-forms') || document.body).appendChild(f);
      }
    }
    var q = f.querySelector('[name=quantity]');
    if (q) { q.value = qty; try { q.dispatchEvent(new Event('change', { bubbles: true })); } catch (e) {} }
    else { var h = document.createElement('input'); h.type = 'hidden'; h.name = 'quantity'; h.value = qty; f.appendChild(h); }
    var s = f.querySelector('.js-addtocart, [type=submit]');
    if (s) s.click(); else f.submit();
    setTimeout(function () { BS.refresh(); }, 1500);
  };

  /* ---------- Suscripción (newsletter nativo de Tiendanube) ---------- */
  BS.validEmail = function (m) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(m || '').trim()); };
  /* Tiendanube exige reCAPTCHA v3 en el newsletter (window.recaptchaEnabled): sin el token
     el alta no se guarda, aunque la respuesta sea igual. Se pide el token como el formulario nativo. */
  BS.recaptchaToken = function () {
    var k = window.recaptchaV3 && window.recaptchaV3.siteKey;
    if (!window.recaptchaEnabled || !k) return Promise.resolve('');
    function exec() {
      return new Promise(function (res) { grecaptcha.ready(function () { grecaptcha.execute(k, { action: 'createContact' }).then(res, function () { res(''); }); }); });
    }
    if (window.grecaptcha && grecaptcha.execute) return exec();
    return new Promise(function (res) {
      var s = document.createElement('script');
      s.src = 'https://www.google.com/recaptcha/api.js?render=' + encodeURIComponent(k);
      s.onload = function () { exec().then(res); };
      s.onerror = function () { res(''); };
      document.head.appendChild(s);
    });
  };
  BS.subscribe = function (email, origen) {
    email = String(email || '').trim();
    if (!BS.validEmail(email)) return Promise.resolve({ ok: false, error: 'email' });
    var fd = new FormData();
    fd.append('email', email);
    fd.append('name', 'Suscriptor web');
    fd.append('message', 'Alta desde ' + (origen || 'web'));
    fd.append('type', 'newsletter');
    fd.append('contact', 'Suscribirme');
    fd.append('winnie-pooh', '');
    return BS.recaptchaToken().then(function (tok) {
      if (window.recaptchaEnabled && !tok) return { ok: false, error: 'captcha' };
      if (tok) { fd.append('g-recaptcha-response', tok); fd.append('action', 'createContact'); }
      return fetch(location.pathname, { method: 'POST', body: fd, credentials: 'same-origin' })
        .then(function (r) { return { ok: r.ok }; });
    }).catch(function () { return { ok: false, error: 'red' }; }).then(function (res) {
      /* Lead solo cuando el alta salió bien */
      if (res.ok) BS.track('generate_lead', { origen: origen || '' });
      return res;
    });
  };

  /* ---------- Medición: un solo punto para GA4/Google Ads, Meta y Clarity ---------- */
  var META = {
    quiz_start: 'ChequeoInicio', quiz_complete: 'ChequeoCompleto', generate_lead: 'Lead',
    sticky_add_to_cart: 'ClicBotonFlotante', contact: 'Contact'
  };
  BS.track = function (name, params) {
    params = params || {};
    try { if (window.gtag) gtag('event', name, params); } catch (e) {}
    try {
      if (window.fbq && META[name]) {
        var safe = {}; /* nunca respuestas ni resultados de chequeos a Meta */
        if (params.origen) safe.content_name = params.origen;
        if (META[name] === 'Lead') {
          /* Lead: solo el origen (chequeo_<id> o newsletter), nunca resultado, índice ni producto.
             Un solo Lead por visita: marca en sessionStorage, sin el mail. */
          var o = String(params.origen || '');
          safe = { content_name: /^pie\b/.test(o) || !o ? 'newsletter' : 'chequeo_' + o };
          var ya = false;
          try { ya = sessionStorage.getItem('bs_lead_visita') === '1'; } catch (e) {}
          if (!ya) {
            /* event_id propio, único y al azar (nada derivado del mail), para poder unirlo con una copia por servidor */
            var eid = 'bslead_';
            try { var rb = new Uint8Array(12); crypto.getRandomValues(rb); for (var bi = 0; bi < rb.length; bi++) eid += ('0' + rb[bi].toString(16)).slice(-2); }
            catch (e) { eid += Date.now().toString(36) + Math.random().toString(36).slice(2, 12); }
            BS.leadEventId = eid;
            try { sessionStorage.setItem('bs_lead_eid', eid); } catch (e) {}
            fbq('track', 'Lead', safe, { eventID: eid });
            try { sessionStorage.setItem('bs_lead_visita', '1'); } catch (e) {}
          }
        } else if (META[name] === 'Contact') fbq('track', META[name], safe);
        else fbq('trackCustom', META[name], safe);
      }
    } catch (e) {}
    try { if (window.clarity) clarity('event', name); } catch (e) {}
    if (BS.debug && window.console) console.log('[BríoSoma] evento', name, params);
  };

  /* ---------- Clarity (proyecto usrlj50me7) ---------- */
  BS.clarity = function () {
    if (window.clarity || /[?&]sinclarity=1/.test(location.search)) return;
    (function (c, l, a, r, i, t, y) {
      c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
      t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i;
      y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
    })(window, document, 'clarity', 'script', 'usrlj50me7');
  };

  /* Agrega a la lógica de cada página lo que en el diseño era simulado */
  BS.SCI_SWITCH = 12; /* segundo en que el despiece pasa de FOCUS a NOCTIS */
  BS.sciVideo = function () {
    var r = document.getElementById('bs-root');
    return r && r.querySelector('video[aria-label^="Las cápsulas de FOCUS y NOCTIS"]');
  };
  BS.sciSync = function () {
    setTimeout(function () {
      var vid = BS.sciVideo();
      if (!vid || vid.__bsSci) return;
      vid.__bsSci = true;
      vid.addEventListener('timeupdate', function () {
        var inst = BS.__sciInst; if (!inst) return;
        var want = vid.currentTime < BS.SCI_SWITCH ? 'focus' : 'noctis';
        if (inst.state.sci !== want) inst.setState({ sci: want });
      });
    }, 0);
  };

  BS.enhance = function (page, inst, v) {
    var isProto = /Protocolo/.test(page);
    var key = /Main/.test(page) ? 'focus' : /NOCTIS/.test(page) ? 'noctis' : isProto ? 'proto' : null;
    var n = BS.cartCount();
    v.cartCount = n; v.hasCart = n > 0;
    v.openCart = function () { BS.openCart(); };
    v.waHref = 'https://wa.me/' + WA;
    if (key && v.plans) {
      var qtyOf = { p1: 1, p2: 2, p3: 3 };
      v.plans.forEach(function (p) {
        var q = qtyOf[p.id]; if (!q) return;
        var pr = BS.planPrice(key, q);
        p.perDay = BS.fmt(pr.perDay);
        p.total = BS.fmt(pr.total) + (BS.OFF[q] ? ' · ' + BS.OFF[q] + '% off' : '');
      });
      if (v.selPlan) {
        var sq = qtyOf[inst.state.plan] || 3;
        v.selPlan.perDay = BS.fmt(BS.planPrice(key, sq).perDay);
      }
      var plan = inst.state.plan || 'p3';
      v.buy = function () { BS.add(key, qtyOf[plan] || 1, 'plan'); };
      v.buySticky = function () { BS.track('sticky_add_to_cart', { item: key }); BS.add(key, qtyOf[plan] || 1, 'barra'); };
    }
    v.addFocus = function () { BS.add('focus', 1, 'cruzado'); };
    v.addNoctis = function () { BS.add('noctis', 1, 'cruzado'); };
    v.addProto = function () { BS.add('proto', 1, 'cruzado'); };
    if (v.products && v.products.forEach) {
      v.products.forEach(function (p) {
        if (!BS.IDS[p.id]) return;
        p.href = BS.IDS[p.id].url;
        p.perDay = BS.fmt(BS.planPrice(p.id, 3).perDay);
        var id = p.id;
        p.add = function () { BS.add(id, 3, 'home'); inst.setState({ added: Object.assign({}, inst.state.added, (function () { var o = {}; o[id] = true; return o; })()) }); };
      });
    }
    /* Home: las pestañas FOCUS/NOCTIS de "Lo que hay dentro de cada cápsula" siguen al video del despiece
       (FOCUS hasta ~12 s, NOCTIS después); tocar una pestaña lleva el video a esa parte */
    if (v.sciTabs && v.sciTabs.forEach) {
      BS.__sciInst = inst;
      v.sciTabs.forEach(function (t, i) {
        var id = i === 0 ? 'focus' : 'noctis';
        t.pick = function () {
          var vid = BS.sciVideo();
          if (vid) { try { vid.currentTime = id === 'focus' ? 5 : 17; vid.play(); } catch (e) {} }
          inst.setState({ sci: id });
        };
      });
      BS.sciSync();
    }
    /* Chequeos: el mail se manda de verdad */
    if (typeof v.send === 'function' && !v.__bsSend) {
      var orig = v.send;
      v.send = function (e) {
        /* Sin la casilla de consentimiento no se suscribe a nadie (Ley 25.326): el chequeo muestra el aviso */
        if (typeof v.consentOk === 'function' && !v.consentOk()) { orig(); return; }
        var root = (e && e.target && e.target.closest('div')) || document;
        var inp = root.querySelector('input[type=email]') || document.querySelector('#bs-root input[type=email]');
        var mail = inp ? inp.value : '';
        if (!BS.validEmail(mail)) { if (inp) { inp.focus(); inp.style.outline = '3px solid #A86344'; inp.setAttribute('aria-invalid', 'true'); } return; }
        BS.subscribe(mail, page.replace('.dc.html', '')).then(function () { orig(); });
      };
    }
    if (typeof v.start === 'function' && !v.__bsStart) {
      var st = v.start;
      v.start = function () { BS.track('quiz_start', { origen: page.replace('.dc.html', '') }); st(); };
    }
    if (v.isResult && !inst.__bsDone) { inst.__bsDone = true; BS.track('quiz_complete', { origen: page.replace('.dc.html', '') }); }
    if (!v.isResult) inst.__bsDone = false;
    v.subscribe = function (e) {
      var box = e && e.target && e.target.parentElement;
      var inp = box && box.querySelector('input[type=email]');
      var mail = inp ? inp.value : '';
      if (!BS.validEmail(mail)) { if (inp) { inp.focus(); inp.style.outline = '3px solid #A86344'; } return; }
      BS.subscribe(mail, 'pie ' + page.replace('.dc.html', '')).then(function (res) {
        if (res && res.ok) { BS.subOk = true; BS.marcarSuscripto(); }
        else if (inp) { inp.style.outline = '3px solid #A86344'; inp.setAttribute('aria-invalid', 'true'); }
      });
    };
    return v;
  };

  BS.refresh = function () {
    var r = document.getElementById('bs-root');
    if (r && r.__bsInst && r.__bsInst.__render) r.__bsInst.__render();
  };

  /* ---------- Qué página mostrar ---------- */
  BS.route = function () {
    var t = (window.LS && LS.template) || '';
    var path = location.pathname.replace(/\/+$/, '/') || '/';
    var pc = window.innerWidth >= 900;
    var CHQ = { '/chequeo-descanso/': 'Chequeo', '/chequeo-energia/': 'Energia', '/chequeo-ritmo/': 'Ritmo', '/chequeo-movimiento/': 'Movimiento', '/chequeo-alimentacion/': 'Alimentacion', '/chequeo-estres/': 'Estres', '/chequeo-vinculos/': 'Vinculos', '/chequeo-alcohol-tabaco/': 'AlcoholTabaco', '/mis-chequeos/': 'MisChequeos', '/politica-de-devolucion/': 'Devoluciones', '/nuestra-filosofia/': 'Nosotros', '/compra-mayorista/': 'Mayorista', '/terminos-y-condiciones/': 'Terminos', '/politica-de-privacidad/': 'Privacidad' };
    if (CHQ[path]) return { page: CHQ[path] + '.dc.html', frame: pc };
    if (t === 'home' || path === '/') return { page: pc ? 'HomePC.dc.html' : 'Home.dc.html' };
    if (t === 'product' && window.LS && LS.product) {
      var k = keyOfProduct(LS.product.id);
      if (k === 'focus') return { page: pc ? 'MainPC.dc.html' : 'Main.dc.html', product: true };
      if (k === 'noctis') return { page: 'NOCTIS.dc.html', product: true, wide: pc };
      if (k === 'proto') return { page: 'Protocolo.dc.html', product: true, wide: pc };
    }
    if (/\/blog\/posts\/cansado-sin-dormir-teanina-melisa/.test(path)) return { page: 'Nota.dc.html', frame: pc };
    if (t === 'blog' || path === '/blog/') return { page: 'Ciencia.dc.html', frame: pc };
    // Cualquier otra página (notas del blog, contacto, preguntas frecuentes, 404...): encabezado y pie nuevos alrededor del contenido nativo.
    if (t !== 'product') return { page: 'Generico.dc.html', frame: pc, generic: true };
    return null;
  };

  BS.start = function () {
    if (BS.started) return;
    var r = BS.route();
    var host = document.getElementById('bs-root');
    if (!r || !host || !BS.pages[r.page]) { document.documentElement.classList.add('bs-native'); return; }
    BS.started = true;
    document.documentElement.classList.add('bs-custom');
    if (r.product) document.documentElement.classList.add('bs-product');
    if (r.frame) host.classList.add('bs-frame');
    if (r.wide) host.classList.add('bs-wide');
    host.setAttribute('data-page', r.page);
    BS.current = r.page;
    BS.mount(host, r.page);
    if (r.generic) BS.adoptNative(host);
    var wasPC = window.innerWidth >= 900;
    window.addEventListener('resize', function () {
      var isPC = window.innerWidth >= 900;
      if (isPC !== wasPC) { wasPC = isPC; location.reload(); }
    });
  };

  // Páginas sin diseño propio: se mueve el contenido de Tiendanube dentro del marco nuevo (entre encabezado y pie).
  BS.adoptNative = function (host) {
    document.documentElement.classList.add('bs-generic');
    var slot = host.querySelector('#bs-native-slot'), main = document.getElementById('MainContent');
    if (!slot || !main) return;
    slot.__bsKept = true;
    [].slice.call(main.children).forEach(function (n) {
      if (n.id === 'ns-section-bs' || n.contains(host) || n.tagName === 'SCRIPT' || n.tagName === 'STYLE') return;
      slot.appendChild(n);
    });
  };

  BS.decorateHeader = function (el) {
    var hd = el.querySelector('header'); if (!hd) return;
    var brand = hd.querySelector('a[href="/"]');
    if (brand && !brand.querySelector('.bs-logo')) {
      var lg = document.createElement('span'); lg.className = 'bs-logo'; lg.setAttribute('aria-hidden', 'true');
      brand.insertBefore(lg, brand.firstChild); brand.classList.add('bs-brand');
    }
    var host = document.getElementById('bs-root');
    if (host && host.classList.contains('bs-wide') && !hd.querySelector('nav')) {
      var path = location.pathname, items = [
        ['/productos/briosoma-focus-suplemento-concentracion/', 'FOCUS'],
        ['/productos/briosoma-noctis/', 'NOCTIS'],
        ['/productos/protocolo-circadiano/', 'Protocolo Circadiano'],
        ['/#autochequeo', 'Autochequeos'], ['/blog/', 'La ciencia']];
      var nav = document.createElement('nav'); nav.className = 'bs-nav';
      nav.setAttribute('style', 'display:flex;gap:32px;font-size:16px;font-weight:500');
      items.forEach(function (it) {
        var a = document.createElement('a'); a.href = it[0]; a.textContent = it[1];
        a.setAttribute('style', 'text-decoration:none;color:#17382C' + (it[0] !== '/' && path.indexOf(it[0]) === 0 ? ';border-bottom:2px solid #17382C' : ''));
        nav.appendChild(a);
      });
      if (brand && brand.nextSibling) hd.insertBefore(nav, brand.nextSibling); else hd.appendChild(nav);
    }
    // Celular: botón de menú a la izquierda, logo centrado; el panel vive fuera de #bs-root.
    if (host && window.innerWidth < 900 && !hd.querySelector('.bs-burger')) {
      var bt = document.createElement('button');
      bt.type = 'button'; bt.className = 'bs-burger'; bt.setAttribute('aria-label', 'Abrir menú'); bt.setAttribute('aria-expanded', 'false');
      bt.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"></path></svg>';
      hd.insertBefore(bt, hd.firstChild); hd.classList.add('bs-hd-m');
    }
  };
  /* ---------- La ciencia: notas nuevas del blog aparecen solas ----------
     Toma las notas que Tiendanube lista en /blog/ y que no están en la lista armada.
     Imagen: la de la nota con texto alternativo que diga "ciencia" (si existe), si no la portada.
     Minutos: se cuentan las palabras de la nota. Categoría: por palabras clave. */
  BS._bx = BS._bx || {};
  BS.blogCat = function (s) {
    s = (s || '').toLowerCase();
    if (/sue[nñ]o|dorm|descans|noche|insomn|melaton/.test(s)) return 'Descanso';
    if (/ritmo|circadian|horario|\bluz\b|estr[eé]s|estacion|primavera|verano|invierno|ciclo/.test(s)) return 'Ritmo';
    if (/magnesio|ginseng|ginkgo|centella|melena de le|tript[oó]fano|teanina|melisa|zinc|vitamina|ingrediente|sinergia/.test(s)) return 'Ingredientes';
    return 'Energía y foco';
  };
  BS.blogExtra = function (base, redraw) {
    var known = {};
    base.forEach(function (p) { known[(p.href || '').replace(/\/+$/, '')] = 1; });
    known['/blog/posts/cansado-sin-dormir-teanina-melisa-2195f7fe036b'] = 1;
    if (document.readyState === 'loading' && !BS._bxWait) {
      BS._bxWait = 1; document.addEventListener('DOMContentLoaded', function () { redraw(); });
    }
    var extra = [];
    [].forEach.call(document.querySelectorAll('.post-item'), function (el) {
      if (el.closest('#bs-root')) return;
      var a = el.querySelector('a[href*="/blog/posts/"]'); if (!a) return;
      var h = a.getAttribute('href').split('?')[0].replace(/\/+$/, '');
      if (known[h]) return; known[h] = 1;
      var t = ((el.querySelector('.post-item-title') || a).textContent || '').trim();
      var sum = ((el.querySelector('.post-item-summary') || {}).textContent || '');
      var im = el.querySelector('img'), src = '';
      if (im) {
        var ss = im.getAttribute('data-srcset') || im.getAttribute('srcset') || '';
        if (ss) {
          var parts = ss.split(',').map(function (x) { return x.trim().split(/\s+/); });
          var pick = parts.filter(function (p) { return p[1] === '640w'; })[0] || parts[parts.length - 1];
          src = pick[0];
        } else src = im.getAttribute('data-src') || im.getAttribute('src') || '';
      }
      var info = BS._bx[h];
      if (!info) {
        info = BS._bx[h] = { m: 0, img: '' };
        fetch(h + '/' + location.search, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (html) {
          var d = new DOMParser().parseFromString(html, 'text/html');
          var body = d.querySelector('.post-content');
          if (!body) return;
          var words = (body.textContent || '').split(/\s+/).filter(Boolean).length;
          info.m = Math.max(2, Math.round(words / 200));
          var mark = [].filter.call(body.querySelectorAll('img'), function (i) { return /ciencia/i.test((i.getAttribute('alt') || '') + ' ' + (i.getAttribute('title') || '')); })[0];
          if (mark) info.img = mark.getAttribute('src') || mark.getAttribute('data-src') || '';
          redraw();
        }).catch(function () {});
      }
      extra.push({ cat: BS.blogCat(t + ' ' + sum), t: t, m: info.m || 6, img: info.img || src, href: h + '/' });
    });
    return extra.concat(base);
  };
  /* En la nota, la ilustración de La ciencia no se muestra (ya está la portada) */
  (function () {
    var st = document.createElement('style');
    st.textContent = '.post-content img[alt*="ciencia" i],.post-content img[title*="ciencia" i]{display:none!important}';
    (document.head || document.documentElement).appendChild(st);
  })();
  BS.MENU = [['/', 'Inicio'], ['/productos/briosoma-focus-suplemento-concentracion/', 'FOCUS'], ['/productos/briosoma-noctis/', 'NOCTIS'],
    ['/productos/protocolo-circadiano/', 'Protocolo Circadiano'], ['/#autochequeo', 'Autochequeos'], ['/blog/', 'La ciencia'], ['/nuestra-filosofia/', 'Quiénes somos'], ['/politica-de-devolucion/', 'Cambios y devoluciones']];
  BS.closeMenu = function () {
    var p = document.getElementById('bs-menu'); if (p) p.remove();
    document.documentElement.style.overflow = '';
    var b = document.querySelector('#bs-root .bs-burger'); if (b) b.setAttribute('aria-expanded', 'false');
  };
  document.addEventListener('click', function (e) {
    var bt = e.target && e.target.closest && e.target.closest('#bs-root .bs-burger');
    if (!bt) return;
    e.preventDefault();
    if (document.getElementById('bs-menu')) { BS.closeMenu(); return; }
    var hd = bt.closest('header'), top = hd ? Math.max(0, hd.getBoundingClientRect().bottom) : 0;
    var p = document.createElement('div'); p.id = 'bs-menu';
    p.style.cssText = 'position:fixed;left:0;right:0;bottom:0;top:' + top + 'px;z-index:2147482000;background:rgba(23,56,44,.35)';
    var nav = document.createElement('nav'); nav.setAttribute('aria-label', 'Menú principal');
    nav.style.cssText = 'background:#FFFFFF;padding:8px 16px 20px;display:flex;flex-direction:column;border-bottom:1px solid #E6E4CF;box-shadow:0 12px 24px rgba(23,56,44,.12);font-family:Montserrat,Arial,sans-serif';
    var path = location.pathname;
    BS.MENU.forEach(function (it) {
      var a = document.createElement('a'); a.href = it[0]; a.textContent = it[1];
      var on = it[0] === '/' ? (path === '/' && !location.hash) : (it[0].charAt(1) !== '#' && path.indexOf(it[0]) === 0);
      a.style.cssText = 'display:block;padding:14px 4px;font-size:17px;font-weight:' + (on ? '700' : '500') + ';color:#17382C;text-decoration:none;border-bottom:1px solid #EFEEDD';
      a.addEventListener('click', function () { BS.closeMenu(); });
      nav.appendChild(a);
    });
    p.appendChild(nav);
    p.addEventListener('click', function (ev) { if (ev.target === p) BS.closeMenu(); });
    document.body.appendChild(p); document.documentElement.style.overflow = 'hidden';
    bt.setAttribute('aria-expanded', 'true');
  }, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') BS.closeMenu(); });

  // PC ancho (NOCTIS/Protocolo): sin miniaturas; "Es para vos si..." debajo de la foto principal.
  // Columnas tipo mosaico con filas de 4px, calculadas en una hoja de estilo aparte (no tocamos el DOM del tablero).
  BS.wideHero = function () {
    var host = document.getElementById('bs-root');
    if (!host || !host.classList.contains('bs-wide') || window.innerWidth < 900) return;
    var pg = host.querySelector('.bs-page'); if (!pg) return;
    var k = pg.children, g = k[1], s3 = k[2], s4 = k[3], s5 = k[4];
    if (!g || !s3 || !s4 || !s5 || !/Es para vos/.test(s5.textContent || '')) return;
    var U = 4, h = function (e) { return Math.ceil(e.getBoundingClientRect().height / U); };
    var a = h(g), b = h(s5) + 4, c = h(s3), d = h(s4), K = Math.max(a + b, c + d);
    var P = '#bs-root.bs-wide>.bs-page>section:nth-child(';
    var css = '@media(min-width:900px){#bs-root.bs-wide>.bs-page{grid-template-rows:auto repeat(' + K + ',' + U + 'px)!important}' +
      P + '2){grid-row:2/span ' + a + '!important;align-self:start}' +
      P + '5){grid-column:1!important;grid-row:' + (2 + a) + '/span ' + b + '!important;align-self:start;margin-top:16px!important}' +
      P + '3){grid-row:2/span ' + c + '!important;align-self:start}' +
      P + '4){grid-row:' + (2 + c) + '/span ' + d + '!important;align-self:start}}';
    var st = document.getElementById('bs-wide-hero');
    if (!st) { st = document.createElement('style'); st.id = 'bs-wide-hero'; document.head.appendChild(st); }
    if (st.textContent !== css) st.textContent = css;
  };
  (function () {
    var t = null, run = function () { clearTimeout(t); t = setTimeout(function () { try { BS.wideHero(); } catch (e) {} }, 60); };
    window.addEventListener('load', run); window.addEventListener('resize', run);
    setTimeout(run, 800); setTimeout(run, 2500);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(run);
    BS.__wideHeroRun = run;
  })();

  // "Escribí la tuya en el chat": abre el globo del asistente vacío para que la persona escriba (si no cargó, va a WhatsApp).
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest && e.target.closest('a[data-bs-chat]');
    if (!a || !window.BSChat || typeof window.BSChat.abrir !== 'function') return;
    e.preventDefault(); e.stopPropagation();
    try { window.BSChat.abrir(); } catch (x) { window.open(a.href, '_blank'); }
  }, true);
  // Preguntas predeterminadas: abren el asistente de la web (window.BSChat) si cargó; si no, siguen yendo a WhatsApp.
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest && e.target.closest('a[href*="wa.me/"][href*="text="]');
    if (!a || !window.BSChat || typeof window.BSChat.abrir !== 'function') return;
    var txt = '';
    try { txt = decodeURIComponent((a.getAttribute('href').split('text=')[1] || '').replace(/\+/g, ' ')); } catch (x) { return; }
    var m = txt.match(/^Hola, tengo una pregunta(?: sobre (.+?))?: (.+)$/);
    if (!m) return;
    e.preventDefault(); e.stopPropagation();
    try { window.BSChat.abrir(m[1] ? m[1] + ': ' + m[2] : m[2]); } catch (x) { window.open(a.href, '_blank'); }
  }, true);

  // Certificados RNPA: al tocarlos se abren grandes para leerlos (visor fuera de #bs-root, se cierra tocando o con Esc).
  document.addEventListener('click', function (e) {
    var img = e.target && e.target.closest && e.target.closest('#bs-root img[alt^="Certificado RNPA"]');
    if (!img) return;
    e.preventDefault(); e.stopPropagation();
    var ov = document.createElement('div');
    ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', img.alt.replace(/\. Tocá para ampliar$/, ''));
    ov.style.cssText = 'position:fixed;inset:0;z-index:2147483000;background:rgba(18,32,26,.92);overflow:auto;-webkit-overflow-scrolling:touch;padding:56px 12px 24px;box-sizing:border-box;cursor:zoom-out';
    var big = document.createElement('img');
    big.src = img.currentSrc || img.src; big.alt = img.alt;
    big.style.cssText = 'display:block;width:100%;max-width:900px;height:auto;margin:0 auto;border-radius:8px;background:#fff';
    var x = document.createElement('button');
    x.type = 'button'; x.textContent = '✕'; x.setAttribute('aria-label', 'Cerrar');
    x.style.cssText = 'position:fixed;top:12px;right:12px;width:44px;height:44px;border-radius:22px;border:0;background:#F8F7DE;color:#17382C;font-size:20px;cursor:pointer';
    ov.appendChild(big); ov.appendChild(x); document.body.appendChild(ov);
    var prev = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden';
    function close() { ov.remove(); document.documentElement.style.overflow = prev; document.removeEventListener('keydown', key); }
    function key(k) { if (k.key === 'Escape') close(); }
    ov.addEventListener('click', function (ev) { if (ev.target !== big) close(); }); document.addEventListener('keydown', key); x.focus();
  }, true);

  /* Anclas (#autochequeo, etc.): que el título no quede tapado por el encabezado fijo */
  BS.setScrollPad = function () {
    try {
      var hd = document.querySelector('#bs-root header'); if (!hd) return;
      var b = hd.getBoundingClientRect().bottom, top = Math.max(0, hd.getBoundingClientRect().top);
      var cs = getComputedStyle(hd), stuck = cs.position === 'sticky' || cs.position === 'fixed';
      var h = stuck ? Math.max(b, hd.offsetHeight + top) : 0;
      document.documentElement.style.scrollPaddingTop = Math.round(h + 16) + 'px';
    } catch (e) {}
  };
  window.addEventListener('resize', function () { BS.setScrollPad(); });
  /* El dibujo de la página repone el formulario: el aviso se vuelve a poner después de cada dibujo */
  BS.marcarSuscripto = function () {
    if (!BS.subOk) return;
    var ins = document.querySelectorAll('#bs-root input[type=email]');
    for (var i = 0; i < ins.length; i++) {
      var box = ins[i].parentElement, a = box && box.querySelector('a[href="#"]');
      if (a && /Quiero recibirlo/.test(a.textContent)) {
        ins[i].style.display = 'none'; a.style.display = 'none';
        if (!box.querySelector('.bs-sub-ok')) { var p = document.createElement('p'); p.className = 'bs-sub-ok'; p.style.cssText = 'margin:0;font-weight:600'; p.textContent = '¡Listo! Ya estás en la lista.'; box.appendChild(p); }
      }
    }
  };
  BS.afterRender = function (el) {
    try { BS.marcarSuscripto(); } catch (e) {}
    try { BS.setScrollPad(); } catch (e) {}
    try { if (!BS.__hashDone && location.hash.length > 1) { var ht = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (ht && el.contains(ht)) { BS.__hashDone = true; setTimeout(function () { ht.scrollIntoView(); }, 300); } } } catch (e) {}
    try { BS.decorateHeader(el); } catch (e) {}
    /* Videos: cada uno baja recién cuando está por llegar a la pantalla (data-bssrc → src), y los autoplay arrancan muteados */
    try { el.querySelectorAll('video').forEach(function (v) {
      if (v.dataset.bsplay) return; v.dataset.bsplay = '1';
      var auto = v.hasAttribute('autoplay');
      if (auto) { v.muted = true; v.defaultMuted = true; v.playsInline = true; v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); }
      var load = function () { var po = v.getAttribute('data-bsposter'); if (po && v.getAttribute('poster') !== po) v.setAttribute('poster', po); var s = v.getAttribute('data-bssrc'); if (s && v.getAttribute('src') !== s) { v.setAttribute('src', s); } };
      var go = function () { if (!auto) return; var p = v.play(); if (p && p.catch) p.catch(function () {}); };
      try { var bb = v.getBoundingClientRect(); if (bb.bottom > 0 && bb.top < innerHeight) load(); } catch (e) {}
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (es, ob) { es.forEach(function (e) { if (e.isIntersecting) { load(); ob.disconnect(); } }); }, { rootMargin: '250px 0px' }).observe(v);
        if (auto) new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) go(); }); }, { threshold: 0.1 }).observe(v);
      } else { load(); go(); }
    }); } catch (e) {}
    try { BS.__wideHeroRun && BS.__wideHeroRun(); } catch (e) {}
    if (window.BSResenas && BSResenas.init) BSResenas.init(el);
  };
})();

/*!
 * BríoSoma · Reseñas (widget propio con los datos públicos de Revie)
 * Uso en cualquier página de Tiendanube (tema, página propia, chequeo):
 *   <div data-bs-rv="carrusel"></div>                       → reseñas de toda la tienda
 *   <div data-bs-rv="carrusel" data-producto="337833430"></div> → solo de un producto
 *   <span data-bs-rv="estrellas" data-producto="291991043"></span> → "★★★★★ 4,7 · 31 reseñas"
 *   <script src="briosoma-resenas.js" defer></script>
 * Si Revie no responde, el bloque se oculta solo (no deja huecos ni errores).
 * Sin popups: todo es contenido en línea.
 */
(function () {
  var STORE = '6489242';
  var BASE = 'https://briosoma-whatsapp.ceo-aa3.workers.dev/resenas/' + STORE;
  var cache = {};

  function get(url) {
    if (!cache[url]) {
      cache[url] = fetch(url, { cache: 'no-store' }).then(function (r) {
        if (!r.ok) throw new Error(r.status);
        return r.text();
      }).then(JSON.parse);
    }
    return cache[url];
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  // Nombre + inicial. Si el nombre es un email, solo la inicial.
  function nombre(c) {
    c = c || {};
    var f = String(c.firstName || '').trim(), l = String(c.lastName || '').trim();
    if (f.indexOf('@') >= 0 || /\d{3,}/.test(f)) f = f.charAt(0).toUpperCase() + '.';
    f = f.split(/\s+/)[0];
    f = f.charAt(0).toUpperCase() + f.slice(1).toLowerCase();
    return (f + ' ' + (l ? l.charAt(0).toUpperCase() + '.' : '')).trim() || 'Cliente';
  }

  function foto(r) {
    var i = (r.images || [])[0];
    if (!i) return null;
    if (typeof i === 'string') return i;
    for (var k in i) if (typeof i[k] === 'string' && /^https?:/.test(i[k])) return i[k];
    return null;
  }

  function video(r) {
    var v = (r.videos || [])[0];
    if (!v) return null;
    var u = typeof v === 'string' ? v : v.src;
    return /^https:/.test(u || '') ? u : null;
  }

  function linea(p) {
    return /noctis/i.test(p) ? 'NOCTIS' : /protocolo/i.test(p) ? 'Protocolo' : 'FOCUS';
  }

  // Normaliza al formato corto {n,s,c,d,p,img}
  function normalizar(list) {
    return (list || []).map(function (r) {
      if (r.n) return r;
      return { n: nombre(r.customer), s: r.stars, c: String(r.comment || '').trim(),
        d: String(r.createdAt || '').slice(0, 10), p: linea((r.product || {}).name), img: foto(r), vid: video(r) };
    });
  }

  function estrellas(v, size) {
    var pct = Math.max(0, Math.min(100, (v / 5) * 100));
    return '<span class="bsr-stars" style="font-size:' + (size || 16) + 'px" aria-label="' + v.toFixed(1) + ' de 5">' +
      '<span class="bsr-stars-bg">★★★★★</span><span class="bsr-stars-fg" style="width:' + pct + '%">★★★★★</span></span>';
  }

  function num(v) { return v.toFixed(1).replace('.', ','); }

  function fecha(d) {
    var m = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
    var p = String(d).split('-');
    return p.length < 2 ? '' : m[+p[1] - 1] + ' ' + p[0];
  }

  function tarjeta(r, conProducto) {
    return '<article class="bsr-card">' +
      (r.vid ? '<video class="bsr-vid" src="' + esc(r.vid) + '#t=0.1" preload="metadata" playsinline controls' +
        (r.img ? ' poster="' + esc(r.img) + '"' : '') + ' aria-label="Video de ' + esc(r.n) + '"></video>' :
      r.img ? '<img class="bsr-img" src="' + esc(r.img) + '" alt="Foto de ' + esc(r.n) + '" loading="lazy">' : '') +
      '<div class="bsr-body">' + estrellas(r.s, 14) +
      (r.c ? '<p class="bsr-text">' + esc(r.c) + '</p>' : '') +
      '<p class="bsr-meta"><strong>' + esc(r.n) + '</strong> · Compra verificada' +
      (conProducto ? ' · ' + esc(r.p) : '') + ' · ' + fecha(r.d) + '</p></div></article>';
  }

  function htmlEstrellas(prom, total) {
    return estrellas(prom, 15) + ' <span class="bsr-inline">' + num(prom) + ' · <a href="#' + ((document.querySelector('[id^=resenas]') || {}).id || 'resenas') + '">' + total + ' reseñas</a></span>';
  }

  function htmlCarrusel(prom, total, lista, opts) {
    opts = opts || {};
    var conTexto = lista.filter(function (r) { return r.c || r.vid; });
    conTexto.sort(function (a, b) { return (b.vid ? 2 : b.img ? 1 : 0) - (a.vid ? 2 : a.img ? 1 : 0) || (b.d > a.d ? 1 : -1); });
    conTexto = conTexto.slice(0, opts.max || 12);
    return '<div class="bsr-head">' +
      '<div><p class="bsr-score">' + num(prom) + '</p></div>' +
      '<div>' + estrellas(prom, 18) + '<p class="bsr-count">' + total + ' reseñas de compradores, pedidas por WhatsApp después de cada envío</p></div></div>' +
      '<div class="bsr-track" tabindex="0">' + conTexto.map(function (r) { return tarjeta(r, !opts.producto); }).join('') + '</div>';
  }

  var CSS = '' +
    '[data-bs-rv]{font-family:Montserrat,Arial,sans-serif;color:#36454F}' +
    '.bsr-stars{position:relative;display:inline-block;line-height:1;letter-spacing:2px;vertical-align:middle}' +
    '.bsr-stars-bg{color:#D8E0DA}.bsr-stars-fg{position:absolute;left:0;top:0;overflow:hidden;white-space:nowrap;color:#C8963E}' +
    '.bsr-inline{font-size:14px;vertical-align:middle}.bsr-inline a{color:#17382C}' +
    '.bsr-head{display:flex;align-items:center;gap:14px;margin:0 0 14px}' +
    '.bsr-score{margin:0;font-family:Lora,Georgia,serif;font-size:44px;font-weight:600;color:#17382C;line-height:1}' +
    '.bsr-count{margin:4px 0 0;font-size:13px;line-height:1.4}' +
    '.bsr-track{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x proximity;padding:2px 2px 12px;-webkit-overflow-scrolling:touch}' +
    '.bsr-card{flex:0 0 78%;max-width:300px;scroll-snap-align:start;background:#FAF7F0;border:1px solid #E4E9E2;border-radius:14px;overflow:hidden;display:flex;flex-direction:column}' +
    '.bsr-img{width:100%;height:170px;object-fit:cover;display:block}' +
    '.bsr-vid{width:100%;height:340px;object-fit:cover;display:block;background:#17382C}' +
    '.bsr-body{padding:14px 16px;display:flex;flex-direction:column;gap:8px}' +
    '.bsr-text{margin:0;font-size:15px;line-height:1.5;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden}' +
    '.bsr-meta{margin:auto 0 0;font-size:12px;color:#5B6B63}.bsr-meta strong{color:#17382C}' +
    // El tema pisa tamaños de imagen y márgenes: blindamos lo esencial
    '[data-bs-rv] .bsr-card img.bsr-img{height:170px!important;max-height:170px!important;width:100%!important;object-fit:cover!important}' +
    '[data-bs-rv] .bsr-card video.bsr-vid{height:340px!important;max-height:340px!important;width:100%!important;object-fit:cover!important}' +
    '[data-bs-rv] p{margin-top:0}' +
    // En tarjetas flex la estrella se estiraba a todo el ancho y el % parcial no se veía (3★ salía como 5★)
    '[data-bs-rv] .bsr-stars{align-self:flex-start!important;width:max-content!important}' +
    '@media(min-width:900px){.bsr-card{flex-basis:calc(33.333% - 8px);max-width:none}}';

  function css() {
    if (document.getElementById('bsr-css')) return;
    var s = document.createElement('style'); s.id = 'bsr-css'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  function montar(el) {
    if (el.getAttribute('data-bsr-done')) return;
    el.setAttribute('data-bsr-done', '1');
    var modo = el.getAttribute('data-bs-rv'), pid = el.getAttribute('data-producto');
    var url = pid ? BASE + '-' + pid + '.txt' : BASE + '.txt';
    var datos = window.BS_RESENAS_DATA ? Promise.resolve(window.BS_RESENAS_DATA(pid)) : get(url);
    datos.then(function (d) {
      if (!d || !d.reviewCount) throw new Error('sin datos');
      var prom = +d.reviewAverageValue, total = +d.reviewCount, lista = normalizar(d.products);
      el.innerHTML = modo === 'estrellas' ? htmlEstrellas(prom, total)
        : htmlCarrusel(prom, total, lista, { producto: !!pid, max: +el.getAttribute('data-max') || 12 });
      el.hidden = false;
    }).catch(function () { if (!el.children.length) el.hidden = true; });
  }

  function init(root) {
    css();
    var els = (root && root.querySelectorAll ? root : document).querySelectorAll('[data-bs-rv]');
    for (var i = 0; i < els.length; i++) montar(els[i]);
  }

  window.BSResenas = { init: init, render: { estrellas: htmlEstrellas, carrusel: htmlCarrusel }, CSS: CSS };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { init(); }); else init();
})();

BS.register("Chequeo.dc.html", { tpl: "<div class=\"bs-page bs-page-chequeo\" style=\"width: 100%; box-sizing: border-box; background: #FFFFFF; font-family: Montserrat, Arial, sans-serif; color: #36454F; font-size: 17px; line-height: 1.55\">\n\n<header style=\"display: flex; align-items: center; justify-content: space-between; padding: 14px 16px; border-bottom: 1px solid #E6E4CF\">\n<a href=\"/\" style=\"font-family: Lora, Georgia, serif; font-size: 22px; font-weight: 600; color: #17382C; text-decoration: none\">BríoSoma</a>\n<a href=\"/mis-chequeos/\" style=\"font-size: 14px; font-weight: 600; white-space: nowrap; color: #37644D\">Mis chequeos</a>\n</header>\n\n<sc-if value=\"{{ hasAviso }}\" hint-placeholder-val=\"{{ false }}\">\n<div role=\"status\" style=\"margin: 12px 16px 0; padding: 12px 14px; border-radius: 12px; background: #E4ECE6; color: #17382C; font-size: 15px; font-weight: 600\">{{ aviso }}</div>\n</sc-if>\n\n<sc-if value=\"{{ isIntro }}\" hint-placeholder-val=\"{{ true }}\">\n<section style=\"display: flex; flex-direction: column; gap: 14px; padding: 0 0 24px\">\n<div style=\"height: 260px; background: #1F3A2E\"><video src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/chequeo-dormitorio-loop-16x9.mp4\" poster=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/chequeo-dormitorio-poster.jpg\" autoplay muted loop playsinline aria-label=\"Dormitorio de noche, la luz baja de a poco\" style=\"width: 100%; height: 100%; object-fit: cover; display: block; background: #1F3A2E\"></video></div>\n<div style=\"padding: 8px 16px 0; display: flex; flex-direction: column; gap: 12px\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #37644D\">8 PREGUNTAS · 2 MINUTOS · 5 RESPUESTAS</p>\n<h1 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 30px; line-height: 1.2; color: #17382C\">¿Cómo está tu descanso?</h1>\n<p style=\"margin: 0\">Pensá en las últimas 3 semanas. Cada pregunta tiene 5 respuestas, de la mejor a la más difícil. Al final ves tu índice, los hábitos que más te pueden ayudar y, si ya lo hiciste antes, cómo cambió. No te pedimos ningún dato para empezar.</p>\n<sc-if value=\"{{ hasHist }}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"padding: 14px 16px; border-radius: 14px; background: #F8F7DE; display: flex; flex-direction: column; gap: 6px\">\n<p style=\"margin: 0\"><b>Hola de nuevo.</b> {{ backText }}</p>\n<p style=\"margin: 0; font-size: 13px\">{{ backSub }}</p>\n</div>\n</sc-if>\n<button type=\"button\" onClick=\"{{ start }}\" style=\"height: 56px; border-radius: 28px; border: none; background: #17382C; color: #FFFFFF; font-size: 18px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">{{ startLabel }}</button>\n<p style=\"margin: 0; font-size: 13px\">Es un autochequeo orientativo, no un diagnóstico.</p>\n</div>\n</section>\n</sc-if>\n\n<sc-if value=\"{{ isLocked }}\" hint-placeholder-val=\"{{ false }}\">\n<section style=\"display: flex; flex-direction: column; gap: 14px; padding: 0 0 24px\">\n<div style=\"height: 260px; background: #1F3A2E\"><video src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/chequeo-dormitorio-loop-16x9.mp4\" poster=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/chequeo-dormitorio-poster.jpg\" autoplay muted loop playsinline aria-label=\"Dormitorio de noche, la luz baja de a poco\" style=\"width: 100%; height: 100%; object-fit: cover; display: block; background: #1F3A2E\"></video></div>\n<div style=\"padding: 8px 16px 0; display: flex; flex-direction: column; gap: 12px\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #37644D\">SE ABRE MÁS ADELANTE</p>\n<h1 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 30px; line-height: 1.2; color: #17382C\">¿Cómo está tu descanso?</h1>\n<p style=\"margin: 0\">Los chequeos nuevos se abren de a uno, cada 21 días, para que trabajes un tema por vez. {{ lockText }}</p>\n<p style=\"margin: 0; font-weight: 600; color: #17382C\">Mientras tanto, podés hacer estos:</p>\n<sc-for list=\"{{ abiertosLinks }}\" as=\"l\" hint-placeholder-count=\"3\">\n<a href=\"{{ l.href }}\" style=\"min-height: 52px; border-radius: 14px; border: 1.5px solid #C9D6CC; display: flex; align-items: center; padding: 0 16px; font-weight: 600; text-decoration: none\">{{ l.titulo }}</a>\n</sc-for>\n</div>\n</section>\n</sc-if>\n\n<sc-if value=\"{{ isQuestion }}\" hint-placeholder-val=\"{{ false }}\">\n<section style=\"padding: 18px 16px 24px; display: flex; flex-direction: column; gap: 14px\">\n<div style=\"display: flex; justify-content: space-between; align-items: center\">\n<button type=\"button\" onClick=\"{{ back }}\" style=\"min-height: 44px; padding: 0 4px; border: none; background: transparent; color: #17382C; font-size: 15px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">← Atrás</button>\n<span style=\"font-size: 14px\">Pregunta {{ qNum }} de {{ qTotal }}</span>\n</div>\n<div style=\"height: 8px; border-radius: 4px; background: #E4ECE6\"><div style=\"{{ barStyle }}\"></div></div>\n<h2 style=\"margin: 8px 0 4px; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 26px; line-height: 1.25; color: #17382C\">{{ q.texto }}</h2>\n<sc-if value=\"{{ preMarked }}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"padding: 12px 14px; border-radius: 12px; background: #F8F7DE; display: flex; flex-direction: column; gap: 8px; font-size: 15px\">\n<span>Esto ya lo respondiste hace poco en otro chequeo. Lo dejamos marcado: si cambió, tocá otra respuesta.</span>\n<button type=\"button\" onClick=\"{{ keep }}\" style=\"align-self: flex-start; min-height: 48px; border-radius: 24px; border: 1.5px solid #17382C; background: #FFFFFF; color: #17382C; font-size: 15px; padding: 0 16px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Sigue igual</button>\n</div>\n</sc-if>\n<sc-for list=\"{{ options }}\" as=\"o\" hint-placeholder-count=\"5\">\n<button type=\"button\" onClick=\"{{ o.pick }}\" style=\"{{ o.style }}\">{{ o.label }}</button>\n</sc-for>\n</section>\n</sc-if>\n\n<sc-if value=\"{{ isResult }}\" hint-placeholder-val=\"{{ false }}\">\n<section style=\"display: flex; flex-direction: column\">\n<div style=\"padding: 24px 16px; background: #1F3A2E; color: #F8F7DE; display: flex; flex-direction: column; gap: 10px\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #C9D6CC; text-align: center\">TU ÍNDICE DE DESCANSO</p>\n<div style=\"align-self: center; width: 190px; height: 190px; border-radius: 95px; display: flex; align-items: center; justify-content: center; {{ ringStyle }}\">\n<div style=\"width: 156px; height: 156px; border-radius: 78px; background: #1F3A2E; display: flex; flex-direction: column; align-items: center; justify-content: center\">\n<span style=\"font-family: Lora, Georgia, serif; font-weight: 600; font-size: 58px; line-height: 1\">{{ index }}</span>\n<span style=\"font-size: 14px; color: #C9D6CC\">de 100</span>\n</div>\n</div>\n<sc-if value=\"{{ hasScale }}\" hint-placeholder-val=\"{{ true }}\">\n<div style=\"display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 4px; margin-top: 6px\">\n<sc-for list=\"{{ scale }}\" as=\"b\" hint-placeholder-count=\"4\"><span style=\"{{ b.style }}\">{{ b.label }}</span></sc-for>\n</div>\n</sc-if>\n<h1 style=\"margin: 6px 0 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 30px; line-height: 1.2\">{{ result.titulo }}</h1>\n<p style=\"margin: 0\">{{ result.texto }}</p>\n</div>\n\n<sc-if value=\"{{ hasPrev }}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"margin: 16px 16px 0; padding: 16px; border-radius: 16px; border: 1px solid #C9D6CC; display: flex; flex-direction: column; gap: 12px\">\n<h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 24px; color: #17382C\">Tu evolución</h2>\n<p style=\"margin: 0\">{{ evoText }}</p>\n<sc-if value=\"{{ evoSides }}\" hint-placeholder-val=\"{{ false }}\"><p style=\"margin: 0; font-size: 15px\">{{ evoSides }}</p></sc-if>\n<div role=\"img\" aria-label=\"{{ evoAria }}\" style=\"display: flex; align-items: flex-end; gap: 10px; height: 170px; padding: 0 4px; border-bottom: 1px solid #E4ECE6\">\n<sc-for list=\"{{ evoBars }}\" as=\"e\" hint-placeholder-count=\"3\">\n<div style=\"flex: 1; min-width: 0; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; gap: 4px\">\n<span style=\"font-family: Lora, Georgia, serif; font-weight: 600; font-size: 18px; color: #17382C\">{{ e.i }}</span>\n<div style=\"{{ e.style }}\"></div>\n</div>\n</sc-for>\n</div>\n<div style=\"display: flex; gap: 10px; padding: 0 4px; margin-top: -6px\">\n<sc-for list=\"{{ evoBars }}\" as=\"e\" hint-placeholder-count=\"3\"><span style=\"flex: 1; min-width: 0; text-align: center; font-size: 12px; color: #5B6B63\">{{ e.date }}</span></sc-for>\n</div>\n<sc-if value=\"{{ hasChanges }}\" hint-placeholder-val=\"{{ true }}\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #37644D\">QUÉ CAMBIÓ EN TUS RESPUESTAS</p>\n<sc-for list=\"{{ changes }}\" as=\"ch\" hint-placeholder-count=\"3\">\n<div style=\"display: flex; flex-direction: column; gap: 2px; padding: 10px 12px; border-radius: 12px; background: #F8F7DE; font-size: 15px\">\n<span>{{ ch.q }}</span>\n<span style=\"font-weight: 600; color: #17382C\">{{ ch.from }} → {{ ch.to }}</span>\n</div>\n</sc-for>\n</sc-if>\n<p style=\"margin: 0; font-size: 13px\">Guardamos un resultado cada 21 días. Son tus propias respuestas: sirven para ver tu tendencia, no son una medición médica.</p>\n</div>\n</sc-if>\n\n<sc-if value=\"{{ pro }}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"margin: 16px 16px 0; padding: 14px 16px; border-radius: 14px; border: 2px solid #A86344; background: #FFFFFF; display: flex; flex-direction: column; gap: 6px\">\n<p style=\"margin: 0; font-weight: 600; color: #17382C\">Lo primero: consultá a un profesional</p>\n<p style=\"margin: 0; font-size: 15px\">Vale la pena que lo converses con {{ espTexto }}. Mientras tanto, estos hábitos te pueden ayudar.</p>\n</div>\n</sc-if>\n\n<div style=\"padding: 20px 16px 8px; display: flex; flex-direction: column; gap: 10px\">\n<h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 24px; color: #17382C\">{{ habitsTitle }}</h2>\n<p style=\"margin: 0; font-size: 15px\">Ordenados según tus respuestas: arriba, los que más te pueden ayudar.</p>\n<sc-for list=\"{{ habits }}\" as=\"h\" hint-placeholder-count=\"5\">\n<div style=\"display: flex; gap: 12px; padding: 14px; border-radius: 14px; background: #F8F7DE\">\n<span style=\"width: 32px; height: 32px; flex-shrink: 0; border-radius: 16px; background: #17382C; color: #FFFFFF; font-weight: 700; display: flex; align-items: center; justify-content: center; font-size: 15px\">{{ h.n }}</span>\n<span style=\"display: flex; flex-direction: column; gap: 2px\">\n<sc-if value=\"{{ h.side }}\" hint-placeholder-val=\"{{ false }}\"><span style=\"font-size: 12px; font-weight: 700; letter-spacing: 0.08em; color: #5E5A8B\">{{ h.side }}</span></sc-if>\n<span style=\"font-weight: 600; color: #17382C\">{{ h.title }}</span>\n<span style=\"font-size: 15px\">{{ h.text }}</span>\n<sc-if value=\"{{ h.why }}\" hint-placeholder-val=\"{{ false }}\"><span style=\"font-size: 13px; font-weight: 600; color: #A86344\">{{ h.why }}</span></sc-if>\n</span>\n</div>\n</sc-for>\n</div>\n\n<sc-if value=\"{{ hasProduct }}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"margin: 8px 16px 0; border-radius: 14px; border: 1px solid #C9D6CC; overflow: hidden; display: flex; flex-direction: column\">\n<img src=\"{{ product.img }}\" alt=\"{{ product.alt }}\" loading=\"lazy\" style=\"width: 100%; aspect-ratio: 4 / 5; max-height: 460px; object-fit: cover; display: block; background: #EBE5E0\">\n<div style=\"padding: 16px; display: flex; flex-direction: column; gap: 10px\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #37644D\">UN HÁBITO QUE ACOMPAÑA A LOS DEMÁS</p>\n<p style=\"margin: 0; font-size: 15px\">{{ product.text }}</p>\n<a href=\"{{ product.href }}\" style=\"min-height: 52px; border-radius: 26px; background: #17382C; color: #FFFFFF; font-weight: 600; font-size: 16px; display: flex; align-items: center; justify-content: center; text-decoration: none\">{{ product.link }}</a>\n</div>\n</div>\n</sc-if>\n\n<div style=\"margin: 20px 16px 0; padding: 18px 16px; border-radius: 16px; background: #17382C; color: #F8F7DE; display: flex; flex-direction: column; gap: 10px\">\n<sc-if value=\"{{ showForm }}\" hint-placeholder-val=\"{{ true }}\">\n<p style=\"margin: 0; font-family: Lora, Georgia, serif; font-size: 21px\">¿Guardamos tu resultado?</p>\n<p style=\"margin: 0; font-size: 15px\">Así ves tu evolución en cualquier celular o compu, y te avisamos el {{ nextDate }} para que vuelvas a hacerlo y compares. Te mandamos un mail con un enlace para confirmar: no hace falta contraseña.</p>\n<label for=\"mail-c\" style=\"font-size: 14px\">Tu mail</label>\n<input id=\"mail-c\" type=\"email\" autocomplete=\"email\" placeholder=\"nombre@mail.com\" style=\"height: 48px; border-radius: 10px; border: none; padding: 0 12px; font-size: 16px; font-family: Montserrat, Arial, sans-serif\">\n<label style=\"display: flex; gap: 10px; align-items: flex-start; font-size: 14px; cursor: pointer\"><input type=\"checkbox\" name=\"bs-guardar\" checked=\"{{ cG }}\" onClick=\"{{ toggleG }}\" style=\"width: 22px; height: 22px; flex-shrink: 0; margin: 1px 0 0\"><span>{{ casG }} <a href=\"/politica-de-privacidad/\" style=\"color: #F8F7DE; font-weight: 600\">Ver política de privacidad</a>.</span></label>\n<label style=\"display: flex; gap: 10px; align-items: flex-start; font-size: 14px; cursor: pointer\"><input type=\"checkbox\" name=\"bs-novedades\" checked=\"{{ cN }}\" onClick=\"{{ toggleN }}\" style=\"width: 22px; height: 22px; flex-shrink: 0; margin: 1px 0 0\"><span>{{ casN }} (Opcional)</span></label>\n<sc-if value=\"{{ hasMsg }}\" hint-placeholder-val=\"{{ false }}\"><p role=\"alert\" style=\"margin: 0; font-size: 14px; font-weight: 600; color: #F2C7B3\">{{ msg }}</p></sc-if>\n<button type=\"button\" onClick=\"{{ guardar }}\" style=\"height: 52px; border-radius: 26px; border: none; background: #A86344; color: #FFFFFF; font-size: 17px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Guardar y avisarme</button>\n<sc-if value=\"{{ noEnlace }}\" hint-placeholder-val=\"{{ true }}\">\n<p style=\"margin: 6px 0 0; font-size: 14px\">¿Ya guardaste antes con tu mail? Escribilo y te mandamos un enlace para entrar.</p>\n<div style=\"display: flex; gap: 8px\">\n<input name=\"bs-entrar\" type=\"email\" autocomplete=\"email\" placeholder=\"nombre@mail.com\" aria-label=\"Tu mail para entrar\" style=\"flex: 1; min-width: 0; height: 44px; border-radius: 10px; border: none; padding: 0 12px; font-size: 16px; font-family: Montserrat, Arial, sans-serif\">\n<button type=\"button\" onClick=\"{{ pedirEnlace }}\" style=\"height: 44px; border-radius: 22px; border: 1.5px solid #F8F7DE; background: transparent; color: #F8F7DE; font-size: 14px; padding: 0 14px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Entrar</button>\n</div>\n</sc-if>\n<sc-if value=\"{{ enlacePedido }}\" hint-placeholder-val=\"{{ false }}\"><p style=\"margin: 0; font-size: 14px; font-weight: 600\">Si {{ enlacePedido }} tiene chequeos guardados, te llega un enlace en unos minutos. Revisá también la carpeta de spam.</p></sc-if>\n</sc-if>\n<sc-if value=\"{{ saving }}\" hint-placeholder-val=\"{{ false }}\"><p style=\"margin: 0; font-weight: 600\">Guardando…</p></sc-if>\n<sc-if value=\"{{ pendiente }}\" hint-placeholder-val=\"{{ false }}\">\n<p style=\"margin: 0; font-family: Lora, Georgia, serif; font-size: 21px\">Revisá tu mail</p>\n<p style=\"margin: 0; font-size: 15px\">Te mandamos un enlace a <b>{{ mailEnviado }}</b>. Tocalo para confirmar y tu resultado queda guardado. Vence en una hora; si no llega, revisá la carpeta de spam.</p>\n</sc-if>\n<sc-if value=\"{{ guardadoAuto }}\" hint-placeholder-val=\"{{ false }}\">\n<p style=\"margin: 0; font-family: Lora, Georgia, serif; font-size: 21px\">Guardado en tu historial</p>\n<p style=\"margin: 0; font-size: 15px\">Quedó guardado con {{ email }}. Te avisamos el {{ nextDate }} para que lo repitas.</p>\n<a href=\"/mis-chequeos/\" style=\"color: #F8F7DE; font-weight: 600\">Ver todos mis chequeos</a>\n</sc-if>\n<sc-if value=\"{{ saveError }}\" hint-placeholder-val=\"{{ false }}\">\n<p style=\"margin: 0; font-size: 15px\">No pudimos guardarlo ahora. Quedó en este celular o compu.</p>\n<button type=\"button\" onClick=\"{{ reintentar }}\" style=\"height: 48px; border-radius: 24px; border: none; background: #A86344; color: #FFFFFF; font-size: 16px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Probar de nuevo</button>\n</sc-if>\n</div>\n\n<div style=\"padding: 18px 16px 0; display: flex; flex-direction: column; gap: 10px\">\n<button type=\"button\" onClick=\"{{ onAgendar }}\" style=\"min-height: 48px; border-radius: 24px; border: 1.5px solid #17382C; background: #FFFFFF; color: #17382C; font-size: 15px; padding: 0 16px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Agendar el próximo chequeo ({{ nextDate }})</button>\n<button type=\"button\" onClick=\"{{ onPrint }}\" style=\"min-height: 48px; border-radius: 24px; border: 1.5px solid #17382C; background: #FFFFFF; color: #17382C; font-size: 15px; padding: 0 16px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Imprimir o guardar el resumen</button>\n<sc-if value=\"{{ consultaElegir }}\" hint-placeholder-val=\"{{ true }}\">\n<button type=\"button\" onClick=\"{{ pedirConsulta }}\" style=\"min-height: 48px; border-radius: 24px; border: 1.5px solid #17382C; background: #FFFFFF; color: #17382C; font-size: 15px; padding: 0 16px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Quiero hablar con un profesional</button>\n</sc-if>\n<sc-if value=\"{{ consultaEnviada }}\" hint-placeholder-val=\"{{ false }}\">\n<p style=\"margin: 0; padding: 12px 14px; border-radius: 12px; background: #F8F7DE; font-size: 15px\">Gracias, lo anotamos. Te recomendamos hablarlo con {{ espTexto }}: llevá este resumen impreso a la consulta.</p>\n</sc-if>\n</div>\n\n<div style=\"padding: 18px 16px 32px; display: flex; flex-direction: column; gap: 10px\">\n<p style=\"margin: 0; font-weight: 600; color: #17382C\">Volvé a hacerlo en 21 días y mirá tu evolución.</p>\n<button type=\"button\" onClick=\"{{ restart }}\" style=\"min-height: 48px; border-radius: 24px; border: 1.5px solid #17382C; background: #FFFFFF; color: #17382C; font-size: 15px; padding: 0 16px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Hacerlo de nuevo</button>\n<sc-if value=\"{{ hasBaja }}\" hint-placeholder-val=\"{{ false }}\"><a href=\"{{ baja }}\" style=\"font-size: 13px\">Dejar de recibir avisos o borrar mis datos</a></sc-if>\n<p style=\"margin: 0; font-size: 13px\">Este autochequeo es orientativo y no reemplaza la consulta con un profesional de la salud. NOCTIS es un suplemento dietario.</p>\n</div>\n</section>\n</sc-if>\n\n<section id=\"resenas-chequeo\" style=\"padding: 16px; display: flex; flex-direction: column; gap: 10px\">\n<h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 24px; color: #17382C\">Lo que cuentan quienes ya lo probaron</h2><div data-bs-keep data-bs-rv=\"carrusel\" data-max=\"10\">\n<div style=\"display:flex;align-items:center;gap:14px\"><span style=\"font-family:Lora,Georgia,serif;font-size:44px;font-weight:600;color:#17382C;line-height:1\">4,7</span><div style=\"display:flex;flex-direction:column;gap:2px\"><span aria-hidden=\"true\" style=\"color:#C8963E;letter-spacing:1px;font-size:18px\">★★★★★<span style=\"color:#D9D7C2\"></span></span><span style=\"font-size:13px;color:#5B6B63\">40 reseñas de compradores, pedidas por WhatsApp después de cada envío</span></div></div><div style=\"display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:6px;-webkit-overflow-scrolling:touch\"><article style=\"flex:0 0 78%;scroll-snap-align:start;background:#FAF7F0;border:1px solid #E4E9E2;border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:8px\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/bbd5965de2.jpg\" alt=\"Foto de M. L. con su frasco\" style=\"width:calc(100% + 32px);margin:-16px -16px 0;height:170px;object-fit:cover;display:block;border-radius:14px 14px 0 0\"><span style=\"font-size:12px;font-weight:600;color:#17382C;background:#EEF1EA;border-radius:999px;padding:2px 8px;align-self:flex-start\">NOCTIS</span><span aria-hidden=\"true\" style=\"color:#C8963E;letter-spacing:1px;font-size:15px\">★★★★★<span style=\"color:#D9D7C2\"></span></span><p style=\"margin:0;font-size:15px;line-height:1.5;color:#36454F;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden\">100% RECOMENDABLE!!!!</p><p style=\"margin:auto 0 0;font-size:12px;color:#5B6B63\">M. L. · Compra verificada · oct 2026</p></article><article style=\"flex:0 0 78%;scroll-snap-align:start;background:#FAF7F0;border:1px solid #E4E9E2;border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:8px\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/90d9e3bd53.jpg\" alt=\"Foto de Diego A. con su frasco\" style=\"width:calc(100% + 32px);margin:-16px -16px 0;height:170px;object-fit:cover;display:block;border-radius:14px 14px 0 0\"><span style=\"font-size:12px;font-weight:600;color:#17382C;background:#EEF1EA;border-radius:999px;padding:2px 8px;align-self:flex-start\">FOCUS</span><span aria-hidden=\"true\" style=\"color:#C8963E;letter-spacing:1px;font-size:15px\">★★★★★<span style=\"color:#D9D7C2\"></span></span><p style=\"margin:0;font-size:15px;line-height:1.5;color:#36454F;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden\">Noto que llego a la tarde con la cabeza despejada y también mejoró mi concentración y memoria de corto plazo. Excelente producto.</p><p style=\"margin:auto 0 0;font-size:12px;color:#5B6B63\">Diego A. · Compra verificada · jul 2026</p></article><article style=\"flex:0 0 78%;scroll-snap-align:start;background:#FAF7F0;border:1px solid #E4E9E2;border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:8px\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/adc85655de.jpg\" alt=\"Foto de Diego A. con su frasco\" style=\"width:calc(100% + 32px);margin:-16px -16px 0;height:170px;object-fit:cover;display:block;border-radius:14px 14px 0 0\"><span style=\"font-size:12px;font-weight:600;color:#17382C;background:#EEF1EA;border-radius:999px;padding:2px 8px;align-self:flex-start\">NOCTIS</span><span aria-hidden=\"true\" style=\"color:#C8963E;letter-spacing:1px;font-size:15px\">★★★★★<span style=\"color:#D9D7C2\"></span></span><p style=\"margin:0;font-size:15px;line-height:1.5;color:#36454F;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden\">Excelente producto. Noto que me ha facilitado volver a conciliar el sueño si me despierto a la noche, ya no me desvelo. Y también me despierto a la mañana con la sensación de haber descansado profundamente.</p><p style=\"margin:auto 0 0;font-size:12px;color:#5B6B63\">Diego A. · Compra verificada · jul 2026</p></article><article style=\"flex:0 0 78%;scroll-snap-align:start;background:#FAF7F0;border:1px solid #E4E9E2;border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:8px\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/8470348c59.jpg\" alt=\"Foto de Natalia F. con su frasco\" style=\"width:calc(100% + 32px);margin:-16px -16px 0;height:170px;object-fit:cover;display:block;border-radius:14px 14px 0 0\"><span style=\"font-size:12px;font-weight:600;color:#17382C;background:#EEF1EA;border-radius:999px;padding:2px 8px;align-self:flex-start\">NOCTIS</span><span aria-hidden=\"true\" style=\"color:#C8963E;letter-spacing:1px;font-size:15px\">★★★★★<span style=\"color:#D9D7C2\"></span></span><p style=\"margin:0;font-size:15px;line-height:1.5;color:#36454F;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden\">Excelente producto, a los pocos días de empezar a tomarlo sentí que el cuerpo se relajaba por completo al dormir y me levantaba más descansada. Lo recomiendo</p><p style=\"margin:auto 0 0;font-size:12px;color:#5B6B63\">Natalia F. · Compra verificada · jun 2026</p></article><article style=\"flex:0 0 78%;scroll-snap-align:start;background:#FAF7F0;border:1px solid #E4E9E2;border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:8px\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/5df50fe673.jpg\" alt=\"Foto de Rodolfo R. con su frasco\" style=\"width:calc(100% + 32px);margin:-16px -16px 0;height:170px;object-fit:cover;display:block;border-radius:14px 14px 0 0\"><span style=\"font-size:12px;font-weight:600;color:#17382C;background:#EEF1EA;border-radius:999px;padding:2px 8px;align-self:flex-start\">FOCUS</span><span aria-hidden=\"true\" style=\"color:#C8963E;letter-spacing:1px;font-size:15px\">★★★<span style=\"color:#D9D7C2\">★★</span></span><p style=\"margin:0;font-size:15px;line-height:1.5;color:#36454F;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden\">Buen producto, le falta un poco de energía. Lo voy a repetir.</p><p style=\"margin:auto 0 0;font-size:12px;color:#5B6B63\">Rodolfo R. · Compra verificada · mar 2026</p></article><article style=\"flex:0 0 78%;scroll-snap-align:start;background:#FAF7F0;border:1px solid #E4E9E2;border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:8px\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/435c0dc064.jpg\" alt=\"Foto de Clara R. con su frasco\" style=\"width:calc(100% + 32px);margin:-16px -16px 0;height:170px;object-fit:cover;display:block;border-radius:14px 14px 0 0\"><span style=\"font-size:12px;font-weight:600;color:#17382C;background:#EEF1EA;border-radius:999px;padding:2px 8px;align-self:flex-start\">FOCUS</span><span aria-hidden=\"true\" style=\"color:#C8963E;letter-spacing:1px;font-size:15px\">★★★★★<span style=\"color:#D9D7C2\"></span></span><p style=\"margin:0;font-size:15px;line-height:1.5;color:#36454F;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden\">Excelente producto! Me ayuda a mantenerme activa en el trabajo y con claridad mental.</p><p style=\"margin:auto 0 0;font-size:12px;color:#5B6B63\">Clara R. · Compra verificada · mar 2026</p></article><article style=\"flex:0 0 78%;scroll-snap-align:start;background:#FAF7F0;border:1px solid #E4E9E2;border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:8px\"><span style=\"font-size:12px;font-weight:600;color:#17382C;background:#EEF1EA;border-radius:999px;padding:2px 8px;align-self:flex-start\">NOCTIS</span><span aria-hidden=\"true\" style=\"color:#C8963E;letter-spacing:1px;font-size:15px\">★★★★★<span style=\"color:#D9D7C2\"></span></span><p style=\"margin:0;font-size:15px;line-height:1.5;color:#36454F;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden\">Muy buena atención y llegó rápido</p><p style=\"margin:auto 0 0;font-size:12px;color:#5B6B63\">Lourdes Y. · Compra verificada · sep 2026</p></article><article style=\"flex:0 0 78%;scroll-snap-align:start;background:#FAF7F0;border:1px solid #E4E9E2;border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:8px\"><span style=\"font-size:12px;font-weight:600;color:#17382C;background:#EEF1EA;border-radius:999px;padding:2px 8px;align-self:flex-start\">NOCTIS</span><span aria-hidden=\"true\" style=\"color:#C8963E;letter-spacing:1px;font-size:15px\">★★★<span style=\"color:#D9D7C2\">★★</span></span><p style=\"margin:0;font-size:15px;line-height:1.5;color:#36454F;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden\">Lo estuve tomando dos semanas dos cápsulas y me mejoró los despertares pero la calidad del sueño no fue buena y me daba una resaca en el día, difícil de explicar, como si estuviera despierto y dormido a la vez. Ahora pasé a una cápsula y le agrego otra de glicinato de magnesio solo, de esta forma va mejor</p><p style=\"margin:auto 0 0;font-size:12px;color:#5B6B63\">Gustavo M. · Compra verificada · ago 2026</p></article></div>\n</div></section>\n\n<footer style=\"padding: 4px 16px 32px; background: #17382C; color: #F8F7DE\">\n<div style=\"grid-column: 1 / -1; margin-top: 18px; padding-top: 18px; border-top: 1px solid #37644D; display: flex; flex-direction: column; gap: 12px; font-size: 13px; line-height: 1.5; color: #C9D6CC\">\n<div style=\"display: flex; flex-direction: column; gap: 8px\"><span style=\"font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: #F8F7DE\">MEDIOS DE PAGO</span><div style=\"display: flex; flex-wrap: wrap; gap: 6px\" aria-label=\"Medios de pago\"><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/b937c93e17.png\" alt=\"Mercado Pago\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/87b57bba3d.png\" alt=\"Visa\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/edc90be409.png\" alt=\"Mastercard\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/ca19bde2c0.png\" alt=\"American Express\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/80c0ff649b.png\" alt=\"Diners Club\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/af7006e633.png\" alt=\"Banelco\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/5828757099.png\" alt=\"Cabal\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/99f1091980.png\" alt=\"Link\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/b8960ea4d0.png\" alt=\"Naranja X\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/bc11b1d0be.png\" alt=\"Nativa\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/02419fec81.png\" alt=\"Cencosud\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/ecfe785188.png\" alt=\"Argencard\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/1aaf53f009.png\" alt=\"Cabal Débito\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/1279c76687.png\" alt=\"Provincia NET\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/a34223ab1a.png\" alt=\"Maestro\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/dc8fa6c066.png\" alt=\"Visa Débito\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/74dd55fb50.png\" alt=\"Pago Fácil\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/be977954be.png\" alt=\"Rapipago\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span></div><span style=\"font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: #F8F7DE\">ENVÍOS</span><div style=\"display: flex; flex-wrap: wrap; gap: 6px\" aria-label=\"Envíos\"><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 80px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/e890c634ca.png\" alt=\"Bluemail\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span></div></div>\n<div style=\"display: flex; flex-wrap: wrap; gap: 10px 18px; align-items: center\">\n<a href=\"/contacto/?order_cancellation_without_id=true\" style=\"display: inline-flex; align-items: center; min-height: 44px; padding: 0 16px; border-radius: 22px; border: 1.5px solid #F8F7DE; color: #F8F7DE; font-weight: 600; font-size: 14px; text-decoration: none\">Botón de arrepentimiento</a>\n<a href=\"/terminos-y-condiciones/\" style=\"color: #F8F7DE\">Términos y condiciones</a>\n<a href=\"/politica-de-privacidad/\" style=\"color: #F8F7DE\">Política de privacidad</a>\n<a href=\"/politica-de-devolucion/\" style=\"color: #F8F7DE\">Cambios y devoluciones</a>\n<a href=\"/nuestra-filosofia/\" style=\"color: #F8F7DE\">Quiénes somos</a>\n\n</div>\n<div style=\"display: flex; gap: 14px; align-items: flex-start\">\n<a href=\"http://qr.afip.gob.ar/?qr=2ixuvOLV6cM0JWPS6Zj6Yw,,\" target=\"_F960AFIPInfo\" rel=\"noopener\" style=\"flex-shrink: 0; display: block; width: 64px; background: #FFFFFF; border-radius: 6px; overflow: hidden\"><img src=\"https://www.afip.gob.ar/images/f960/DATAWEB.jpg\" alt=\"Data Fiscal\" border=\"0\" style=\"width: 64px; height: auto; display: block\"></a>\n<p style=\"margin: 0\">BRIOSOMA S.R.L. · CUIT 30-71906101-6 · IVA Responsable Inscripto · Nicaragua 4817, Ciudad Autónoma de Buenos Aires · <a href=\"mailto:info@briosoma.com.ar\" style=\"color: #F8F7DE\">info@briosoma.com.ar</a> · Tel. y WhatsApp <a href=\"https://wa.me/5491121686310\" style=\"color: #F8F7DE\">11 2168-6310</a></p>\n</div>\n<p style=\"margin: 0\">Defensa de las y los consumidores: para reclamos ingresá <a href=\"https://www.argentina.gob.ar/produccion/defensadelconsumidor/formulario\" style=\"color: #F8F7DE\">aquí</a>. En la Ciudad de Buenos Aires, línea gratuita 147.</p>\n<p style=\"margin: 0\">© 2026 BríoSoma. Precios en pesos argentinos con IVA incluido.</p>\n</div>\n</footer>\n</div>", logic: function (DCLogic, BS) {
// BríoSoma · Motor de autochequeos (lo usan el servidor y la web, el mismo código).
// Recibe la definición de un chequeo (definiciones/*.json) y las 8 respuestas (0 = mejor, 4 = más difícil).

const BS_MOTOR = (() => {
  const DIAS = 21;
  const iso = (d) => new Date(d).toISOString().slice(0, 10);
  const sumarDias = (f, n) => { const d = new Date(f + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return iso(d); };
  const dias = (a, b) => Math.round((new Date(b + "T12:00:00Z") - new Date(a + "T12:00:00Z")) / 86400000);
  const pct = (pts, max) => Math.round(((max - pts) / max) * 100);

  function validarRespuestas(def, r) {
    if (!Array.isArray(r) || r.length !== def.preguntas.length) return null;
    const out = r.map((x) => Number(x));
    return out.every((x) => Number.isInteger(x) && x >= 0 && x <= 4) ? out : null;
  }

  // Resultado completo de un chequeo
  function evaluar(def, respuestas) {
    const a = validarRespuestas(def, respuestas);
    if (!a) return null;
    const max = a.length * 4;
    const puntos = a.reduce((s, v) => s + v, 0);
    const indice = pct(puntos, max);
    const nb = def.bandas.findIndex((b) => puntos <= b.max);
    const banda = def.bandas[nb < 0 ? def.bandas.length - 1 : nb];
    const resultado = (nb < 0 ? def.bandas.length - 1 : nb) + 1; // 1 = mejor ... 4 = peor
    const out = { indice, puntos, resultado, titulo: banda.titulo || "", texto: banda.texto || "",
      profesional: !!banda.profesional, dia: null, noche: null, lado_bajo: null, producto: null, productoTexto: "" };

    // Lados día / noche (chequeo de ritmo)
    const lados = def.preguntas.some((q) => q.lado);
    if (lados) {
      const sum = (l) => a.reduce((s, v, i) => s + (def.preguntas[i].lado === l ? v : 0), 0);
      const nDia = def.preguntas.filter((q) => q.lado === "dia").length * 4;
      const nNoche = def.preguntas.filter((q) => q.lado === "noche").length * 4;
      const pd = sum("dia"), pn = sum("noche");
      out.dia = pct(pd, nDia); out.noche = pct(pn, nNoche);
      if (def.profesionalDesde != null) out.profesional = puntos >= def.profesionalDesde;
      const p = def.producto || {};
      let tipo = "equilibrio";
      if (puntos > (p.sinProductoHasta ?? 8)) {
        if (pd - pn >= (p.diferencia ?? 4)) tipo = "dia";
        else if (pn - pd >= (p.diferencia ?? 4)) tipo = "noche";
        else tipo = "ambos";
      }
      const t = (def.tipos || {})[tipo] || {};
      out.titulo = t.titulo || out.titulo; out.texto = t.texto || out.texto;
      if (tipo !== "equilibrio") {
        out.lado_bajo = tipo;
        out.producto = tipo === "dia" ? "FOCUS" : tipo === "noche" ? "NOCTIS" : "PROTOCOLO";
        out.productoTexto = t.productoTexto || "";
        if (out.profesional && def.productoProfesional) {
          const nombre = out.producto === "PROTOCOLO" ? "el Protocolo Circadiano" : out.producto;
          out.productoTexto = def.productoProfesional.replace("{producto}", nombre);
        }
      }
    } else if (def.producto && def.producto.tipo === "fijo" && resultado >= 2) {
      // Producto desde el segundo resultado (regla de Diego)
      out.producto = def.producto.valor;
      out.lado_bajo = def.producto.lado || null;
      out.productoTexto = banda.productoTexto || "";
    }

    // Hábitos ordenados según la respuesta más difícil de sus preguntas
    const cuantos = banda.habitos || 5;
    out.habitos = def.habitos
      .map((h, k) => ({ k, h, rel: Math.max(...h.rel.map((i) => a[i] || 0)) }))
      .sort((x, y) => y.rel - x.rel || x.k - y.k)
      .slice(0, cuantos)
      .map((x, i) => ({ n: i + 1, titulo: x.h.titulo, texto: x.h.texto, lado: x.h.lado || null, porque: x.rel >= 3 ? x.h.porque : "" }));
    return out;
  }

  // Período de 21 días: si el último resultado empezó hace menos de 21 días, se reemplaza y conserva el inicio.
  function periodo(ultimoInicio, hoy) {
    if (ultimoInicio && dias(ultimoInicio, hoy) < DIAS) return ultimoInicio;
    return hoy;
  }

  // Índice de Autonomía: promedio del último índice de cada pilar completado
  function autonomia(ultimosPorChequeo, defs) {
    const porPilar = {};
    for (const [id, r] of Object.entries(ultimosPorChequeo)) {
      const def = defs[id]; if (!def || !r) continue;
      const p = def.pilar || id;
      if (!porPilar[p] || r.fecha > porPilar[p].fecha) porPilar[p] = r;
    }
    const v = Object.values(porPilar).map((r) => r.indice);
    return v.length ? { indice: Math.round(v.reduce((s, x) => s + x, 0) / v.length), pilares: v.length } : { indice: null, pilares: 0 };
  }

  // Chequeos nuevos abiertos: uno por cada vuelta de 21 días con actividad, desde el primer resultado
  function desbloqueados(fechas, hoy, indice) {
    const base = (indice && indice.siempre_abiertos) || [];
    const orden = (indice && indice.orden_desbloqueo) || [];
    if (!fechas.length) return base.slice();
    const primero = fechas.slice().sort()[0];
    const actual = Math.floor(dias(primero, hoy) / DIAS);
    const vueltas = new Set(fechas.map((f) => Math.floor(dias(primero, f) / DIAS)).filter((n) => n < actual));
    return base.concat(orden.slice(0, Math.min(orden.length, vueltas.size)));
  }

  // Respuestas ya dadas (en otro chequeo) en los últimos 21 días, por clave de pregunta
  function premarcar(def, recientes, hoy) {
    const m = {};
    for (const r of recientes) {
      if (dias(r.fecha, hoy) >= DIAS || !r.claves) continue;
      for (const [k, v] of Object.entries(r.claves)) if (!(k in m) || r.fecha > m[k].fecha) m[k] = { v, fecha: r.fecha };
    }
    return def.preguntas.map((q) => (q.clave in m ? m[q.clave].v : null));
  }

  return { DIAS, iso, sumarDias, dias, evaluar, periodo, autonomia, desbloqueados, premarcar, validarRespuestas };
})();
/* BríoSoma · lógica común de los autochequeos (v2). La usan las 8 páginas; cada una fija this.QUIZ.
   Definiciones: vienen del servidor (/chequeo/definiciones) y la página trae una copia por si no responde.
   Historial local: localStorage bs_chequeos_v1 {quiz: [{d, p, a, i, r, day?, night?, k}]}; sesión: bs_chequeos_sesion. */
class Component extends DCLogic {
  init() {
    this.QUIZ = "descanso";
    this.MOTOR = BS_MOTOR;
    this.DEFS = {"alimentacion": {"id": "alimentacion", "titulo": "Autochequeo de alimentación", "ruta": "/chequeo-alimentacion/"}, "energia": {"id": "energia", "titulo": "Autochequeo de energía mental", "ruta": "/chequeo-energia/"}, "estres": {"id": "estres", "titulo": "Autochequeo de estrés", "ruta": "/chequeo-estres/"}, "movimiento": {"id": "movimiento", "titulo": "Autochequeo de movimiento", "ruta": "/chequeo-movimiento/"}, "ritmo": {"id": "ritmo", "titulo": "Autochequeo de ritmo", "ruta": "/chequeo-ritmo/"}, "sustancias": {"id": "sustancias", "titulo": "Autochequeo de alcohol y tabaco", "ruta": "/chequeo-alcohol-tabaco/"}, "vinculos": {"id": "vinculos", "titulo": "Autochequeo de vínculos", "ruta": "/chequeo-vinculos/"}, "descanso": {"id": "descanso", "version": 1, "pilar": "descanso", "titulo": "Autochequeo de descanso", "ruta": "/chequeo-descanso/", "preguntas": [{"texto": "¿Cuánto tardás en dormirte?", "opciones": ["Menos de 15 minutos", "Entre 15 y 30 minutos", "Entre 30 y 45 minutos", "Entre 45 minutos y una hora", "Más de una hora"], "clave": "dormirse"}, {"texto": "¿Cuántas veces te despertás durante la noche?", "opciones": ["Nunca, duermo de corrido", "Una vez, y me vuelvo a dormir enseguida", "Una vez, y me cuesta volver a dormir", "Dos o tres veces", "Varias veces, y me cuesta volver a dormir"], "clave": "despertares"}, {"texto": "¿Cómo te levantás a la mañana?", "opciones": ["Descansado", "Bien, después del café", "Un poco pesado", "Pesado toda la primera hora", "Como si no hubiera dormido"], "clave": "levantarse"}, {"texto": "¿Cuándo dejás el celular a la noche?", "opciones": ["Más de una hora antes de dormir", "Una hora antes", "Media hora antes", "Me duermo con él", "Lo miro también si me despierto"], "clave": "celular_noche"}, {"texto": "¿Cómo está tu cabeza cuando te acostás?", "opciones": ["Tranquila", "Repasa el día un ratito", "Repasa el día un buen rato", "Da vueltas con pendientes", "No para"], "clave": "cabeza_noche"}, {"texto": "¿Hasta qué hora tomás café o mate?", "opciones": ["Hasta el mediodía", "Hasta las 14", "Hasta las 16", "Toda la tarde", "También a la noche"], "clave": "cafe_hora"}, {"texto": "¿Tus horarios para dormir son parejos?", "opciones": ["Siempre iguales", "Cambian menos de una hora", "Cambian una o dos horas", "Muy distintos el fin de semana", "No tengo horario"], "clave": "horarios"}, {"texto": "¿Cómo llega tu energía a la tarde?", "opciones": ["Pareja todo el día", "Un bajón leve", "Un bajón que se nota", "Un bajón fuerte", "Me cuesta todo el día"], "clave": "energia_tarde"}], "bandas": [{"max": 8, "titulo": "Noche en equilibrio", "texto": "Tu descanso está en buen camino. Estos hábitos te ayudan a sostenerlo.", "habitos": 3}, {"max": 16, "titulo": "Descanso irregular", "texto": "Dormís, pero algunas noches tu cuerpo no termina de recuperarse. Con unos pocos cambios se nota la diferencia.", "habitos": 5, "productoTexto": "Tomá 2 cápsulas de NOCTIS 45 a 60 minutos antes de dormir, como parte de tu rutina de la noche. Aporta magnesio, L-teanina y melisa, que acompañan el descanso."}, {"max": 24, "titulo": "Descanso interrumpido", "texto": "Tus noches se cortan seguido y lo sentís al día siguiente. Te proponemos sumar estos hábitos de a uno, en 3 semanas.", "habitos": 5, "productoTexto": "Sumá NOCTIS a tu rutina de la noche durante el ciclo completo de 90 días, junto con estos hábitos. Aporta magnesio, L-triptófano y L-teanina, que acompañan un descanso profundo."}, {"max": 32, "titulo": "Noche en alerta", "texto": "Tus respuestas muestran que tu descanso está muy alterado.", "habitos": 5, "profesional": true, "productoTexto": "Con el visto bueno de tu profesional, NOCTIS puede complementar estos hábitos en tu rutina de la noche."}], "escala": ["Alerta", "Interrumpido", "Irregular", "Equilibrio"], "producto": {"tipo": "fijo", "valor": "NOCTIS", "lado": "noche"}, "habitos": [{"titulo": "Horario fijo para acostarte y levantarte", "texto": "Incluso el fin de semana. Tu reloj interno se ordena con la constancia.", "rel": [6], "porque": "Por tu respuesta sobre los horarios"}, {"titulo": "El celular, afuera del cuarto", "texto": "Cargalo en otro ambiente y usá un despertador común.", "rel": [3], "porque": "Por tu respuesta sobre el celular"}, {"titulo": "Café y mate, hasta el mediodía", "texto": "La cafeína sigue activa varias horas después de tomarla.", "rel": [5], "porque": "Por tu respuesta sobre el café y el mate"}, {"titulo": "Una rutina de 20 minutos antes de dormir", "texto": "Anotá los pendientes en un papel, una ducha tibia, lectura. Siempre en el mismo orden.", "rel": [4, 0], "porque": "Por cómo llega tu cabeza a la noche"}, {"titulo": "Luz baja en la última hora", "texto": "Apagá las luces de techo y usá luces cálidas y bajas.", "rel": [1, 2], "porque": "Por cómo dormís y te despertás"}], "aviso": "Este autochequeo es orientativo y no reemplaza la consulta con un profesional de la salud.", "desbloqueo": 0, "especialidad": "medico"}};
    this.INDICE = {"version": 1, "orden_desbloqueo": ["movimiento", "alimentacion", "estres", "vinculos", "sustancias"], "siempre_abiertos": ["descanso", "energia", "ritmo"], "dias_periodo": 21};
    this.CASILLAS = {"guardar": "Acepto que BríoSoma guarde mis respuestas y resultados junto a mi mail para mostrarme mi evolución y avisarme cuándo repetir el chequeo, y recibir por mail un hábito por semana, el mail de cada chequeo con un producto relacionado y novedades de BríoSoma. Puedo darme de baja de los mails en cualquier momento. Los datos se guardan en servidores de Cloudflare, que pueden estar fuera de la Argentina, y puedo pedir que los borren cuando quiera. Mi mail también le llega cifrado a Meta, para medir la publicidad de BríoSoma. Ver política de privacidad.", "novedades": "Quiero una experiencia personalizada. Acepto que BríoSoma use mis resultados y mis respuestas de los chequeos para elegir qué consejos y contenidos darme en la web y en los mails. Aparte del producto relacionado que muestra cada chequeo, BríoSoma no los usa para ofertas ni para elegir anuncios. Sé que son datos sobre mi salud y mis hábitos. Puedo desmarcar esta casilla cuando quiera desde Mis chequeos."};
    this.CASILLAS_VERSION = "v2";
    this.PRODUCTOS = {"FOCUS": {"img": "https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/focus-frasco-poster.jpg", "alt": "Frasco de FOCUS", "href": "/productos/briosoma-focus-suplemento-concentracion/", "link": "Conocer FOCUS"}, "NOCTIS": {"img": "https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/noctis-frasco-poster.jpg", "alt": "Frasco de NOCTIS", "href": "/productos/briosoma-noctis/", "link": "Conocer NOCTIS"}, "PROTOCOLO": {"img": "https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/protocolo-frascos-poster.jpg", "alt": "Frascos de FOCUS y NOCTIS juntos", "href": "/productos/protocolo-circadiano/", "link": "Ver el Protocolo Circadiano"}};
  }

  /* ---------- utilidades ---------- */
  bsSrv() { return 'https://briosoma-chequeos.ceo-aa3.workers.dev'; }
  bsIso(d) { const x = new Date(d); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); }
  bsHoy() { return this.bsIso(new Date()); }
  bsFmt(iso) { const p = String(iso).split('-').map(Number); return p[2] + '/' + p[1]; }
  bsLoadAll() { try { const o = JSON.parse(localStorage.getItem('bs_chequeos_v1') || '{}'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } }
  bsSaveAll(o) { try { localStorage.setItem('bs_chequeos_v1', JSON.stringify(o)); } catch (e) {} }
  bsSesion() { try { return localStorage.getItem('bs_chequeos_sesion') || ''; } catch (e) { return ''; } }
  bsTrack(ev, p) { try { if (window.BS && BS.track) BS.track(ev, Object.assign({ origen: this.QUIZ }, p || {})); } catch (e) {} }
  bsDef(id) { return (this.state.defs || this.DEFS)[id || this.QUIZ]; }
  bsFetch(path, body) {
    const h = { 'content-type': 'application/json' };
    const s = this.bsSesion(); if (s) h.authorization = 'Bearer ' + s;
    return fetch(this.bsSrv() + path, body ? { method: 'POST', headers: h, body: JSON.stringify(body) } : { headers: h })
      .then((r) => r.json().then((j) => ({ status: r.status, j })));
  }

  /* Une el historial del servidor con el del navegador (un resultado por período, gana el más nuevo) */
  bsMerge(srv) {
    const all = this.bsLoadAll();
    Object.keys(srv || {}).forEach((q) => {
      const m = new Map();
      [...(Array.isArray(all[q]) ? all[q] : []), ...(srv[q] || [])].forEach((e) => { const p = e.p || e.d; const o = m.get(p); if (!o || e.d >= o.d) m.set(p, Object.assign({}, o || {}, e)); });
      all[q] = [...m.values()].sort((x, y) => String(x.p || x.d).localeCompare(String(y.p || y.d))).slice(-12);
    });
    this.bsSaveAll(all);
    return all;
  }
  bsClaves(id, a) { const d = this.bsDef(id); const k = {}; if (d) d.preguntas.forEach((q, i) => { k[q.clave] = a[i]; }); return k; }

  /* Guarda el resultado de hoy en el navegador (reemplaza el del período abierto) */
  bsRecord(a) {
    const M = this.MOTOR, def = this.bsDef(), all = this.bsLoadAll();
    const h = Array.isArray(all[this.QUIZ]) ? all[this.QUIZ] : [];
    const t = this.bsHoy(), ev = M.evaluar(def, a);
    const last = h[h.length - 1];
    const p = M.periodo(last && (last.p || last.d), t);
    const e = { d: t, p, a: a.slice(), i: ev.indice, r: ev.resultado, k: this.bsClaves(this.QUIZ, a) };
    if (ev.dia != null) { e.day = ev.dia; e.night = ev.noche; }
    if (last && (last.p || last.d) === p) h[h.length - 1] = e; else h.push(e);
    all[this.QUIZ] = h.slice(-12);
    this.bsSaveAll(all);
    return all;
  }

  /* ---------- servidor ---------- */
  bsCargar() {
    // definiciones nuevas (si cambió una versión)
    fetch(this.bsSrv() + '/chequeo/definiciones').then((r) => r.json()).then((j) => {
      if (!j || !Array.isArray(j.chequeos)) return;
      const defs = {}; j.chequeos.forEach((d) => { defs[d.id] = d; });
      if (defs[this.QUIZ]) this.setState({ defs, indice: j.indice || this.INDICE, casillas: (j.casillas_por_version && j.casillas_por_version[this.CASILLAS_VERSION]) || this.CASILLAS, casillasVersion: this.CASILLAS_VERSION });
      /* La página siempre muestra y manda su propia versión de los textos; del servidor solo toma esa misma versión */
    }).catch(() => {});
    // enlace del mail (?ingreso=...): entra sin contraseña
    let tk = '';
    try { tk = new URLSearchParams(location.search).get('ingreso') || ''; } catch (e) {}
    if (/^[a-f0-9]{48}$/.test(tk)) {
      try { history.replaceState(null, '', location.pathname); } catch (e) {}
      this.bsFetch('/chequeo/ingresar', { token: tk }).then(({ j }) => {
        if (j && j.ok && j.sesion) {
          try { localStorage.setItem('bs_chequeos_sesion', j.sesion); } catch (e) {}
          this.bsMerge(j.historial);
          this.setState({ all: this.bsLoadAll(), email: j.email, cons: j.consentimientos, baja: j.baja, srv: j, aviso: 'Listo, entraste. Tus chequeos quedan guardados en ' + j.email + '.' });
          /* Sin Lead: quien entra con el enlace ya mandó su Lead (con el mail) al guardar */
        } else this.setState({ aviso: 'Ese enlace ya se usó o venció. Pedí uno nuevo abajo, con tu mail.' });
      }).catch(() => {});
    } else if (this.bsSesion()) {
      this.bsFetch('/chequeo/historial').then(({ status, j }) => {
        if (status === 401) { try { localStorage.removeItem('bs_chequeos_sesion'); } catch (e) {} this.setState({ email: '' }); return; }
        if (j && j.ok) { this.bsMerge(j.historial); this.setState({ all: this.bsLoadAll(), email: j.email, cons: j.consentimientos, baja: j.baja, srv: j }); }
      }).catch(() => {});
    }
  }
  /* Guardado: con sesión es automático; sin sesión pide mail + casilla obligatoria */
  bsGuardar(auto) {
    const a = this.state.answers;
    if (this.bsSesion()) {
      this.setState({ save: 'guardando' });
      this.bsFetch('/chequeo/guardar', { quiz: this.QUIZ, respuestas: a, fecha: this.bsHoy() }).then(({ status, j }) => {
        if (j && j.ok) { this.bsMerge(j.historial); this.setState({ save: 'guardado', all: this.bsLoadAll(), srv: j }); }
        else if (status === 401) { try { localStorage.removeItem('bs_chequeos_sesion'); } catch (e) {} this.setState({ save: '', email: '' }); }
        else this.setState({ save: 'error' });
      }).catch(() => this.setState({ save: 'error' }));
      return;
    }
    if (auto) return;
    if (!this.state.cG) { this.setState({ msg: 'Para guardarlo, marcá la primera casilla.' }); return; }
    const inp = document.querySelector('#bs-root input[type=email]') || document.querySelector('input[type=email]');
    const email = inp ? String(inp.value || '').trim() : '';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { this.setState({ msg: 'Revisá tu mail.' }); if (inp) inp.focus(); return; }
    // primera vez: también viajan los resultados que estaban solo en este navegador
    const all = this.bsLoadAll(), historial = [];
    Object.keys(all).forEach((q) => (all[q] || []).forEach((e) => { if (Array.isArray(e.a) && e.a.length === 8 && !(q === this.QUIZ && e.d === this.bsHoy())) historial.push({ quiz: q, respuestas: e.a, fecha: e.d }); }));
    this.setState({ save: 'guardando', msg: '' });
    this.bsFetch('/chequeo/guardar', { quiz: this.QUIZ, respuestas: a, fecha: this.bsHoy(), email, historial: historial.slice(-60),
      consent: { guardar: true, novedades: !!this.state.cN, version: this.state.casillasVersion || this.CASILLAS_VERSION || 'v1' } }).then(({ j }) => {
      if (j && j.ok) { this.setState({ save: 'pendiente', mailEnviado: email }); this.bsTrack('generate_lead', { metodo: 'mail' }); }
      else this.setState({ save: 'error', msg: j && j.error === 'email' ? 'Revisá tu mail.' : 'No pudimos guardarlo. Probá de nuevo en un rato.' });
    }).catch(() => this.setState({ save: 'error', msg: 'No pudimos guardarlo. Probá de nuevo en un rato.' }));
  }
  bsPedirEnlace() {
    const inp = document.querySelector('#bs-root input[name=bs-entrar]');
    const email = inp ? String(inp.value || '').trim() : '';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { if (inp) inp.focus(); return; }
    this.bsFetch('/chequeo/enlace', { email, quiz: this.QUIZ }).catch(() => {});
    this.setState({ enlacePedido: email });
  }
  bsConsulta(esp) {
    this.bsFetch('/chequeo/consulta', { especialidad: esp, quiz: this.QUIZ }).catch(() => {});
    this.bsTrack('consulta_profesional', { especialidad: esp });
    this.setState({ consulta: 'enviada' });
  }

  /* ---------- botones del resultado ---------- */
  bsAgendar() {
    const def = this.bsDef(), all = this.state.all || {}, h = all[this.QUIZ] || [];
    const last = h[h.length - 1]; const start = (last && (last.p || last.d)) || this.bsHoy();
    const d = this.MOTOR.sumarDias(start, 21).replace(/-/g, '');
    const url = 'https://briosoma.com.ar' + def.ruta;
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//BrioSoma//Chequeos//ES', 'BEGIN:VEVENT',
      'UID:' + this.QUIZ + '-' + d + '@briosoma.com.ar', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z',
      'DTSTART;VALUE=DATE:' + d, 'SUMMARY:' + def.titulo + ' (BríoSoma)', 'DESCRIPTION:Repetí tu chequeo y mirá tu evolución: ' + url, 'URL:' + url,
      'BEGIN:VALARM', 'TRIGGER:PT9H', 'ACTION:DISPLAY', 'DESCRIPTION:' + def.titulo, 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    try {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
      a.download = 'proximo-chequeo-briosoma.ics'; document.body.appendChild(a); a.click(); a.remove();
    } catch (e) {}
    this.bsTrack('agendar_chequeo');
  }
  bsImprimir(v) {
    const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const def = this.bsDef();
    const hab = (v.habits || []).map((h) => '<li><b>' + esc(h.title) + '</b>: ' + esc(h.text) + '</li>').join('');
    const evo = (v.evoBars || []).map((e) => esc(e.date) + ': ' + e.i).join(' · ');
    const html = '<!doctype html><html lang="es"><head><meta charset="utf-8"><title>' + esc(def.titulo) + '</title><style>body{font:15px/1.55 Arial,sans-serif;color:#222;max-width:640px;margin:32px auto;padding:0 20px}h1{font:600 24px Georgia,serif}h2{font:600 18px Georgia,serif;margin-top:24px}small{color:#666}</style></head><body>'
      + '<p><b>BríoSoma</b> · ' + esc(this.bsFmt(this.bsHoy())) + '</p><h1>' + esc(def.titulo) + '</h1>'
      + '<p>Índice: <b>' + v.index + ' de 100</b> · ' + esc(v.result.titulo) + '</p><p>' + esc(v.result.texto) + '</p>'
      + (v.sides ? '<p>Tu día: ' + v.dayIndex + ' de 100 · Tu noche: ' + v.nightIndex + ' de 100</p>' : '')
      + (evo ? '<h2>Tu evolución</h2><p>' + evo + '</p>' : '')
      + '<h2>' + esc(v.habitsTitle) + '</h2><ol>' + hab + '</ol>'
      + '<p>Próximo chequeo para comparar: desde el ' + esc(v.nextDate) + '.</p>'
      + '<p><small>' + esc(def.aviso) + '</small></p><script>onload=function(){print()}<\/script></body></html>';
    const w = window.open('', '_blank');
    if (w) { w.document.write(html); w.document.close(); }
    this.bsTrack('imprimir_chequeo');
  }

  /* ---------- ciclo de vida ---------- */
  constructor(props) {
    super(props);
    this.init();
    const all = this.bsLoadAll();
    this.state = { step: -1, answers: [], all, save: '', cG: false, cN: false, msg: '', email: '', consulta: '', aviso: '', defs: null };
    this.bsCargar();
  }
  componentDidMount() {
    this.startVideos = () => {
      document.querySelectorAll('video').forEach((v) => {
        if (v.dataset.ready) return;
        v.dataset.ready = '1';
        v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true;
        v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
        const go = () => { const p = v.play(); if (p && p.catch) p.catch(() => {}); };
        if ('IntersectionObserver' in window) {
          new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) go(); else v.pause(); }), { threshold: 0.2 }).observe(v);
        }
        go();
      });
    };
    this.startVideos();
    this.videoTimer = setInterval(this.startVideos, 1000);
  }
  componentWillUnmount() { clearInterval(this.videoTimer); }

  renderVals() {
    const M = this.MOTOR, def = this.bsDef(), Q = def.preguntas, N = Q.length;
    const { step, answers } = this.state;
    const all = this.state.all || {}, h = Array.isArray(all[this.QUIZ]) ? all[this.QUIZ] : [];
    const t = this.bsHoy(), res = step >= N;
    const logged = !!(this.bsSesion() && this.state.email);

    // Respuestas ya dadas en otro chequeo en los últimos 21 días
    const recientes = [];
    Object.keys(all).forEach((q) => (all[q] || []).forEach((e) => { if (q !== this.QUIZ && e.k) recientes.push({ fecha: e.d, claves: e.k }); }));
    const pre = M.premarcar(def, recientes, t);
    // respuestas dadas en otro celular o compu: las trae el servidor
    const sp = this.state.srv && this.state.srv.premarcadas && this.state.srv.premarcadas[this.QUIZ];
    if (Array.isArray(sp)) sp.forEach((x, i) => { if (pre[i] == null && x != null) pre[i] = x; });

    // Chequeos abiertos (los nuevos se abren de a uno por vuelta de 21 días)
    const fechas = []; Object.keys(all).forEach((q) => (all[q] || []).forEach((e) => fechas.push(e.d)));
    const abiertos = M.desbloqueados(fechas, t, this.state.indice || this.INDICE);
    const bloqueado = !abiertos.includes(this.QUIZ);

    const ev = res ? M.evaluar(def, answers) : null;
    const lp = h[h.length - 1];
    const cur = res ? lp : null, prev = res && h.length > 1 ? h[h.length - 2] : null;
    const v = {
      def, isIntro: step === -1 && !bloqueado, isLocked: step === -1 && bloqueado, isQuestion: step >= 0 && step < N, isResult: res,
      aviso: this.state.aviso, hasAviso: !!this.state.aviso, logged, email: this.state.email,
      hasHist: !!lp && !res, backText: '', backSub: '', hasPrev: !!prev, evoText: '', evoSides: '', evoBars: [], evoAria: '', changes: [], hasChanges: false,
    };
    if (lp) {
      const start = lp.p || lp.d, next = M.sumarDias(start, 21);
      v.backText = 'Tu último chequeo fue el ' + this.bsFmt(lp.d) + ', con un índice de ' + lp.i + '.';
      v.backSub = M.dias(start, t) < 21 ? 'Tu próximo chequeo para comparar es desde el ' + this.bsFmt(next) + '. Si lo hacés hoy, reemplaza el de este período.'
        : 'Ya pasaron ' + M.dias(lp.d, t) + ' días: es un buen momento para ver cómo cambió.';
    }
    v.nextDate = this.bsFmt(M.sumarDias(res && cur ? (cur.p || cur.d) : t, 21));
    // Cuándo se abre (para un chequeo todavía cerrado)
    if (bloqueado) {
      const orden = (this.state.indice || this.INDICE).orden_desbloqueo, pos = orden.indexOf(this.QUIZ);
      const primero = fechas.slice().sort()[0];
      v.lockText = primero ? 'Se abre en tu ' + (pos + 2) + 'ª vuelta de chequeos, desde el ' + this.bsFmt(M.sumarDias(primero, 21 * (pos + 1))) + ', si para entonces hiciste uno en cada vuelta.'
        : 'Se abre después de tu primer chequeo, en tu próxima vuelta de 21 días.';
      v.abiertosLinks = abiertos.map((id) => ({ titulo: (this.bsDef(id) || {}).titulo || id, href: (this.bsDef(id) || {}).ruta || '/' }));
    }
    if (prev) {
      const dlt = cur.i - prev.i;
      v.evoText = dlt > 0 ? 'Tu índice subió ' + dlt + ' puntos desde el ' + this.bsFmt(prev.d) + '.'
        : dlt < 0 ? 'Tu índice bajó ' + (-dlt) + ' puntos desde el ' + this.bsFmt(prev.d) + '. Revisá qué cambió y volvé a los hábitos de abajo.'
        : 'Tu índice se mantiene igual que el ' + this.bsFmt(prev.d) + '.';
      if (prev.day != null && cur.day != null) {
        const sg = (n) => (n > 0 ? '+' : '') + n;
        v.evoSides = 'Tu día: ' + prev.day + ' → ' + cur.day + ' (' + sg(cur.day - prev.day) + '). Tu noche: ' + prev.night + ' → ' + cur.night + ' (' + sg(cur.night - prev.night) + ').';
      }
      const shown = h.slice(-6);
      v.evoBars = shown.map((e, k) => ({ i: e.i, date: this.bsFmt(e.d),
        style: 'width: 100%; max-width: 44px; border-radius: 8px 8px 0 0; height: ' + Math.max(4, Math.round(e.i * 1.2)) + 'px; background: ' + (k === shown.length - 1 ? '#A86344' : '#37644D') + ';' }));
      v.evoAria = 'Índice en cada chequeo: ' + shown.map((e) => this.bsFmt(e.d) + ' ' + e.i).join(', ');
      v.changes = Q.map((q, k) => ({ q: q.texto, o: q.opciones, a: prev.a[k], b: cur.a[k] }))
        .filter((c) => c.a != null && c.b != null && c.a !== c.b).sort((x, y) => (x.b - x.a) - (y.b - y.a)).slice(0, 4)
        .map((c) => ({ q: c.q, from: c.o[c.a], to: c.o[c.b] }));
      v.hasChanges = v.changes.length > 0;
    }

    // Pregunta actual (con la respuesta ya marcada si la diste hace poco en otro chequeo)
    const sel = step >= 0 && step < N ? (answers[step] != null ? answers[step] : pre[step]) : null;
    v.preMarked = step >= 0 && step < N && answers[step] == null && pre[step] != null;
    v.q = step >= 0 && step < N ? Q[step] : Q[0];
    v.qNum = step + 1; v.qTotal = N;
    v.barStyle = 'height: 8px; border-radius: 4px; background: #A86344; width: ' + Math.round(((step + 1) / N) * 100) + '%;';
    const avanzar = (val) => {
      const next = answers.slice(); next[step] = val;
      if (step + 1 >= N) {
        const allN = this.bsRecord(next);
        this.setState({ answers: next, step: step + 1, all: allN, save: '' });
        setTimeout(() => { try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { window.scrollTo(0, 0); } }, 60);
        if (this.bsSesion()) setTimeout(() => this.bsGuardar(true), 0); // guardado automático
      } else this.setState({ answers: next, step: step + 1 });
    };
    v.options = step >= 0 && step < N ? v.q.opciones.map((label, val) => ({ label, pick: () => avanzar(val),
      style: 'min-height: 60px; width: 100%; text-align: left; padding: 14px 18px; border-radius: 14px; cursor: pointer; font-size: 17px; font-weight: 500; font-family: Montserrat, Arial, sans-serif; color: #17382C; '
        + (sel === val ? 'background: #E4ECE6; border: 2.5px solid #17382C;' : 'background: #FFFFFF; border: 1.5px solid #C9D6CC;') })) : [];
    v.keep = () => avanzar(pre[step]);
    v.back = () => this.setState({ step: step - 1 });
    v.start = () => this.setState({ step: 0, answers: [], save: '', msg: '', consulta: '' });
    v.restart = () => this.setState({ step: -1, answers: [], save: '', msg: '', consulta: '' });
    v.startLabel = h.length ? 'Hacer el chequeo de hoy' : 'Empezar';

    // Resultado
    if (ev) {
      v.index = ev.indice; v.result = ev; v.pro = ev.profesional;
      v.ringStyle = 'background: conic-gradient(#A86344 0% ' + ev.indice + '%, #37644D ' + ev.indice + '% 100%);';
      v.sides = ev.dia != null; v.dayIndex = ev.dia; v.nightIndex = ev.noche;
      v.dayBar = 'height: 10px; border-radius: 5px; background: #F8F7DE; width: ' + (ev.dia || 0) + '%;';
      v.nightBar = 'height: 10px; border-radius: 5px; background: #F8F7DE; width: ' + (ev.noche || 0) + '%;';
      const esc = def.escala || ['4', '3', '2', '1'];
      v.scale = esc.map((label, i) => ({ label, style: 'text-align: center; font-size: 11px; font-weight: 600; padding: 6px 2px; border-radius: 8px; '
        + (4 - ev.resultado === i ? 'background: #F8F7DE; color: #17382C;' : 'background: #37644D; color: #C9D6CC;') }));
      v.hasScale = !!def.escala;
      v.habits = ev.habitos.map((x) => ({ n: x.n, title: x.titulo, text: x.texto, why: x.porque, side: x.lado === 'dia' ? 'DE DÍA' : x.lado === 'noche' ? 'DE NOCHE' : '' }));
      v.habitsTitle = ev.resultado === 1 ? 'Tus ' + v.habits.length + ' hábitos para sostenerlo' : ev.resultado === 3 ? 'Tu plan de 3 semanas, de a un hábito' : 'Tus ' + v.habits.length + ' hábitos para esta semana';
      const P = this.PRODUCTOS || {};
      v.product = ev.producto && P[ev.producto] ? Object.assign({ text: ev.productoTexto }, P[ev.producto]) : null;
      v.hasProduct = !!v.product;
      v.especialidad = def.especialidad || 'medico';
      v.espTexto = { medico: 'un médico o médica', nutricionista: 'un nutricionista', entrenador: 'un entrenador', salud_mental: 'un profesional de la salud mental' }[v.especialidad];
    }
    v.onPrint = () => this.bsImprimir(v);
    v.onAgendar = () => this.bsAgendar();
    v.consultaElegir = this.state.consulta === '';
    v.consultaEnviada = this.state.consulta === 'enviada';
    v.pedirConsulta = () => this.bsConsulta(v.especialidad || 'medico');

    // Guardado
    const cas = this.state.casillas || this.CASILLAS;
    v.casG = cas.guardar.replace(/ Ver política de privacidad\.$/, '') + '\u00a0'; v.casN = cas.novedades;
    v.cG = !!this.state.cG; v.cN = !!this.state.cN; v.msg = this.state.msg; v.hasMsg = !!this.state.msg;
    v.toggleG = () => this.setState({ cG: !this.state.cG, msg: '' });
    v.toggleN = () => this.setState({ cN: !this.state.cN });
    v.guardar = () => this.bsGuardar(false);
    v.showForm = !logged && (this.state.save === '' || this.state.save === 'error');
    v.saving = this.state.save === 'guardando';
    v.pendiente = this.state.save === 'pendiente';
    v.mailEnviado = this.state.mailEnviado || '';
    v.guardadoAuto = logged && (this.state.save === 'guardado' || this.state.save === 'guardando');
    v.saveError = logged && this.state.save === 'error';
    v.reintentar = () => this.bsGuardar(true);
    v.baja = this.state.baja || '';
    v.hasBaja = !!this.state.baja;
    v.pedirEnlace = () => this.bsPedirEnlace();
    v.enlacePedido = this.state.enlacePedido || '';
    v.noEnlace = !this.state.enlacePedido;
    v.panelHref = '/mis-chequeos/';
    return v;
  }
}
var __r = Component.prototype.renderVals;
Component.prototype.renderVals = function () { return BS.enhance("Chequeo.dc.html", this, __r.call(this)); };
return Component; } });
BS.register("Energia.dc.html", { tpl: "<div class=\"bs-page bs-page-energia\" style=\"width: 100%; box-sizing: border-box; background: #FFFFFF; font-family: Montserrat, Arial, sans-serif; color: #36454F; font-size: 17px; line-height: 1.55\">\n\n<header style=\"display: flex; align-items: center; justify-content: space-between; padding: 14px 16px; border-bottom: 1px solid #E6E4CF\">\n<a href=\"/\" style=\"font-family: Lora, Georgia, serif; font-size: 22px; font-weight: 600; color: #17382C; text-decoration: none\">BríoSoma</a>\n<a href=\"/mis-chequeos/\" style=\"font-size: 14px; font-weight: 600; white-space: nowrap; color: #5E5A8B\">Mis chequeos</a>\n</header>\n\n<sc-if value=\"{{ hasAviso }}\" hint-placeholder-val=\"{{ false }}\">\n<div role=\"status\" style=\"margin: 12px 16px 0; padding: 12px 14px; border-radius: 12px; background: #E4ECE6; color: #17382C; font-size: 15px; font-weight: 600\">{{ aviso }}</div>\n</sc-if>\n\n<sc-if value=\"{{ isIntro }}\" hint-placeholder-val=\"{{ true }}\">\n<section style=\"display: flex; flex-direction: column; gap: 14px; padding: 0 0 24px\">\n<div style=\"height: 260px; background: #E9E8F2\"><video src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/chequeo-escritorio-loop-16x9.mp4\" poster=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/chequeo-escritorio-poster.jpg\" autoplay muted loop playsinline aria-label=\"Escritorio con luz de la mañana\" style=\"width: 100%; height: 100%; object-fit: cover; display: block; background: #E9E8F2\"></video></div>\n<div style=\"padding: 8px 16px 0; display: flex; flex-direction: column; gap: 12px\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #5E5A8B\">8 PREGUNTAS · 2 MINUTOS · 5 RESPUESTAS</p>\n<h1 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 30px; line-height: 1.2; color: #17382C\">¿Cómo está tu energía mental?</h1>\n<p style=\"margin: 0\">Pensá en las últimas 3 semanas. Cada pregunta tiene 5 respuestas, de la mejor a la más difícil. Al final ves tu índice, los hábitos que más te pueden ayudar y, si ya lo hiciste antes, cómo cambió. No te pedimos ningún dato para empezar.</p>\n<sc-if value=\"{{ hasHist }}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"padding: 14px 16px; border-radius: 14px; background: #F8F7DE; display: flex; flex-direction: column; gap: 6px\">\n<p style=\"margin: 0\"><b>Hola de nuevo.</b> {{ backText }}</p>\n<p style=\"margin: 0; font-size: 13px\">{{ backSub }}</p>\n</div>\n</sc-if>\n<button type=\"button\" onClick=\"{{ start }}\" style=\"height: 56px; border-radius: 28px; border: none; background: #17382C; color: #FFFFFF; font-size: 18px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">{{ startLabel }}</button>\n<p style=\"margin: 0; font-size: 13px\">Es un autochequeo orientativo, no un diagnóstico.</p>\n</div>\n</section>\n</sc-if>\n\n<sc-if value=\"{{ isLocked }}\" hint-placeholder-val=\"{{ false }}\">\n<section style=\"display: flex; flex-direction: column; gap: 14px; padding: 0 0 24px\">\n<div style=\"height: 260px; background: #E9E8F2\"><video src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/chequeo-escritorio-loop-16x9.mp4\" poster=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/chequeo-escritorio-poster.jpg\" autoplay muted loop playsinline aria-label=\"Escritorio con luz de la mañana\" style=\"width: 100%; height: 100%; object-fit: cover; display: block; background: #E9E8F2\"></video></div>\n<div style=\"padding: 8px 16px 0; display: flex; flex-direction: column; gap: 12px\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #5E5A8B\">SE ABRE MÁS ADELANTE</p>\n<h1 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 30px; line-height: 1.2; color: #17382C\">¿Cómo está tu energía mental?</h1>\n<p style=\"margin: 0\">Los chequeos nuevos se abren de a uno, cada 21 días, para que trabajes un tema por vez. {{ lockText }}</p>\n<p style=\"margin: 0; font-weight: 600; color: #17382C\">Mientras tanto, podés hacer estos:</p>\n<sc-for list=\"{{ abiertosLinks }}\" as=\"l\" hint-placeholder-count=\"3\">\n<a href=\"{{ l.href }}\" style=\"min-height: 52px; border-radius: 14px; border: 1.5px solid #C9D6CC; display: flex; align-items: center; padding: 0 16px; font-weight: 600; text-decoration: none\">{{ l.titulo }}</a>\n</sc-for>\n</div>\n</section>\n</sc-if>\n\n<sc-if value=\"{{ isQuestion }}\" hint-placeholder-val=\"{{ false }}\">\n<section style=\"padding: 18px 16px 24px; display: flex; flex-direction: column; gap: 14px\">\n<div style=\"display: flex; justify-content: space-between; align-items: center\">\n<button type=\"button\" onClick=\"{{ back }}\" style=\"min-height: 44px; padding: 0 4px; border: none; background: transparent; color: #17382C; font-size: 15px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">← Atrás</button>\n<span style=\"font-size: 14px\">Pregunta {{ qNum }} de {{ qTotal }}</span>\n</div>\n<div style=\"height: 8px; border-radius: 4px; background: #E4ECE6\"><div style=\"{{ barStyle }}\"></div></div>\n<h2 style=\"margin: 8px 0 4px; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 26px; line-height: 1.25; color: #17382C\">{{ q.texto }}</h2>\n<sc-if value=\"{{ preMarked }}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"padding: 12px 14px; border-radius: 12px; background: #F8F7DE; display: flex; flex-direction: column; gap: 8px; font-size: 15px\">\n<span>Esto ya lo respondiste hace poco en otro chequeo. Lo dejamos marcado: si cambió, tocá otra respuesta.</span>\n<button type=\"button\" onClick=\"{{ keep }}\" style=\"align-self: flex-start; min-height: 48px; border-radius: 24px; border: 1.5px solid #17382C; background: #FFFFFF; color: #17382C; font-size: 15px; padding: 0 16px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Sigue igual</button>\n</div>\n</sc-if>\n<sc-for list=\"{{ options }}\" as=\"o\" hint-placeholder-count=\"5\">\n<button type=\"button\" onClick=\"{{ o.pick }}\" style=\"{{ o.style }}\">{{ o.label }}</button>\n</sc-for>\n</section>\n</sc-if>\n\n<sc-if value=\"{{ isResult }}\" hint-placeholder-val=\"{{ false }}\">\n<section style=\"display: flex; flex-direction: column\">\n<div style=\"padding: 24px 16px; background: #2F2C55; color: #F8F7DE; display: flex; flex-direction: column; gap: 10px\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #C9D6CC; text-align: center\">TU ÍNDICE DE ENERGÍA MENTAL</p>\n<div style=\"align-self: center; width: 190px; height: 190px; border-radius: 95px; display: flex; align-items: center; justify-content: center; {{ ringStyle }}\">\n<div style=\"width: 156px; height: 156px; border-radius: 78px; background: #2F2C55; display: flex; flex-direction: column; align-items: center; justify-content: center\">\n<span style=\"font-family: Lora, Georgia, serif; font-weight: 600; font-size: 58px; line-height: 1\">{{ index }}</span>\n<span style=\"font-size: 14px; color: #C9D6CC\">de 100</span>\n</div>\n</div>\n<sc-if value=\"{{ hasScale }}\" hint-placeholder-val=\"{{ true }}\">\n<div style=\"display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 4px; margin-top: 6px\">\n<sc-for list=\"{{ scale }}\" as=\"b\" hint-placeholder-count=\"4\"><span style=\"{{ b.style }}\">{{ b.label }}</span></sc-for>\n</div>\n</sc-if>\n<h1 style=\"margin: 6px 0 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 30px; line-height: 1.2\">{{ result.titulo }}</h1>\n<p style=\"margin: 0\">{{ result.texto }}</p>\n</div>\n\n<sc-if value=\"{{ hasPrev }}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"margin: 16px 16px 0; padding: 16px; border-radius: 16px; border: 1px solid #C9D6CC; display: flex; flex-direction: column; gap: 12px\">\n<h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 24px; color: #17382C\">Tu evolución</h2>\n<p style=\"margin: 0\">{{ evoText }}</p>\n<sc-if value=\"{{ evoSides }}\" hint-placeholder-val=\"{{ false }}\"><p style=\"margin: 0; font-size: 15px\">{{ evoSides }}</p></sc-if>\n<div role=\"img\" aria-label=\"{{ evoAria }}\" style=\"display: flex; align-items: flex-end; gap: 10px; height: 170px; padding: 0 4px; border-bottom: 1px solid #E4ECE6\">\n<sc-for list=\"{{ evoBars }}\" as=\"e\" hint-placeholder-count=\"3\">\n<div style=\"flex: 1; min-width: 0; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; gap: 4px\">\n<span style=\"font-family: Lora, Georgia, serif; font-weight: 600; font-size: 18px; color: #17382C\">{{ e.i }}</span>\n<div style=\"{{ e.style }}\"></div>\n</div>\n</sc-for>\n</div>\n<div style=\"display: flex; gap: 10px; padding: 0 4px; margin-top: -6px\">\n<sc-for list=\"{{ evoBars }}\" as=\"e\" hint-placeholder-count=\"3\"><span style=\"flex: 1; min-width: 0; text-align: center; font-size: 12px; color: #5B6B63\">{{ e.date }}</span></sc-for>\n</div>\n<sc-if value=\"{{ hasChanges }}\" hint-placeholder-val=\"{{ true }}\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #37644D\">QUÉ CAMBIÓ EN TUS RESPUESTAS</p>\n<sc-for list=\"{{ changes }}\" as=\"ch\" hint-placeholder-count=\"3\">\n<div style=\"display: flex; flex-direction: column; gap: 2px; padding: 10px 12px; border-radius: 12px; background: #F8F7DE; font-size: 15px\">\n<span>{{ ch.q }}</span>\n<span style=\"font-weight: 600; color: #17382C\">{{ ch.from }} → {{ ch.to }}</span>\n</div>\n</sc-for>\n</sc-if>\n<p style=\"margin: 0; font-size: 13px\">Guardamos un resultado cada 21 días. Son tus propias respuestas: sirven para ver tu tendencia, no son una medición médica.</p>\n</div>\n</sc-if>\n\n<sc-if value=\"{{ pro }}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"margin: 16px 16px 0; padding: 14px 16px; border-radius: 14px; border: 2px solid #A86344; background: #FFFFFF; display: flex; flex-direction: column; gap: 6px\">\n<p style=\"margin: 0; font-weight: 600; color: #17382C\">Lo primero: consultá a un profesional</p>\n<p style=\"margin: 0; font-size: 15px\">Vale la pena que lo converses con {{ espTexto }}. Mientras tanto, estos hábitos te pueden ayudar.</p>\n</div>\n</sc-if>\n\n<div style=\"padding: 20px 16px 8px; display: flex; flex-direction: column; gap: 10px\">\n<h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 24px; color: #17382C\">{{ habitsTitle }}</h2>\n<p style=\"margin: 0; font-size: 15px\">Ordenados según tus respuestas: arriba, los que más te pueden ayudar.</p>\n<sc-for list=\"{{ habits }}\" as=\"h\" hint-placeholder-count=\"5\">\n<div style=\"display: flex; gap: 12px; padding: 14px; border-radius: 14px; background: #F8F7DE\">\n<span style=\"width: 32px; height: 32px; flex-shrink: 0; border-radius: 16px; background: #17382C; color: #FFFFFF; font-weight: 700; display: flex; align-items: center; justify-content: center; font-size: 15px\">{{ h.n }}</span>\n<span style=\"display: flex; flex-direction: column; gap: 2px\">\n<sc-if value=\"{{ h.side }}\" hint-placeholder-val=\"{{ false }}\"><span style=\"font-size: 12px; font-weight: 700; letter-spacing: 0.08em; color: #5E5A8B\">{{ h.side }}</span></sc-if>\n<span style=\"font-weight: 600; color: #17382C\">{{ h.title }}</span>\n<span style=\"font-size: 15px\">{{ h.text }}</span>\n<sc-if value=\"{{ h.why }}\" hint-placeholder-val=\"{{ false }}\"><span style=\"font-size: 13px; font-weight: 600; color: #A86344\">{{ h.why }}</span></sc-if>\n</span>\n</div>\n</sc-for>\n</div>\n\n<sc-if value=\"{{ hasProduct }}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"margin: 8px 16px 0; border-radius: 14px; border: 1px solid #C9D6CC; overflow: hidden; display: flex; flex-direction: column\">\n<img src=\"{{ product.img }}\" alt=\"{{ product.alt }}\" loading=\"lazy\" style=\"width: 100%; aspect-ratio: 4 / 5; max-height: 460px; object-fit: cover; display: block; background: #EBE5E0\">\n<div style=\"padding: 16px; display: flex; flex-direction: column; gap: 10px\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #37644D\">UN HÁBITO QUE ACOMPAÑA A LOS DEMÁS</p>\n<p style=\"margin: 0; font-size: 15px\">{{ product.text }}</p>\n<a href=\"{{ product.href }}\" style=\"min-height: 52px; border-radius: 26px; background: #17382C; color: #FFFFFF; font-weight: 600; font-size: 16px; display: flex; align-items: center; justify-content: center; text-decoration: none\">{{ product.link }}</a>\n</div>\n</div>\n</sc-if>\n\n<div style=\"margin: 20px 16px 0; padding: 18px 16px; border-radius: 16px; background: #17382C; color: #F8F7DE; display: flex; flex-direction: column; gap: 10px\">\n<sc-if value=\"{{ showForm }}\" hint-placeholder-val=\"{{ true }}\">\n<p style=\"margin: 0; font-family: Lora, Georgia, serif; font-size: 21px\">¿Guardamos tu resultado?</p>\n<p style=\"margin: 0; font-size: 15px\">Así ves tu evolución en cualquier celular o compu, y te avisamos el {{ nextDate }} para que vuelvas a hacerlo y compares. Te mandamos un mail con un enlace para confirmar: no hace falta contraseña.</p>\n<label for=\"mail-c\" style=\"font-size: 14px\">Tu mail</label>\n<input id=\"mail-c\" type=\"email\" autocomplete=\"email\" placeholder=\"nombre@mail.com\" style=\"height: 48px; border-radius: 10px; border: none; padding: 0 12px; font-size: 16px; font-family: Montserrat, Arial, sans-serif\">\n<label style=\"display: flex; gap: 10px; align-items: flex-start; font-size: 14px; cursor: pointer\"><input type=\"checkbox\" name=\"bs-guardar\" checked=\"{{ cG }}\" onClick=\"{{ toggleG }}\" style=\"width: 22px; height: 22px; flex-shrink: 0; margin: 1px 0 0\"><span>{{ casG }} <a href=\"/politica-de-privacidad/\" style=\"color: #F8F7DE; font-weight: 600\">Ver política de privacidad</a>.</span></label>\n<label style=\"display: flex; gap: 10px; align-items: flex-start; font-size: 14px; cursor: pointer\"><input type=\"checkbox\" name=\"bs-novedades\" checked=\"{{ cN }}\" onClick=\"{{ toggleN }}\" style=\"width: 22px; height: 22px; flex-shrink: 0; margin: 1px 0 0\"><span>{{ casN }} (Opcional)</span></label>\n<sc-if value=\"{{ hasMsg }}\" hint-placeholder-val=\"{{ false }}\"><p role=\"alert\" style=\"margin: 0; font-size: 14px; font-weight: 600; color: #F2C7B3\">{{ msg }}</p></sc-if>\n<button type=\"button\" onClick=\"{{ guardar }}\" style=\"height: 52px; border-radius: 26px; border: none; background: #A86344; color: #FFFFFF; font-size: 17px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Guardar y avisarme</button>\n<sc-if value=\"{{ noEnlace }}\" hint-placeholder-val=\"{{ true }}\">\n<p style=\"margin: 6px 0 0; font-size: 14px\">¿Ya guardaste antes con tu mail? Escribilo y te mandamos un enlace para entrar.</p>\n<div style=\"display: flex; gap: 8px\">\n<input name=\"bs-entrar\" type=\"email\" autocomplete=\"email\" placeholder=\"nombre@mail.com\" aria-label=\"Tu mail para entrar\" style=\"flex: 1; min-width: 0; height: 44px; border-radius: 10px; border: none; padding: 0 12px; font-size: 16px; font-family: Montserrat, Arial, sans-serif\">\n<button type=\"button\" onClick=\"{{ pedirEnlace }}\" style=\"height: 44px; border-radius: 22px; border: 1.5px solid #F8F7DE; background: transparent; color: #F8F7DE; font-size: 14px; padding: 0 14px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Entrar</button>\n</div>\n</sc-if>\n<sc-if value=\"{{ enlacePedido }}\" hint-placeholder-val=\"{{ false }}\"><p style=\"margin: 0; font-size: 14px; font-weight: 600\">Si {{ enlacePedido }} tiene chequeos guardados, te llega un enlace en unos minutos. Revisá también la carpeta de spam.</p></sc-if>\n</sc-if>\n<sc-if value=\"{{ saving }}\" hint-placeholder-val=\"{{ false }}\"><p style=\"margin: 0; font-weight: 600\">Guardando…</p></sc-if>\n<sc-if value=\"{{ pendiente }}\" hint-placeholder-val=\"{{ false }}\">\n<p style=\"margin: 0; font-family: Lora, Georgia, serif; font-size: 21px\">Revisá tu mail</p>\n<p style=\"margin: 0; font-size: 15px\">Te mandamos un enlace a <b>{{ mailEnviado }}</b>. Tocalo para confirmar y tu resultado queda guardado. Vence en una hora; si no llega, revisá la carpeta de spam.</p>\n</sc-if>\n<sc-if value=\"{{ guardadoAuto }}\" hint-placeholder-val=\"{{ false }}\">\n<p style=\"margin: 0; font-family: Lora, Georgia, serif; font-size: 21px\">Guardado en tu historial</p>\n<p style=\"margin: 0; font-size: 15px\">Quedó guardado con {{ email }}. Te avisamos el {{ nextDate }} para que lo repitas.</p>\n<a href=\"/mis-chequeos/\" style=\"color: #F8F7DE; font-weight: 600\">Ver todos mis chequeos</a>\n</sc-if>\n<sc-if value=\"{{ saveError }}\" hint-placeholder-val=\"{{ false }}\">\n<p style=\"margin: 0; font-size: 15px\">No pudimos guardarlo ahora. Quedó en este celular o compu.</p>\n<button type=\"button\" onClick=\"{{ reintentar }}\" style=\"height: 48px; border-radius: 24px; border: none; background: #A86344; color: #FFFFFF; font-size: 16px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Probar de nuevo</button>\n</sc-if>\n</div>\n\n<div style=\"padding: 18px 16px 0; display: flex; flex-direction: column; gap: 10px\">\n<button type=\"button\" onClick=\"{{ onAgendar }}\" style=\"min-height: 48px; border-radius: 24px; border: 1.5px solid #17382C; background: #FFFFFF; color: #17382C; font-size: 15px; padding: 0 16px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Agendar el próximo chequeo ({{ nextDate }})</button>\n<button type=\"button\" onClick=\"{{ onPrint }}\" style=\"min-height: 48px; border-radius: 24px; border: 1.5px solid #17382C; background: #FFFFFF; color: #17382C; font-size: 15px; padding: 0 16px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Imprimir o guardar el resumen</button>\n<sc-if value=\"{{ consultaElegir }}\" hint-placeholder-val=\"{{ true }}\">\n<button type=\"button\" onClick=\"{{ pedirConsulta }}\" style=\"min-height: 48px; border-radius: 24px; border: 1.5px solid #17382C; background: #FFFFFF; color: #17382C; font-size: 15px; padding: 0 16px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Quiero hablar con un profesional</button>\n</sc-if>\n<sc-if value=\"{{ consultaEnviada }}\" hint-placeholder-val=\"{{ false }}\">\n<p style=\"margin: 0; padding: 12px 14px; border-radius: 12px; background: #F8F7DE; font-size: 15px\">Gracias, lo anotamos. Te recomendamos hablarlo con {{ espTexto }}: llevá este resumen impreso a la consulta.</p>\n</sc-if>\n</div>\n\n<div style=\"padding: 18px 16px 32px; display: flex; flex-direction: column; gap: 10px\">\n<p style=\"margin: 0; font-weight: 600; color: #17382C\">Volvé a hacerlo en 21 días y mirá tu evolución.</p>\n<button type=\"button\" onClick=\"{{ restart }}\" style=\"min-height: 48px; border-radius: 24px; border: 1.5px solid #17382C; background: #FFFFFF; color: #17382C; font-size: 15px; padding: 0 16px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Hacerlo de nuevo</button>\n<sc-if value=\"{{ hasBaja }}\" hint-placeholder-val=\"{{ false }}\"><a href=\"{{ baja }}\" style=\"font-size: 13px\">Dejar de recibir avisos o borrar mis datos</a></sc-if>\n<p style=\"margin: 0; font-size: 13px\">Este autochequeo es orientativo y no reemplaza la consulta con un profesional de la salud. FOCUS es un suplemento dietario.</p>\n</div>\n</section>\n</sc-if>\n\n<section id=\"resenas-chequeo\" style=\"padding: 16px; display: flex; flex-direction: column; gap: 10px\">\n<h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 24px; color: #17382C\">Lo que cuentan quienes ya lo probaron</h2><div data-bs-keep data-bs-rv=\"carrusel\" data-max=\"10\">\n<div style=\"display:flex;align-items:center;gap:14px\"><span style=\"font-family:Lora,Georgia,serif;font-size:44px;font-weight:600;color:#17382C;line-height:1\">4,7</span><div style=\"display:flex;flex-direction:column;gap:2px\"><span aria-hidden=\"true\" style=\"color:#C8963E;letter-spacing:1px;font-size:18px\">★★★★★<span style=\"color:#D9D7C2\"></span></span><span style=\"font-size:13px;color:#5B6B63\">40 reseñas de compradores, pedidas por WhatsApp después de cada envío</span></div></div><div style=\"display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:6px;-webkit-overflow-scrolling:touch\"><article style=\"flex:0 0 78%;scroll-snap-align:start;background:#FAF7F0;border:1px solid #E4E9E2;border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:8px\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/bbd5965de2.jpg\" alt=\"Foto de M. L. con su frasco\" style=\"width:calc(100% + 32px);margin:-16px -16px 0;height:170px;object-fit:cover;display:block;border-radius:14px 14px 0 0\"><span style=\"font-size:12px;font-weight:600;color:#17382C;background:#EEF1EA;border-radius:999px;padding:2px 8px;align-self:flex-start\">NOCTIS</span><span aria-hidden=\"true\" style=\"color:#C8963E;letter-spacing:1px;font-size:15px\">★★★★★<span style=\"color:#D9D7C2\"></span></span><p style=\"margin:0;font-size:15px;line-height:1.5;color:#36454F;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden\">100% RECOMENDABLE!!!!</p><p style=\"margin:auto 0 0;font-size:12px;color:#5B6B63\">M. L. · Compra verificada · oct 2026</p></article><article style=\"flex:0 0 78%;scroll-snap-align:start;background:#FAF7F0;border:1px solid #E4E9E2;border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:8px\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/90d9e3bd53.jpg\" alt=\"Foto de Diego A. con su frasco\" style=\"width:calc(100% + 32px);margin:-16px -16px 0;height:170px;object-fit:cover;display:block;border-radius:14px 14px 0 0\"><span style=\"font-size:12px;font-weight:600;color:#17382C;background:#EEF1EA;border-radius:999px;padding:2px 8px;align-self:flex-start\">FOCUS</span><span aria-hidden=\"true\" style=\"color:#C8963E;letter-spacing:1px;font-size:15px\">★★★★★<span style=\"color:#D9D7C2\"></span></span><p style=\"margin:0;font-size:15px;line-height:1.5;color:#36454F;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden\">Noto que llego a la tarde con la cabeza despejada y también mejoró mi concentración y memoria de corto plazo. Excelente producto.</p><p style=\"margin:auto 0 0;font-size:12px;color:#5B6B63\">Diego A. · Compra verificada · jul 2026</p></article><article style=\"flex:0 0 78%;scroll-snap-align:start;background:#FAF7F0;border:1px solid #E4E9E2;border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:8px\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/adc85655de.jpg\" alt=\"Foto de Diego A. con su frasco\" style=\"width:calc(100% + 32px);margin:-16px -16px 0;height:170px;object-fit:cover;display:block;border-radius:14px 14px 0 0\"><span style=\"font-size:12px;font-weight:600;color:#17382C;background:#EEF1EA;border-radius:999px;padding:2px 8px;align-self:flex-start\">NOCTIS</span><span aria-hidden=\"true\" style=\"color:#C8963E;letter-spacing:1px;font-size:15px\">★★★★★<span style=\"color:#D9D7C2\"></span></span><p style=\"margin:0;font-size:15px;line-height:1.5;color:#36454F;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden\">Excelente producto. Noto que me ha facilitado volver a conciliar el sueño si me despierto a la noche, ya no me desvelo. Y también me despierto a la mañana con la sensación de haber descansado profundamente.</p><p style=\"margin:auto 0 0;font-size:12px;color:#5B6B63\">Diego A. · Compra verificada · jul 2026</p></article><article style=\"flex:0 0 78%;scroll-snap-align:start;background:#FAF7F0;border:1px solid #E4E9E2;border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:8px\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/8470348c59.jpg\" alt=\"Foto de Natalia F. con su frasco\" style=\"width:calc(100% + 32px);margin:-16px -16px 0;height:170px;object-fit:cover;display:block;border-radius:14px 14px 0 0\"><span style=\"font-size:12px;font-weight:600;color:#17382C;background:#EEF1EA;border-radius:999px;padding:2px 8px;align-self:flex-start\">NOCTIS</span><span aria-hidden=\"true\" style=\"color:#C8963E;letter-spacing:1px;font-size:15px\">★★★★★<span style=\"color:#D9D7C2\"></span></span><p style=\"margin:0;font-size:15px;line-height:1.5;color:#36454F;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden\">Excelente producto, a los pocos días de empezar a tomarlo sentí que el cuerpo se relajaba por completo al dormir y me levantaba más descansada. Lo recomiendo</p><p style=\"margin:auto 0 0;font-size:12px;color:#5B6B63\">Natalia F. · Compra verificada · jun 2026</p></article><article style=\"flex:0 0 78%;scroll-snap-align:start;background:#FAF7F0;border:1px solid #E4E9E2;border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:8px\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/5df50fe673.jpg\" alt=\"Foto de Rodolfo R. con su frasco\" style=\"width:calc(100% + 32px);margin:-16px -16px 0;height:170px;object-fit:cover;display:block;border-radius:14px 14px 0 0\"><span style=\"font-size:12px;font-weight:600;color:#17382C;background:#EEF1EA;border-radius:999px;padding:2px 8px;align-self:flex-start\">FOCUS</span><span aria-hidden=\"true\" style=\"color:#C8963E;letter-spacing:1px;font-size:15px\">★★★<span style=\"color:#D9D7C2\">★★</span></span><p style=\"margin:0;font-size:15px;line-height:1.5;color:#36454F;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden\">Buen producto, le falta un poco de energía. Lo voy a repetir.</p><p style=\"margin:auto 0 0;font-size:12px;color:#5B6B63\">Rodolfo R. · Compra verificada · mar 2026</p></article><article style=\"flex:0 0 78%;scroll-snap-align:start;background:#FAF7F0;border:1px solid #E4E9E2;border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:8px\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/435c0dc064.jpg\" alt=\"Foto de Clara R. con su frasco\" style=\"width:calc(100% + 32px);margin:-16px -16px 0;height:170px;object-fit:cover;display:block;border-radius:14px 14px 0 0\"><span style=\"font-size:12px;font-weight:600;color:#17382C;background:#EEF1EA;border-radius:999px;padding:2px 8px;align-self:flex-start\">FOCUS</span><span aria-hidden=\"true\" style=\"color:#C8963E;letter-spacing:1px;font-size:15px\">★★★★★<span style=\"color:#D9D7C2\"></span></span><p style=\"margin:0;font-size:15px;line-height:1.5;color:#36454F;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden\">Excelente producto! Me ayuda a mantenerme activa en el trabajo y con claridad mental.</p><p style=\"margin:auto 0 0;font-size:12px;color:#5B6B63\">Clara R. · Compra verificada · mar 2026</p></article><article style=\"flex:0 0 78%;scroll-snap-align:start;background:#FAF7F0;border:1px solid #E4E9E2;border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:8px\"><span style=\"font-size:12px;font-weight:600;color:#17382C;background:#EEF1EA;border-radius:999px;padding:2px 8px;align-self:flex-start\">NOCTIS</span><span aria-hidden=\"true\" style=\"color:#C8963E;letter-spacing:1px;font-size:15px\">★★★★★<span style=\"color:#D9D7C2\"></span></span><p style=\"margin:0;font-size:15px;line-height:1.5;color:#36454F;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden\">Muy buena atención y llegó rápido</p><p style=\"margin:auto 0 0;font-size:12px;color:#5B6B63\">Lourdes Y. · Compra verificada · sep 2026</p></article><article style=\"flex:0 0 78%;scroll-snap-align:start;background:#FAF7F0;border:1px solid #E4E9E2;border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:8px\"><span style=\"font-size:12px;font-weight:600;color:#17382C;background:#EEF1EA;border-radius:999px;padding:2px 8px;align-self:flex-start\">NOCTIS</span><span aria-hidden=\"true\" style=\"color:#C8963E;letter-spacing:1px;font-size:15px\">★★★<span style=\"color:#D9D7C2\">★★</span></span><p style=\"margin:0;font-size:15px;line-height:1.5;color:#36454F;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden\">Lo estuve tomando dos semanas dos cápsulas y me mejoró los despertares pero la calidad del sueño no fue buena y me daba una resaca en el día, difícil de explicar, como si estuviera despierto y dormido a la vez. Ahora pasé a una cápsula y le agrego otra de glicinato de magnesio solo, de esta forma va mejor</p><p style=\"margin:auto 0 0;font-size:12px;color:#5B6B63\">Gustavo M. · Compra verificada · ago 2026</p></article></div>\n</div></section>\n\n<footer style=\"padding: 4px 16px 32px; background: #17382C; color: #F8F7DE\">\n<div style=\"grid-column: 1 / -1; margin-top: 18px; padding-top: 18px; border-top: 1px solid #37644D; display: flex; flex-direction: column; gap: 12px; font-size: 13px; line-height: 1.5; color: #C9D6CC\">\n<div style=\"display: flex; flex-direction: column; gap: 8px\"><span style=\"font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: #F8F7DE\">MEDIOS DE PAGO</span><div style=\"display: flex; flex-wrap: wrap; gap: 6px\" aria-label=\"Medios de pago\"><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/b937c93e17.png\" alt=\"Mercado Pago\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/87b57bba3d.png\" alt=\"Visa\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/edc90be409.png\" alt=\"Mastercard\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/ca19bde2c0.png\" alt=\"American Express\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/80c0ff649b.png\" alt=\"Diners Club\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/af7006e633.png\" alt=\"Banelco\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/5828757099.png\" alt=\"Cabal\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/99f1091980.png\" alt=\"Link\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/b8960ea4d0.png\" alt=\"Naranja X\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/bc11b1d0be.png\" alt=\"Nativa\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/02419fec81.png\" alt=\"Cencosud\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/ecfe785188.png\" alt=\"Argencard\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/1aaf53f009.png\" alt=\"Cabal Débito\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/1279c76687.png\" alt=\"Provincia NET\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/a34223ab1a.png\" alt=\"Maestro\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/dc8fa6c066.png\" alt=\"Visa Débito\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/74dd55fb50.png\" alt=\"Pago Fácil\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/be977954be.png\" alt=\"Rapipago\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span></div><span style=\"font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: #F8F7DE\">ENVÍOS</span><div style=\"display: flex; flex-wrap: wrap; gap: 6px\" aria-label=\"Envíos\"><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 80px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/e890c634ca.png\" alt=\"Bluemail\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span></div></div>\n<div style=\"display: flex; flex-wrap: wrap; gap: 10px 18px; align-items: center\">\n<a href=\"/contacto/?order_cancellation_without_id=true\" style=\"display: inline-flex; align-items: center; min-height: 44px; padding: 0 16px; border-radius: 22px; border: 1.5px solid #F8F7DE; color: #F8F7DE; font-weight: 600; font-size: 14px; text-decoration: none\">Botón de arrepentimiento</a>\n<a href=\"/terminos-y-condiciones/\" style=\"color: #F8F7DE\">Términos y condiciones</a>\n<a href=\"/politica-de-privacidad/\" style=\"color: #F8F7DE\">Política de privacidad</a>\n<a href=\"/politica-de-devolucion/\" style=\"color: #F8F7DE\">Cambios y devoluciones</a>\n<a href=\"/nuestra-filosofia/\" style=\"color: #F8F7DE\">Quiénes somos</a>\n\n</div>\n<div style=\"display: flex; gap: 14px; align-items: flex-start\">\n<a href=\"http://qr.afip.gob.ar/?qr=2ixuvOLV6cM0JWPS6Zj6Yw,,\" target=\"_F960AFIPInfo\" rel=\"noopener\" style=\"flex-shrink: 0; display: block; width: 64px; background: #FFFFFF; border-radius: 6px; overflow: hidden\"><img src=\"https://www.afip.gob.ar/images/f960/DATAWEB.jpg\" alt=\"Data Fiscal\" border=\"0\" style=\"width: 64px; height: auto; display: block\"></a>\n<p style=\"margin: 0\">BRIOSOMA S.R.L. · CUIT 30-71906101-6 · IVA Responsable Inscripto · Nicaragua 4817, Ciudad Autónoma de Buenos Aires · <a href=\"mailto:info@briosoma.com.ar\" style=\"color: #F8F7DE\">info@briosoma.com.ar</a> · Tel. y WhatsApp <a href=\"https://wa.me/5491121686310\" style=\"color: #F8F7DE\">11 2168-6310</a></p>\n</div>\n<p style=\"margin: 0\">Defensa de las y los consumidores: para reclamos ingresá <a href=\"https://www.argentina.gob.ar/produccion/defensadelconsumidor/formulario\" style=\"color: #F8F7DE\">aquí</a>. En la Ciudad de Buenos Aires, línea gratuita 147.</p>\n<p style=\"margin: 0\">© 2026 BríoSoma. Precios en pesos argentinos con IVA incluido.</p>\n</div>\n</footer>\n</div>", logic: function (DCLogic, BS) {
// BríoSoma · Motor de autochequeos (lo usan el servidor y la web, el mismo código).
// Recibe la definición de un chequeo (definiciones/*.json) y las 8 respuestas (0 = mejor, 4 = más difícil).

const BS_MOTOR = (() => {
  const DIAS = 21;
  const iso = (d) => new Date(d).toISOString().slice(0, 10);
  const sumarDias = (f, n) => { const d = new Date(f + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return iso(d); };
  const dias = (a, b) => Math.round((new Date(b + "T12:00:00Z") - new Date(a + "T12:00:00Z")) / 86400000);
  const pct = (pts, max) => Math.round(((max - pts) / max) * 100);

  function validarRespuestas(def, r) {
    if (!Array.isArray(r) || r.length !== def.preguntas.length) return null;
    const out = r.map((x) => Number(x));
    return out.every((x) => Number.isInteger(x) && x >= 0 && x <= 4) ? out : null;
  }

  // Resultado completo de un chequeo
  function evaluar(def, respuestas) {
    const a = validarRespuestas(def, respuestas);
    if (!a) return null;
    const max = a.length * 4;
    const puntos = a.reduce((s, v) => s + v, 0);
    const indice = pct(puntos, max);
    const nb = def.bandas.findIndex((b) => puntos <= b.max);
    const banda = def.bandas[nb < 0 ? def.bandas.length - 1 : nb];
    const resultado = (nb < 0 ? def.bandas.length - 1 : nb) + 1; // 1 = mejor ... 4 = peor
    const out = { indice, puntos, resultado, titulo: banda.titulo || "", texto: banda.texto || "",
      profesional: !!banda.profesional, dia: null, noche: null, lado_bajo: null, producto: null, productoTexto: "" };

    // Lados día / noche (chequeo de ritmo)
    const lados = def.preguntas.some((q) => q.lado);
    if (lados) {
      const sum = (l) => a.reduce((s, v, i) => s + (def.preguntas[i].lado === l ? v : 0), 0);
      const nDia = def.preguntas.filter((q) => q.lado === "dia").length * 4;
      const nNoche = def.preguntas.filter((q) => q.lado === "noche").length * 4;
      const pd = sum("dia"), pn = sum("noche");
      out.dia = pct(pd, nDia); out.noche = pct(pn, nNoche);
      if (def.profesionalDesde != null) out.profesional = puntos >= def.profesionalDesde;
      const p = def.producto || {};
      let tipo = "equilibrio";
      if (puntos > (p.sinProductoHasta ?? 8)) {
        if (pd - pn >= (p.diferencia ?? 4)) tipo = "dia";
        else if (pn - pd >= (p.diferencia ?? 4)) tipo = "noche";
        else tipo = "ambos";
      }
      const t = (def.tipos || {})[tipo] || {};
      out.titulo = t.titulo || out.titulo; out.texto = t.texto || out.texto;
      if (tipo !== "equilibrio") {
        out.lado_bajo = tipo;
        out.producto = tipo === "dia" ? "FOCUS" : tipo === "noche" ? "NOCTIS" : "PROTOCOLO";
        out.productoTexto = t.productoTexto || "";
        if (out.profesional && def.productoProfesional) {
          const nombre = out.producto === "PROTOCOLO" ? "el Protocolo Circadiano" : out.producto;
          out.productoTexto = def.productoProfesional.replace("{producto}", nombre);
        }
      }
    } else if (def.producto && def.producto.tipo === "fijo" && resultado >= 2) {
      // Producto desde el segundo resultado (regla de Diego)
      out.producto = def.producto.valor;
      out.lado_bajo = def.producto.lado || null;
      out.productoTexto = banda.productoTexto || "";
    }

    // Hábitos ordenados según la respuesta más difícil de sus preguntas
    const cuantos = banda.habitos || 5;
    out.habitos = def.habitos
      .map((h, k) => ({ k, h, rel: Math.max(...h.rel.map((i) => a[i] || 0)) }))
      .sort((x, y) => y.rel - x.rel || x.k - y.k)
      .slice(0, cuantos)
      .map((x, i) => ({ n: i + 1, titulo: x.h.titulo, texto: x.h.texto, lado: x.h.lado || null, porque: x.rel >= 3 ? x.h.porque : "" }));
    return out;
  }

  // Período de 21 días: si el último resultado empezó hace menos de 21 días, se reemplaza y conserva el inicio.
  function periodo(ultimoInicio, hoy) {
    if (ultimoInicio && dias(ultimoInicio, hoy) < DIAS) return ultimoInicio;
    return hoy;
  }

  // Índice de Autonomía: promedio del último índice de cada pilar completado
  function autonomia(ultimosPorChequeo, defs) {
    const porPilar = {};
    for (const [id, r] of Object.entries(ultimosPorChequeo)) {
      const def = defs[id]; if (!def || !r) continue;
      const p = def.pilar || id;
      if (!porPilar[p] || r.fecha > porPilar[p].fecha) porPilar[p] = r;
    }
    const v = Object.values(porPilar).map((r) => r.indice);
    return v.length ? { indice: Math.round(v.reduce((s, x) => s + x, 0) / v.length), pilares: v.length } : { indice: null, pilares: 0 };
  }

  // Chequeos nuevos abiertos: uno por cada vuelta de 21 días con actividad, desde el primer resultado
  function desbloqueados(fechas, hoy, indice) {
    const base = (indice && indice.siempre_abiertos) || [];
    const orden = (indice && indice.orden_desbloqueo) || [];
    if (!fechas.length) return base.slice();
    const primero = fechas.slice().sort()[0];
    const actual = Math.floor(dias(primero, hoy) / DIAS);
    const vueltas = new Set(fechas.map((f) => Math.floor(dias(primero, f) / DIAS)).filter((n) => n < actual));
    return base.concat(orden.slice(0, Math.min(orden.length, vueltas.size)));
  }

  // Respuestas ya dadas (en otro chequeo) en los últimos 21 días, por clave de pregunta
  function premarcar(def, recientes, hoy) {
    const m = {};
    for (const r of recientes) {
      if (dias(r.fecha, hoy) >= DIAS || !r.claves) continue;
      for (const [k, v] of Object.entries(r.claves)) if (!(k in m) || r.fecha > m[k].fecha) m[k] = { v, fecha: r.fecha };
    }
    return def.preguntas.map((q) => (q.clave in m ? m[q.clave].v : null));
  }

  return { DIAS, iso, sumarDias, dias, evaluar, periodo, autonomia, desbloqueados, premarcar, validarRespuestas };
})();
/* BríoSoma · lógica común de los autochequeos (v2). La usan las 8 páginas; cada una fija this.QUIZ.
   Definiciones: vienen del servidor (/chequeo/definiciones) y la página trae una copia por si no responde.
   Historial local: localStorage bs_chequeos_v1 {quiz: [{d, p, a, i, r, day?, night?, k}]}; sesión: bs_chequeos_sesion. */
class Component extends DCLogic {
  init() {
    this.QUIZ = "energia";
    this.MOTOR = BS_MOTOR;
    this.DEFS = {"alimentacion": {"id": "alimentacion", "titulo": "Autochequeo de alimentación", "ruta": "/chequeo-alimentacion/"}, "descanso": {"id": "descanso", "titulo": "Autochequeo de descanso", "ruta": "/chequeo-descanso/"}, "estres": {"id": "estres", "titulo": "Autochequeo de estrés", "ruta": "/chequeo-estres/"}, "movimiento": {"id": "movimiento", "titulo": "Autochequeo de movimiento", "ruta": "/chequeo-movimiento/"}, "ritmo": {"id": "ritmo", "titulo": "Autochequeo de ritmo", "ruta": "/chequeo-ritmo/"}, "sustancias": {"id": "sustancias", "titulo": "Autochequeo de alcohol y tabaco", "ruta": "/chequeo-alcohol-tabaco/"}, "vinculos": {"id": "vinculos", "titulo": "Autochequeo de vínculos", "ruta": "/chequeo-vinculos/"}, "energia": {"id": "energia", "version": 1, "pilar": "energia", "titulo": "Autochequeo de energía mental", "ruta": "/chequeo-energia/", "preguntas": [{"texto": "¿Cómo está tu foco a media tarde?", "opciones": ["Firme, como a la mañana", "Baja un poco", "Baja bastante", "Me cuesta concentrarme", "Se me va del todo"], "clave": "foco_tarde"}, {"texto": "¿Te pasan olvidos del día a día?", "opciones": ["Casi nunca", "Alguna vez por mes", "Alguna vez por semana", "Casi todos los días", "Varias veces por día"], "clave": "olvidos"}, {"texto": "¿Cómo llegás al final de la jornada?", "opciones": ["Con energía", "Un poco cansado", "Cansado, pero bien", "Agotado", "Sin energía desde temprano"], "clave": "fin_jornada"}, {"texto": "¿Cómo te llevás con el estrés del día?", "opciones": ["Lo manejo bien", "Me tensa a ratos", "Me tensa varias veces al día", "Me tensa casi todo el día", "Me desborda"], "clave": "estres"}, {"texto": "¿Cuántos cafés o mates necesitás para sostener el día?", "opciones": ["Ninguno", "Uno", "Dos", "Tres o cuatro", "Sin eso no funciono"], "clave": "cafe_cantidad"}, {"texto": "¿Podés leer 20 minutos sin perder el hilo?", "opciones": ["Sí, sin problema", "Casi siempre", "A veces", "Me cuesta", "Casi nunca"], "clave": "lectura"}, {"texto": "¿Cuántas veces por semana te movés al menos 30 minutos?", "opciones": ["5 o más", "3 o 4", "2", "1", "Casi nunca"], "clave": "movimiento"}, {"texto": "¿Cómo te levantás a la mañana?", "opciones": ["Descansado", "Bien, después del café", "Un poco pesado", "Pesado toda la primera hora", "Como si no hubiera dormido"], "clave": "levantarse"}], "bandas": [{"max": 8, "titulo": "Mente en equilibrio", "texto": "Tu energía mental está pareja durante el día. Estos hábitos te ayudan a sostenerla.", "habitos": 3}, {"max": 16, "titulo": "Energía irregular", "texto": "Arrancás bien, pero en algún momento del día tu cabeza pide una pausa. Con unos pocos cambios se nota la diferencia.", "habitos": 5, "productoTexto": "Tomá 2 cápsulas de FOCUS en la primera mitad del día, con el desayuno. Aporta B12, Ginkgo y Centella, que acompañan el rendimiento cognitivo."}, {"max": 24, "titulo": "Energía en reserva", "texto": "Tu cabeza trabaja con poco resto y lo sentís a la tarde. Te proponemos sumar estos hábitos de a uno, en 3 semanas.", "habitos": 5, "productoTexto": "Sumá FOCUS a tu mañana durante el ciclo completo de 90 días, junto con estos hábitos. Aporta Ginseng, Melena de León y vitaminas B6 y B12, que acompañan la energía sostenida."}, {"max": 32, "titulo": "Mente saturada", "texto": "Tus respuestas muestran un cansancio mental muy marcado.", "habitos": 5, "profesional": true, "productoTexto": "Con el visto bueno de tu profesional, FOCUS puede complementar estos hábitos en tu mañana."}], "escala": ["Saturada", "En reserva", "Irregular", "Equilibrio"], "producto": {"tipo": "fijo", "valor": "FOCUS", "lado": "dia"}, "habitos": [{"titulo": "Una pausa de 10 minutos a media tarde", "texto": "Caminá, mirá lejos o salí a la luz natural. Sin pantalla.", "rel": [0, 2], "porque": "Por cómo llega tu foco a la tarde"}, {"titulo": "Algo nuevo y exigente cada semana", "texto": "Aprender una receta, un idioma, un instrumento o conversar de un tema que no conocés.", "rel": [1], "porque": "Por tu respuesta sobre los olvidos"}, {"titulo": "Tres respiraciones lentas antes de cada tarea", "texto": "Exhalá más largo de lo que inhalás. Te lleva 30 segundos.", "rel": [3], "porque": "Por tu respuesta sobre el estrés"}, {"titulo": "Café o mate, hasta el mediodía", "texto": "Y siempre con un vaso de agua al lado.", "rel": [4], "porque": "Por tu respuesta sobre el café y el mate"}, {"titulo": "Bloques de 25 minutos sin notificaciones", "texto": "El celular boca abajo y una sola tarea por vez.", "rel": [5], "porque": "Por tu respuesta sobre la lectura"}, {"titulo": "Moverte 30 minutos por día", "texto": "Caminar a paso rápido alcanza. Mejor si es a la mañana y al aire libre.", "rel": [6], "porque": "Por tu respuesta sobre el movimiento"}], "aviso": "Este autochequeo es orientativo y no reemplaza la consulta con un profesional de la salud.", "desbloqueo": 0, "especialidad": "medico"}};
    this.INDICE = {"version": 1, "orden_desbloqueo": ["movimiento", "alimentacion", "estres", "vinculos", "sustancias"], "siempre_abiertos": ["descanso", "energia", "ritmo"], "dias_periodo": 21};
    this.CASILLAS = {"guardar": "Acepto que BríoSoma guarde mis respuestas y resultados junto a mi mail para mostrarme mi evolución y avisarme cuándo repetir el chequeo, y recibir por mail un hábito por semana, el mail de cada chequeo con un producto relacionado y novedades de BríoSoma. Puedo darme de baja de los mails en cualquier momento. Los datos se guardan en servidores de Cloudflare, que pueden estar fuera de la Argentina, y puedo pedir que los borren cuando quiera. Mi mail también le llega cifrado a Meta, para medir la publicidad de BríoSoma. Ver política de privacidad.", "novedades": "Quiero una experiencia personalizada. Acepto que BríoSoma use mis resultados y mis respuestas de los chequeos para elegir qué consejos y contenidos darme en la web y en los mails. Aparte del producto relacionado que muestra cada chequeo, BríoSoma no los usa para ofertas ni para elegir anuncios. Sé que son datos sobre mi salud y mis hábitos. Puedo desmarcar esta casilla cuando quiera desde Mis chequeos."};
    this.CASILLAS_VERSION = "v2";
    this.PRODUCTOS = {"FOCUS": {"img": "https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/focus-frasco-poster.jpg", "alt": "Frasco de FOCUS", "href": "/productos/briosoma-focus-suplemento-concentracion/", "link": "Conocer FOCUS"}, "NOCTIS": {"img": "https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/noctis-frasco-poster.jpg", "alt": "Frasco de NOCTIS", "href": "/productos/briosoma-noctis/", "link": "Conocer NOCTIS"}, "PROTOCOLO": {"img": "https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/protocolo-frascos-poster.jpg", "alt": "Frascos de FOCUS y NOCTIS juntos", "href": "/productos/protocolo-circadiano/", "link": "Ver el Protocolo Circadiano"}};
  }

  /* ---------- utilidades ---------- */
  bsSrv() { return 'https://briosoma-chequeos.ceo-aa3.workers.dev'; }
  bsIso(d) { const x = new Date(d); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); }
  bsHoy() { return this.bsIso(new Date()); }
  bsFmt(iso) { const p = String(iso).split('-').map(Number); return p[2] + '/' + p[1]; }
  bsLoadAll() { try { const o = JSON.parse(localStorage.getItem('bs_chequeos_v1') || '{}'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } }
  bsSaveAll(o) { try { localStorage.setItem('bs_chequeos_v1', JSON.stringify(o)); } catch (e) {} }
  bsSesion() { try { return localStorage.getItem('bs_chequeos_sesion') || ''; } catch (e) { return ''; } }
  bsTrack(ev, p) { try { if (window.BS && BS.track) BS.track(ev, Object.assign({ origen: this.QUIZ }, p || {})); } catch (e) {} }
  bsDef(id) { return (this.state.defs || this.DEFS)[id || this.QUIZ]; }
  bsFetch(path, body) {
    const h = { 'content-type': 'application/json' };
    const s = this.bsSesion(); if (s) h.authorization = 'Bearer ' + s;
    return fetch(this.bsSrv() + path, body ? { method: 'POST', headers: h, body: JSON.stringify(body) } : { headers: h })
      .then((r) => r.json().then((j) => ({ status: r.status, j })));
  }

  /* Une el historial del servidor con el del navegador (un resultado por período, gana el más nuevo) */
  bsMerge(srv) {
    const all = this.bsLoadAll();
    Object.keys(srv || {}).forEach((q) => {
      const m = new Map();
      [...(Array.isArray(all[q]) ? all[q] : []), ...(srv[q] || [])].forEach((e) => { const p = e.p || e.d; const o = m.get(p); if (!o || e.d >= o.d) m.set(p, Object.assign({}, o || {}, e)); });
      all[q] = [...m.values()].sort((x, y) => String(x.p || x.d).localeCompare(String(y.p || y.d))).slice(-12);
    });
    this.bsSaveAll(all);
    return all;
  }
  bsClaves(id, a) { const d = this.bsDef(id); const k = {}; if (d) d.preguntas.forEach((q, i) => { k[q.clave] = a[i]; }); return k; }

  /* Guarda el resultado de hoy en el navegador (reemplaza el del período abierto) */
  bsRecord(a) {
    const M = this.MOTOR, def = this.bsDef(), all = this.bsLoadAll();
    const h = Array.isArray(all[this.QUIZ]) ? all[this.QUIZ] : [];
    const t = this.bsHoy(), ev = M.evaluar(def, a);
    const last = h[h.length - 1];
    const p = M.periodo(last && (last.p || last.d), t);
    const e = { d: t, p, a: a.slice(), i: ev.indice, r: ev.resultado, k: this.bsClaves(this.QUIZ, a) };
    if (ev.dia != null) { e.day = ev.dia; e.night = ev.noche; }
    if (last && (last.p || last.d) === p) h[h.length - 1] = e; else h.push(e);
    all[this.QUIZ] = h.slice(-12);
    this.bsSaveAll(all);
    return all;
  }

  /* ---------- servidor ---------- */
  bsCargar() {
    // definiciones nuevas (si cambió una versión)
    fetch(this.bsSrv() + '/chequeo/definiciones').then((r) => r.json()).then((j) => {
      if (!j || !Array.isArray(j.chequeos)) return;
      const defs = {}; j.chequeos.forEach((d) => { defs[d.id] = d; });
      if (defs[this.QUIZ]) this.setState({ defs, indice: j.indice || this.INDICE, casillas: (j.casillas_por_version && j.casillas_por_version[this.CASILLAS_VERSION]) || this.CASILLAS, casillasVersion: this.CASILLAS_VERSION });
      /* La página siempre muestra y manda su propia versión de los textos; del servidor solo toma esa misma versión */
    }).catch(() => {});
    // enlace del mail (?ingreso=...): entra sin contraseña
    let tk = '';
    try { tk = new URLSearchParams(location.search).get('ingreso') || ''; } catch (e) {}
    if (/^[a-f0-9]{48}$/.test(tk)) {
      try { history.replaceState(null, '', location.pathname); } catch (e) {}
      this.bsFetch('/chequeo/ingresar', { token: tk }).then(({ j }) => {
        if (j && j.ok && j.sesion) {
          try { localStorage.setItem('bs_chequeos_sesion', j.sesion); } catch (e) {}
          this.bsMerge(j.historial);
          this.setState({ all: this.bsLoadAll(), email: j.email, cons: j.consentimientos, baja: j.baja, srv: j, aviso: 'Listo, entraste. Tus chequeos quedan guardados en ' + j.email + '.' });
          /* Sin Lead: quien entra con el enlace ya mandó su Lead (con el mail) al guardar */
        } else this.setState({ aviso: 'Ese enlace ya se usó o venció. Pedí uno nuevo abajo, con tu mail.' });
      }).catch(() => {});
    } else if (this.bsSesion()) {
      this.bsFetch('/chequeo/historial').then(({ status, j }) => {
        if (status === 401) { try { localStorage.removeItem('bs_chequeos_sesion'); } catch (e) {} this.setState({ email: '' }); return; }
        if (j && j.ok) { this.bsMerge(j.historial); this.setState({ all: this.bsLoadAll(), email: j.email, cons: j.consentimientos, baja: j.baja, srv: j }); }
      }).catch(() => {});
    }
  }
  /* Guardado: con sesión es automático; sin sesión pide mail + casilla obligatoria */
  bsGuardar(auto) {
    const a = this.state.answers;
    if (this.bsSesion()) {
      this.setState({ save: 'guardando' });
      this.bsFetch('/chequeo/guardar', { quiz: this.QUIZ, respuestas: a, fecha: this.bsHoy() }).then(({ status, j }) => {
        if (j && j.ok) { this.bsMerge(j.historial); this.setState({ save: 'guardado', all: this.bsLoadAll(), srv: j }); }
        else if (status === 401) { try { localStorage.removeItem('bs_chequeos_sesion'); } catch (e) {} this.setState({ save: '', email: '' }); }
        else this.setState({ save: 'error' });
      }).catch(() => this.setState({ save: 'error' }));
      return;
    }
    if (auto) return;
    if (!this.state.cG) { this.setState({ msg: 'Para guardarlo, marcá la primera casilla.' }); return; }
    const inp = document.querySelector('#bs-root input[type=email]') || document.querySelector('input[type=email]');
    const email = inp ? String(inp.value || '').trim() : '';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { this.setState({ msg: 'Revisá tu mail.' }); if (inp) inp.focus(); return; }
    // primera vez: también viajan los resultados que estaban solo en este navegador
    const all = this.bsLoadAll(), historial = [];
    Object.keys(all).forEach((q) => (all[q] || []).forEach((e) => { if (Array.isArray(e.a) && e.a.length === 8 && !(q === this.QUIZ && e.d === this.bsHoy())) historial.push({ quiz: q, respuestas: e.a, fecha: e.d }); }));
    this.setState({ save: 'guardando', msg: '' });
    this.bsFetch('/chequeo/guardar', { quiz: this.QUIZ, respuestas: a, fecha: this.bsHoy(), email, historial: historial.slice(-60),
      consent: { guardar: true, novedades: !!this.state.cN, version: this.state.casillasVersion || this.CASILLAS_VERSION || 'v1' } }).then(({ j }) => {
      if (j && j.ok) { this.setState({ save: 'pendiente', mailEnviado: email }); this.bsTrack('generate_lead', { metodo: 'mail' }); }
      else this.setState({ save: 'error', msg: j && j.error === 'email' ? 'Revisá tu mail.' : 'No pudimos guardarlo. Probá de nuevo en un rato.' });
    }).catch(() => this.setState({ save: 'error', msg: 'No pudimos guardarlo. Probá de nuevo en un rato.' }));
  }
  bsPedirEnlace() {
    const inp = document.querySelector('#bs-root input[name=bs-entrar]');
    const email = inp ? String(inp.value || '').trim() : '';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { if (inp) inp.focus(); return; }
    this.bsFetch('/chequeo/enlace', { email, quiz: this.QUIZ }).catch(() => {});
    this.setState({ enlacePedido: email });
  }
  bsConsulta(esp) {
    this.bsFetch('/chequeo/consulta', { especialidad: esp, quiz: this.QUIZ }).catch(() => {});
    this.bsTrack('consulta_profesional', { especialidad: esp });
    this.setState({ consulta: 'enviada' });
  }

  /* ---------- botones del resultado ---------- */
  bsAgendar() {
    const def = this.bsDef(), all = this.state.all || {}, h = all[this.QUIZ] || [];
    const last = h[h.length - 1]; const start = (last && (last.p || last.d)) || this.bsHoy();
    const d = this.MOTOR.sumarDias(start, 21).replace(/-/g, '');
    const url = 'https://briosoma.com.ar' + def.ruta;
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//BrioSoma//Chequeos//ES', 'BEGIN:VEVENT',
      'UID:' + this.QUIZ + '-' + d + '@briosoma.com.ar', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z',
      'DTSTART;VALUE=DATE:' + d, 'SUMMARY:' + def.titulo + ' (BríoSoma)', 'DESCRIPTION:Repetí tu chequeo y mirá tu evolución: ' + url, 'URL:' + url,
      'BEGIN:VALARM', 'TRIGGER:PT9H', 'ACTION:DISPLAY', 'DESCRIPTION:' + def.titulo, 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    try {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
      a.download = 'proximo-chequeo-briosoma.ics'; document.body.appendChild(a); a.click(); a.remove();
    } catch (e) {}
    this.bsTrack('agendar_chequeo');
  }
  bsImprimir(v) {
    const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const def = this.bsDef();
    const hab = (v.habits || []).map((h) => '<li><b>' + esc(h.title) + '</b>: ' + esc(h.text) + '</li>').join('');
    const evo = (v.evoBars || []).map((e) => esc(e.date) + ': ' + e.i).join(' · ');
    const html = '<!doctype html><html lang="es"><head><meta charset="utf-8"><title>' + esc(def.titulo) + '</title><style>body{font:15px/1.55 Arial,sans-serif;color:#222;max-width:640px;margin:32px auto;padding:0 20px}h1{font:600 24px Georgia,serif}h2{font:600 18px Georgia,serif;margin-top:24px}small{color:#666}</style></head><body>'
      + '<p><b>BríoSoma</b> · ' + esc(this.bsFmt(this.bsHoy())) + '</p><h1>' + esc(def.titulo) + '</h1>'
      + '<p>Índice: <b>' + v.index + ' de 100</b> · ' + esc(v.result.titulo) + '</p><p>' + esc(v.result.texto) + '</p>'
      + (v.sides ? '<p>Tu día: ' + v.dayIndex + ' de 100 · Tu noche: ' + v.nightIndex + ' de 100</p>' : '')
      + (evo ? '<h2>Tu evolución</h2><p>' + evo + '</p>' : '')
      + '<h2>' + esc(v.habitsTitle) + '</h2><ol>' + hab + '</ol>'
      + '<p>Próximo chequeo para comparar: desde el ' + esc(v.nextDate) + '.</p>'
      + '<p><small>' + esc(def.aviso) + '</small></p><script>onload=function(){print()}<\/script></body></html>';
    const w = window.open('', '_blank');
    if (w) { w.document.write(html); w.document.close(); }
    this.bsTrack('imprimir_chequeo');
  }

  /* ---------- ciclo de vida ---------- */
  constructor(props) {
    super(props);
    this.init();
    const all = this.bsLoadAll();
    this.state = { step: -1, answers: [], all, save: '', cG: false, cN: false, msg: '', email: '', consulta: '', aviso: '', defs: null };
    this.bsCargar();
  }
  componentDidMount() {
    this.startVideos = () => {
      document.querySelectorAll('video').forEach((v) => {
        if (v.dataset.ready) return;
        v.dataset.ready = '1';
        v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true;
        v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
        const go = () => { const p = v.play(); if (p && p.catch) p.catch(() => {}); };
        if ('IntersectionObserver' in window) {
          new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) go(); else v.pause(); }), { threshold: 0.2 }).observe(v);
        }
        go();
      });
    };
    this.startVideos();
    this.videoTimer = setInterval(this.startVideos, 1000);
  }
  componentWillUnmount() { clearInterval(this.videoTimer); }

  renderVals() {
    const M = this.MOTOR, def = this.bsDef(), Q = def.preguntas, N = Q.length;
    const { step, answers } = this.state;
    const all = this.state.all || {}, h = Array.isArray(all[this.QUIZ]) ? all[this.QUIZ] : [];
    const t = this.bsHoy(), res = step >= N;
    const logged = !!(this.bsSesion() && this.state.email);

    // Respuestas ya dadas en otro chequeo en los últimos 21 días
    const recientes = [];
    Object.keys(all).forEach((q) => (all[q] || []).forEach((e) => { if (q !== this.QUIZ && e.k) recientes.push({ fecha: e.d, claves: e.k }); }));
    const pre = M.premarcar(def, recientes, t);
    // respuestas dadas en otro celular o compu: las trae el servidor
    const sp = this.state.srv && this.state.srv.premarcadas && this.state.srv.premarcadas[this.QUIZ];
    if (Array.isArray(sp)) sp.forEach((x, i) => { if (pre[i] == null && x != null) pre[i] = x; });

    // Chequeos abiertos (los nuevos se abren de a uno por vuelta de 21 días)
    const fechas = []; Object.keys(all).forEach((q) => (all[q] || []).forEach((e) => fechas.push(e.d)));
    const abiertos = M.desbloqueados(fechas, t, this.state.indice || this.INDICE);
    const bloqueado = !abiertos.includes(this.QUIZ);

    const ev = res ? M.evaluar(def, answers) : null;
    const lp = h[h.length - 1];
    const cur = res ? lp : null, prev = res && h.length > 1 ? h[h.length - 2] : null;
    const v = {
      def, isIntro: step === -1 && !bloqueado, isLocked: step === -1 && bloqueado, isQuestion: step >= 0 && step < N, isResult: res,
      aviso: this.state.aviso, hasAviso: !!this.state.aviso, logged, email: this.state.email,
      hasHist: !!lp && !res, backText: '', backSub: '', hasPrev: !!prev, evoText: '', evoSides: '', evoBars: [], evoAria: '', changes: [], hasChanges: false,
    };
    if (lp) {
      const start = lp.p || lp.d, next = M.sumarDias(start, 21);
      v.backText = 'Tu último chequeo fue el ' + this.bsFmt(lp.d) + ', con un índice de ' + lp.i + '.';
      v.backSub = M.dias(start, t) < 21 ? 'Tu próximo chequeo para comparar es desde el ' + this.bsFmt(next) + '. Si lo hacés hoy, reemplaza el de este período.'
        : 'Ya pasaron ' + M.dias(lp.d, t) + ' días: es un buen momento para ver cómo cambió.';
    }
    v.nextDate = this.bsFmt(M.sumarDias(res && cur ? (cur.p || cur.d) : t, 21));
    // Cuándo se abre (para un chequeo todavía cerrado)
    if (bloqueado) {
      const orden = (this.state.indice || this.INDICE).orden_desbloqueo, pos = orden.indexOf(this.QUIZ);
      const primero = fechas.slice().sort()[0];
      v.lockText = primero ? 'Se abre en tu ' + (pos + 2) + 'ª vuelta de chequeos, desde el ' + this.bsFmt(M.sumarDias(primero, 21 * (pos + 1))) + ', si para entonces hiciste uno en cada vuelta.'
        : 'Se abre después de tu primer chequeo, en tu próxima vuelta de 21 días.';
      v.abiertosLinks = abiertos.map((id) => ({ titulo: (this.bsDef(id) || {}).titulo || id, href: (this.bsDef(id) || {}).ruta || '/' }));
    }
    if (prev) {
      const dlt = cur.i - prev.i;
      v.evoText = dlt > 0 ? 'Tu índice subió ' + dlt + ' puntos desde el ' + this.bsFmt(prev.d) + '.'
        : dlt < 0 ? 'Tu índice bajó ' + (-dlt) + ' puntos desde el ' + this.bsFmt(prev.d) + '. Revisá qué cambió y volvé a los hábitos de abajo.'
        : 'Tu índice se mantiene igual que el ' + this.bsFmt(prev.d) + '.';
      if (prev.day != null && cur.day != null) {
        const sg = (n) => (n > 0 ? '+' : '') + n;
        v.evoSides = 'Tu día: ' + prev.day + ' → ' + cur.day + ' (' + sg(cur.day - prev.day) + '). Tu noche: ' + prev.night + ' → ' + cur.night + ' (' + sg(cur.night - prev.night) + ').';
      }
      const shown = h.slice(-6);
      v.evoBars = shown.map((e, k) => ({ i: e.i, date: this.bsFmt(e.d),
        style: 'width: 100%; max-width: 44px; border-radius: 8px 8px 0 0; height: ' + Math.max(4, Math.round(e.i * 1.2)) + 'px; background: ' + (k === shown.length - 1 ? '#A86344' : '#37644D') + ';' }));
      v.evoAria = 'Índice en cada chequeo: ' + shown.map((e) => this.bsFmt(e.d) + ' ' + e.i).join(', ');
      v.changes = Q.map((q, k) => ({ q: q.texto, o: q.opciones, a: prev.a[k], b: cur.a[k] }))
        .filter((c) => c.a != null && c.b != null && c.a !== c.b).sort((x, y) => (x.b - x.a) - (y.b - y.a)).slice(0, 4)
        .map((c) => ({ q: c.q, from: c.o[c.a], to: c.o[c.b] }));
      v.hasChanges = v.changes.length > 0;
    }

    // Pregunta actual (con la respuesta ya marcada si la diste hace poco en otro chequeo)
    const sel = step >= 0 && step < N ? (answers[step] != null ? answers[step] : pre[step]) : null;
    v.preMarked = step >= 0 && step < N && answers[step] == null && pre[step] != null;
    v.q = step >= 0 && step < N ? Q[step] : Q[0];
    v.qNum = step + 1; v.qTotal = N;
    v.barStyle = 'height: 8px; border-radius: 4px; background: #A86344; width: ' + Math.round(((step + 1) / N) * 100) + '%;';
    const avanzar = (val) => {
      const next = answers.slice(); next[step] = val;
      if (step + 1 >= N) {
        const allN = this.bsRecord(next);
        this.setState({ answers: next, step: step + 1, all: allN, save: '' });
        setTimeout(() => { try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { window.scrollTo(0, 0); } }, 60);
        if (this.bsSesion()) setTimeout(() => this.bsGuardar(true), 0); // guardado automático
      } else this.setState({ answers: next, step: step + 1 });
    };
    v.options = step >= 0 && step < N ? v.q.opciones.map((label, val) => ({ label, pick: () => avanzar(val),
      style: 'min-height: 60px; width: 100%; text-align: left; padding: 14px 18px; border-radius: 14px; cursor: pointer; font-size: 17px; font-weight: 500; font-family: Montserrat, Arial, sans-serif; color: #17382C; '
        + (sel === val ? 'background: #E4ECE6; border: 2.5px solid #17382C;' : 'background: #FFFFFF; border: 1.5px solid #C9D6CC;') })) : [];
    v.keep = () => avanzar(pre[step]);
    v.back = () => this.setState({ step: step - 1 });
    v.start = () => this.setState({ step: 0, answers: [], save: '', msg: '', consulta: '' });
    v.restart = () => this.setState({ step: -1, answers: [], save: '', msg: '', consulta: '' });
    v.startLabel = h.length ? 'Hacer el chequeo de hoy' : 'Empezar';

    // Resultado
    if (ev) {
      v.index = ev.indice; v.result = ev; v.pro = ev.profesional;
      v.ringStyle = 'background: conic-gradient(#A86344 0% ' + ev.indice + '%, #37644D ' + ev.indice + '% 100%);';
      v.sides = ev.dia != null; v.dayIndex = ev.dia; v.nightIndex = ev.noche;
      v.dayBar = 'height: 10px; border-radius: 5px; background: #F8F7DE; width: ' + (ev.dia || 0) + '%;';
      v.nightBar = 'height: 10px; border-radius: 5px; background: #F8F7DE; width: ' + (ev.noche || 0) + '%;';
      const esc = def.escala || ['4', '3', '2', '1'];
      v.scale = esc.map((label, i) => ({ label, style: 'text-align: center; font-size: 11px; font-weight: 600; padding: 6px 2px; border-radius: 8px; '
        + (4 - ev.resultado === i ? 'background: #F8F7DE; color: #17382C;' : 'background: #37644D; color: #C9D6CC;') }));
      v.hasScale = !!def.escala;
      v.habits = ev.habitos.map((x) => ({ n: x.n, title: x.titulo, text: x.texto, why: x.porque, side: x.lado === 'dia' ? 'DE DÍA' : x.lado === 'noche' ? 'DE NOCHE' : '' }));
      v.habitsTitle = ev.resultado === 1 ? 'Tus ' + v.habits.length + ' hábitos para sostenerlo' : ev.resultado === 3 ? 'Tu plan de 3 semanas, de a un hábito' : 'Tus ' + v.habits.length + ' hábitos para esta semana';
      const P = this.PRODUCTOS || {};
      v.product = ev.producto && P[ev.producto] ? Object.assign({ text: ev.productoTexto }, P[ev.producto]) : null;
      v.hasProduct = !!v.product;
      v.especialidad = def.especialidad || 'medico';
      v.espTexto = { medico: 'un médico o médica', nutricionista: 'un nutricionista', entrenador: 'un entrenador', salud_mental: 'un profesional de la salud mental' }[v.especialidad];
    }
    v.onPrint = () => this.bsImprimir(v);
    v.onAgendar = () => this.bsAgendar();
    v.consultaElegir = this.state.consulta === '';
    v.consultaEnviada = this.state.consulta === 'enviada';
    v.pedirConsulta = () => this.bsConsulta(v.especialidad || 'medico');

    // Guardado
    const cas = this.state.casillas || this.CASILLAS;
    v.casG = cas.guardar.replace(/ Ver política de privacidad\.$/, '') + '\u00a0'; v.casN = cas.novedades;
    v.cG = !!this.state.cG; v.cN = !!this.state.cN; v.msg = this.state.msg; v.hasMsg = !!this.state.msg;
    v.toggleG = () => this.setState({ cG: !this.state.cG, msg: '' });
    v.toggleN = () => this.setState({ cN: !this.state.cN });
    v.guardar = () => this.bsGuardar(false);
    v.showForm = !logged && (this.state.save === '' || this.state.save === 'error');
    v.saving = this.state.save === 'guardando';
    v.pendiente = this.state.save === 'pendiente';
    v.mailEnviado = this.state.mailEnviado || '';
    v.guardadoAuto = logged && (this.state.save === 'guardado' || this.state.save === 'guardando');
    v.saveError = logged && this.state.save === 'error';
    v.reintentar = () => this.bsGuardar(true);
    v.baja = this.state.baja || '';
    v.hasBaja = !!this.state.baja;
    v.pedirEnlace = () => this.bsPedirEnlace();
    v.enlacePedido = this.state.enlacePedido || '';
    v.noEnlace = !this.state.enlacePedido;
    v.panelHref = '/mis-chequeos/';
    return v;
  }
}
var __r = Component.prototype.renderVals;
Component.prototype.renderVals = function () { return BS.enhance("Energia.dc.html", this, __r.call(this)); };
return Component; } });
BS.register("Ritmo.dc.html", { tpl: "<div class=\"bs-page bs-page-ritmo\" style=\"width: 100%; box-sizing: border-box; background: #FFFFFF; font-family: Montserrat, Arial, sans-serif; color: #36454F; font-size: 17px; line-height: 1.55\">\n\n<header style=\"display: flex; align-items: center; justify-content: space-between; padding: 14px 16px; border-bottom: 1px solid #E6E4CF\">\n<a href=\"/\" style=\"font-family: Lora, Georgia, serif; font-size: 22px; font-weight: 600; color: #17382C; text-decoration: none\">BríoSoma</a>\n<a href=\"/mis-chequeos/\" style=\"font-size: 14px; font-weight: 600; white-space: nowrap; color: #A86344\">Mis chequeos</a>\n</header>\n\n<sc-if value=\"{{ hasAviso }}\" hint-placeholder-val=\"{{ false }}\">\n<div role=\"status\" style=\"margin: 12px 16px 0; padding: 12px 14px; border-radius: 12px; background: #E4ECE6; color: #17382C; font-size: 15px; font-weight: 600\">{{ aviso }}</div>\n</sc-if>\n\n<sc-if value=\"{{ isIntro }}\" hint-placeholder-val=\"{{ true }}\">\n<section style=\"display: flex; flex-direction: column; gap: 14px; padding: 0 0 24px\">\n<div style=\"height: 260px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr))\"><div style=\"background: #E9E8F2; overflow: hidden; min-width: 0\"><video src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/chequeo-escritorio-loop-16x9.mp4\" poster=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/chequeo-escritorio-poster.jpg\" autoplay muted loop playsinline aria-label=\"Escritorio con luz de la mañana\" style=\"width: 100%; height: 100%; object-fit: cover; object-position: 86% 50%; display: block; background: #E9E8F2\"></video></div><div style=\"background: #1F3A2E; overflow: hidden; min-width: 0\"><video src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/chequeo-dormitorio-loop-16x9.mp4\" poster=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/chequeo-dormitorio-poster.jpg\" autoplay muted loop playsinline aria-label=\"Dormitorio de noche, la luz baja de a poco\" style=\"width: 100%; height: 100%; object-fit: cover; object-position: 86% 50%; display: block; background: #1F3A2E\"></video></div></div>\n<div style=\"padding: 8px 16px 0; display: flex; flex-direction: column; gap: 12px\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #A86344\">8 PREGUNTAS · 4 DE DÍA Y 4 DE NOCHE</p>\n<h1 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 30px; line-height: 1.2; color: #17382C\">¿Cómo está tu ritmo de día y de noche?</h1>\n<p style=\"margin: 0\">Tu energía de día y tu descanso de noche son parte del mismo ritmo. Pensá en las últimas 3 semanas. Cada pregunta tiene 5 respuestas, de la mejor a la más difícil. Al final ves tu índice, los hábitos que más te pueden ayudar y, si ya lo hiciste antes, cómo cambió. No te pedimos ningún dato para empezar.</p>\n<sc-if value=\"{{ hasHist }}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"padding: 14px 16px; border-radius: 14px; background: #F8F7DE; display: flex; flex-direction: column; gap: 6px\">\n<p style=\"margin: 0\"><b>Hola de nuevo.</b> {{ backText }}</p>\n<p style=\"margin: 0; font-size: 13px\">{{ backSub }}</p>\n</div>\n</sc-if>\n<button type=\"button\" onClick=\"{{ start }}\" style=\"height: 56px; border-radius: 28px; border: none; background: #17382C; color: #FFFFFF; font-size: 18px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">{{ startLabel }}</button>\n<p style=\"margin: 0; font-size: 13px\">Es un autochequeo orientativo, no un diagnóstico.</p>\n</div>\n</section>\n</sc-if>\n\n<sc-if value=\"{{ isLocked }}\" hint-placeholder-val=\"{{ false }}\">\n<section style=\"display: flex; flex-direction: column; gap: 14px; padding: 0 0 24px\">\n<div style=\"height: 260px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr))\"><div style=\"background: #E9E8F2; overflow: hidden; min-width: 0\"><video src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/chequeo-escritorio-loop-16x9.mp4\" poster=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/chequeo-escritorio-poster.jpg\" autoplay muted loop playsinline aria-label=\"Escritorio con luz de la mañana\" style=\"width: 100%; height: 100%; object-fit: cover; object-position: 86% 50%; display: block; background: #E9E8F2\"></video></div><div style=\"background: #1F3A2E; overflow: hidden; min-width: 0\"><video src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/chequeo-dormitorio-loop-16x9.mp4\" poster=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/chequeo-dormitorio-poster.jpg\" autoplay muted loop playsinline aria-label=\"Dormitorio de noche, la luz baja de a poco\" style=\"width: 100%; height: 100%; object-fit: cover; object-position: 86% 50%; display: block; background: #1F3A2E\"></video></div></div>\n<div style=\"padding: 8px 16px 0; display: flex; flex-direction: column; gap: 12px\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #A86344\">SE ABRE MÁS ADELANTE</p>\n<h1 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 30px; line-height: 1.2; color: #17382C\">¿Cómo está tu ritmo de día y de noche?</h1>\n<p style=\"margin: 0\">Los chequeos nuevos se abren de a uno, cada 21 días, para que trabajes un tema por vez. {{ lockText }}</p>\n<p style=\"margin: 0; font-weight: 600; color: #17382C\">Mientras tanto, podés hacer estos:</p>\n<sc-for list=\"{{ abiertosLinks }}\" as=\"l\" hint-placeholder-count=\"3\">\n<a href=\"{{ l.href }}\" style=\"min-height: 52px; border-radius: 14px; border: 1.5px solid #C9D6CC; display: flex; align-items: center; padding: 0 16px; font-weight: 600; text-decoration: none\">{{ l.titulo }}</a>\n</sc-for>\n</div>\n</section>\n</sc-if>\n\n<sc-if value=\"{{ isQuestion }}\" hint-placeholder-val=\"{{ false }}\">\n<section style=\"padding: 18px 16px 24px; display: flex; flex-direction: column; gap: 14px\">\n<div style=\"display: flex; justify-content: space-between; align-items: center\">\n<button type=\"button\" onClick=\"{{ back }}\" style=\"min-height: 44px; padding: 0 4px; border: none; background: transparent; color: #17382C; font-size: 15px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">← Atrás</button>\n<span style=\"font-size: 14px\">Pregunta {{ qNum }} de {{ qTotal }}</span>\n</div>\n<div style=\"height: 8px; border-radius: 4px; background: #E4ECE6\"><div style=\"{{ barStyle }}\"></div></div>\n<h2 style=\"margin: 8px 0 4px; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 26px; line-height: 1.25; color: #17382C\">{{ q.texto }}</h2>\n<sc-if value=\"{{ preMarked }}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"padding: 12px 14px; border-radius: 12px; background: #F8F7DE; display: flex; flex-direction: column; gap: 8px; font-size: 15px\">\n<span>Esto ya lo respondiste hace poco en otro chequeo. Lo dejamos marcado: si cambió, tocá otra respuesta.</span>\n<button type=\"button\" onClick=\"{{ keep }}\" style=\"align-self: flex-start; min-height: 48px; border-radius: 24px; border: 1.5px solid #17382C; background: #FFFFFF; color: #17382C; font-size: 15px; padding: 0 16px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Sigue igual</button>\n</div>\n</sc-if>\n<sc-for list=\"{{ options }}\" as=\"o\" hint-placeholder-count=\"5\">\n<button type=\"button\" onClick=\"{{ o.pick }}\" style=\"{{ o.style }}\">{{ o.label }}</button>\n</sc-for>\n</section>\n</sc-if>\n\n<sc-if value=\"{{ isResult }}\" hint-placeholder-val=\"{{ false }}\">\n<section style=\"display: flex; flex-direction: column\">\n<div style=\"padding: 24px 16px; background: #17382C; color: #F8F7DE; display: flex; flex-direction: column; gap: 10px\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #C9D6CC; text-align: center\">TU ÍNDICE DE RITMO</p>\n<div style=\"align-self: center; width: 190px; height: 190px; border-radius: 95px; display: flex; align-items: center; justify-content: center; {{ ringStyle }}\">\n<div style=\"width: 156px; height: 156px; border-radius: 78px; background: #17382C; display: flex; flex-direction: column; align-items: center; justify-content: center\">\n<span style=\"font-family: Lora, Georgia, serif; font-weight: 600; font-size: 58px; line-height: 1\">{{ index }}</span>\n<span style=\"font-size: 14px; color: #C9D6CC\">de 100</span>\n</div>\n</div>\n<sc-if value=\"{{ sides }}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"display: flex; flex-direction: column; gap: 8px; margin-top: 6px\">\n<div style=\"display: flex; flex-direction: column; gap: 4px\"><span style=\"display: flex; justify-content: space-between; font-size: 14px; font-weight: 600\"><span>Tu día</span><span>{{ dayIndex }} de 100</span></span><div style=\"height: 10px; border-radius: 5px; background: #37644D\"><div style=\"{{ dayBar }}\"></div></div></div>\n<div style=\"display: flex; flex-direction: column; gap: 4px\"><span style=\"display: flex; justify-content: space-between; font-size: 14px; font-weight: 600\"><span>Tu noche</span><span>{{ nightIndex }} de 100</span></span><div style=\"height: 10px; border-radius: 5px; background: #37644D\"><div style=\"{{ nightBar }}\"></div></div></div>\n</div>\n</sc-if>\n<h1 style=\"margin: 6px 0 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 30px; line-height: 1.2\">{{ result.titulo }}</h1>\n<p style=\"margin: 0\">{{ result.texto }}</p>\n</div>\n\n<sc-if value=\"{{ hasPrev }}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"margin: 16px 16px 0; padding: 16px; border-radius: 16px; border: 1px solid #C9D6CC; display: flex; flex-direction: column; gap: 12px\">\n<h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 24px; color: #17382C\">Tu evolución</h2>\n<p style=\"margin: 0\">{{ evoText }}</p>\n<sc-if value=\"{{ evoSides }}\" hint-placeholder-val=\"{{ false }}\"><p style=\"margin: 0; font-size: 15px\">{{ evoSides }}</p></sc-if>\n<div role=\"img\" aria-label=\"{{ evoAria }}\" style=\"display: flex; align-items: flex-end; gap: 10px; height: 170px; padding: 0 4px; border-bottom: 1px solid #E4ECE6\">\n<sc-for list=\"{{ evoBars }}\" as=\"e\" hint-placeholder-count=\"3\">\n<div style=\"flex: 1; min-width: 0; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; gap: 4px\">\n<span style=\"font-family: Lora, Georgia, serif; font-weight: 600; font-size: 18px; color: #17382C\">{{ e.i }}</span>\n<div style=\"{{ e.style }}\"></div>\n</div>\n</sc-for>\n</div>\n<div style=\"display: flex; gap: 10px; padding: 0 4px; margin-top: -6px\">\n<sc-for list=\"{{ evoBars }}\" as=\"e\" hint-placeholder-count=\"3\"><span style=\"flex: 1; min-width: 0; text-align: center; font-size: 12px; color: #5B6B63\">{{ e.date }}</span></sc-for>\n</div>\n<sc-if value=\"{{ hasChanges }}\" hint-placeholder-val=\"{{ true }}\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #37644D\">QUÉ CAMBIÓ EN TUS RESPUESTAS</p>\n<sc-for list=\"{{ changes }}\" as=\"ch\" hint-placeholder-count=\"3\">\n<div style=\"display: flex; flex-direction: column; gap: 2px; padding: 10px 12px; border-radius: 12px; background: #F8F7DE; font-size: 15px\">\n<span>{{ ch.q }}</span>\n<span style=\"font-weight: 600; color: #17382C\">{{ ch.from }} → {{ ch.to }}</span>\n</div>\n</sc-for>\n</sc-if>\n<p style=\"margin: 0; font-size: 13px\">Guardamos un resultado cada 21 días. Son tus propias respuestas: sirven para ver tu tendencia, no son una medición médica.</p>\n</div>\n</sc-if>\n\n<sc-if value=\"{{ pro }}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"margin: 16px 16px 0; padding: 14px 16px; border-radius: 14px; border: 2px solid #A86344; background: #FFFFFF; display: flex; flex-direction: column; gap: 6px\">\n<p style=\"margin: 0; font-weight: 600; color: #17382C\">Lo primero: consultá a un profesional</p>\n<p style=\"margin: 0; font-size: 15px\">Vale la pena que lo converses con {{ espTexto }}. Mientras tanto, estos hábitos te pueden ayudar.</p>\n</div>\n</sc-if>\n\n<div style=\"padding: 20px 16px 8px; display: flex; flex-direction: column; gap: 10px\">\n<h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 24px; color: #17382C\">{{ habitsTitle }}</h2>\n<p style=\"margin: 0; font-size: 15px\">Ordenados según tus respuestas: arriba, los que más te pueden ayudar.</p>\n<sc-for list=\"{{ habits }}\" as=\"h\" hint-placeholder-count=\"5\">\n<div style=\"display: flex; gap: 12px; padding: 14px; border-radius: 14px; background: #F8F7DE\">\n<span style=\"width: 32px; height: 32px; flex-shrink: 0; border-radius: 16px; background: #17382C; color: #FFFFFF; font-weight: 700; display: flex; align-items: center; justify-content: center; font-size: 15px\">{{ h.n }}</span>\n<span style=\"display: flex; flex-direction: column; gap: 2px\">\n<sc-if value=\"{{ h.side }}\" hint-placeholder-val=\"{{ false }}\"><span style=\"font-size: 12px; font-weight: 700; letter-spacing: 0.08em; color: #5E5A8B\">{{ h.side }}</span></sc-if>\n<span style=\"font-weight: 600; color: #17382C\">{{ h.title }}</span>\n<span style=\"font-size: 15px\">{{ h.text }}</span>\n<sc-if value=\"{{ h.why }}\" hint-placeholder-val=\"{{ false }}\"><span style=\"font-size: 13px; font-weight: 600; color: #A86344\">{{ h.why }}</span></sc-if>\n</span>\n</div>\n</sc-for>\n</div>\n\n<sc-if value=\"{{ hasProduct }}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"margin: 8px 16px 0; border-radius: 14px; border: 1px solid #C9D6CC; overflow: hidden; display: flex; flex-direction: column\">\n<img src=\"{{ product.img }}\" alt=\"{{ product.alt }}\" loading=\"lazy\" style=\"width: 100%; aspect-ratio: 4 / 5; max-height: 460px; object-fit: cover; display: block; background: #EBE5E0\">\n<div style=\"padding: 16px; display: flex; flex-direction: column; gap: 10px\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #37644D\">UN HÁBITO QUE ACOMPAÑA A LOS DEMÁS</p>\n<p style=\"margin: 0; font-size: 15px\">{{ product.text }}</p>\n<a href=\"{{ product.href }}\" style=\"min-height: 52px; border-radius: 26px; background: #17382C; color: #FFFFFF; font-weight: 600; font-size: 16px; display: flex; align-items: center; justify-content: center; text-decoration: none\">{{ product.link }}</a>\n</div>\n</div>\n</sc-if>\n\n<div style=\"margin: 20px 16px 0; padding: 18px 16px; border-radius: 16px; background: #17382C; color: #F8F7DE; display: flex; flex-direction: column; gap: 10px\">\n<sc-if value=\"{{ showForm }}\" hint-placeholder-val=\"{{ true }}\">\n<p style=\"margin: 0; font-family: Lora, Georgia, serif; font-size: 21px\">¿Guardamos tu resultado?</p>\n<p style=\"margin: 0; font-size: 15px\">Así ves tu evolución en cualquier celular o compu, y te avisamos el {{ nextDate }} para que vuelvas a hacerlo y compares. Te mandamos un mail con un enlace para confirmar: no hace falta contraseña.</p>\n<label for=\"mail-c\" style=\"font-size: 14px\">Tu mail</label>\n<input id=\"mail-c\" type=\"email\" autocomplete=\"email\" placeholder=\"nombre@mail.com\" style=\"height: 48px; border-radius: 10px; border: none; padding: 0 12px; font-size: 16px; font-family: Montserrat, Arial, sans-serif\">\n<label style=\"display: flex; gap: 10px; align-items: flex-start; font-size: 14px; cursor: pointer\"><input type=\"checkbox\" name=\"bs-guardar\" checked=\"{{ cG }}\" onClick=\"{{ toggleG }}\" style=\"width: 22px; height: 22px; flex-shrink: 0; margin: 1px 0 0\"><span>{{ casG }} <a href=\"/politica-de-privacidad/\" style=\"color: #F8F7DE; font-weight: 600\">Ver política de privacidad</a>.</span></label>\n<label style=\"display: flex; gap: 10px; align-items: flex-start; font-size: 14px; cursor: pointer\"><input type=\"checkbox\" name=\"bs-novedades\" checked=\"{{ cN }}\" onClick=\"{{ toggleN }}\" style=\"width: 22px; height: 22px; flex-shrink: 0; margin: 1px 0 0\"><span>{{ casN }} (Opcional)</span></label>\n<sc-if value=\"{{ hasMsg }}\" hint-placeholder-val=\"{{ false }}\"><p role=\"alert\" style=\"margin: 0; font-size: 14px; font-weight: 600; color: #F2C7B3\">{{ msg }}</p></sc-if>\n<button type=\"button\" onClick=\"{{ guardar }}\" style=\"height: 52px; border-radius: 26px; border: none; background: #A86344; color: #FFFFFF; font-size: 17px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Guardar y avisarme</button>\n<sc-if value=\"{{ noEnlace }}\" hint-placeholder-val=\"{{ true }}\">\n<p style=\"margin: 6px 0 0; font-size: 14px\">¿Ya guardaste antes con tu mail? Escribilo y te mandamos un enlace para entrar.</p>\n<div style=\"display: flex; gap: 8px\">\n<input name=\"bs-entrar\" type=\"email\" autocomplete=\"email\" placeholder=\"nombre@mail.com\" aria-label=\"Tu mail para entrar\" style=\"flex: 1; min-width: 0; height: 44px; border-radius: 10px; border: none; padding: 0 12px; font-size: 16px; font-family: Montserrat, Arial, sans-serif\">\n<button type=\"button\" onClick=\"{{ pedirEnlace }}\" style=\"height: 44px; border-radius: 22px; border: 1.5px solid #F8F7DE; background: transparent; color: #F8F7DE; font-size: 14px; padding: 0 14px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Entrar</button>\n</div>\n</sc-if>\n<sc-if value=\"{{ enlacePedido }}\" hint-placeholder-val=\"{{ false }}\"><p style=\"margin: 0; font-size: 14px; font-weight: 600\">Si {{ enlacePedido }} tiene chequeos guardados, te llega un enlace en unos minutos. Revisá también la carpeta de spam.</p></sc-if>\n</sc-if>\n<sc-if value=\"{{ saving }}\" hint-placeholder-val=\"{{ false }}\"><p style=\"margin: 0; font-weight: 600\">Guardando…</p></sc-if>\n<sc-if value=\"{{ pendiente }}\" hint-placeholder-val=\"{{ false }}\">\n<p style=\"margin: 0; font-family: Lora, Georgia, serif; font-size: 21px\">Revisá tu mail</p>\n<p style=\"margin: 0; font-size: 15px\">Te mandamos un enlace a <b>{{ mailEnviado }}</b>. Tocalo para confirmar y tu resultado queda guardado. Vence en una hora; si no llega, revisá la carpeta de spam.</p>\n</sc-if>\n<sc-if value=\"{{ guardadoAuto }}\" hint-placeholder-val=\"{{ false }}\">\n<p style=\"margin: 0; font-family: Lora, Georgia, serif; font-size: 21px\">Guardado en tu historial</p>\n<p style=\"margin: 0; font-size: 15px\">Quedó guardado con {{ email }}. Te avisamos el {{ nextDate }} para que lo repitas.</p>\n<a href=\"/mis-chequeos/\" style=\"color: #F8F7DE; font-weight: 600\">Ver todos mis chequeos</a>\n</sc-if>\n<sc-if value=\"{{ saveError }}\" hint-placeholder-val=\"{{ false }}\">\n<p style=\"margin: 0; font-size: 15px\">No pudimos guardarlo ahora. Quedó en este celular o compu.</p>\n<button type=\"button\" onClick=\"{{ reintentar }}\" style=\"height: 48px; border-radius: 24px; border: none; background: #A86344; color: #FFFFFF; font-size: 16px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Probar de nuevo</button>\n</sc-if>\n</div>\n\n<div style=\"padding: 18px 16px 0; display: flex; flex-direction: column; gap: 10px\">\n<button type=\"button\" onClick=\"{{ onAgendar }}\" style=\"min-height: 48px; border-radius: 24px; border: 1.5px solid #17382C; background: #FFFFFF; color: #17382C; font-size: 15px; padding: 0 16px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Agendar el próximo chequeo ({{ nextDate }})</button>\n<button type=\"button\" onClick=\"{{ onPrint }}\" style=\"min-height: 48px; border-radius: 24px; border: 1.5px solid #17382C; background: #FFFFFF; color: #17382C; font-size: 15px; padding: 0 16px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Imprimir o guardar el resumen</button>\n<sc-if value=\"{{ consultaElegir }}\" hint-placeholder-val=\"{{ true }}\">\n<button type=\"button\" onClick=\"{{ pedirConsulta }}\" style=\"min-height: 48px; border-radius: 24px; border: 1.5px solid #17382C; background: #FFFFFF; color: #17382C; font-size: 15px; padding: 0 16px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Quiero hablar con un profesional</button>\n</sc-if>\n<sc-if value=\"{{ consultaEnviada }}\" hint-placeholder-val=\"{{ false }}\">\n<p style=\"margin: 0; padding: 12px 14px; border-radius: 12px; background: #F8F7DE; font-size: 15px\">Gracias, lo anotamos. Te recomendamos hablarlo con {{ espTexto }}: llevá este resumen impreso a la consulta.</p>\n</sc-if>\n</div>\n\n<div style=\"padding: 18px 16px 32px; display: flex; flex-direction: column; gap: 10px\">\n<p style=\"margin: 0; font-weight: 600; color: #17382C\">Volvé a hacerlo en 21 días y mirá tu evolución.</p>\n<button type=\"button\" onClick=\"{{ restart }}\" style=\"min-height: 48px; border-radius: 24px; border: 1.5px solid #17382C; background: #FFFFFF; color: #17382C; font-size: 15px; padding: 0 16px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Hacerlo de nuevo</button>\n<sc-if value=\"{{ hasBaja }}\" hint-placeholder-val=\"{{ false }}\"><a href=\"{{ baja }}\" style=\"font-size: 13px\">Dejar de recibir avisos o borrar mis datos</a></sc-if>\n<p style=\"margin: 0; font-size: 13px\">Este autochequeo es orientativo y no reemplaza la consulta con un profesional de la salud. FOCUS y NOCTIS son suplementos dietarios.</p>\n</div>\n</section>\n</sc-if>\n\n<section id=\"resenas-chequeo\" style=\"padding: 16px; display: flex; flex-direction: column; gap: 10px\">\n<h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 24px; color: #17382C\">Lo que cuentan quienes ya lo probaron</h2><div data-bs-keep data-bs-rv=\"carrusel\" data-max=\"10\">\n<div style=\"display:flex;align-items:center;gap:14px\"><span style=\"font-family:Lora,Georgia,serif;font-size:44px;font-weight:600;color:#17382C;line-height:1\">4,7</span><div style=\"display:flex;flex-direction:column;gap:2px\"><span aria-hidden=\"true\" style=\"color:#C8963E;letter-spacing:1px;font-size:18px\">★★★★★<span style=\"color:#D9D7C2\"></span></span><span style=\"font-size:13px;color:#5B6B63\">40 reseñas de compradores, pedidas por WhatsApp después de cada envío</span></div></div><div style=\"display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:6px;-webkit-overflow-scrolling:touch\"><article style=\"flex:0 0 78%;scroll-snap-align:start;background:#FAF7F0;border:1px solid #E4E9E2;border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:8px\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/bbd5965de2.jpg\" alt=\"Foto de M. L. con su frasco\" style=\"width:calc(100% + 32px);margin:-16px -16px 0;height:170px;object-fit:cover;display:block;border-radius:14px 14px 0 0\"><span style=\"font-size:12px;font-weight:600;color:#17382C;background:#EEF1EA;border-radius:999px;padding:2px 8px;align-self:flex-start\">NOCTIS</span><span aria-hidden=\"true\" style=\"color:#C8963E;letter-spacing:1px;font-size:15px\">★★★★★<span style=\"color:#D9D7C2\"></span></span><p style=\"margin:0;font-size:15px;line-height:1.5;color:#36454F;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden\">100% RECOMENDABLE!!!!</p><p style=\"margin:auto 0 0;font-size:12px;color:#5B6B63\">M. L. · Compra verificada · oct 2026</p></article><article style=\"flex:0 0 78%;scroll-snap-align:start;background:#FAF7F0;border:1px solid #E4E9E2;border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:8px\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/90d9e3bd53.jpg\" alt=\"Foto de Diego A. con su frasco\" style=\"width:calc(100% + 32px);margin:-16px -16px 0;height:170px;object-fit:cover;display:block;border-radius:14px 14px 0 0\"><span style=\"font-size:12px;font-weight:600;color:#17382C;background:#EEF1EA;border-radius:999px;padding:2px 8px;align-self:flex-start\">FOCUS</span><span aria-hidden=\"true\" style=\"color:#C8963E;letter-spacing:1px;font-size:15px\">★★★★★<span style=\"color:#D9D7C2\"></span></span><p style=\"margin:0;font-size:15px;line-height:1.5;color:#36454F;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden\">Noto que llego a la tarde con la cabeza despejada y también mejoró mi concentración y memoria de corto plazo. Excelente producto.</p><p style=\"margin:auto 0 0;font-size:12px;color:#5B6B63\">Diego A. · Compra verificada · jul 2026</p></article><article style=\"flex:0 0 78%;scroll-snap-align:start;background:#FAF7F0;border:1px solid #E4E9E2;border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:8px\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/adc85655de.jpg\" alt=\"Foto de Diego A. con su frasco\" style=\"width:calc(100% + 32px);margin:-16px -16px 0;height:170px;object-fit:cover;display:block;border-radius:14px 14px 0 0\"><span style=\"font-size:12px;font-weight:600;color:#17382C;background:#EEF1EA;border-radius:999px;padding:2px 8px;align-self:flex-start\">NOCTIS</span><span aria-hidden=\"true\" style=\"color:#C8963E;letter-spacing:1px;font-size:15px\">★★★★★<span style=\"color:#D9D7C2\"></span></span><p style=\"margin:0;font-size:15px;line-height:1.5;color:#36454F;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden\">Excelente producto. Noto que me ha facilitado volver a conciliar el sueño si me despierto a la noche, ya no me desvelo. Y también me despierto a la mañana con la sensación de haber descansado profundamente.</p><p style=\"margin:auto 0 0;font-size:12px;color:#5B6B63\">Diego A. · Compra verificada · jul 2026</p></article><article style=\"flex:0 0 78%;scroll-snap-align:start;background:#FAF7F0;border:1px solid #E4E9E2;border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:8px\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/8470348c59.jpg\" alt=\"Foto de Natalia F. con su frasco\" style=\"width:calc(100% + 32px);margin:-16px -16px 0;height:170px;object-fit:cover;display:block;border-radius:14px 14px 0 0\"><span style=\"font-size:12px;font-weight:600;color:#17382C;background:#EEF1EA;border-radius:999px;padding:2px 8px;align-self:flex-start\">NOCTIS</span><span aria-hidden=\"true\" style=\"color:#C8963E;letter-spacing:1px;font-size:15px\">★★★★★<span style=\"color:#D9D7C2\"></span></span><p style=\"margin:0;font-size:15px;line-height:1.5;color:#36454F;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden\">Excelente producto, a los pocos días de empezar a tomarlo sentí que el cuerpo se relajaba por completo al dormir y me levantaba más descansada. Lo recomiendo</p><p style=\"margin:auto 0 0;font-size:12px;color:#5B6B63\">Natalia F. · Compra verificada · jun 2026</p></article><article style=\"flex:0 0 78%;scroll-snap-align:start;background:#FAF7F0;border:1px solid #E4E9E2;border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:8px\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/5df50fe673.jpg\" alt=\"Foto de Rodolfo R. con su frasco\" style=\"width:calc(100% + 32px);margin:-16px -16px 0;height:170px;object-fit:cover;display:block;border-radius:14px 14px 0 0\"><span style=\"font-size:12px;font-weight:600;color:#17382C;background:#EEF1EA;border-radius:999px;padding:2px 8px;align-self:flex-start\">FOCUS</span><span aria-hidden=\"true\" style=\"color:#C8963E;letter-spacing:1px;font-size:15px\">★★★<span style=\"color:#D9D7C2\">★★</span></span><p style=\"margin:0;font-size:15px;line-height:1.5;color:#36454F;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden\">Buen producto, le falta un poco de energía. Lo voy a repetir.</p><p style=\"margin:auto 0 0;font-size:12px;color:#5B6B63\">Rodolfo R. · Compra verificada · mar 2026</p></article><article style=\"flex:0 0 78%;scroll-snap-align:start;background:#FAF7F0;border:1px solid #E4E9E2;border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:8px\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/435c0dc064.jpg\" alt=\"Foto de Clara R. con su frasco\" style=\"width:calc(100% + 32px);margin:-16px -16px 0;height:170px;object-fit:cover;display:block;border-radius:14px 14px 0 0\"><span style=\"font-size:12px;font-weight:600;color:#17382C;background:#EEF1EA;border-radius:999px;padding:2px 8px;align-self:flex-start\">FOCUS</span><span aria-hidden=\"true\" style=\"color:#C8963E;letter-spacing:1px;font-size:15px\">★★★★★<span style=\"color:#D9D7C2\"></span></span><p style=\"margin:0;font-size:15px;line-height:1.5;color:#36454F;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden\">Excelente producto! Me ayuda a mantenerme activa en el trabajo y con claridad mental.</p><p style=\"margin:auto 0 0;font-size:12px;color:#5B6B63\">Clara R. · Compra verificada · mar 2026</p></article><article style=\"flex:0 0 78%;scroll-snap-align:start;background:#FAF7F0;border:1px solid #E4E9E2;border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:8px\"><span style=\"font-size:12px;font-weight:600;color:#17382C;background:#EEF1EA;border-radius:999px;padding:2px 8px;align-self:flex-start\">NOCTIS</span><span aria-hidden=\"true\" style=\"color:#C8963E;letter-spacing:1px;font-size:15px\">★★★★★<span style=\"color:#D9D7C2\"></span></span><p style=\"margin:0;font-size:15px;line-height:1.5;color:#36454F;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden\">Muy buena atención y llegó rápido</p><p style=\"margin:auto 0 0;font-size:12px;color:#5B6B63\">Lourdes Y. · Compra verificada · sep 2026</p></article><article style=\"flex:0 0 78%;scroll-snap-align:start;background:#FAF7F0;border:1px solid #E4E9E2;border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:8px\"><span style=\"font-size:12px;font-weight:600;color:#17382C;background:#EEF1EA;border-radius:999px;padding:2px 8px;align-self:flex-start\">NOCTIS</span><span aria-hidden=\"true\" style=\"color:#C8963E;letter-spacing:1px;font-size:15px\">★★★<span style=\"color:#D9D7C2\">★★</span></span><p style=\"margin:0;font-size:15px;line-height:1.5;color:#36454F;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden\">Lo estuve tomando dos semanas dos cápsulas y me mejoró los despertares pero la calidad del sueño no fue buena y me daba una resaca en el día, difícil de explicar, como si estuviera despierto y dormido a la vez. Ahora pasé a una cápsula y le agrego otra de glicinato de magnesio solo, de esta forma va mejor</p><p style=\"margin:auto 0 0;font-size:12px;color:#5B6B63\">Gustavo M. · Compra verificada · ago 2026</p></article></div>\n</div></section>\n\n<footer style=\"padding: 4px 16px 32px; background: #17382C; color: #F8F7DE\">\n<div style=\"grid-column: 1 / -1; margin-top: 18px; padding-top: 18px; border-top: 1px solid #37644D; display: flex; flex-direction: column; gap: 12px; font-size: 13px; line-height: 1.5; color: #C9D6CC\">\n<div style=\"display: flex; flex-direction: column; gap: 8px\"><span style=\"font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: #F8F7DE\">MEDIOS DE PAGO</span><div style=\"display: flex; flex-wrap: wrap; gap: 6px\" aria-label=\"Medios de pago\"><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/b937c93e17.png\" alt=\"Mercado Pago\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/87b57bba3d.png\" alt=\"Visa\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/edc90be409.png\" alt=\"Mastercard\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/ca19bde2c0.png\" alt=\"American Express\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/80c0ff649b.png\" alt=\"Diners Club\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/af7006e633.png\" alt=\"Banelco\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/5828757099.png\" alt=\"Cabal\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/99f1091980.png\" alt=\"Link\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/b8960ea4d0.png\" alt=\"Naranja X\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/bc11b1d0be.png\" alt=\"Nativa\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/02419fec81.png\" alt=\"Cencosud\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/ecfe785188.png\" alt=\"Argencard\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/1aaf53f009.png\" alt=\"Cabal Débito\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/1279c76687.png\" alt=\"Provincia NET\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/a34223ab1a.png\" alt=\"Maestro\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/dc8fa6c066.png\" alt=\"Visa Débito\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/74dd55fb50.png\" alt=\"Pago Fácil\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/be977954be.png\" alt=\"Rapipago\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span></div><span style=\"font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: #F8F7DE\">ENVÍOS</span><div style=\"display: flex; flex-wrap: wrap; gap: 6px\" aria-label=\"Envíos\"><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 80px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/e890c634ca.png\" alt=\"Bluemail\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span></div></div>\n<div style=\"display: flex; flex-wrap: wrap; gap: 10px 18px; align-items: center\">\n<a href=\"/contacto/?order_cancellation_without_id=true\" style=\"display: inline-flex; align-items: center; min-height: 44px; padding: 0 16px; border-radius: 22px; border: 1.5px solid #F8F7DE; color: #F8F7DE; font-weight: 600; font-size: 14px; text-decoration: none\">Botón de arrepentimiento</a>\n<a href=\"/terminos-y-condiciones/\" style=\"color: #F8F7DE\">Términos y condiciones</a>\n<a href=\"/politica-de-privacidad/\" style=\"color: #F8F7DE\">Política de privacidad</a>\n<a href=\"/politica-de-devolucion/\" style=\"color: #F8F7DE\">Cambios y devoluciones</a>\n<a href=\"/nuestra-filosofia/\" style=\"color: #F8F7DE\">Quiénes somos</a>\n\n</div>\n<div style=\"display: flex; gap: 14px; align-items: flex-start\">\n<a href=\"http://qr.afip.gob.ar/?qr=2ixuvOLV6cM0JWPS6Zj6Yw,,\" target=\"_F960AFIPInfo\" rel=\"noopener\" style=\"flex-shrink: 0; display: block; width: 64px; background: #FFFFFF; border-radius: 6px; overflow: hidden\"><img src=\"https://www.afip.gob.ar/images/f960/DATAWEB.jpg\" alt=\"Data Fiscal\" border=\"0\" style=\"width: 64px; height: auto; display: block\"></a>\n<p style=\"margin: 0\">BRIOSOMA S.R.L. · CUIT 30-71906101-6 · IVA Responsable Inscripto · Nicaragua 4817, Ciudad Autónoma de Buenos Aires · <a href=\"mailto:info@briosoma.com.ar\" style=\"color: #F8F7DE\">info@briosoma.com.ar</a> · Tel. y WhatsApp <a href=\"https://wa.me/5491121686310\" style=\"color: #F8F7DE\">11 2168-6310</a></p>\n</div>\n<p style=\"margin: 0\">Defensa de las y los consumidores: para reclamos ingresá <a href=\"https://www.argentina.gob.ar/produccion/defensadelconsumidor/formulario\" style=\"color: #F8F7DE\">aquí</a>. En la Ciudad de Buenos Aires, línea gratuita 147.</p>\n<p style=\"margin: 0\">© 2026 BríoSoma. Precios en pesos argentinos con IVA incluido.</p>\n</div>\n</footer>\n</div>", logic: function (DCLogic, BS) {
// BríoSoma · Motor de autochequeos (lo usan el servidor y la web, el mismo código).
// Recibe la definición de un chequeo (definiciones/*.json) y las 8 respuestas (0 = mejor, 4 = más difícil).

const BS_MOTOR = (() => {
  const DIAS = 21;
  const iso = (d) => new Date(d).toISOString().slice(0, 10);
  const sumarDias = (f, n) => { const d = new Date(f + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return iso(d); };
  const dias = (a, b) => Math.round((new Date(b + "T12:00:00Z") - new Date(a + "T12:00:00Z")) / 86400000);
  const pct = (pts, max) => Math.round(((max - pts) / max) * 100);

  function validarRespuestas(def, r) {
    if (!Array.isArray(r) || r.length !== def.preguntas.length) return null;
    const out = r.map((x) => Number(x));
    return out.every((x) => Number.isInteger(x) && x >= 0 && x <= 4) ? out : null;
  }

  // Resultado completo de un chequeo
  function evaluar(def, respuestas) {
    const a = validarRespuestas(def, respuestas);
    if (!a) return null;
    const max = a.length * 4;
    const puntos = a.reduce((s, v) => s + v, 0);
    const indice = pct(puntos, max);
    const nb = def.bandas.findIndex((b) => puntos <= b.max);
    const banda = def.bandas[nb < 0 ? def.bandas.length - 1 : nb];
    const resultado = (nb < 0 ? def.bandas.length - 1 : nb) + 1; // 1 = mejor ... 4 = peor
    const out = { indice, puntos, resultado, titulo: banda.titulo || "", texto: banda.texto || "",
      profesional: !!banda.profesional, dia: null, noche: null, lado_bajo: null, producto: null, productoTexto: "" };

    // Lados día / noche (chequeo de ritmo)
    const lados = def.preguntas.some((q) => q.lado);
    if (lados) {
      const sum = (l) => a.reduce((s, v, i) => s + (def.preguntas[i].lado === l ? v : 0), 0);
      const nDia = def.preguntas.filter((q) => q.lado === "dia").length * 4;
      const nNoche = def.preguntas.filter((q) => q.lado === "noche").length * 4;
      const pd = sum("dia"), pn = sum("noche");
      out.dia = pct(pd, nDia); out.noche = pct(pn, nNoche);
      if (def.profesionalDesde != null) out.profesional = puntos >= def.profesionalDesde;
      const p = def.producto || {};
      let tipo = "equilibrio";
      if (puntos > (p.sinProductoHasta ?? 8)) {
        if (pd - pn >= (p.diferencia ?? 4)) tipo = "dia";
        else if (pn - pd >= (p.diferencia ?? 4)) tipo = "noche";
        else tipo = "ambos";
      }
      const t = (def.tipos || {})[tipo] || {};
      out.titulo = t.titulo || out.titulo; out.texto = t.texto || out.texto;
      if (tipo !== "equilibrio") {
        out.lado_bajo = tipo;
        out.producto = tipo === "dia" ? "FOCUS" : tipo === "noche" ? "NOCTIS" : "PROTOCOLO";
        out.productoTexto = t.productoTexto || "";
        if (out.profesional && def.productoProfesional) {
          const nombre = out.producto === "PROTOCOLO" ? "el Protocolo Circadiano" : out.producto;
          out.productoTexto = def.productoProfesional.replace("{producto}", nombre);
        }
      }
    } else if (def.producto && def.producto.tipo === "fijo" && resultado >= 2) {
      // Producto desde el segundo resultado (regla de Diego)
      out.producto = def.producto.valor;
      out.lado_bajo = def.producto.lado || null;
      out.productoTexto = banda.productoTexto || "";
    }

    // Hábitos ordenados según la respuesta más difícil de sus preguntas
    const cuantos = banda.habitos || 5;
    out.habitos = def.habitos
      .map((h, k) => ({ k, h, rel: Math.max(...h.rel.map((i) => a[i] || 0)) }))
      .sort((x, y) => y.rel - x.rel || x.k - y.k)
      .slice(0, cuantos)
      .map((x, i) => ({ n: i + 1, titulo: x.h.titulo, texto: x.h.texto, lado: x.h.lado || null, porque: x.rel >= 3 ? x.h.porque : "" }));
    return out;
  }

  // Período de 21 días: si el último resultado empezó hace menos de 21 días, se reemplaza y conserva el inicio.
  function periodo(ultimoInicio, hoy) {
    if (ultimoInicio && dias(ultimoInicio, hoy) < DIAS) return ultimoInicio;
    return hoy;
  }

  // Índice de Autonomía: promedio del último índice de cada pilar completado
  function autonomia(ultimosPorChequeo, defs) {
    const porPilar = {};
    for (const [id, r] of Object.entries(ultimosPorChequeo)) {
      const def = defs[id]; if (!def || !r) continue;
      const p = def.pilar || id;
      if (!porPilar[p] || r.fecha > porPilar[p].fecha) porPilar[p] = r;
    }
    const v = Object.values(porPilar).map((r) => r.indice);
    return v.length ? { indice: Math.round(v.reduce((s, x) => s + x, 0) / v.length), pilares: v.length } : { indice: null, pilares: 0 };
  }

  // Chequeos nuevos abiertos: uno por cada vuelta de 21 días con actividad, desde el primer resultado
  function desbloqueados(fechas, hoy, indice) {
    const base = (indice && indice.siempre_abiertos) || [];
    const orden = (indice && indice.orden_desbloqueo) || [];
    if (!fechas.length) return base.slice();
    const primero = fechas.slice().sort()[0];
    const actual = Math.floor(dias(primero, hoy) / DIAS);
    const vueltas = new Set(fechas.map((f) => Math.floor(dias(primero, f) / DIAS)).filter((n) => n < actual));
    return base.concat(orden.slice(0, Math.min(orden.length, vueltas.size)));
  }

  // Respuestas ya dadas (en otro chequeo) en los últimos 21 días, por clave de pregunta
  function premarcar(def, recientes, hoy) {
    const m = {};
    for (const r of recientes) {
      if (dias(r.fecha, hoy) >= DIAS || !r.claves) continue;
      for (const [k, v] of Object.entries(r.claves)) if (!(k in m) || r.fecha > m[k].fecha) m[k] = { v, fecha: r.fecha };
    }
    return def.preguntas.map((q) => (q.clave in m ? m[q.clave].v : null));
  }

  return { DIAS, iso, sumarDias, dias, evaluar, periodo, autonomia, desbloqueados, premarcar, validarRespuestas };
})();
/* BríoSoma · lógica común de los autochequeos (v2). La usan las 8 páginas; cada una fija this.QUIZ.
   Definiciones: vienen del servidor (/chequeo/definiciones) y la página trae una copia por si no responde.
   Historial local: localStorage bs_chequeos_v1 {quiz: [{d, p, a, i, r, day?, night?, k}]}; sesión: bs_chequeos_sesion. */
class Component extends DCLogic {
  init() {
    this.QUIZ = "ritmo";
    this.MOTOR = BS_MOTOR;
    this.DEFS = {"alimentacion": {"id": "alimentacion", "titulo": "Autochequeo de alimentación", "ruta": "/chequeo-alimentacion/"}, "descanso": {"id": "descanso", "titulo": "Autochequeo de descanso", "ruta": "/chequeo-descanso/"}, "energia": {"id": "energia", "titulo": "Autochequeo de energía mental", "ruta": "/chequeo-energia/"}, "estres": {"id": "estres", "titulo": "Autochequeo de estrés", "ruta": "/chequeo-estres/"}, "movimiento": {"id": "movimiento", "titulo": "Autochequeo de movimiento", "ruta": "/chequeo-movimiento/"}, "sustancias": {"id": "sustancias", "titulo": "Autochequeo de alcohol y tabaco", "ruta": "/chequeo-alcohol-tabaco/"}, "vinculos": {"id": "vinculos", "titulo": "Autochequeo de vínculos", "ruta": "/chequeo-vinculos/"}, "ritmo": {"id": "ritmo", "version": 1, "pilar": "ritmo", "titulo": "Autochequeo de ritmo", "ruta": "/chequeo-ritmo/", "preguntas": [{"lado": "dia", "texto": "¿Cómo está tu foco a media tarde?", "opciones": ["Firme, como a la mañana", "Baja un poco", "Baja bastante", "Me cuesta concentrarme", "Se me va del todo"], "clave": "foco_tarde"}, {"lado": "dia", "texto": "¿Cómo llegás al final de la jornada?", "opciones": ["Con energía", "Un poco cansado", "Cansado, pero bien", "Agotado", "Sin energía desde temprano"], "clave": "fin_jornada"}, {"lado": "dia", "texto": "¿Cuántos cafés o mates necesitás para sostener el día?", "opciones": ["Ninguno", "Uno", "Dos", "Tres o cuatro", "Sin eso no funciono"], "clave": "cafe_cantidad"}, {"lado": "dia", "texto": "¿Cuánta luz natural recibís a la mañana?", "opciones": ["Salgo un rato todos los días", "Casi todos los días", "Algunos días", "Casi nunca", "Paso la mañana adentro, con luz artificial"], "clave": "luz_manana"}, {"lado": "noche", "texto": "¿Cuánto tardás en dormirte?", "opciones": ["Menos de 15 minutos", "Entre 15 y 30 minutos", "Entre 30 y 45 minutos", "Entre 45 minutos y una hora", "Más de una hora"], "clave": "dormirse"}, {"lado": "noche", "texto": "¿Cuántas veces te despertás durante la noche?", "opciones": ["Nunca, duermo de corrido", "Una vez, y me vuelvo a dormir enseguida", "Una vez, y me cuesta volver a dormir", "Dos o tres veces", "Varias veces, y me cuesta volver a dormir"], "clave": "despertares"}, {"lado": "noche", "texto": "¿Cuándo dejás el celular a la noche?", "opciones": ["Más de una hora antes de dormir", "Una hora antes", "Media hora antes", "Me duermo con él", "Lo miro también si me despierto"], "clave": "celular_noche"}, {"lado": "noche", "texto": "¿Tus horarios para dormir son parejos?", "opciones": ["Siempre iguales", "Cambian menos de una hora", "Cambian una o dos horas", "Muy distintos el fin de semana", "No tengo horario"], "clave": "horarios"}], "bandas": [{"max": 8, "habitos": 4}, {"max": 16, "habitos": 6}, {"max": 24, "habitos": 6}, {"max": 32, "habitos": 6}], "profesionalDesde": 25, "producto": {"tipo": "lados", "diferencia": 4, "sinProductoHasta": 8}, "tipos": {"equilibrio": {"titulo": "Ritmo en equilibrio", "texto": "Tu día y tu noche se acompañan bien. Estos hábitos te ayudan a sostenerlo."}, "dia": {"titulo": "Tu día pide más atención", "texto": "Tu noche está más ordenada que tu día. Empezá por los hábitos de la mañana y la tarde.", "productoTexto": "Tomá 2 cápsulas de FOCUS en la primera mitad del día, con el desayuno, como parte de tu mañana."}, "noche": {"titulo": "Tu noche pide más atención", "texto": "Tu día se sostiene, pero tu descanso no termina de acompañarlo. Empezá por los hábitos de la noche.", "productoTexto": "Tomá 2 cápsulas de NOCTIS 45 a 60 minutos antes de dormir, como parte de tu rutina de la noche."}, "ambos": {"titulo": "Día y noche, los dos", "texto": "Tu energía de día y tu descanso de noche se afectan entre sí. Conviene trabajar los dos lados a la vez.", "productoTexto": "El Protocolo Circadiano: FOCUS con el desayuno y NOCTIS antes de dormir, durante el ciclo de 90 días."}}, "productoProfesional": "Con el visto bueno de tu profesional, {producto} puede complementar estos hábitos.", "habitos": [{"lado": "dia", "titulo": "10 minutos de luz natural al levantarte", "texto": "Salí al balcón, al patio o a la vereda. Ordena tu reloj interno para todo el día.", "rel": [3], "porque": "Por tu respuesta sobre la luz de la mañana"}, {"lado": "dia", "titulo": "Una pausa de 10 minutos a media tarde", "texto": "Caminá, mirá lejos o salí a la luz. Sin pantalla.", "rel": [0, 1], "porque": "Por cómo llega tu energía a la tarde"}, {"lado": "dia", "titulo": "Café o mate, hasta el mediodía", "texto": "Te ayuda de día y no te quita el sueño de noche.", "rel": [2], "porque": "Por tu respuesta sobre el café y el mate"}, {"lado": "noche", "titulo": "Horario fijo para acostarte y levantarte", "texto": "Incluso el fin de semana. Es lo que más ordena el ritmo.", "rel": [7], "porque": "Por tu respuesta sobre los horarios"}, {"lado": "noche", "titulo": "El celular, afuera del cuarto", "texto": "Cargalo en otro ambiente y usá un despertador común.", "rel": [6], "porque": "Por tu respuesta sobre el celular"}, {"lado": "noche", "titulo": "Luz baja y una rutina de 20 minutos", "texto": "Luces cálidas la última hora, pendientes anotados en un papel y siempre el mismo orden.", "rel": [4, 5], "porque": "Por cómo dormís"}], "aviso": "Este autochequeo es orientativo y no reemplaza la consulta con un profesional de la salud.", "desbloqueo": 0, "especialidad": "medico"}};
    this.INDICE = {"version": 1, "orden_desbloqueo": ["movimiento", "alimentacion", "estres", "vinculos", "sustancias"], "siempre_abiertos": ["descanso", "energia", "ritmo"], "dias_periodo": 21};
    this.CASILLAS = {"guardar": "Acepto que BríoSoma guarde mis respuestas y resultados junto a mi mail para mostrarme mi evolución y avisarme cuándo repetir el chequeo, y recibir por mail un hábito por semana, el mail de cada chequeo con un producto relacionado y novedades de BríoSoma. Puedo darme de baja de los mails en cualquier momento. Los datos se guardan en servidores de Cloudflare, que pueden estar fuera de la Argentina, y puedo pedir que los borren cuando quiera. Mi mail también le llega cifrado a Meta, para medir la publicidad de BríoSoma. Ver política de privacidad.", "novedades": "Quiero una experiencia personalizada. Acepto que BríoSoma use mis resultados y mis respuestas de los chequeos para elegir qué consejos y contenidos darme en la web y en los mails. Aparte del producto relacionado que muestra cada chequeo, BríoSoma no los usa para ofertas ni para elegir anuncios. Sé que son datos sobre mi salud y mis hábitos. Puedo desmarcar esta casilla cuando quiera desde Mis chequeos."};
    this.CASILLAS_VERSION = "v2";
    this.PRODUCTOS = {"FOCUS": {"img": "https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/focus-frasco-poster.jpg", "alt": "Frasco de FOCUS", "href": "/productos/briosoma-focus-suplemento-concentracion/", "link": "Conocer FOCUS"}, "NOCTIS": {"img": "https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/noctis-frasco-poster.jpg", "alt": "Frasco de NOCTIS", "href": "/productos/briosoma-noctis/", "link": "Conocer NOCTIS"}, "PROTOCOLO": {"img": "https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/protocolo-frascos-poster.jpg", "alt": "Frascos de FOCUS y NOCTIS juntos", "href": "/productos/protocolo-circadiano/", "link": "Ver el Protocolo Circadiano"}};
  }

  /* ---------- utilidades ---------- */
  bsSrv() { return 'https://briosoma-chequeos.ceo-aa3.workers.dev'; }
  bsIso(d) { const x = new Date(d); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); }
  bsHoy() { return this.bsIso(new Date()); }
  bsFmt(iso) { const p = String(iso).split('-').map(Number); return p[2] + '/' + p[1]; }
  bsLoadAll() { try { const o = JSON.parse(localStorage.getItem('bs_chequeos_v1') || '{}'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } }
  bsSaveAll(o) { try { localStorage.setItem('bs_chequeos_v1', JSON.stringify(o)); } catch (e) {} }
  bsSesion() { try { return localStorage.getItem('bs_chequeos_sesion') || ''; } catch (e) { return ''; } }
  bsTrack(ev, p) { try { if (window.BS && BS.track) BS.track(ev, Object.assign({ origen: this.QUIZ }, p || {})); } catch (e) {} }
  bsDef(id) { return (this.state.defs || this.DEFS)[id || this.QUIZ]; }
  bsFetch(path, body) {
    const h = { 'content-type': 'application/json' };
    const s = this.bsSesion(); if (s) h.authorization = 'Bearer ' + s;
    return fetch(this.bsSrv() + path, body ? { method: 'POST', headers: h, body: JSON.stringify(body) } : { headers: h })
      .then((r) => r.json().then((j) => ({ status: r.status, j })));
  }

  /* Une el historial del servidor con el del navegador (un resultado por período, gana el más nuevo) */
  bsMerge(srv) {
    const all = this.bsLoadAll();
    Object.keys(srv || {}).forEach((q) => {
      const m = new Map();
      [...(Array.isArray(all[q]) ? all[q] : []), ...(srv[q] || [])].forEach((e) => { const p = e.p || e.d; const o = m.get(p); if (!o || e.d >= o.d) m.set(p, Object.assign({}, o || {}, e)); });
      all[q] = [...m.values()].sort((x, y) => String(x.p || x.d).localeCompare(String(y.p || y.d))).slice(-12);
    });
    this.bsSaveAll(all);
    return all;
  }
  bsClaves(id, a) { const d = this.bsDef(id); const k = {}; if (d) d.preguntas.forEach((q, i) => { k[q.clave] = a[i]; }); return k; }

  /* Guarda el resultado de hoy en el navegador (reemplaza el del período abierto) */
  bsRecord(a) {
    const M = this.MOTOR, def = this.bsDef(), all = this.bsLoadAll();
    const h = Array.isArray(all[this.QUIZ]) ? all[this.QUIZ] : [];
    const t = this.bsHoy(), ev = M.evaluar(def, a);
    const last = h[h.length - 1];
    const p = M.periodo(last && (last.p || last.d), t);
    const e = { d: t, p, a: a.slice(), i: ev.indice, r: ev.resultado, k: this.bsClaves(this.QUIZ, a) };
    if (ev.dia != null) { e.day = ev.dia; e.night = ev.noche; }
    if (last && (last.p || last.d) === p) h[h.length - 1] = e; else h.push(e);
    all[this.QUIZ] = h.slice(-12);
    this.bsSaveAll(all);
    return all;
  }

  /* ---------- servidor ---------- */
  bsCargar() {
    // definiciones nuevas (si cambió una versión)
    fetch(this.bsSrv() + '/chequeo/definiciones').then((r) => r.json()).then((j) => {
      if (!j || !Array.isArray(j.chequeos)) return;
      const defs = {}; j.chequeos.forEach((d) => { defs[d.id] = d; });
      if (defs[this.QUIZ]) this.setState({ defs, indice: j.indice || this.INDICE, casillas: (j.casillas_por_version && j.casillas_por_version[this.CASILLAS_VERSION]) || this.CASILLAS, casillasVersion: this.CASILLAS_VERSION });
      /* La página siempre muestra y manda su propia versión de los textos; del servidor solo toma esa misma versión */
    }).catch(() => {});
    // enlace del mail (?ingreso=...): entra sin contraseña
    let tk = '';
    try { tk = new URLSearchParams(location.search).get('ingreso') || ''; } catch (e) {}
    if (/^[a-f0-9]{48}$/.test(tk)) {
      try { history.replaceState(null, '', location.pathname); } catch (e) {}
      this.bsFetch('/chequeo/ingresar', { token: tk }).then(({ j }) => {
        if (j && j.ok && j.sesion) {
          try { localStorage.setItem('bs_chequeos_sesion', j.sesion); } catch (e) {}
          this.bsMerge(j.historial);
          this.setState({ all: this.bsLoadAll(), email: j.email, cons: j.consentimientos, baja: j.baja, srv: j, aviso: 'Listo, entraste. Tus chequeos quedan guardados en ' + j.email + '.' });
          /* Sin Lead: quien entra con el enlace ya mandó su Lead (con el mail) al guardar */
        } else this.setState({ aviso: 'Ese enlace ya se usó o venció. Pedí uno nuevo abajo, con tu mail.' });
      }).catch(() => {});
    } else if (this.bsSesion()) {
      this.bsFetch('/chequeo/historial').then(({ status, j }) => {
        if (status === 401) { try { localStorage.removeItem('bs_chequeos_sesion'); } catch (e) {} this.setState({ email: '' }); return; }
        if (j && j.ok) { this.bsMerge(j.historial); this.setState({ all: this.bsLoadAll(), email: j.email, cons: j.consentimientos, baja: j.baja, srv: j }); }
      }).catch(() => {});
    }
  }
  /* Guardado: con sesión es automático; sin sesión pide mail + casilla obligatoria */
  bsGuardar(auto) {
    const a = this.state.answers;
    if (this.bsSesion()) {
      this.setState({ save: 'guardando' });
      this.bsFetch('/chequeo/guardar', { quiz: this.QUIZ, respuestas: a, fecha: this.bsHoy() }).then(({ status, j }) => {
        if (j && j.ok) { this.bsMerge(j.historial); this.setState({ save: 'guardado', all: this.bsLoadAll(), srv: j }); }
        else if (status === 401) { try { localStorage.removeItem('bs_chequeos_sesion'); } catch (e) {} this.setState({ save: '', email: '' }); }
        else this.setState({ save: 'error' });
      }).catch(() => this.setState({ save: 'error' }));
      return;
    }
    if (auto) return;
    if (!this.state.cG) { this.setState({ msg: 'Para guardarlo, marcá la primera casilla.' }); return; }
    const inp = document.querySelector('#bs-root input[type=email]') || document.querySelector('input[type=email]');
    const email = inp ? String(inp.value || '').trim() : '';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { this.setState({ msg: 'Revisá tu mail.' }); if (inp) inp.focus(); return; }
    // primera vez: también viajan los resultados que estaban solo en este navegador
    const all = this.bsLoadAll(), historial = [];
    Object.keys(all).forEach((q) => (all[q] || []).forEach((e) => { if (Array.isArray(e.a) && e.a.length === 8 && !(q === this.QUIZ && e.d === this.bsHoy())) historial.push({ quiz: q, respuestas: e.a, fecha: e.d }); }));
    this.setState({ save: 'guardando', msg: '' });
    this.bsFetch('/chequeo/guardar', { quiz: this.QUIZ, respuestas: a, fecha: this.bsHoy(), email, historial: historial.slice(-60),
      consent: { guardar: true, novedades: !!this.state.cN, version: this.state.casillasVersion || this.CASILLAS_VERSION || 'v1' } }).then(({ j }) => {
      if (j && j.ok) { this.setState({ save: 'pendiente', mailEnviado: email }); this.bsTrack('generate_lead', { metodo: 'mail' }); }
      else this.setState({ save: 'error', msg: j && j.error === 'email' ? 'Revisá tu mail.' : 'No pudimos guardarlo. Probá de nuevo en un rato.' });
    }).catch(() => this.setState({ save: 'error', msg: 'No pudimos guardarlo. Probá de nuevo en un rato.' }));
  }
  bsPedirEnlace() {
    const inp = document.querySelector('#bs-root input[name=bs-entrar]');
    const email = inp ? String(inp.value || '').trim() : '';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { if (inp) inp.focus(); return; }
    this.bsFetch('/chequeo/enlace', { email, quiz: this.QUIZ }).catch(() => {});
    this.setState({ enlacePedido: email });
  }
  bsConsulta(esp) {
    this.bsFetch('/chequeo/consulta', { especialidad: esp, quiz: this.QUIZ }).catch(() => {});
    this.bsTrack('consulta_profesional', { especialidad: esp });
    this.setState({ consulta: 'enviada' });
  }

  /* ---------- botones del resultado ---------- */
  bsAgendar() {
    const def = this.bsDef(), all = this.state.all || {}, h = all[this.QUIZ] || [];
    const last = h[h.length - 1]; const start = (last && (last.p || last.d)) || this.bsHoy();
    const d = this.MOTOR.sumarDias(start, 21).replace(/-/g, '');
    const url = 'https://briosoma.com.ar' + def.ruta;
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//BrioSoma//Chequeos//ES', 'BEGIN:VEVENT',
      'UID:' + this.QUIZ + '-' + d + '@briosoma.com.ar', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z',
      'DTSTART;VALUE=DATE:' + d, 'SUMMARY:' + def.titulo + ' (BríoSoma)', 'DESCRIPTION:Repetí tu chequeo y mirá tu evolución: ' + url, 'URL:' + url,
      'BEGIN:VALARM', 'TRIGGER:PT9H', 'ACTION:DISPLAY', 'DESCRIPTION:' + def.titulo, 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    try {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
      a.download = 'proximo-chequeo-briosoma.ics'; document.body.appendChild(a); a.click(); a.remove();
    } catch (e) {}
    this.bsTrack('agendar_chequeo');
  }
  bsImprimir(v) {
    const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const def = this.bsDef();
    const hab = (v.habits || []).map((h) => '<li><b>' + esc(h.title) + '</b>: ' + esc(h.text) + '</li>').join('');
    const evo = (v.evoBars || []).map((e) => esc(e.date) + ': ' + e.i).join(' · ');
    const html = '<!doctype html><html lang="es"><head><meta charset="utf-8"><title>' + esc(def.titulo) + '</title><style>body{font:15px/1.55 Arial,sans-serif;color:#222;max-width:640px;margin:32px auto;padding:0 20px}h1{font:600 24px Georgia,serif}h2{font:600 18px Georgia,serif;margin-top:24px}small{color:#666}</style></head><body>'
      + '<p><b>BríoSoma</b> · ' + esc(this.bsFmt(this.bsHoy())) + '</p><h1>' + esc(def.titulo) + '</h1>'
      + '<p>Índice: <b>' + v.index + ' de 100</b> · ' + esc(v.result.titulo) + '</p><p>' + esc(v.result.texto) + '</p>'
      + (v.sides ? '<p>Tu día: ' + v.dayIndex + ' de 100 · Tu noche: ' + v.nightIndex + ' de 100</p>' : '')
      + (evo ? '<h2>Tu evolución</h2><p>' + evo + '</p>' : '')
      + '<h2>' + esc(v.habitsTitle) + '</h2><ol>' + hab + '</ol>'
      + '<p>Próximo chequeo para comparar: desde el ' + esc(v.nextDate) + '.</p>'
      + '<p><small>' + esc(def.aviso) + '</small></p><script>onload=function(){print()}<\/script></body></html>';
    const w = window.open('', '_blank');
    if (w) { w.document.write(html); w.document.close(); }
    this.bsTrack('imprimir_chequeo');
  }

  /* ---------- ciclo de vida ---------- */
  constructor(props) {
    super(props);
    this.init();
    const all = this.bsLoadAll();
    this.state = { step: -1, answers: [], all, save: '', cG: false, cN: false, msg: '', email: '', consulta: '', aviso: '', defs: null };
    this.bsCargar();
  }
  componentDidMount() {
    this.startVideos = () => {
      document.querySelectorAll('video').forEach((v) => {
        if (v.dataset.ready) return;
        v.dataset.ready = '1';
        v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true;
        v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
        const go = () => { const p = v.play(); if (p && p.catch) p.catch(() => {}); };
        if ('IntersectionObserver' in window) {
          new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) go(); else v.pause(); }), { threshold: 0.2 }).observe(v);
        }
        go();
      });
    };
    this.startVideos();
    this.videoTimer = setInterval(this.startVideos, 1000);
  }
  componentWillUnmount() { clearInterval(this.videoTimer); }

  renderVals() {
    const M = this.MOTOR, def = this.bsDef(), Q = def.preguntas, N = Q.length;
    const { step, answers } = this.state;
    const all = this.state.all || {}, h = Array.isArray(all[this.QUIZ]) ? all[this.QUIZ] : [];
    const t = this.bsHoy(), res = step >= N;
    const logged = !!(this.bsSesion() && this.state.email);

    // Respuestas ya dadas en otro chequeo en los últimos 21 días
    const recientes = [];
    Object.keys(all).forEach((q) => (all[q] || []).forEach((e) => { if (q !== this.QUIZ && e.k) recientes.push({ fecha: e.d, claves: e.k }); }));
    const pre = M.premarcar(def, recientes, t);
    // respuestas dadas en otro celular o compu: las trae el servidor
    const sp = this.state.srv && this.state.srv.premarcadas && this.state.srv.premarcadas[this.QUIZ];
    if (Array.isArray(sp)) sp.forEach((x, i) => { if (pre[i] == null && x != null) pre[i] = x; });

    // Chequeos abiertos (los nuevos se abren de a uno por vuelta de 21 días)
    const fechas = []; Object.keys(all).forEach((q) => (all[q] || []).forEach((e) => fechas.push(e.d)));
    const abiertos = M.desbloqueados(fechas, t, this.state.indice || this.INDICE);
    const bloqueado = !abiertos.includes(this.QUIZ);

    const ev = res ? M.evaluar(def, answers) : null;
    const lp = h[h.length - 1];
    const cur = res ? lp : null, prev = res && h.length > 1 ? h[h.length - 2] : null;
    const v = {
      def, isIntro: step === -1 && !bloqueado, isLocked: step === -1 && bloqueado, isQuestion: step >= 0 && step < N, isResult: res,
      aviso: this.state.aviso, hasAviso: !!this.state.aviso, logged, email: this.state.email,
      hasHist: !!lp && !res, backText: '', backSub: '', hasPrev: !!prev, evoText: '', evoSides: '', evoBars: [], evoAria: '', changes: [], hasChanges: false,
    };
    if (lp) {
      const start = lp.p || lp.d, next = M.sumarDias(start, 21);
      v.backText = 'Tu último chequeo fue el ' + this.bsFmt(lp.d) + ', con un índice de ' + lp.i + '.';
      v.backSub = M.dias(start, t) < 21 ? 'Tu próximo chequeo para comparar es desde el ' + this.bsFmt(next) + '. Si lo hacés hoy, reemplaza el de este período.'
        : 'Ya pasaron ' + M.dias(lp.d, t) + ' días: es un buen momento para ver cómo cambió.';
    }
    v.nextDate = this.bsFmt(M.sumarDias(res && cur ? (cur.p || cur.d) : t, 21));
    // Cuándo se abre (para un chequeo todavía cerrado)
    if (bloqueado) {
      const orden = (this.state.indice || this.INDICE).orden_desbloqueo, pos = orden.indexOf(this.QUIZ);
      const primero = fechas.slice().sort()[0];
      v.lockText = primero ? 'Se abre en tu ' + (pos + 2) + 'ª vuelta de chequeos, desde el ' + this.bsFmt(M.sumarDias(primero, 21 * (pos + 1))) + ', si para entonces hiciste uno en cada vuelta.'
        : 'Se abre después de tu primer chequeo, en tu próxima vuelta de 21 días.';
      v.abiertosLinks = abiertos.map((id) => ({ titulo: (this.bsDef(id) || {}).titulo || id, href: (this.bsDef(id) || {}).ruta || '/' }));
    }
    if (prev) {
      const dlt = cur.i - prev.i;
      v.evoText = dlt > 0 ? 'Tu índice subió ' + dlt + ' puntos desde el ' + this.bsFmt(prev.d) + '.'
        : dlt < 0 ? 'Tu índice bajó ' + (-dlt) + ' puntos desde el ' + this.bsFmt(prev.d) + '. Revisá qué cambió y volvé a los hábitos de abajo.'
        : 'Tu índice se mantiene igual que el ' + this.bsFmt(prev.d) + '.';
      if (prev.day != null && cur.day != null) {
        const sg = (n) => (n > 0 ? '+' : '') + n;
        v.evoSides = 'Tu día: ' + prev.day + ' → ' + cur.day + ' (' + sg(cur.day - prev.day) + '). Tu noche: ' + prev.night + ' → ' + cur.night + ' (' + sg(cur.night - prev.night) + ').';
      }
      const shown = h.slice(-6);
      v.evoBars = shown.map((e, k) => ({ i: e.i, date: this.bsFmt(e.d),
        style: 'width: 100%; max-width: 44px; border-radius: 8px 8px 0 0; height: ' + Math.max(4, Math.round(e.i * 1.2)) + 'px; background: ' + (k === shown.length - 1 ? '#A86344' : '#37644D') + ';' }));
      v.evoAria = 'Índice en cada chequeo: ' + shown.map((e) => this.bsFmt(e.d) + ' ' + e.i).join(', ');
      v.changes = Q.map((q, k) => ({ q: q.texto, o: q.opciones, a: prev.a[k], b: cur.a[k] }))
        .filter((c) => c.a != null && c.b != null && c.a !== c.b).sort((x, y) => (x.b - x.a) - (y.b - y.a)).slice(0, 4)
        .map((c) => ({ q: c.q, from: c.o[c.a], to: c.o[c.b] }));
      v.hasChanges = v.changes.length > 0;
    }

    // Pregunta actual (con la respuesta ya marcada si la diste hace poco en otro chequeo)
    const sel = step >= 0 && step < N ? (answers[step] != null ? answers[step] : pre[step]) : null;
    v.preMarked = step >= 0 && step < N && answers[step] == null && pre[step] != null;
    v.q = step >= 0 && step < N ? Q[step] : Q[0];
    v.qNum = step + 1; v.qTotal = N;
    v.barStyle = 'height: 8px; border-radius: 4px; background: #A86344; width: ' + Math.round(((step + 1) / N) * 100) + '%;';
    const avanzar = (val) => {
      const next = answers.slice(); next[step] = val;
      if (step + 1 >= N) {
        const allN = this.bsRecord(next);
        this.setState({ answers: next, step: step + 1, all: allN, save: '' });
        setTimeout(() => { try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { window.scrollTo(0, 0); } }, 60);
        if (this.bsSesion()) setTimeout(() => this.bsGuardar(true), 0); // guardado automático
      } else this.setState({ answers: next, step: step + 1 });
    };
    v.options = step >= 0 && step < N ? v.q.opciones.map((label, val) => ({ label, pick: () => avanzar(val),
      style: 'min-height: 60px; width: 100%; text-align: left; padding: 14px 18px; border-radius: 14px; cursor: pointer; font-size: 17px; font-weight: 500; font-family: Montserrat, Arial, sans-serif; color: #17382C; '
        + (sel === val ? 'background: #E4ECE6; border: 2.5px solid #17382C;' : 'background: #FFFFFF; border: 1.5px solid #C9D6CC;') })) : [];
    v.keep = () => avanzar(pre[step]);
    v.back = () => this.setState({ step: step - 1 });
    v.start = () => this.setState({ step: 0, answers: [], save: '', msg: '', consulta: '' });
    v.restart = () => this.setState({ step: -1, answers: [], save: '', msg: '', consulta: '' });
    v.startLabel = h.length ? 'Hacer el chequeo de hoy' : 'Empezar';

    // Resultado
    if (ev) {
      v.index = ev.indice; v.result = ev; v.pro = ev.profesional;
      v.ringStyle = 'background: conic-gradient(#A86344 0% ' + ev.indice + '%, #37644D ' + ev.indice + '% 100%);';
      v.sides = ev.dia != null; v.dayIndex = ev.dia; v.nightIndex = ev.noche;
      v.dayBar = 'height: 10px; border-radius: 5px; background: #F8F7DE; width: ' + (ev.dia || 0) + '%;';
      v.nightBar = 'height: 10px; border-radius: 5px; background: #F8F7DE; width: ' + (ev.noche || 0) + '%;';
      const esc = def.escala || ['4', '3', '2', '1'];
      v.scale = esc.map((label, i) => ({ label, style: 'text-align: center; font-size: 11px; font-weight: 600; padding: 6px 2px; border-radius: 8px; '
        + (4 - ev.resultado === i ? 'background: #F8F7DE; color: #17382C;' : 'background: #37644D; color: #C9D6CC;') }));
      v.hasScale = !!def.escala;
      v.habits = ev.habitos.map((x) => ({ n: x.n, title: x.titulo, text: x.texto, why: x.porque, side: x.lado === 'dia' ? 'DE DÍA' : x.lado === 'noche' ? 'DE NOCHE' : '' }));
      v.habitsTitle = ev.resultado === 1 ? 'Tus ' + v.habits.length + ' hábitos para sostenerlo' : ev.resultado === 3 ? 'Tu plan de 3 semanas, de a un hábito' : 'Tus ' + v.habits.length + ' hábitos para esta semana';
      const P = this.PRODUCTOS || {};
      v.product = ev.producto && P[ev.producto] ? Object.assign({ text: ev.productoTexto }, P[ev.producto]) : null;
      v.hasProduct = !!v.product;
      v.especialidad = def.especialidad || 'medico';
      v.espTexto = { medico: 'un médico o médica', nutricionista: 'un nutricionista', entrenador: 'un entrenador', salud_mental: 'un profesional de la salud mental' }[v.especialidad];
    }
    v.onPrint = () => this.bsImprimir(v);
    v.onAgendar = () => this.bsAgendar();
    v.consultaElegir = this.state.consulta === '';
    v.consultaEnviada = this.state.consulta === 'enviada';
    v.pedirConsulta = () => this.bsConsulta(v.especialidad || 'medico');

    // Guardado
    const cas = this.state.casillas || this.CASILLAS;
    v.casG = cas.guardar.replace(/ Ver política de privacidad\.$/, '') + '\u00a0'; v.casN = cas.novedades;
    v.cG = !!this.state.cG; v.cN = !!this.state.cN; v.msg = this.state.msg; v.hasMsg = !!this.state.msg;
    v.toggleG = () => this.setState({ cG: !this.state.cG, msg: '' });
    v.toggleN = () => this.setState({ cN: !this.state.cN });
    v.guardar = () => this.bsGuardar(false);
    v.showForm = !logged && (this.state.save === '' || this.state.save === 'error');
    v.saving = this.state.save === 'guardando';
    v.pendiente = this.state.save === 'pendiente';
    v.mailEnviado = this.state.mailEnviado || '';
    v.guardadoAuto = logged && (this.state.save === 'guardado' || this.state.save === 'guardando');
    v.saveError = logged && this.state.save === 'error';
    v.reintentar = () => this.bsGuardar(true);
    v.baja = this.state.baja || '';
    v.hasBaja = !!this.state.baja;
    v.pedirEnlace = () => this.bsPedirEnlace();
    v.enlacePedido = this.state.enlacePedido || '';
    v.noEnlace = !this.state.enlacePedido;
    v.panelHref = '/mis-chequeos/';
    return v;
  }
}
var __r = Component.prototype.renderVals;
Component.prototype.renderVals = function () { return BS.enhance("Ritmo.dc.html", this, __r.call(this)); };
return Component; } });
BS.register("Movimiento.dc.html", { tpl: "<div class=\"bs-page bs-page-movimiento\" style=\"width: 100%; box-sizing: border-box; background: #FFFFFF; font-family: Montserrat, Arial, sans-serif; color: #36454F; font-size: 17px; line-height: 1.55\">\n\n<header style=\"display: flex; align-items: center; justify-content: space-between; padding: 14px 16px; border-bottom: 1px solid #E6E4CF\">\n<a href=\"/\" style=\"font-family: Lora, Georgia, serif; font-size: 22px; font-weight: 600; color: #17382C; text-decoration: none\">BríoSoma</a>\n<a href=\"/mis-chequeos/\" style=\"font-size: 14px; font-weight: 600; white-space: nowrap; color: #37644D\">Mis chequeos</a>\n</header>\n\n<sc-if value=\"{{ hasAviso }}\" hint-placeholder-val=\"{{ false }}\">\n<div role=\"status\" style=\"margin: 12px 16px 0; padding: 12px 14px; border-radius: 12px; background: #E4ECE6; color: #17382C; font-size: 15px; font-weight: 600\">{{ aviso }}</div>\n</sc-if>\n\n<sc-if value=\"{{ isIntro }}\" hint-placeholder-val=\"{{ true }}\">\n<section style=\"display: flex; flex-direction: column; gap: 14px; padding: 0 0 24px\">\n<div style=\"height: 260px; background: #DDE7DF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/chequeo-movimiento.jpg\" alt=\"\" style=\"width: 100%; height: 100%; object-fit: cover; display: block\"></div>\n<div style=\"padding: 8px 16px 0; display: flex; flex-direction: column; gap: 12px\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #37644D\">8 PREGUNTAS · 2 MINUTOS · 5 RESPUESTAS</p>\n<h1 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 30px; line-height: 1.2; color: #17382C\">¿Cómo se mueve tu cuerpo?</h1>\n<p style=\"margin: 0\">Pensá en las últimas 3 semanas. No importa si hacés deporte: cuenta todo lo que te mueve. Cada pregunta tiene 5 respuestas, de la mejor a la más difícil. Al final ves tu índice, los hábitos que más te pueden ayudar y, si ya lo hiciste antes, cómo cambió. No te pedimos ningún dato para empezar.</p>\n<sc-if value=\"{{ hasHist }}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"padding: 14px 16px; border-radius: 14px; background: #F8F7DE; display: flex; flex-direction: column; gap: 6px\">\n<p style=\"margin: 0\"><b>Hola de nuevo.</b> {{ backText }}</p>\n<p style=\"margin: 0; font-size: 13px\">{{ backSub }}</p>\n</div>\n</sc-if>\n<button type=\"button\" onClick=\"{{ start }}\" style=\"height: 56px; border-radius: 28px; border: none; background: #17382C; color: #FFFFFF; font-size: 18px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">{{ startLabel }}</button>\n<p style=\"margin: 0; font-size: 13px\">Es un autochequeo orientativo, no un diagnóstico.</p>\n</div>\n</section>\n</sc-if>\n\n<sc-if value=\"{{ isLocked }}\" hint-placeholder-val=\"{{ false }}\">\n<section style=\"display: flex; flex-direction: column; gap: 14px; padding: 0 0 24px\">\n<div style=\"height: 260px; background: #DDE7DF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/chequeo-movimiento.jpg\" alt=\"\" style=\"width: 100%; height: 100%; object-fit: cover; display: block\"></div>\n<div style=\"padding: 8px 16px 0; display: flex; flex-direction: column; gap: 12px\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #37644D\">SE ABRE MÁS ADELANTE</p>\n<h1 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 30px; line-height: 1.2; color: #17382C\">¿Cómo se mueve tu cuerpo?</h1>\n<p style=\"margin: 0\">Los chequeos nuevos se abren de a uno, cada 21 días, para que trabajes un tema por vez. {{ lockText }}</p>\n<p style=\"margin: 0; font-weight: 600; color: #17382C\">Mientras tanto, podés hacer estos:</p>\n<sc-for list=\"{{ abiertosLinks }}\" as=\"l\" hint-placeholder-count=\"3\">\n<a href=\"{{ l.href }}\" style=\"min-height: 52px; border-radius: 14px; border: 1.5px solid #C9D6CC; display: flex; align-items: center; padding: 0 16px; font-weight: 600; text-decoration: none\">{{ l.titulo }}</a>\n</sc-for>\n</div>\n</section>\n</sc-if>\n\n<sc-if value=\"{{ isQuestion }}\" hint-placeholder-val=\"{{ false }}\">\n<section style=\"padding: 18px 16px 24px; display: flex; flex-direction: column; gap: 14px\">\n<div style=\"display: flex; justify-content: space-between; align-items: center\">\n<button type=\"button\" onClick=\"{{ back }}\" style=\"min-height: 44px; padding: 0 4px; border: none; background: transparent; color: #17382C; font-size: 15px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">← Atrás</button>\n<span style=\"font-size: 14px\">Pregunta {{ qNum }} de {{ qTotal }}</span>\n</div>\n<div style=\"height: 8px; border-radius: 4px; background: #E4ECE6\"><div style=\"{{ barStyle }}\"></div></div>\n<h2 style=\"margin: 8px 0 4px; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 26px; line-height: 1.25; color: #17382C\">{{ q.texto }}</h2>\n<sc-if value=\"{{ preMarked }}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"padding: 12px 14px; border-radius: 12px; background: #F8F7DE; display: flex; flex-direction: column; gap: 8px; font-size: 15px\">\n<span>Esto ya lo respondiste hace poco en otro chequeo. Lo dejamos marcado: si cambió, tocá otra respuesta.</span>\n<button type=\"button\" onClick=\"{{ keep }}\" style=\"align-self: flex-start; min-height: 48px; border-radius: 24px; border: 1.5px solid #17382C; background: #FFFFFF; color: #17382C; font-size: 15px; padding: 0 16px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Sigue igual</button>\n</div>\n</sc-if>\n<sc-for list=\"{{ options }}\" as=\"o\" hint-placeholder-count=\"5\">\n<button type=\"button\" onClick=\"{{ o.pick }}\" style=\"{{ o.style }}\">{{ o.label }}</button>\n</sc-for>\n</section>\n</sc-if>\n\n<sc-if value=\"{{ isResult }}\" hint-placeholder-val=\"{{ false }}\">\n<section style=\"display: flex; flex-direction: column\">\n<div style=\"padding: 24px 16px; background: #2E4A3C; color: #F8F7DE; display: flex; flex-direction: column; gap: 10px\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #C9D6CC; text-align: center\">TU ÍNDICE DE MOVIMIENTO</p>\n<div style=\"align-self: center; width: 190px; height: 190px; border-radius: 95px; display: flex; align-items: center; justify-content: center; {{ ringStyle }}\">\n<div style=\"width: 156px; height: 156px; border-radius: 78px; background: #2E4A3C; display: flex; flex-direction: column; align-items: center; justify-content: center\">\n<span style=\"font-family: Lora, Georgia, serif; font-weight: 600; font-size: 58px; line-height: 1\">{{ index }}</span>\n<span style=\"font-size: 14px; color: #C9D6CC\">de 100</span>\n</div>\n</div>\n<sc-if value=\"{{ hasScale }}\" hint-placeholder-val=\"{{ true }}\">\n<div style=\"display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 4px; margin-top: 6px\">\n<sc-for list=\"{{ scale }}\" as=\"b\" hint-placeholder-count=\"4\"><span style=\"{{ b.style }}\">{{ b.label }}</span></sc-for>\n</div>\n</sc-if>\n<h1 style=\"margin: 6px 0 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 30px; line-height: 1.2\">{{ result.titulo }}</h1>\n<p style=\"margin: 0\">{{ result.texto }}</p>\n</div>\n\n<sc-if value=\"{{ hasPrev }}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"margin: 16px 16px 0; padding: 16px; border-radius: 16px; border: 1px solid #C9D6CC; display: flex; flex-direction: column; gap: 12px\">\n<h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 24px; color: #17382C\">Tu evolución</h2>\n<p style=\"margin: 0\">{{ evoText }}</p>\n<sc-if value=\"{{ evoSides }}\" hint-placeholder-val=\"{{ false }}\"><p style=\"margin: 0; font-size: 15px\">{{ evoSides }}</p></sc-if>\n<div role=\"img\" aria-label=\"{{ evoAria }}\" style=\"display: flex; align-items: flex-end; gap: 10px; height: 170px; padding: 0 4px; border-bottom: 1px solid #E4ECE6\">\n<sc-for list=\"{{ evoBars }}\" as=\"e\" hint-placeholder-count=\"3\">\n<div style=\"flex: 1; min-width: 0; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; gap: 4px\">\n<span style=\"font-family: Lora, Georgia, serif; font-weight: 600; font-size: 18px; color: #17382C\">{{ e.i }}</span>\n<div style=\"{{ e.style }}\"></div>\n</div>\n</sc-for>\n</div>\n<div style=\"display: flex; gap: 10px; padding: 0 4px; margin-top: -6px\">\n<sc-for list=\"{{ evoBars }}\" as=\"e\" hint-placeholder-count=\"3\"><span style=\"flex: 1; min-width: 0; text-align: center; font-size: 12px; color: #5B6B63\">{{ e.date }}</span></sc-for>\n</div>\n<sc-if value=\"{{ hasChanges }}\" hint-placeholder-val=\"{{ true }}\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #37644D\">QUÉ CAMBIÓ EN TUS RESPUESTAS</p>\n<sc-for list=\"{{ changes }}\" as=\"ch\" hint-placeholder-count=\"3\">\n<div style=\"display: flex; flex-direction: column; gap: 2px; padding: 10px 12px; border-radius: 12px; background: #F8F7DE; font-size: 15px\">\n<span>{{ ch.q }}</span>\n<span style=\"font-weight: 600; color: #17382C\">{{ ch.from }} → {{ ch.to }}</span>\n</div>\n</sc-for>\n</sc-if>\n<p style=\"margin: 0; font-size: 13px\">Guardamos un resultado cada 21 días. Son tus propias respuestas: sirven para ver tu tendencia, no son una medición médica.</p>\n</div>\n</sc-if>\n\n<sc-if value=\"{{ pro }}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"margin: 16px 16px 0; padding: 14px 16px; border-radius: 14px; border: 2px solid #A86344; background: #FFFFFF; display: flex; flex-direction: column; gap: 6px\">\n<p style=\"margin: 0; font-weight: 600; color: #17382C\">Lo primero: consultá a un profesional</p>\n<p style=\"margin: 0; font-size: 15px\">Vale la pena que lo converses con {{ espTexto }}. Mientras tanto, estos hábitos te pueden ayudar.</p>\n</div>\n</sc-if>\n\n<div style=\"padding: 20px 16px 8px; display: flex; flex-direction: column; gap: 10px\">\n<h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 24px; color: #17382C\">{{ habitsTitle }}</h2>\n<p style=\"margin: 0; font-size: 15px\">Ordenados según tus respuestas: arriba, los que más te pueden ayudar.</p>\n<sc-for list=\"{{ habits }}\" as=\"h\" hint-placeholder-count=\"5\">\n<div style=\"display: flex; gap: 12px; padding: 14px; border-radius: 14px; background: #F8F7DE\">\n<span style=\"width: 32px; height: 32px; flex-shrink: 0; border-radius: 16px; background: #17382C; color: #FFFFFF; font-weight: 700; display: flex; align-items: center; justify-content: center; font-size: 15px\">{{ h.n }}</span>\n<span style=\"display: flex; flex-direction: column; gap: 2px\">\n<sc-if value=\"{{ h.side }}\" hint-placeholder-val=\"{{ false }}\"><span style=\"font-size: 12px; font-weight: 700; letter-spacing: 0.08em; color: #5E5A8B\">{{ h.side }}</span></sc-if>\n<span style=\"font-weight: 600; color: #17382C\">{{ h.title }}</span>\n<span style=\"font-size: 15px\">{{ h.text }}</span>\n<sc-if value=\"{{ h.why }}\" hint-placeholder-val=\"{{ false }}\"><span style=\"font-size: 13px; font-weight: 600; color: #A86344\">{{ h.why }}</span></sc-if>\n</span>\n</div>\n</sc-for>\n</div>\n\n<sc-if value=\"{{ hasProduct }}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"margin: 8px 16px 0; border-radius: 14px; border: 1px solid #C9D6CC; overflow: hidden; display: flex; flex-direction: column\">\n<img src=\"{{ product.img }}\" alt=\"{{ product.alt }}\" loading=\"lazy\" style=\"width: 100%; aspect-ratio: 4 / 5; max-height: 460px; object-fit: cover; display: block; background: #EBE5E0\">\n<div style=\"padding: 16px; display: flex; flex-direction: column; gap: 10px\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #37644D\">UN HÁBITO QUE ACOMPAÑA A LOS DEMÁS</p>\n<p style=\"margin: 0; font-size: 15px\">{{ product.text }}</p>\n<a href=\"{{ product.href }}\" style=\"min-height: 52px; border-radius: 26px; background: #17382C; color: #FFFFFF; font-weight: 600; font-size: 16px; display: flex; align-items: center; justify-content: center; text-decoration: none\">{{ product.link }}</a>\n</div>\n</div>\n</sc-if>\n\n<div style=\"margin: 20px 16px 0; padding: 18px 16px; border-radius: 16px; background: #17382C; color: #F8F7DE; display: flex; flex-direction: column; gap: 10px\">\n<sc-if value=\"{{ showForm }}\" hint-placeholder-val=\"{{ true }}\">\n<p style=\"margin: 0; font-family: Lora, Georgia, serif; font-size: 21px\">¿Guardamos tu resultado?</p>\n<p style=\"margin: 0; font-size: 15px\">Así ves tu evolución en cualquier celular o compu, y te avisamos el {{ nextDate }} para que vuelvas a hacerlo y compares. Te mandamos un mail con un enlace para confirmar: no hace falta contraseña.</p>\n<label for=\"mail-c\" style=\"font-size: 14px\">Tu mail</label>\n<input id=\"mail-c\" type=\"email\" autocomplete=\"email\" placeholder=\"nombre@mail.com\" style=\"height: 48px; border-radius: 10px; border: none; padding: 0 12px; font-size: 16px; font-family: Montserrat, Arial, sans-serif\">\n<label style=\"display: flex; gap: 10px; align-items: flex-start; font-size: 14px; cursor: pointer\"><input type=\"checkbox\" name=\"bs-guardar\" checked=\"{{ cG }}\" onClick=\"{{ toggleG }}\" style=\"width: 22px; height: 22px; flex-shrink: 0; margin: 1px 0 0\"><span>{{ casG }} <a href=\"/politica-de-privacidad/\" style=\"color: #F8F7DE; font-weight: 600\">Ver política de privacidad</a>.</span></label>\n<label style=\"display: flex; gap: 10px; align-items: flex-start; font-size: 14px; cursor: pointer\"><input type=\"checkbox\" name=\"bs-novedades\" checked=\"{{ cN }}\" onClick=\"{{ toggleN }}\" style=\"width: 22px; height: 22px; flex-shrink: 0; margin: 1px 0 0\"><span>{{ casN }} (Opcional)</span></label>\n<sc-if value=\"{{ hasMsg }}\" hint-placeholder-val=\"{{ false }}\"><p role=\"alert\" style=\"margin: 0; font-size: 14px; font-weight: 600; color: #F2C7B3\">{{ msg }}</p></sc-if>\n<button type=\"button\" onClick=\"{{ guardar }}\" style=\"height: 52px; border-radius: 26px; border: none; background: #A86344; color: #FFFFFF; font-size: 17px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Guardar y avisarme</button>\n<sc-if value=\"{{ noEnlace }}\" hint-placeholder-val=\"{{ true }}\">\n<p style=\"margin: 6px 0 0; font-size: 14px\">¿Ya guardaste antes con tu mail? Escribilo y te mandamos un enlace para entrar.</p>\n<div style=\"display: flex; gap: 8px\">\n<input name=\"bs-entrar\" type=\"email\" autocomplete=\"email\" placeholder=\"nombre@mail.com\" aria-label=\"Tu mail para entrar\" style=\"flex: 1; min-width: 0; height: 44px; border-radius: 10px; border: none; padding: 0 12px; font-size: 16px; font-family: Montserrat, Arial, sans-serif\">\n<button type=\"button\" onClick=\"{{ pedirEnlace }}\" style=\"height: 44px; border-radius: 22px; border: 1.5px solid #F8F7DE; background: transparent; color: #F8F7DE; font-size: 14px; padding: 0 14px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Entrar</button>\n</div>\n</sc-if>\n<sc-if value=\"{{ enlacePedido }}\" hint-placeholder-val=\"{{ false }}\"><p style=\"margin: 0; font-size: 14px; font-weight: 600\">Si {{ enlacePedido }} tiene chequeos guardados, te llega un enlace en unos minutos. Revisá también la carpeta de spam.</p></sc-if>\n</sc-if>\n<sc-if value=\"{{ saving }}\" hint-placeholder-val=\"{{ false }}\"><p style=\"margin: 0; font-weight: 600\">Guardando…</p></sc-if>\n<sc-if value=\"{{ pendiente }}\" hint-placeholder-val=\"{{ false }}\">\n<p style=\"margin: 0; font-family: Lora, Georgia, serif; font-size: 21px\">Revisá tu mail</p>\n<p style=\"margin: 0; font-size: 15px\">Te mandamos un enlace a <b>{{ mailEnviado }}</b>. Tocalo para confirmar y tu resultado queda guardado. Vence en una hora; si no llega, revisá la carpeta de spam.</p>\n</sc-if>\n<sc-if value=\"{{ guardadoAuto }}\" hint-placeholder-val=\"{{ false }}\">\n<p style=\"margin: 0; font-family: Lora, Georgia, serif; font-size: 21px\">Guardado en tu historial</p>\n<p style=\"margin: 0; font-size: 15px\">Quedó guardado con {{ email }}. Te avisamos el {{ nextDate }} para que lo repitas.</p>\n<a href=\"/mis-chequeos/\" style=\"color: #F8F7DE; font-weight: 600\">Ver todos mis chequeos</a>\n</sc-if>\n<sc-if value=\"{{ saveError }}\" hint-placeholder-val=\"{{ false }}\">\n<p style=\"margin: 0; font-size: 15px\">No pudimos guardarlo ahora. Quedó en este celular o compu.</p>\n<button type=\"button\" onClick=\"{{ reintentar }}\" style=\"height: 48px; border-radius: 24px; border: none; background: #A86344; color: #FFFFFF; font-size: 16px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Probar de nuevo</button>\n</sc-if>\n</div>\n\n<div style=\"padding: 18px 16px 0; display: flex; flex-direction: column; gap: 10px\">\n<button type=\"button\" onClick=\"{{ onAgendar }}\" style=\"min-height: 48px; border-radius: 24px; border: 1.5px solid #17382C; background: #FFFFFF; color: #17382C; font-size: 15px; padding: 0 16px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Agendar el próximo chequeo ({{ nextDate }})</button>\n<button type=\"button\" onClick=\"{{ onPrint }}\" style=\"min-height: 48px; border-radius: 24px; border: 1.5px solid #17382C; background: #FFFFFF; color: #17382C; font-size: 15px; padding: 0 16px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Imprimir o guardar el resumen</button>\n<sc-if value=\"{{ consultaElegir }}\" hint-placeholder-val=\"{{ true }}\">\n<button type=\"button\" onClick=\"{{ pedirConsulta }}\" style=\"min-height: 48px; border-radius: 24px; border: 1.5px solid #17382C; background: #FFFFFF; color: #17382C; font-size: 15px; padding: 0 16px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Quiero hablar con un profesional</button>\n</sc-if>\n<sc-if value=\"{{ consultaEnviada }}\" hint-placeholder-val=\"{{ false }}\">\n<p style=\"margin: 0; padding: 12px 14px; border-radius: 12px; background: #F8F7DE; font-size: 15px\">Gracias, lo anotamos. Te recomendamos hablarlo con {{ espTexto }}: llevá este resumen impreso a la consulta.</p>\n</sc-if>\n</div>\n\n<div style=\"padding: 18px 16px 32px; display: flex; flex-direction: column; gap: 10px\">\n<p style=\"margin: 0; font-weight: 600; color: #17382C\">Volvé a hacerlo en 21 días y mirá tu evolución.</p>\n<button type=\"button\" onClick=\"{{ restart }}\" style=\"min-height: 48px; border-radius: 24px; border: 1.5px solid #17382C; background: #FFFFFF; color: #17382C; font-size: 15px; padding: 0 16px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Hacerlo de nuevo</button>\n<sc-if value=\"{{ hasBaja }}\" hint-placeholder-val=\"{{ false }}\"><a href=\"{{ baja }}\" style=\"font-size: 13px\">Dejar de recibir avisos o borrar mis datos</a></sc-if>\n<p style=\"margin: 0; font-size: 13px\">Este autochequeo es orientativo y no reemplaza la consulta con un profesional de la salud. </p>\n</div>\n</section>\n</sc-if>\n\n\n\n<footer style=\"padding: 4px 16px 32px; background: #17382C; color: #F8F7DE\">\n<div style=\"grid-column: 1 / -1; margin-top: 18px; padding-top: 18px; border-top: 1px solid #37644D; display: flex; flex-direction: column; gap: 12px; font-size: 13px; line-height: 1.5; color: #C9D6CC\">\n<div style=\"display: flex; flex-direction: column; gap: 8px\"><span style=\"font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: #F8F7DE\">MEDIOS DE PAGO</span><div style=\"display: flex; flex-wrap: wrap; gap: 6px\" aria-label=\"Medios de pago\"><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/b937c93e17.png\" alt=\"Mercado Pago\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/87b57bba3d.png\" alt=\"Visa\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/edc90be409.png\" alt=\"Mastercard\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/ca19bde2c0.png\" alt=\"American Express\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/80c0ff649b.png\" alt=\"Diners Club\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/af7006e633.png\" alt=\"Banelco\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/5828757099.png\" alt=\"Cabal\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/99f1091980.png\" alt=\"Link\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/b8960ea4d0.png\" alt=\"Naranja X\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/bc11b1d0be.png\" alt=\"Nativa\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/02419fec81.png\" alt=\"Cencosud\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/ecfe785188.png\" alt=\"Argencard\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/1aaf53f009.png\" alt=\"Cabal Débito\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/1279c76687.png\" alt=\"Provincia NET\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/a34223ab1a.png\" alt=\"Maestro\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/dc8fa6c066.png\" alt=\"Visa Débito\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/74dd55fb50.png\" alt=\"Pago Fácil\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/be977954be.png\" alt=\"Rapipago\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span></div><span style=\"font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: #F8F7DE\">ENVÍOS</span><div style=\"display: flex; flex-wrap: wrap; gap: 6px\" aria-label=\"Envíos\"><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 80px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/e890c634ca.png\" alt=\"Bluemail\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span></div></div>\n<div style=\"display: flex; flex-wrap: wrap; gap: 10px 18px; align-items: center\">\n<a href=\"/contacto/?order_cancellation_without_id=true\" style=\"display: inline-flex; align-items: center; min-height: 44px; padding: 0 16px; border-radius: 22px; border: 1.5px solid #F8F7DE; color: #F8F7DE; font-weight: 600; font-size: 14px; text-decoration: none\">Botón de arrepentimiento</a>\n<a href=\"/terminos-y-condiciones/\" style=\"color: #F8F7DE\">Términos y condiciones</a>\n<a href=\"/politica-de-privacidad/\" style=\"color: #F8F7DE\">Política de privacidad</a>\n<a href=\"/politica-de-devolucion/\" style=\"color: #F8F7DE\">Cambios y devoluciones</a>\n<a href=\"/nuestra-filosofia/\" style=\"color: #F8F7DE\">Quiénes somos</a>\n\n</div>\n<div style=\"display: flex; gap: 14px; align-items: flex-start\">\n<a href=\"http://qr.afip.gob.ar/?qr=2ixuvOLV6cM0JWPS6Zj6Yw,,\" target=\"_F960AFIPInfo\" rel=\"noopener\" style=\"flex-shrink: 0; display: block; width: 64px; background: #FFFFFF; border-radius: 6px; overflow: hidden\"><img src=\"https://www.afip.gob.ar/images/f960/DATAWEB.jpg\" alt=\"Data Fiscal\" border=\"0\" style=\"width: 64px; height: auto; display: block\"></a>\n<p style=\"margin: 0\">BRIOSOMA S.R.L. · CUIT 30-71906101-6 · IVA Responsable Inscripto · Nicaragua 4817, Ciudad Autónoma de Buenos Aires · <a href=\"mailto:info@briosoma.com.ar\" style=\"color: #F8F7DE\">info@briosoma.com.ar</a> · Tel. y WhatsApp <a href=\"https://wa.me/5491121686310\" style=\"color: #F8F7DE\">11 2168-6310</a></p>\n</div>\n<p style=\"margin: 0\">Defensa de las y los consumidores: para reclamos ingresá <a href=\"https://www.argentina.gob.ar/produccion/defensadelconsumidor/formulario\" style=\"color: #F8F7DE\">aquí</a>. En la Ciudad de Buenos Aires, línea gratuita 147.</p>\n<p style=\"margin: 0\">© 2026 BríoSoma. Precios en pesos argentinos con IVA incluido.</p>\n</div>\n</footer>\n</div>", logic: function (DCLogic, BS) {
// BríoSoma · Motor de autochequeos (lo usan el servidor y la web, el mismo código).
// Recibe la definición de un chequeo (definiciones/*.json) y las 8 respuestas (0 = mejor, 4 = más difícil).

const BS_MOTOR = (() => {
  const DIAS = 21;
  const iso = (d) => new Date(d).toISOString().slice(0, 10);
  const sumarDias = (f, n) => { const d = new Date(f + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return iso(d); };
  const dias = (a, b) => Math.round((new Date(b + "T12:00:00Z") - new Date(a + "T12:00:00Z")) / 86400000);
  const pct = (pts, max) => Math.round(((max - pts) / max) * 100);

  function validarRespuestas(def, r) {
    if (!Array.isArray(r) || r.length !== def.preguntas.length) return null;
    const out = r.map((x) => Number(x));
    return out.every((x) => Number.isInteger(x) && x >= 0 && x <= 4) ? out : null;
  }

  // Resultado completo de un chequeo
  function evaluar(def, respuestas) {
    const a = validarRespuestas(def, respuestas);
    if (!a) return null;
    const max = a.length * 4;
    const puntos = a.reduce((s, v) => s + v, 0);
    const indice = pct(puntos, max);
    const nb = def.bandas.findIndex((b) => puntos <= b.max);
    const banda = def.bandas[nb < 0 ? def.bandas.length - 1 : nb];
    const resultado = (nb < 0 ? def.bandas.length - 1 : nb) + 1; // 1 = mejor ... 4 = peor
    const out = { indice, puntos, resultado, titulo: banda.titulo || "", texto: banda.texto || "",
      profesional: !!banda.profesional, dia: null, noche: null, lado_bajo: null, producto: null, productoTexto: "" };

    // Lados día / noche (chequeo de ritmo)
    const lados = def.preguntas.some((q) => q.lado);
    if (lados) {
      const sum = (l) => a.reduce((s, v, i) => s + (def.preguntas[i].lado === l ? v : 0), 0);
      const nDia = def.preguntas.filter((q) => q.lado === "dia").length * 4;
      const nNoche = def.preguntas.filter((q) => q.lado === "noche").length * 4;
      const pd = sum("dia"), pn = sum("noche");
      out.dia = pct(pd, nDia); out.noche = pct(pn, nNoche);
      if (def.profesionalDesde != null) out.profesional = puntos >= def.profesionalDesde;
      const p = def.producto || {};
      let tipo = "equilibrio";
      if (puntos > (p.sinProductoHasta ?? 8)) {
        if (pd - pn >= (p.diferencia ?? 4)) tipo = "dia";
        else if (pn - pd >= (p.diferencia ?? 4)) tipo = "noche";
        else tipo = "ambos";
      }
      const t = (def.tipos || {})[tipo] || {};
      out.titulo = t.titulo || out.titulo; out.texto = t.texto || out.texto;
      if (tipo !== "equilibrio") {
        out.lado_bajo = tipo;
        out.producto = tipo === "dia" ? "FOCUS" : tipo === "noche" ? "NOCTIS" : "PROTOCOLO";
        out.productoTexto = t.productoTexto || "";
        if (out.profesional && def.productoProfesional) {
          const nombre = out.producto === "PROTOCOLO" ? "el Protocolo Circadiano" : out.producto;
          out.productoTexto = def.productoProfesional.replace("{producto}", nombre);
        }
      }
    } else if (def.producto && def.producto.tipo === "fijo" && resultado >= 2) {
      // Producto desde el segundo resultado (regla de Diego)
      out.producto = def.producto.valor;
      out.lado_bajo = def.producto.lado || null;
      out.productoTexto = banda.productoTexto || "";
    }

    // Hábitos ordenados según la respuesta más difícil de sus preguntas
    const cuantos = banda.habitos || 5;
    out.habitos = def.habitos
      .map((h, k) => ({ k, h, rel: Math.max(...h.rel.map((i) => a[i] || 0)) }))
      .sort((x, y) => y.rel - x.rel || x.k - y.k)
      .slice(0, cuantos)
      .map((x, i) => ({ n: i + 1, titulo: x.h.titulo, texto: x.h.texto, lado: x.h.lado || null, porque: x.rel >= 3 ? x.h.porque : "" }));
    return out;
  }

  // Período de 21 días: si el último resultado empezó hace menos de 21 días, se reemplaza y conserva el inicio.
  function periodo(ultimoInicio, hoy) {
    if (ultimoInicio && dias(ultimoInicio, hoy) < DIAS) return ultimoInicio;
    return hoy;
  }

  // Índice de Autonomía: promedio del último índice de cada pilar completado
  function autonomia(ultimosPorChequeo, defs) {
    const porPilar = {};
    for (const [id, r] of Object.entries(ultimosPorChequeo)) {
      const def = defs[id]; if (!def || !r) continue;
      const p = def.pilar || id;
      if (!porPilar[p] || r.fecha > porPilar[p].fecha) porPilar[p] = r;
    }
    const v = Object.values(porPilar).map((r) => r.indice);
    return v.length ? { indice: Math.round(v.reduce((s, x) => s + x, 0) / v.length), pilares: v.length } : { indice: null, pilares: 0 };
  }

  // Chequeos nuevos abiertos: uno por cada vuelta de 21 días con actividad, desde el primer resultado
  function desbloqueados(fechas, hoy, indice) {
    const base = (indice && indice.siempre_abiertos) || [];
    const orden = (indice && indice.orden_desbloqueo) || [];
    if (!fechas.length) return base.slice();
    const primero = fechas.slice().sort()[0];
    const actual = Math.floor(dias(primero, hoy) / DIAS);
    const vueltas = new Set(fechas.map((f) => Math.floor(dias(primero, f) / DIAS)).filter((n) => n < actual));
    return base.concat(orden.slice(0, Math.min(orden.length, vueltas.size)));
  }

  // Respuestas ya dadas (en otro chequeo) en los últimos 21 días, por clave de pregunta
  function premarcar(def, recientes, hoy) {
    const m = {};
    for (const r of recientes) {
      if (dias(r.fecha, hoy) >= DIAS || !r.claves) continue;
      for (const [k, v] of Object.entries(r.claves)) if (!(k in m) || r.fecha > m[k].fecha) m[k] = { v, fecha: r.fecha };
    }
    return def.preguntas.map((q) => (q.clave in m ? m[q.clave].v : null));
  }

  return { DIAS, iso, sumarDias, dias, evaluar, periodo, autonomia, desbloqueados, premarcar, validarRespuestas };
})();
/* BríoSoma · lógica común de los autochequeos (v2). La usan las 8 páginas; cada una fija this.QUIZ.
   Definiciones: vienen del servidor (/chequeo/definiciones) y la página trae una copia por si no responde.
   Historial local: localStorage bs_chequeos_v1 {quiz: [{d, p, a, i, r, day?, night?, k}]}; sesión: bs_chequeos_sesion. */
class Component extends DCLogic {
  init() {
    this.QUIZ = "movimiento";
    this.MOTOR = BS_MOTOR;
    this.DEFS = {"alimentacion": {"id": "alimentacion", "titulo": "Autochequeo de alimentación", "ruta": "/chequeo-alimentacion/"}, "descanso": {"id": "descanso", "titulo": "Autochequeo de descanso", "ruta": "/chequeo-descanso/"}, "energia": {"id": "energia", "titulo": "Autochequeo de energía mental", "ruta": "/chequeo-energia/"}, "estres": {"id": "estres", "titulo": "Autochequeo de estrés", "ruta": "/chequeo-estres/"}, "ritmo": {"id": "ritmo", "titulo": "Autochequeo de ritmo", "ruta": "/chequeo-ritmo/"}, "sustancias": {"id": "sustancias", "titulo": "Autochequeo de alcohol y tabaco", "ruta": "/chequeo-alcohol-tabaco/"}, "vinculos": {"id": "vinculos", "titulo": "Autochequeo de vínculos", "ruta": "/chequeo-vinculos/"}, "movimiento": {"id": "movimiento", "version": 1, "pilar": "movimiento", "titulo": "Autochequeo de movimiento", "ruta": "/chequeo-movimiento/", "pregunta": "¿Cómo se mueve tu cuerpo?", "bajada": "Pensá en las últimas 3 semanas. No importa si hacés deporte: cuenta todo lo que te mueve.", "preguntas": [{"clave": "actividad_semanal", "texto": "¿Cuánto tiempo por semana te movés a un ritmo que te agite un poco (caminar rápido, bici, nadar, bailar)?", "opciones": ["2 horas y media o más", "Unas 2 horas", "Entre 1 hora y 1 hora y media", "Menos de una hora", "Casi nada"]}, {"clave": "caminata", "texto": "¿Cuánto caminás en un día común?", "opciones": ["Más de una hora", "Unos 45 minutos", "Media hora", "Unos 15 minutos", "Casi nada"]}, {"clave": "horas_sentado", "texto": "¿Cuántas horas por día pasás sentado?", "opciones": ["Menos de 4", "Entre 4 y 6", "Entre 6 y 8", "Entre 8 y 10", "Más de 10"]}, {"clave": "pausas_sentado", "texto": "Cuando estás sentado mucho tiempo, ¿cada cuánto te parás?", "opciones": ["Cada media hora", "Cada hora", "Cada dos horas", "Solo cuando tengo que hacerlo", "Casi nunca"]}, {"clave": "fuerza", "texto": "¿Hacés ejercicios de fuerza (pesas, bandas o con tu propio peso)?", "opciones": ["Dos o más veces por semana", "Una vez por semana", "Algunas veces por mes", "Rara vez", "Nunca"]}, {"clave": "escaleras", "texto": "¿Cómo subís dos pisos por escalera?", "opciones": ["Sin agitarme", "Me agito un poco", "Me agito bastante", "Tengo que parar", "Evito las escaleras"]}, {"clave": "movilidad", "texto": "¿Estirás o hacés movilidad?", "opciones": ["Todos los días", "Varias veces por semana", "Una vez por semana", "Rara vez", "Nunca"]}, {"clave": "cuerpo_noche", "texto": "¿Cómo llega tu cuerpo al final del día?", "opciones": ["Suelto y liviano", "Un poco cansado", "Con alguna contractura", "Rígido", "Tenso y cargado"]}], "bandas": [{"titulo": "Cuerpo en movimiento", "texto": "Tu cuerpo se mueve seguido y se nota. Estos hábitos te ayudan a sostenerlo.", "habitos": 3, "max": 8}, {"titulo": "Movimiento irregular", "texto": "Te movés, pero no todas las semanas por igual. Con unos pocos cambios se nota la diferencia.", "habitos": 5, "max": 16}, {"titulo": "Movimiento en pausa", "texto": "Tu día tiene más horas quieto que en movimiento. Te proponemos sumar estos hábitos de a uno, en 3 semanas.", "habitos": 5, "max": 24}, {"titulo": "Cuerpo quieto", "texto": "Tus respuestas muestran muy poco movimiento. Antes de empezar a entrenar, consultalo con un médico. Mientras tanto, estos hábitos suaves son un buen comienzo.", "habitos": 5, "profesional": true, "max": 32}], "producto": null, "habitos": [{"titulo": "Caminar 10 minutos después de comer", "texto": "Después del almuerzo o la cena. Sumados, son más de una hora por semana.", "rel": [0, 1], "porque": "Por cuánto te movés en la semana"}, {"titulo": "Pararte cada 45 minutos", "texto": "Una alarma en el celular: te parás, caminás hasta la cocina y volvés.", "rel": [2, 3], "porque": "Por las horas que pasás sentado"}, {"titulo": "Fuerza dos veces por semana", "texto": "Sentadillas, flexiones contra la pared y plancha. Veinte minutos alcanzan.", "rel": [4], "porque": "Por tu respuesta sobre la fuerza"}, {"titulo": "Escaleras en vez de ascensor", "texto": "Empezá por un piso y sumá de a uno.", "rel": [5], "porque": "Por tu respuesta sobre las escaleras"}, {"titulo": "Cinco minutos de movilidad al levantarte", "texto": "Cuello, hombros, cadera y tobillos, en círculos lentos.", "rel": [6, 7], "porque": "Por cómo llega tu cuerpo al final del día"}, {"titulo": "Un día por semana al aire libre", "texto": "Una caminata larga, la bici o un deporte con amigos.", "rel": [0], "porque": "Por cuánto te movés en la semana"}], "especialidad": "medico", "aviso": "Este autochequeo es orientativo y no reemplaza la consulta con un profesional de la salud.", "desbloqueo": 1}};
    this.INDICE = {"version": 1, "orden_desbloqueo": ["movimiento", "alimentacion", "estres", "vinculos", "sustancias"], "siempre_abiertos": ["descanso", "energia", "ritmo"], "dias_periodo": 21};
    this.CASILLAS = {"guardar": "Acepto que BríoSoma guarde mis respuestas y resultados junto a mi mail para mostrarme mi evolución y avisarme cuándo repetir el chequeo, y recibir por mail un hábito por semana, el mail de cada chequeo con un producto relacionado y novedades de BríoSoma. Puedo darme de baja de los mails en cualquier momento. Los datos se guardan en servidores de Cloudflare, que pueden estar fuera de la Argentina, y puedo pedir que los borren cuando quiera. Mi mail también le llega cifrado a Meta, para medir la publicidad de BríoSoma. Ver política de privacidad.", "novedades": "Quiero una experiencia personalizada. Acepto que BríoSoma use mis resultados y mis respuestas de los chequeos para elegir qué consejos y contenidos darme en la web y en los mails. Aparte del producto relacionado que muestra cada chequeo, BríoSoma no los usa para ofertas ni para elegir anuncios. Sé que son datos sobre mi salud y mis hábitos. Puedo desmarcar esta casilla cuando quiera desde Mis chequeos."};
    this.CASILLAS_VERSION = "v2";
    this.PRODUCTOS = {};
  }

  /* ---------- utilidades ---------- */
  bsSrv() { return 'https://briosoma-chequeos.ceo-aa3.workers.dev'; }
  bsIso(d) { const x = new Date(d); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); }
  bsHoy() { return this.bsIso(new Date()); }
  bsFmt(iso) { const p = String(iso).split('-').map(Number); return p[2] + '/' + p[1]; }
  bsLoadAll() { try { const o = JSON.parse(localStorage.getItem('bs_chequeos_v1') || '{}'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } }
  bsSaveAll(o) { try { localStorage.setItem('bs_chequeos_v1', JSON.stringify(o)); } catch (e) {} }
  bsSesion() { try { return localStorage.getItem('bs_chequeos_sesion') || ''; } catch (e) { return ''; } }
  bsTrack(ev, p) { try { if (window.BS && BS.track) BS.track(ev, Object.assign({ origen: this.QUIZ }, p || {})); } catch (e) {} }
  bsDef(id) { return (this.state.defs || this.DEFS)[id || this.QUIZ]; }
  bsFetch(path, body) {
    const h = { 'content-type': 'application/json' };
    const s = this.bsSesion(); if (s) h.authorization = 'Bearer ' + s;
    return fetch(this.bsSrv() + path, body ? { method: 'POST', headers: h, body: JSON.stringify(body) } : { headers: h })
      .then((r) => r.json().then((j) => ({ status: r.status, j })));
  }

  /* Une el historial del servidor con el del navegador (un resultado por período, gana el más nuevo) */
  bsMerge(srv) {
    const all = this.bsLoadAll();
    Object.keys(srv || {}).forEach((q) => {
      const m = new Map();
      [...(Array.isArray(all[q]) ? all[q] : []), ...(srv[q] || [])].forEach((e) => { const p = e.p || e.d; const o = m.get(p); if (!o || e.d >= o.d) m.set(p, Object.assign({}, o || {}, e)); });
      all[q] = [...m.values()].sort((x, y) => String(x.p || x.d).localeCompare(String(y.p || y.d))).slice(-12);
    });
    this.bsSaveAll(all);
    return all;
  }
  bsClaves(id, a) { const d = this.bsDef(id); const k = {}; if (d) d.preguntas.forEach((q, i) => { k[q.clave] = a[i]; }); return k; }

  /* Guarda el resultado de hoy en el navegador (reemplaza el del período abierto) */
  bsRecord(a) {
    const M = this.MOTOR, def = this.bsDef(), all = this.bsLoadAll();
    const h = Array.isArray(all[this.QUIZ]) ? all[this.QUIZ] : [];
    const t = this.bsHoy(), ev = M.evaluar(def, a);
    const last = h[h.length - 1];
    const p = M.periodo(last && (last.p || last.d), t);
    const e = { d: t, p, a: a.slice(), i: ev.indice, r: ev.resultado, k: this.bsClaves(this.QUIZ, a) };
    if (ev.dia != null) { e.day = ev.dia; e.night = ev.noche; }
    if (last && (last.p || last.d) === p) h[h.length - 1] = e; else h.push(e);
    all[this.QUIZ] = h.slice(-12);
    this.bsSaveAll(all);
    return all;
  }

  /* ---------- servidor ---------- */
  bsCargar() {
    // definiciones nuevas (si cambió una versión)
    fetch(this.bsSrv() + '/chequeo/definiciones').then((r) => r.json()).then((j) => {
      if (!j || !Array.isArray(j.chequeos)) return;
      const defs = {}; j.chequeos.forEach((d) => { defs[d.id] = d; });
      if (defs[this.QUIZ]) this.setState({ defs, indice: j.indice || this.INDICE, casillas: (j.casillas_por_version && j.casillas_por_version[this.CASILLAS_VERSION]) || this.CASILLAS, casillasVersion: this.CASILLAS_VERSION });
      /* La página siempre muestra y manda su propia versión de los textos; del servidor solo toma esa misma versión */
    }).catch(() => {});
    // enlace del mail (?ingreso=...): entra sin contraseña
    let tk = '';
    try { tk = new URLSearchParams(location.search).get('ingreso') || ''; } catch (e) {}
    if (/^[a-f0-9]{48}$/.test(tk)) {
      try { history.replaceState(null, '', location.pathname); } catch (e) {}
      this.bsFetch('/chequeo/ingresar', { token: tk }).then(({ j }) => {
        if (j && j.ok && j.sesion) {
          try { localStorage.setItem('bs_chequeos_sesion', j.sesion); } catch (e) {}
          this.bsMerge(j.historial);
          this.setState({ all: this.bsLoadAll(), email: j.email, cons: j.consentimientos, baja: j.baja, srv: j, aviso: 'Listo, entraste. Tus chequeos quedan guardados en ' + j.email + '.' });
          /* Sin Lead: quien entra con el enlace ya mandó su Lead (con el mail) al guardar */
        } else this.setState({ aviso: 'Ese enlace ya se usó o venció. Pedí uno nuevo abajo, con tu mail.' });
      }).catch(() => {});
    } else if (this.bsSesion()) {
      this.bsFetch('/chequeo/historial').then(({ status, j }) => {
        if (status === 401) { try { localStorage.removeItem('bs_chequeos_sesion'); } catch (e) {} this.setState({ email: '' }); return; }
        if (j && j.ok) { this.bsMerge(j.historial); this.setState({ all: this.bsLoadAll(), email: j.email, cons: j.consentimientos, baja: j.baja, srv: j }); }
      }).catch(() => {});
    }
  }
  /* Guardado: con sesión es automático; sin sesión pide mail + casilla obligatoria */
  bsGuardar(auto) {
    const a = this.state.answers;
    if (this.bsSesion()) {
      this.setState({ save: 'guardando' });
      this.bsFetch('/chequeo/guardar', { quiz: this.QUIZ, respuestas: a, fecha: this.bsHoy() }).then(({ status, j }) => {
        if (j && j.ok) { this.bsMerge(j.historial); this.setState({ save: 'guardado', all: this.bsLoadAll(), srv: j }); }
        else if (status === 401) { try { localStorage.removeItem('bs_chequeos_sesion'); } catch (e) {} this.setState({ save: '', email: '' }); }
        else this.setState({ save: 'error' });
      }).catch(() => this.setState({ save: 'error' }));
      return;
    }
    if (auto) return;
    if (!this.state.cG) { this.setState({ msg: 'Para guardarlo, marcá la primera casilla.' }); return; }
    const inp = document.querySelector('#bs-root input[type=email]') || document.querySelector('input[type=email]');
    const email = inp ? String(inp.value || '').trim() : '';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { this.setState({ msg: 'Revisá tu mail.' }); if (inp) inp.focus(); return; }
    // primera vez: también viajan los resultados que estaban solo en este navegador
    const all = this.bsLoadAll(), historial = [];
    Object.keys(all).forEach((q) => (all[q] || []).forEach((e) => { if (Array.isArray(e.a) && e.a.length === 8 && !(q === this.QUIZ && e.d === this.bsHoy())) historial.push({ quiz: q, respuestas: e.a, fecha: e.d }); }));
    this.setState({ save: 'guardando', msg: '' });
    this.bsFetch('/chequeo/guardar', { quiz: this.QUIZ, respuestas: a, fecha: this.bsHoy(), email, historial: historial.slice(-60),
      consent: { guardar: true, novedades: !!this.state.cN, version: this.state.casillasVersion || this.CASILLAS_VERSION || 'v1' } }).then(({ j }) => {
      if (j && j.ok) { this.setState({ save: 'pendiente', mailEnviado: email }); this.bsTrack('generate_lead', { metodo: 'mail' }); }
      else this.setState({ save: 'error', msg: j && j.error === 'email' ? 'Revisá tu mail.' : 'No pudimos guardarlo. Probá de nuevo en un rato.' });
    }).catch(() => this.setState({ save: 'error', msg: 'No pudimos guardarlo. Probá de nuevo en un rato.' }));
  }
  bsPedirEnlace() {
    const inp = document.querySelector('#bs-root input[name=bs-entrar]');
    const email = inp ? String(inp.value || '').trim() : '';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { if (inp) inp.focus(); return; }
    this.bsFetch('/chequeo/enlace', { email, quiz: this.QUIZ }).catch(() => {});
    this.setState({ enlacePedido: email });
  }
  bsConsulta(esp) {
    this.bsFetch('/chequeo/consulta', { especialidad: esp, quiz: this.QUIZ }).catch(() => {});
    this.bsTrack('consulta_profesional', { especialidad: esp });
    this.setState({ consulta: 'enviada' });
  }

  /* ---------- botones del resultado ---------- */
  bsAgendar() {
    const def = this.bsDef(), all = this.state.all || {}, h = all[this.QUIZ] || [];
    const last = h[h.length - 1]; const start = (last && (last.p || last.d)) || this.bsHoy();
    const d = this.MOTOR.sumarDias(start, 21).replace(/-/g, '');
    const url = 'https://briosoma.com.ar' + def.ruta;
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//BrioSoma//Chequeos//ES', 'BEGIN:VEVENT',
      'UID:' + this.QUIZ + '-' + d + '@briosoma.com.ar', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z',
      'DTSTART;VALUE=DATE:' + d, 'SUMMARY:' + def.titulo + ' (BríoSoma)', 'DESCRIPTION:Repetí tu chequeo y mirá tu evolución: ' + url, 'URL:' + url,
      'BEGIN:VALARM', 'TRIGGER:PT9H', 'ACTION:DISPLAY', 'DESCRIPTION:' + def.titulo, 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    try {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
      a.download = 'proximo-chequeo-briosoma.ics'; document.body.appendChild(a); a.click(); a.remove();
    } catch (e) {}
    this.bsTrack('agendar_chequeo');
  }
  bsImprimir(v) {
    const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const def = this.bsDef();
    const hab = (v.habits || []).map((h) => '<li><b>' + esc(h.title) + '</b>: ' + esc(h.text) + '</li>').join('');
    const evo = (v.evoBars || []).map((e) => esc(e.date) + ': ' + e.i).join(' · ');
    const html = '<!doctype html><html lang="es"><head><meta charset="utf-8"><title>' + esc(def.titulo) + '</title><style>body{font:15px/1.55 Arial,sans-serif;color:#222;max-width:640px;margin:32px auto;padding:0 20px}h1{font:600 24px Georgia,serif}h2{font:600 18px Georgia,serif;margin-top:24px}small{color:#666}</style></head><body>'
      + '<p><b>BríoSoma</b> · ' + esc(this.bsFmt(this.bsHoy())) + '</p><h1>' + esc(def.titulo) + '</h1>'
      + '<p>Índice: <b>' + v.index + ' de 100</b> · ' + esc(v.result.titulo) + '</p><p>' + esc(v.result.texto) + '</p>'
      + (v.sides ? '<p>Tu día: ' + v.dayIndex + ' de 100 · Tu noche: ' + v.nightIndex + ' de 100</p>' : '')
      + (evo ? '<h2>Tu evolución</h2><p>' + evo + '</p>' : '')
      + '<h2>' + esc(v.habitsTitle) + '</h2><ol>' + hab + '</ol>'
      + '<p>Próximo chequeo para comparar: desde el ' + esc(v.nextDate) + '.</p>'
      + '<p><small>' + esc(def.aviso) + '</small></p><script>onload=function(){print()}<\/script></body></html>';
    const w = window.open('', '_blank');
    if (w) { w.document.write(html); w.document.close(); }
    this.bsTrack('imprimir_chequeo');
  }

  /* ---------- ciclo de vida ---------- */
  constructor(props) {
    super(props);
    this.init();
    const all = this.bsLoadAll();
    this.state = { step: -1, answers: [], all, save: '', cG: false, cN: false, msg: '', email: '', consulta: '', aviso: '', defs: null };
    this.bsCargar();
  }
  componentDidMount() {
    this.startVideos = () => {
      document.querySelectorAll('video').forEach((v) => {
        if (v.dataset.ready) return;
        v.dataset.ready = '1';
        v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true;
        v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
        const go = () => { const p = v.play(); if (p && p.catch) p.catch(() => {}); };
        if ('IntersectionObserver' in window) {
          new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) go(); else v.pause(); }), { threshold: 0.2 }).observe(v);
        }
        go();
      });
    };
    this.startVideos();
    this.videoTimer = setInterval(this.startVideos, 1000);
  }
  componentWillUnmount() { clearInterval(this.videoTimer); }

  renderVals() {
    const M = this.MOTOR, def = this.bsDef(), Q = def.preguntas, N = Q.length;
    const { step, answers } = this.state;
    const all = this.state.all || {}, h = Array.isArray(all[this.QUIZ]) ? all[this.QUIZ] : [];
    const t = this.bsHoy(), res = step >= N;
    const logged = !!(this.bsSesion() && this.state.email);

    // Respuestas ya dadas en otro chequeo en los últimos 21 días
    const recientes = [];
    Object.keys(all).forEach((q) => (all[q] || []).forEach((e) => { if (q !== this.QUIZ && e.k) recientes.push({ fecha: e.d, claves: e.k }); }));
    const pre = M.premarcar(def, recientes, t);
    // respuestas dadas en otro celular o compu: las trae el servidor
    const sp = this.state.srv && this.state.srv.premarcadas && this.state.srv.premarcadas[this.QUIZ];
    if (Array.isArray(sp)) sp.forEach((x, i) => { if (pre[i] == null && x != null) pre[i] = x; });

    // Chequeos abiertos (los nuevos se abren de a uno por vuelta de 21 días)
    const fechas = []; Object.keys(all).forEach((q) => (all[q] || []).forEach((e) => fechas.push(e.d)));
    const abiertos = M.desbloqueados(fechas, t, this.state.indice || this.INDICE);
    const bloqueado = !abiertos.includes(this.QUIZ);

    const ev = res ? M.evaluar(def, answers) : null;
    const lp = h[h.length - 1];
    const cur = res ? lp : null, prev = res && h.length > 1 ? h[h.length - 2] : null;
    const v = {
      def, isIntro: step === -1 && !bloqueado, isLocked: step === -1 && bloqueado, isQuestion: step >= 0 && step < N, isResult: res,
      aviso: this.state.aviso, hasAviso: !!this.state.aviso, logged, email: this.state.email,
      hasHist: !!lp && !res, backText: '', backSub: '', hasPrev: !!prev, evoText: '', evoSides: '', evoBars: [], evoAria: '', changes: [], hasChanges: false,
    };
    if (lp) {
      const start = lp.p || lp.d, next = M.sumarDias(start, 21);
      v.backText = 'Tu último chequeo fue el ' + this.bsFmt(lp.d) + ', con un índice de ' + lp.i + '.';
      v.backSub = M.dias(start, t) < 21 ? 'Tu próximo chequeo para comparar es desde el ' + this.bsFmt(next) + '. Si lo hacés hoy, reemplaza el de este período.'
        : 'Ya pasaron ' + M.dias(lp.d, t) + ' días: es un buen momento para ver cómo cambió.';
    }
    v.nextDate = this.bsFmt(M.sumarDias(res && cur ? (cur.p || cur.d) : t, 21));
    // Cuándo se abre (para un chequeo todavía cerrado)
    if (bloqueado) {
      const orden = (this.state.indice || this.INDICE).orden_desbloqueo, pos = orden.indexOf(this.QUIZ);
      const primero = fechas.slice().sort()[0];
      v.lockText = primero ? 'Se abre en tu ' + (pos + 2) + 'ª vuelta de chequeos, desde el ' + this.bsFmt(M.sumarDias(primero, 21 * (pos + 1))) + ', si para entonces hiciste uno en cada vuelta.'
        : 'Se abre después de tu primer chequeo, en tu próxima vuelta de 21 días.';
      v.abiertosLinks = abiertos.map((id) => ({ titulo: (this.bsDef(id) || {}).titulo || id, href: (this.bsDef(id) || {}).ruta || '/' }));
    }
    if (prev) {
      const dlt = cur.i - prev.i;
      v.evoText = dlt > 0 ? 'Tu índice subió ' + dlt + ' puntos desde el ' + this.bsFmt(prev.d) + '.'
        : dlt < 0 ? 'Tu índice bajó ' + (-dlt) + ' puntos desde el ' + this.bsFmt(prev.d) + '. Revisá qué cambió y volvé a los hábitos de abajo.'
        : 'Tu índice se mantiene igual que el ' + this.bsFmt(prev.d) + '.';
      if (prev.day != null && cur.day != null) {
        const sg = (n) => (n > 0 ? '+' : '') + n;
        v.evoSides = 'Tu día: ' + prev.day + ' → ' + cur.day + ' (' + sg(cur.day - prev.day) + '). Tu noche: ' + prev.night + ' → ' + cur.night + ' (' + sg(cur.night - prev.night) + ').';
      }
      const shown = h.slice(-6);
      v.evoBars = shown.map((e, k) => ({ i: e.i, date: this.bsFmt(e.d),
        style: 'width: 100%; max-width: 44px; border-radius: 8px 8px 0 0; height: ' + Math.max(4, Math.round(e.i * 1.2)) + 'px; background: ' + (k === shown.length - 1 ? '#A86344' : '#37644D') + ';' }));
      v.evoAria = 'Índice en cada chequeo: ' + shown.map((e) => this.bsFmt(e.d) + ' ' + e.i).join(', ');
      v.changes = Q.map((q, k) => ({ q: q.texto, o: q.opciones, a: prev.a[k], b: cur.a[k] }))
        .filter((c) => c.a != null && c.b != null && c.a !== c.b).sort((x, y) => (x.b - x.a) - (y.b - y.a)).slice(0, 4)
        .map((c) => ({ q: c.q, from: c.o[c.a], to: c.o[c.b] }));
      v.hasChanges = v.changes.length > 0;
    }

    // Pregunta actual (con la respuesta ya marcada si la diste hace poco en otro chequeo)
    const sel = step >= 0 && step < N ? (answers[step] != null ? answers[step] : pre[step]) : null;
    v.preMarked = step >= 0 && step < N && answers[step] == null && pre[step] != null;
    v.q = step >= 0 && step < N ? Q[step] : Q[0];
    v.qNum = step + 1; v.qTotal = N;
    v.barStyle = 'height: 8px; border-radius: 4px; background: #A86344; width: ' + Math.round(((step + 1) / N) * 100) + '%;';
    const avanzar = (val) => {
      const next = answers.slice(); next[step] = val;
      if (step + 1 >= N) {
        const allN = this.bsRecord(next);
        this.setState({ answers: next, step: step + 1, all: allN, save: '' });
        setTimeout(() => { try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { window.scrollTo(0, 0); } }, 60);
        if (this.bsSesion()) setTimeout(() => this.bsGuardar(true), 0); // guardado automático
      } else this.setState({ answers: next, step: step + 1 });
    };
    v.options = step >= 0 && step < N ? v.q.opciones.map((label, val) => ({ label, pick: () => avanzar(val),
      style: 'min-height: 60px; width: 100%; text-align: left; padding: 14px 18px; border-radius: 14px; cursor: pointer; font-size: 17px; font-weight: 500; font-family: Montserrat, Arial, sans-serif; color: #17382C; '
        + (sel === val ? 'background: #E4ECE6; border: 2.5px solid #17382C;' : 'background: #FFFFFF; border: 1.5px solid #C9D6CC;') })) : [];
    v.keep = () => avanzar(pre[step]);
    v.back = () => this.setState({ step: step - 1 });
    v.start = () => this.setState({ step: 0, answers: [], save: '', msg: '', consulta: '' });
    v.restart = () => this.setState({ step: -1, answers: [], save: '', msg: '', consulta: '' });
    v.startLabel = h.length ? 'Hacer el chequeo de hoy' : 'Empezar';

    // Resultado
    if (ev) {
      v.index = ev.indice; v.result = ev; v.pro = ev.profesional;
      v.ringStyle = 'background: conic-gradient(#A86344 0% ' + ev.indice + '%, #37644D ' + ev.indice + '% 100%);';
      v.sides = ev.dia != null; v.dayIndex = ev.dia; v.nightIndex = ev.noche;
      v.dayBar = 'height: 10px; border-radius: 5px; background: #F8F7DE; width: ' + (ev.dia || 0) + '%;';
      v.nightBar = 'height: 10px; border-radius: 5px; background: #F8F7DE; width: ' + (ev.noche || 0) + '%;';
      const esc = def.escala || ['4', '3', '2', '1'];
      v.scale = esc.map((label, i) => ({ label, style: 'text-align: center; font-size: 11px; font-weight: 600; padding: 6px 2px; border-radius: 8px; '
        + (4 - ev.resultado === i ? 'background: #F8F7DE; color: #17382C;' : 'background: #37644D; color: #C9D6CC;') }));
      v.hasScale = !!def.escala;
      v.habits = ev.habitos.map((x) => ({ n: x.n, title: x.titulo, text: x.texto, why: x.porque, side: x.lado === 'dia' ? 'DE DÍA' : x.lado === 'noche' ? 'DE NOCHE' : '' }));
      v.habitsTitle = ev.resultado === 1 ? 'Tus ' + v.habits.length + ' hábitos para sostenerlo' : ev.resultado === 3 ? 'Tu plan de 3 semanas, de a un hábito' : 'Tus ' + v.habits.length + ' hábitos para esta semana';
      const P = this.PRODUCTOS || {};
      v.product = ev.producto && P[ev.producto] ? Object.assign({ text: ev.productoTexto }, P[ev.producto]) : null;
      v.hasProduct = !!v.product;
      v.especialidad = def.especialidad || 'medico';
      v.espTexto = { medico: 'un médico o médica', nutricionista: 'un nutricionista', entrenador: 'un entrenador', salud_mental: 'un profesional de la salud mental' }[v.especialidad];
    }
    v.onPrint = () => this.bsImprimir(v);
    v.onAgendar = () => this.bsAgendar();
    v.consultaElegir = this.state.consulta === '';
    v.consultaEnviada = this.state.consulta === 'enviada';
    v.pedirConsulta = () => this.bsConsulta(v.especialidad || 'medico');

    // Guardado
    const cas = this.state.casillas || this.CASILLAS;
    v.casG = cas.guardar.replace(/ Ver política de privacidad\.$/, '') + '\u00a0'; v.casN = cas.novedades;
    v.cG = !!this.state.cG; v.cN = !!this.state.cN; v.msg = this.state.msg; v.hasMsg = !!this.state.msg;
    v.toggleG = () => this.setState({ cG: !this.state.cG, msg: '' });
    v.toggleN = () => this.setState({ cN: !this.state.cN });
    v.guardar = () => this.bsGuardar(false);
    v.showForm = !logged && (this.state.save === '' || this.state.save === 'error');
    v.saving = this.state.save === 'guardando';
    v.pendiente = this.state.save === 'pendiente';
    v.mailEnviado = this.state.mailEnviado || '';
    v.guardadoAuto = logged && (this.state.save === 'guardado' || this.state.save === 'guardando');
    v.saveError = logged && this.state.save === 'error';
    v.reintentar = () => this.bsGuardar(true);
    v.baja = this.state.baja || '';
    v.hasBaja = !!this.state.baja;
    v.pedirEnlace = () => this.bsPedirEnlace();
    v.enlacePedido = this.state.enlacePedido || '';
    v.noEnlace = !this.state.enlacePedido;
    v.panelHref = '/mis-chequeos/';
    return v;
  }
}
var __r = Component.prototype.renderVals;
Component.prototype.renderVals = function () { return BS.enhance("Movimiento.dc.html", this, __r.call(this)); };
return Component; } });
BS.register("Alimentacion.dc.html", { tpl: "<div class=\"bs-page bs-page-alimentacion\" style=\"width: 100%; box-sizing: border-box; background: #FFFFFF; font-family: Montserrat, Arial, sans-serif; color: #36454F; font-size: 17px; line-height: 1.55\">\n\n<header style=\"display: flex; align-items: center; justify-content: space-between; padding: 14px 16px; border-bottom: 1px solid #E6E4CF\">\n<a href=\"/\" style=\"font-family: Lora, Georgia, serif; font-size: 22px; font-weight: 600; color: #17382C; text-decoration: none\">BríoSoma</a>\n<a href=\"/mis-chequeos/\" style=\"font-size: 14px; font-weight: 600; white-space: nowrap; color: #A86344\">Mis chequeos</a>\n</header>\n\n<sc-if value=\"{{ hasAviso }}\" hint-placeholder-val=\"{{ false }}\">\n<div role=\"status\" style=\"margin: 12px 16px 0; padding: 12px 14px; border-radius: 12px; background: #E4ECE6; color: #17382C; font-size: 15px; font-weight: 600\">{{ aviso }}</div>\n</sc-if>\n\n<sc-if value=\"{{ isIntro }}\" hint-placeholder-val=\"{{ true }}\">\n<section style=\"display: flex; flex-direction: column; gap: 14px; padding: 0 0 24px\">\n<div style=\"height: 260px; background: #F1E4D8\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/chequeo-alimentacion.jpg\" alt=\"\" style=\"width: 100%; height: 100%; object-fit: cover; display: block\"></div>\n<div style=\"padding: 8px 16px 0; display: flex; flex-direction: column; gap: 12px\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #A86344\">8 PREGUNTAS · 2 MINUTOS · 5 RESPUESTAS</p>\n<h1 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 30px; line-height: 1.2; color: #17382C\">¿Cómo comés en tu día a día?</h1>\n<p style=\"margin: 0\">Pensá en las últimas 3 semanas. No se trata de dietas: se trata de qué y cómo comés. Cada pregunta tiene 5 respuestas, de la mejor a la más difícil. Al final ves tu índice, los hábitos que más te pueden ayudar y, si ya lo hiciste antes, cómo cambió. No te pedimos ningún dato para empezar.</p>\n<sc-if value=\"{{ hasHist }}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"padding: 14px 16px; border-radius: 14px; background: #F8F7DE; display: flex; flex-direction: column; gap: 6px\">\n<p style=\"margin: 0\"><b>Hola de nuevo.</b> {{ backText }}</p>\n<p style=\"margin: 0; font-size: 13px\">{{ backSub }}</p>\n</div>\n</sc-if>\n<button type=\"button\" onClick=\"{{ start }}\" style=\"height: 56px; border-radius: 28px; border: none; background: #17382C; color: #FFFFFF; font-size: 18px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">{{ startLabel }}</button>\n<p style=\"margin: 0; font-size: 13px\">Es un autochequeo orientativo, no un diagnóstico.</p>\n</div>\n</section>\n</sc-if>\n\n<sc-if value=\"{{ isLocked }}\" hint-placeholder-val=\"{{ false }}\">\n<section style=\"display: flex; flex-direction: column; gap: 14px; padding: 0 0 24px\">\n<div style=\"height: 260px; background: #F1E4D8\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/chequeo-alimentacion.jpg\" alt=\"\" style=\"width: 100%; height: 100%; object-fit: cover; display: block\"></div>\n<div style=\"padding: 8px 16px 0; display: flex; flex-direction: column; gap: 12px\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #A86344\">SE ABRE MÁS ADELANTE</p>\n<h1 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 30px; line-height: 1.2; color: #17382C\">¿Cómo comés en tu día a día?</h1>\n<p style=\"margin: 0\">Los chequeos nuevos se abren de a uno, cada 21 días, para que trabajes un tema por vez. {{ lockText }}</p>\n<p style=\"margin: 0; font-weight: 600; color: #17382C\">Mientras tanto, podés hacer estos:</p>\n<sc-for list=\"{{ abiertosLinks }}\" as=\"l\" hint-placeholder-count=\"3\">\n<a href=\"{{ l.href }}\" style=\"min-height: 52px; border-radius: 14px; border: 1.5px solid #C9D6CC; display: flex; align-items: center; padding: 0 16px; font-weight: 600; text-decoration: none\">{{ l.titulo }}</a>\n</sc-for>\n</div>\n</section>\n</sc-if>\n\n<sc-if value=\"{{ isQuestion }}\" hint-placeholder-val=\"{{ false }}\">\n<section style=\"padding: 18px 16px 24px; display: flex; flex-direction: column; gap: 14px\">\n<div style=\"display: flex; justify-content: space-between; align-items: center\">\n<button type=\"button\" onClick=\"{{ back }}\" style=\"min-height: 44px; padding: 0 4px; border: none; background: transparent; color: #17382C; font-size: 15px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">← Atrás</button>\n<span style=\"font-size: 14px\">Pregunta {{ qNum }} de {{ qTotal }}</span>\n</div>\n<div style=\"height: 8px; border-radius: 4px; background: #E4ECE6\"><div style=\"{{ barStyle }}\"></div></div>\n<h2 style=\"margin: 8px 0 4px; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 26px; line-height: 1.25; color: #17382C\">{{ q.texto }}</h2>\n<sc-if value=\"{{ preMarked }}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"padding: 12px 14px; border-radius: 12px; background: #F8F7DE; display: flex; flex-direction: column; gap: 8px; font-size: 15px\">\n<span>Esto ya lo respondiste hace poco en otro chequeo. Lo dejamos marcado: si cambió, tocá otra respuesta.</span>\n<button type=\"button\" onClick=\"{{ keep }}\" style=\"align-self: flex-start; min-height: 48px; border-radius: 24px; border: 1.5px solid #17382C; background: #FFFFFF; color: #17382C; font-size: 15px; padding: 0 16px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Sigue igual</button>\n</div>\n</sc-if>\n<sc-for list=\"{{ options }}\" as=\"o\" hint-placeholder-count=\"5\">\n<button type=\"button\" onClick=\"{{ o.pick }}\" style=\"{{ o.style }}\">{{ o.label }}</button>\n</sc-for>\n</section>\n</sc-if>\n\n<sc-if value=\"{{ isResult }}\" hint-placeholder-val=\"{{ false }}\">\n<section style=\"display: flex; flex-direction: column\">\n<div style=\"padding: 24px 16px; background: #5A3A2A; color: #F8F7DE; display: flex; flex-direction: column; gap: 10px\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #C9D6CC; text-align: center\">TU ÍNDICE DE ALIMENTACIÓN</p>\n<div style=\"align-self: center; width: 190px; height: 190px; border-radius: 95px; display: flex; align-items: center; justify-content: center; {{ ringStyle }}\">\n<div style=\"width: 156px; height: 156px; border-radius: 78px; background: #5A3A2A; display: flex; flex-direction: column; align-items: center; justify-content: center\">\n<span style=\"font-family: Lora, Georgia, serif; font-weight: 600; font-size: 58px; line-height: 1\">{{ index }}</span>\n<span style=\"font-size: 14px; color: #C9D6CC\">de 100</span>\n</div>\n</div>\n<sc-if value=\"{{ hasScale }}\" hint-placeholder-val=\"{{ true }}\">\n<div style=\"display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 4px; margin-top: 6px\">\n<sc-for list=\"{{ scale }}\" as=\"b\" hint-placeholder-count=\"4\"><span style=\"{{ b.style }}\">{{ b.label }}</span></sc-for>\n</div>\n</sc-if>\n<h1 style=\"margin: 6px 0 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 30px; line-height: 1.2\">{{ result.titulo }}</h1>\n<p style=\"margin: 0\">{{ result.texto }}</p>\n</div>\n\n<sc-if value=\"{{ hasPrev }}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"margin: 16px 16px 0; padding: 16px; border-radius: 16px; border: 1px solid #C9D6CC; display: flex; flex-direction: column; gap: 12px\">\n<h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 24px; color: #17382C\">Tu evolución</h2>\n<p style=\"margin: 0\">{{ evoText }}</p>\n<sc-if value=\"{{ evoSides }}\" hint-placeholder-val=\"{{ false }}\"><p style=\"margin: 0; font-size: 15px\">{{ evoSides }}</p></sc-if>\n<div role=\"img\" aria-label=\"{{ evoAria }}\" style=\"display: flex; align-items: flex-end; gap: 10px; height: 170px; padding: 0 4px; border-bottom: 1px solid #E4ECE6\">\n<sc-for list=\"{{ evoBars }}\" as=\"e\" hint-placeholder-count=\"3\">\n<div style=\"flex: 1; min-width: 0; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; gap: 4px\">\n<span style=\"font-family: Lora, Georgia, serif; font-weight: 600; font-size: 18px; color: #17382C\">{{ e.i }}</span>\n<div style=\"{{ e.style }}\"></div>\n</div>\n</sc-for>\n</div>\n<div style=\"display: flex; gap: 10px; padding: 0 4px; margin-top: -6px\">\n<sc-for list=\"{{ evoBars }}\" as=\"e\" hint-placeholder-count=\"3\"><span style=\"flex: 1; min-width: 0; text-align: center; font-size: 12px; color: #5B6B63\">{{ e.date }}</span></sc-for>\n</div>\n<sc-if value=\"{{ hasChanges }}\" hint-placeholder-val=\"{{ true }}\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #37644D\">QUÉ CAMBIÓ EN TUS RESPUESTAS</p>\n<sc-for list=\"{{ changes }}\" as=\"ch\" hint-placeholder-count=\"3\">\n<div style=\"display: flex; flex-direction: column; gap: 2px; padding: 10px 12px; border-radius: 12px; background: #F8F7DE; font-size: 15px\">\n<span>{{ ch.q }}</span>\n<span style=\"font-weight: 600; color: #17382C\">{{ ch.from }} → {{ ch.to }}</span>\n</div>\n</sc-for>\n</sc-if>\n<p style=\"margin: 0; font-size: 13px\">Guardamos un resultado cada 21 días. Son tus propias respuestas: sirven para ver tu tendencia, no son una medición médica.</p>\n</div>\n</sc-if>\n\n<sc-if value=\"{{ pro }}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"margin: 16px 16px 0; padding: 14px 16px; border-radius: 14px; border: 2px solid #A86344; background: #FFFFFF; display: flex; flex-direction: column; gap: 6px\">\n<p style=\"margin: 0; font-weight: 600; color: #17382C\">Lo primero: consultá a un profesional</p>\n<p style=\"margin: 0; font-size: 15px\">Vale la pena que lo converses con {{ espTexto }}. Mientras tanto, estos hábitos te pueden ayudar.</p>\n</div>\n</sc-if>\n\n<div style=\"padding: 20px 16px 8px; display: flex; flex-direction: column; gap: 10px\">\n<h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 24px; color: #17382C\">{{ habitsTitle }}</h2>\n<p style=\"margin: 0; font-size: 15px\">Ordenados según tus respuestas: arriba, los que más te pueden ayudar.</p>\n<sc-for list=\"{{ habits }}\" as=\"h\" hint-placeholder-count=\"5\">\n<div style=\"display: flex; gap: 12px; padding: 14px; border-radius: 14px; background: #F8F7DE\">\n<span style=\"width: 32px; height: 32px; flex-shrink: 0; border-radius: 16px; background: #17382C; color: #FFFFFF; font-weight: 700; display: flex; align-items: center; justify-content: center; font-size: 15px\">{{ h.n }}</span>\n<span style=\"display: flex; flex-direction: column; gap: 2px\">\n<sc-if value=\"{{ h.side }}\" hint-placeholder-val=\"{{ false }}\"><span style=\"font-size: 12px; font-weight: 700; letter-spacing: 0.08em; color: #5E5A8B\">{{ h.side }}</span></sc-if>\n<span style=\"font-weight: 600; color: #17382C\">{{ h.title }}</span>\n<span style=\"font-size: 15px\">{{ h.text }}</span>\n<sc-if value=\"{{ h.why }}\" hint-placeholder-val=\"{{ false }}\"><span style=\"font-size: 13px; font-weight: 600; color: #A86344\">{{ h.why }}</span></sc-if>\n</span>\n</div>\n</sc-for>\n</div>\n\n<sc-if value=\"{{ hasProduct }}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"margin: 8px 16px 0; border-radius: 14px; border: 1px solid #C9D6CC; overflow: hidden; display: flex; flex-direction: column\">\n<img src=\"{{ product.img }}\" alt=\"{{ product.alt }}\" loading=\"lazy\" style=\"width: 100%; aspect-ratio: 4 / 5; max-height: 460px; object-fit: cover; display: block; background: #EBE5E0\">\n<div style=\"padding: 16px; display: flex; flex-direction: column; gap: 10px\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #37644D\">UN HÁBITO QUE ACOMPAÑA A LOS DEMÁS</p>\n<p style=\"margin: 0; font-size: 15px\">{{ product.text }}</p>\n<a href=\"{{ product.href }}\" style=\"min-height: 52px; border-radius: 26px; background: #17382C; color: #FFFFFF; font-weight: 600; font-size: 16px; display: flex; align-items: center; justify-content: center; text-decoration: none\">{{ product.link }}</a>\n</div>\n</div>\n</sc-if>\n\n<div style=\"margin: 20px 16px 0; padding: 18px 16px; border-radius: 16px; background: #17382C; color: #F8F7DE; display: flex; flex-direction: column; gap: 10px\">\n<sc-if value=\"{{ showForm }}\" hint-placeholder-val=\"{{ true }}\">\n<p style=\"margin: 0; font-family: Lora, Georgia, serif; font-size: 21px\">¿Guardamos tu resultado?</p>\n<p style=\"margin: 0; font-size: 15px\">Así ves tu evolución en cualquier celular o compu, y te avisamos el {{ nextDate }} para que vuelvas a hacerlo y compares. Te mandamos un mail con un enlace para confirmar: no hace falta contraseña.</p>\n<label for=\"mail-c\" style=\"font-size: 14px\">Tu mail</label>\n<input id=\"mail-c\" type=\"email\" autocomplete=\"email\" placeholder=\"nombre@mail.com\" style=\"height: 48px; border-radius: 10px; border: none; padding: 0 12px; font-size: 16px; font-family: Montserrat, Arial, sans-serif\">\n<label style=\"display: flex; gap: 10px; align-items: flex-start; font-size: 14px; cursor: pointer\"><input type=\"checkbox\" name=\"bs-guardar\" checked=\"{{ cG }}\" onClick=\"{{ toggleG }}\" style=\"width: 22px; height: 22px; flex-shrink: 0; margin: 1px 0 0\"><span>{{ casG }} <a href=\"/politica-de-privacidad/\" style=\"color: #F8F7DE; font-weight: 600\">Ver política de privacidad</a>.</span></label>\n<label style=\"display: flex; gap: 10px; align-items: flex-start; font-size: 14px; cursor: pointer\"><input type=\"checkbox\" name=\"bs-novedades\" checked=\"{{ cN }}\" onClick=\"{{ toggleN }}\" style=\"width: 22px; height: 22px; flex-shrink: 0; margin: 1px 0 0\"><span>{{ casN }} (Opcional)</span></label>\n<sc-if value=\"{{ hasMsg }}\" hint-placeholder-val=\"{{ false }}\"><p role=\"alert\" style=\"margin: 0; font-size: 14px; font-weight: 600; color: #F2C7B3\">{{ msg }}</p></sc-if>\n<button type=\"button\" onClick=\"{{ guardar }}\" style=\"height: 52px; border-radius: 26px; border: none; background: #A86344; color: #FFFFFF; font-size: 17px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Guardar y avisarme</button>\n<sc-if value=\"{{ noEnlace }}\" hint-placeholder-val=\"{{ true }}\">\n<p style=\"margin: 6px 0 0; font-size: 14px\">¿Ya guardaste antes con tu mail? Escribilo y te mandamos un enlace para entrar.</p>\n<div style=\"display: flex; gap: 8px\">\n<input name=\"bs-entrar\" type=\"email\" autocomplete=\"email\" placeholder=\"nombre@mail.com\" aria-label=\"Tu mail para entrar\" style=\"flex: 1; min-width: 0; height: 44px; border-radius: 10px; border: none; padding: 0 12px; font-size: 16px; font-family: Montserrat, Arial, sans-serif\">\n<button type=\"button\" onClick=\"{{ pedirEnlace }}\" style=\"height: 44px; border-radius: 22px; border: 1.5px solid #F8F7DE; background: transparent; color: #F8F7DE; font-size: 14px; padding: 0 14px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Entrar</button>\n</div>\n</sc-if>\n<sc-if value=\"{{ enlacePedido }}\" hint-placeholder-val=\"{{ false }}\"><p style=\"margin: 0; font-size: 14px; font-weight: 600\">Si {{ enlacePedido }} tiene chequeos guardados, te llega un enlace en unos minutos. Revisá también la carpeta de spam.</p></sc-if>\n</sc-if>\n<sc-if value=\"{{ saving }}\" hint-placeholder-val=\"{{ false }}\"><p style=\"margin: 0; font-weight: 600\">Guardando…</p></sc-if>\n<sc-if value=\"{{ pendiente }}\" hint-placeholder-val=\"{{ false }}\">\n<p style=\"margin: 0; font-family: Lora, Georgia, serif; font-size: 21px\">Revisá tu mail</p>\n<p style=\"margin: 0; font-size: 15px\">Te mandamos un enlace a <b>{{ mailEnviado }}</b>. Tocalo para confirmar y tu resultado queda guardado. Vence en una hora; si no llega, revisá la carpeta de spam.</p>\n</sc-if>\n<sc-if value=\"{{ guardadoAuto }}\" hint-placeholder-val=\"{{ false }}\">\n<p style=\"margin: 0; font-family: Lora, Georgia, serif; font-size: 21px\">Guardado en tu historial</p>\n<p style=\"margin: 0; font-size: 15px\">Quedó guardado con {{ email }}. Te avisamos el {{ nextDate }} para que lo repitas.</p>\n<a href=\"/mis-chequeos/\" style=\"color: #F8F7DE; font-weight: 600\">Ver todos mis chequeos</a>\n</sc-if>\n<sc-if value=\"{{ saveError }}\" hint-placeholder-val=\"{{ false }}\">\n<p style=\"margin: 0; font-size: 15px\">No pudimos guardarlo ahora. Quedó en este celular o compu.</p>\n<button type=\"button\" onClick=\"{{ reintentar }}\" style=\"height: 48px; border-radius: 24px; border: none; background: #A86344; color: #FFFFFF; font-size: 16px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Probar de nuevo</button>\n</sc-if>\n</div>\n\n<div style=\"padding: 18px 16px 0; display: flex; flex-direction: column; gap: 10px\">\n<button type=\"button\" onClick=\"{{ onAgendar }}\" style=\"min-height: 48px; border-radius: 24px; border: 1.5px solid #17382C; background: #FFFFFF; color: #17382C; font-size: 15px; padding: 0 16px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Agendar el próximo chequeo ({{ nextDate }})</button>\n<button type=\"button\" onClick=\"{{ onPrint }}\" style=\"min-height: 48px; border-radius: 24px; border: 1.5px solid #17382C; background: #FFFFFF; color: #17382C; font-size: 15px; padding: 0 16px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Imprimir o guardar el resumen</button>\n<sc-if value=\"{{ consultaElegir }}\" hint-placeholder-val=\"{{ true }}\">\n<button type=\"button\" onClick=\"{{ pedirConsulta }}\" style=\"min-height: 48px; border-radius: 24px; border: 1.5px solid #17382C; background: #FFFFFF; color: #17382C; font-size: 15px; padding: 0 16px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Quiero hablar con un profesional</button>\n</sc-if>\n<sc-if value=\"{{ consultaEnviada }}\" hint-placeholder-val=\"{{ false }}\">\n<p style=\"margin: 0; padding: 12px 14px; border-radius: 12px; background: #F8F7DE; font-size: 15px\">Gracias, lo anotamos. Te recomendamos hablarlo con {{ espTexto }}: llevá este resumen impreso a la consulta.</p>\n</sc-if>\n</div>\n\n<div style=\"padding: 18px 16px 32px; display: flex; flex-direction: column; gap: 10px\">\n<p style=\"margin: 0; font-weight: 600; color: #17382C\">Volvé a hacerlo en 21 días y mirá tu evolución.</p>\n<button type=\"button\" onClick=\"{{ restart }}\" style=\"min-height: 48px; border-radius: 24px; border: 1.5px solid #17382C; background: #FFFFFF; color: #17382C; font-size: 15px; padding: 0 16px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Hacerlo de nuevo</button>\n<sc-if value=\"{{ hasBaja }}\" hint-placeholder-val=\"{{ false }}\"><a href=\"{{ baja }}\" style=\"font-size: 13px\">Dejar de recibir avisos o borrar mis datos</a></sc-if>\n<p style=\"margin: 0; font-size: 13px\">Este autochequeo es orientativo y no reemplaza la consulta con un profesional de la salud. </p>\n</div>\n</section>\n</sc-if>\n\n\n\n<footer style=\"padding: 4px 16px 32px; background: #17382C; color: #F8F7DE\">\n<div style=\"grid-column: 1 / -1; margin-top: 18px; padding-top: 18px; border-top: 1px solid #37644D; display: flex; flex-direction: column; gap: 12px; font-size: 13px; line-height: 1.5; color: #C9D6CC\">\n<div style=\"display: flex; flex-direction: column; gap: 8px\"><span style=\"font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: #F8F7DE\">MEDIOS DE PAGO</span><div style=\"display: flex; flex-wrap: wrap; gap: 6px\" aria-label=\"Medios de pago\"><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/b937c93e17.png\" alt=\"Mercado Pago\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/87b57bba3d.png\" alt=\"Visa\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/edc90be409.png\" alt=\"Mastercard\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/ca19bde2c0.png\" alt=\"American Express\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/80c0ff649b.png\" alt=\"Diners Club\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/af7006e633.png\" alt=\"Banelco\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/5828757099.png\" alt=\"Cabal\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/99f1091980.png\" alt=\"Link\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/b8960ea4d0.png\" alt=\"Naranja X\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/bc11b1d0be.png\" alt=\"Nativa\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/02419fec81.png\" alt=\"Cencosud\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/ecfe785188.png\" alt=\"Argencard\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/1aaf53f009.png\" alt=\"Cabal Débito\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/1279c76687.png\" alt=\"Provincia NET\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/a34223ab1a.png\" alt=\"Maestro\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/dc8fa6c066.png\" alt=\"Visa Débito\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/74dd55fb50.png\" alt=\"Pago Fácil\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/be977954be.png\" alt=\"Rapipago\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span></div><span style=\"font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: #F8F7DE\">ENVÍOS</span><div style=\"display: flex; flex-wrap: wrap; gap: 6px\" aria-label=\"Envíos\"><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 80px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/e890c634ca.png\" alt=\"Bluemail\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span></div></div>\n<div style=\"display: flex; flex-wrap: wrap; gap: 10px 18px; align-items: center\">\n<a href=\"/contacto/?order_cancellation_without_id=true\" style=\"display: inline-flex; align-items: center; min-height: 44px; padding: 0 16px; border-radius: 22px; border: 1.5px solid #F8F7DE; color: #F8F7DE; font-weight: 600; font-size: 14px; text-decoration: none\">Botón de arrepentimiento</a>\n<a href=\"/terminos-y-condiciones/\" style=\"color: #F8F7DE\">Términos y condiciones</a>\n<a href=\"/politica-de-privacidad/\" style=\"color: #F8F7DE\">Política de privacidad</a>\n<a href=\"/politica-de-devolucion/\" style=\"color: #F8F7DE\">Cambios y devoluciones</a>\n<a href=\"/nuestra-filosofia/\" style=\"color: #F8F7DE\">Quiénes somos</a>\n\n</div>\n<div style=\"display: flex; gap: 14px; align-items: flex-start\">\n<a href=\"http://qr.afip.gob.ar/?qr=2ixuvOLV6cM0JWPS6Zj6Yw,,\" target=\"_F960AFIPInfo\" rel=\"noopener\" style=\"flex-shrink: 0; display: block; width: 64px; background: #FFFFFF; border-radius: 6px; overflow: hidden\"><img src=\"https://www.afip.gob.ar/images/f960/DATAWEB.jpg\" alt=\"Data Fiscal\" border=\"0\" style=\"width: 64px; height: auto; display: block\"></a>\n<p style=\"margin: 0\">BRIOSOMA S.R.L. · CUIT 30-71906101-6 · IVA Responsable Inscripto · Nicaragua 4817, Ciudad Autónoma de Buenos Aires · <a href=\"mailto:info@briosoma.com.ar\" style=\"color: #F8F7DE\">info@briosoma.com.ar</a> · Tel. y WhatsApp <a href=\"https://wa.me/5491121686310\" style=\"color: #F8F7DE\">11 2168-6310</a></p>\n</div>\n<p style=\"margin: 0\">Defensa de las y los consumidores: para reclamos ingresá <a href=\"https://www.argentina.gob.ar/produccion/defensadelconsumidor/formulario\" style=\"color: #F8F7DE\">aquí</a>. En la Ciudad de Buenos Aires, línea gratuita 147.</p>\n<p style=\"margin: 0\">© 2026 BríoSoma. Precios en pesos argentinos con IVA incluido.</p>\n</div>\n</footer>\n</div>", logic: function (DCLogic, BS) {
// BríoSoma · Motor de autochequeos (lo usan el servidor y la web, el mismo código).
// Recibe la definición de un chequeo (definiciones/*.json) y las 8 respuestas (0 = mejor, 4 = más difícil).

const BS_MOTOR = (() => {
  const DIAS = 21;
  const iso = (d) => new Date(d).toISOString().slice(0, 10);
  const sumarDias = (f, n) => { const d = new Date(f + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return iso(d); };
  const dias = (a, b) => Math.round((new Date(b + "T12:00:00Z") - new Date(a + "T12:00:00Z")) / 86400000);
  const pct = (pts, max) => Math.round(((max - pts) / max) * 100);

  function validarRespuestas(def, r) {
    if (!Array.isArray(r) || r.length !== def.preguntas.length) return null;
    const out = r.map((x) => Number(x));
    return out.every((x) => Number.isInteger(x) && x >= 0 && x <= 4) ? out : null;
  }

  // Resultado completo de un chequeo
  function evaluar(def, respuestas) {
    const a = validarRespuestas(def, respuestas);
    if (!a) return null;
    const max = a.length * 4;
    const puntos = a.reduce((s, v) => s + v, 0);
    const indice = pct(puntos, max);
    const nb = def.bandas.findIndex((b) => puntos <= b.max);
    const banda = def.bandas[nb < 0 ? def.bandas.length - 1 : nb];
    const resultado = (nb < 0 ? def.bandas.length - 1 : nb) + 1; // 1 = mejor ... 4 = peor
    const out = { indice, puntos, resultado, titulo: banda.titulo || "", texto: banda.texto || "",
      profesional: !!banda.profesional, dia: null, noche: null, lado_bajo: null, producto: null, productoTexto: "" };

    // Lados día / noche (chequeo de ritmo)
    const lados = def.preguntas.some((q) => q.lado);
    if (lados) {
      const sum = (l) => a.reduce((s, v, i) => s + (def.preguntas[i].lado === l ? v : 0), 0);
      const nDia = def.preguntas.filter((q) => q.lado === "dia").length * 4;
      const nNoche = def.preguntas.filter((q) => q.lado === "noche").length * 4;
      const pd = sum("dia"), pn = sum("noche");
      out.dia = pct(pd, nDia); out.noche = pct(pn, nNoche);
      if (def.profesionalDesde != null) out.profesional = puntos >= def.profesionalDesde;
      const p = def.producto || {};
      let tipo = "equilibrio";
      if (puntos > (p.sinProductoHasta ?? 8)) {
        if (pd - pn >= (p.diferencia ?? 4)) tipo = "dia";
        else if (pn - pd >= (p.diferencia ?? 4)) tipo = "noche";
        else tipo = "ambos";
      }
      const t = (def.tipos || {})[tipo] || {};
      out.titulo = t.titulo || out.titulo; out.texto = t.texto || out.texto;
      if (tipo !== "equilibrio") {
        out.lado_bajo = tipo;
        out.producto = tipo === "dia" ? "FOCUS" : tipo === "noche" ? "NOCTIS" : "PROTOCOLO";
        out.productoTexto = t.productoTexto || "";
        if (out.profesional && def.productoProfesional) {
          const nombre = out.producto === "PROTOCOLO" ? "el Protocolo Circadiano" : out.producto;
          out.productoTexto = def.productoProfesional.replace("{producto}", nombre);
        }
      }
    } else if (def.producto && def.producto.tipo === "fijo" && resultado >= 2) {
      // Producto desde el segundo resultado (regla de Diego)
      out.producto = def.producto.valor;
      out.lado_bajo = def.producto.lado || null;
      out.productoTexto = banda.productoTexto || "";
    }

    // Hábitos ordenados según la respuesta más difícil de sus preguntas
    const cuantos = banda.habitos || 5;
    out.habitos = def.habitos
      .map((h, k) => ({ k, h, rel: Math.max(...h.rel.map((i) => a[i] || 0)) }))
      .sort((x, y) => y.rel - x.rel || x.k - y.k)
      .slice(0, cuantos)
      .map((x, i) => ({ n: i + 1, titulo: x.h.titulo, texto: x.h.texto, lado: x.h.lado || null, porque: x.rel >= 3 ? x.h.porque : "" }));
    return out;
  }

  // Período de 21 días: si el último resultado empezó hace menos de 21 días, se reemplaza y conserva el inicio.
  function periodo(ultimoInicio, hoy) {
    if (ultimoInicio && dias(ultimoInicio, hoy) < DIAS) return ultimoInicio;
    return hoy;
  }

  // Índice de Autonomía: promedio del último índice de cada pilar completado
  function autonomia(ultimosPorChequeo, defs) {
    const porPilar = {};
    for (const [id, r] of Object.entries(ultimosPorChequeo)) {
      const def = defs[id]; if (!def || !r) continue;
      const p = def.pilar || id;
      if (!porPilar[p] || r.fecha > porPilar[p].fecha) porPilar[p] = r;
    }
    const v = Object.values(porPilar).map((r) => r.indice);
    return v.length ? { indice: Math.round(v.reduce((s, x) => s + x, 0) / v.length), pilares: v.length } : { indice: null, pilares: 0 };
  }

  // Chequeos nuevos abiertos: uno por cada vuelta de 21 días con actividad, desde el primer resultado
  function desbloqueados(fechas, hoy, indice) {
    const base = (indice && indice.siempre_abiertos) || [];
    const orden = (indice && indice.orden_desbloqueo) || [];
    if (!fechas.length) return base.slice();
    const primero = fechas.slice().sort()[0];
    const actual = Math.floor(dias(primero, hoy) / DIAS);
    const vueltas = new Set(fechas.map((f) => Math.floor(dias(primero, f) / DIAS)).filter((n) => n < actual));
    return base.concat(orden.slice(0, Math.min(orden.length, vueltas.size)));
  }

  // Respuestas ya dadas (en otro chequeo) en los últimos 21 días, por clave de pregunta
  function premarcar(def, recientes, hoy) {
    const m = {};
    for (const r of recientes) {
      if (dias(r.fecha, hoy) >= DIAS || !r.claves) continue;
      for (const [k, v] of Object.entries(r.claves)) if (!(k in m) || r.fecha > m[k].fecha) m[k] = { v, fecha: r.fecha };
    }
    return def.preguntas.map((q) => (q.clave in m ? m[q.clave].v : null));
  }

  return { DIAS, iso, sumarDias, dias, evaluar, periodo, autonomia, desbloqueados, premarcar, validarRespuestas };
})();
/* BríoSoma · lógica común de los autochequeos (v2). La usan las 8 páginas; cada una fija this.QUIZ.
   Definiciones: vienen del servidor (/chequeo/definiciones) y la página trae una copia por si no responde.
   Historial local: localStorage bs_chequeos_v1 {quiz: [{d, p, a, i, r, day?, night?, k}]}; sesión: bs_chequeos_sesion. */
class Component extends DCLogic {
  init() {
    this.QUIZ = "alimentacion";
    this.MOTOR = BS_MOTOR;
    this.DEFS = {"descanso": {"id": "descanso", "titulo": "Autochequeo de descanso", "ruta": "/chequeo-descanso/"}, "energia": {"id": "energia", "titulo": "Autochequeo de energía mental", "ruta": "/chequeo-energia/"}, "estres": {"id": "estres", "titulo": "Autochequeo de estrés", "ruta": "/chequeo-estres/"}, "movimiento": {"id": "movimiento", "titulo": "Autochequeo de movimiento", "ruta": "/chequeo-movimiento/"}, "ritmo": {"id": "ritmo", "titulo": "Autochequeo de ritmo", "ruta": "/chequeo-ritmo/"}, "sustancias": {"id": "sustancias", "titulo": "Autochequeo de alcohol y tabaco", "ruta": "/chequeo-alcohol-tabaco/"}, "vinculos": {"id": "vinculos", "titulo": "Autochequeo de vínculos", "ruta": "/chequeo-vinculos/"}, "alimentacion": {"id": "alimentacion", "version": 1, "pilar": "alimentacion", "titulo": "Autochequeo de alimentación", "ruta": "/chequeo-alimentacion/", "pregunta": "¿Cómo comés en tu día a día?", "bajada": "Pensá en las últimas 3 semanas. No se trata de dietas: se trata de qué y cómo comés.", "preguntas": [{"clave": "frutas", "texto": "¿Cuántas frutas comés por día?", "opciones": ["2 o más", "1", "Algunos días una", "Rara vez", "Casi nunca"]}, {"clave": "paquete", "texto": "¿Cuántos productos de paquete comés por día (galletitas, alfajores, papas fritas, barritas)?", "opciones": ["Ninguno o casi ninguno", "Uno", "Dos", "Tres", "Cuatro o más"]}, {"clave": "bebidas_azucaradas", "texto": "¿Cuántas bebidas azucaradas tomás por semana (gaseosas, jugos, aguas saborizadas)?", "opciones": ["Ninguna o una", "Dos o tres", "Cuatro a seis", "Una por día", "Más de una por día"]}, {"clave": "legumbres", "texto": "¿Cuántas veces por semana comés legumbres, frutos secos o semillas?", "opciones": ["5 o más", "3 o 4", "2", "1", "Casi nunca"]}, {"clave": "como_comes", "texto": "¿Cómo comés?", "opciones": ["Sentado, sin pantallas y sin apuro", "Casi siempre tranquilo", "A veces con pantalla o apurado", "Casi siempre con pantalla o apurado", "Picoteando todo el día"]}, {"clave": "comidas_afuera", "texto": "¿Cuántas comidas por semana son de restaurante, delivery o rotisería?", "opciones": ["Menos de 2", "2 o 3", "4 o 5", "6 a 9", "10 o más"]}, {"clave": "verduras", "texto": "¿Cuántas porciones de verduras comés por día?", "opciones": ["3 o más", "2", "1", "Algunos días ninguna", "Casi nunca"]}, {"clave": "aceite", "texto": "¿Con qué aceite cocinás?", "opciones": ["Oliva, o sin aceite", "Casi siempre oliva", "Mitad oliva, mitad otro", "Casi siempre otro aceite", "Frito o con manteca seguido"]}], "bandas": [{"titulo": "Alimentación en equilibrio", "texto": "Comés variado y con orden. Estos hábitos te ayudan a sostenerlo.", "habitos": 3, "max": 8}, {"titulo": "Alimentación irregular", "texto": "Tenés una buena base, pero algunos días la rutina te gana. Con unos pocos cambios se nota la diferencia.", "habitos": 5, "max": 16}, {"titulo": "Alimentación a las apuradas", "texto": "Comés como podés, entre una cosa y otra. Te proponemos sumar estos hábitos de a uno, en 3 semanas.", "habitos": 5, "max": 24}, {"titulo": "Alimentación desordenada", "texto": "Tus respuestas muestran una alimentación con poco orden y poca variedad. Un nutricionista te puede ayudar a armar un plan a tu medida. Mientras tanto, estos hábitos son un buen comienzo.", "habitos": 5, "profesional": true, "max": 32}], "producto": null, "habitos": [{"titulo": "Medio plato de verduras", "texto": "En el almuerzo y la cena, la mitad del plato con verduras de colores distintos. Y una fruta de postre.", "rel": [0, 6], "porque": "Por cuántas frutas y verduras comés"}, {"titulo": "Comida real en la alacena", "texto": "Cambiá los snacks por fruta, frutos secos o yogur natural a mano.", "rel": [1], "porque": "Por tu respuesta sobre los productos de paquete"}, {"titulo": "Una botella de agua a la vista", "texto": "En el escritorio o la cartera. La gaseosa, solo los fines de semana.", "rel": [2], "porque": "Por tu respuesta sobre las bebidas"}, {"titulo": "Legumbres tres veces por semana", "texto": "Lentejas, garbanzos o porotos en guisos, ensaladas o hamburguesas caseras.", "rel": [3], "porque": "Por tu respuesta sobre las legumbres"}, {"titulo": "Comer sin pantallas", "texto": "Al menos una comida por día, sentado y masticando sin apuro.", "rel": [4], "porque": "Por cómo comés"}, {"titulo": "Cocinar de más el domingo", "texto": "Dejá preparadas dos o tres comidas para la semana.", "rel": [5], "porque": "Por las comidas de afuera"}, {"titulo": "Aceite de oliva para cocinar", "texto": "Usalo en crudo y para cocinar. Los fritos, solo de vez en cuando.", "rel": [7], "porque": "Por tu respuesta sobre el aceite"}], "especialidad": "nutricionista", "aviso": "Este autochequeo es orientativo y no reemplaza la consulta con un profesional de la salud.", "desbloqueo": 2}};
    this.INDICE = {"version": 1, "orden_desbloqueo": ["movimiento", "alimentacion", "estres", "vinculos", "sustancias"], "siempre_abiertos": ["descanso", "energia", "ritmo"], "dias_periodo": 21};
    this.CASILLAS = {"guardar": "Acepto que BríoSoma guarde mis respuestas y resultados junto a mi mail para mostrarme mi evolución y avisarme cuándo repetir el chequeo, y recibir por mail un hábito por semana, el mail de cada chequeo con un producto relacionado y novedades de BríoSoma. Puedo darme de baja de los mails en cualquier momento. Los datos se guardan en servidores de Cloudflare, que pueden estar fuera de la Argentina, y puedo pedir que los borren cuando quiera. Mi mail también le llega cifrado a Meta, para medir la publicidad de BríoSoma. Ver política de privacidad.", "novedades": "Quiero una experiencia personalizada. Acepto que BríoSoma use mis resultados y mis respuestas de los chequeos para elegir qué consejos y contenidos darme en la web y en los mails. Aparte del producto relacionado que muestra cada chequeo, BríoSoma no los usa para ofertas ni para elegir anuncios. Sé que son datos sobre mi salud y mis hábitos. Puedo desmarcar esta casilla cuando quiera desde Mis chequeos."};
    this.CASILLAS_VERSION = "v2";
    this.PRODUCTOS = {};
  }

  /* ---------- utilidades ---------- */
  bsSrv() { return 'https://briosoma-chequeos.ceo-aa3.workers.dev'; }
  bsIso(d) { const x = new Date(d); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); }
  bsHoy() { return this.bsIso(new Date()); }
  bsFmt(iso) { const p = String(iso).split('-').map(Number); return p[2] + '/' + p[1]; }
  bsLoadAll() { try { const o = JSON.parse(localStorage.getItem('bs_chequeos_v1') || '{}'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } }
  bsSaveAll(o) { try { localStorage.setItem('bs_chequeos_v1', JSON.stringify(o)); } catch (e) {} }
  bsSesion() { try { return localStorage.getItem('bs_chequeos_sesion') || ''; } catch (e) { return ''; } }
  bsTrack(ev, p) { try { if (window.BS && BS.track) BS.track(ev, Object.assign({ origen: this.QUIZ }, p || {})); } catch (e) {} }
  bsDef(id) { return (this.state.defs || this.DEFS)[id || this.QUIZ]; }
  bsFetch(path, body) {
    const h = { 'content-type': 'application/json' };
    const s = this.bsSesion(); if (s) h.authorization = 'Bearer ' + s;
    return fetch(this.bsSrv() + path, body ? { method: 'POST', headers: h, body: JSON.stringify(body) } : { headers: h })
      .then((r) => r.json().then((j) => ({ status: r.status, j })));
  }

  /* Une el historial del servidor con el del navegador (un resultado por período, gana el más nuevo) */
  bsMerge(srv) {
    const all = this.bsLoadAll();
    Object.keys(srv || {}).forEach((q) => {
      const m = new Map();
      [...(Array.isArray(all[q]) ? all[q] : []), ...(srv[q] || [])].forEach((e) => { const p = e.p || e.d; const o = m.get(p); if (!o || e.d >= o.d) m.set(p, Object.assign({}, o || {}, e)); });
      all[q] = [...m.values()].sort((x, y) => String(x.p || x.d).localeCompare(String(y.p || y.d))).slice(-12);
    });
    this.bsSaveAll(all);
    return all;
  }
  bsClaves(id, a) { const d = this.bsDef(id); const k = {}; if (d) d.preguntas.forEach((q, i) => { k[q.clave] = a[i]; }); return k; }

  /* Guarda el resultado de hoy en el navegador (reemplaza el del período abierto) */
  bsRecord(a) {
    const M = this.MOTOR, def = this.bsDef(), all = this.bsLoadAll();
    const h = Array.isArray(all[this.QUIZ]) ? all[this.QUIZ] : [];
    const t = this.bsHoy(), ev = M.evaluar(def, a);
    const last = h[h.length - 1];
    const p = M.periodo(last && (last.p || last.d), t);
    const e = { d: t, p, a: a.slice(), i: ev.indice, r: ev.resultado, k: this.bsClaves(this.QUIZ, a) };
    if (ev.dia != null) { e.day = ev.dia; e.night = ev.noche; }
    if (last && (last.p || last.d) === p) h[h.length - 1] = e; else h.push(e);
    all[this.QUIZ] = h.slice(-12);
    this.bsSaveAll(all);
    return all;
  }

  /* ---------- servidor ---------- */
  bsCargar() {
    // definiciones nuevas (si cambió una versión)
    fetch(this.bsSrv() + '/chequeo/definiciones').then((r) => r.json()).then((j) => {
      if (!j || !Array.isArray(j.chequeos)) return;
      const defs = {}; j.chequeos.forEach((d) => { defs[d.id] = d; });
      if (defs[this.QUIZ]) this.setState({ defs, indice: j.indice || this.INDICE, casillas: (j.casillas_por_version && j.casillas_por_version[this.CASILLAS_VERSION]) || this.CASILLAS, casillasVersion: this.CASILLAS_VERSION });
      /* La página siempre muestra y manda su propia versión de los textos; del servidor solo toma esa misma versión */
    }).catch(() => {});
    // enlace del mail (?ingreso=...): entra sin contraseña
    let tk = '';
    try { tk = new URLSearchParams(location.search).get('ingreso') || ''; } catch (e) {}
    if (/^[a-f0-9]{48}$/.test(tk)) {
      try { history.replaceState(null, '', location.pathname); } catch (e) {}
      this.bsFetch('/chequeo/ingresar', { token: tk }).then(({ j }) => {
        if (j && j.ok && j.sesion) {
          try { localStorage.setItem('bs_chequeos_sesion', j.sesion); } catch (e) {}
          this.bsMerge(j.historial);
          this.setState({ all: this.bsLoadAll(), email: j.email, cons: j.consentimientos, baja: j.baja, srv: j, aviso: 'Listo, entraste. Tus chequeos quedan guardados en ' + j.email + '.' });
          /* Sin Lead: quien entra con el enlace ya mandó su Lead (con el mail) al guardar */
        } else this.setState({ aviso: 'Ese enlace ya se usó o venció. Pedí uno nuevo abajo, con tu mail.' });
      }).catch(() => {});
    } else if (this.bsSesion()) {
      this.bsFetch('/chequeo/historial').then(({ status, j }) => {
        if (status === 401) { try { localStorage.removeItem('bs_chequeos_sesion'); } catch (e) {} this.setState({ email: '' }); return; }
        if (j && j.ok) { this.bsMerge(j.historial); this.setState({ all: this.bsLoadAll(), email: j.email, cons: j.consentimientos, baja: j.baja, srv: j }); }
      }).catch(() => {});
    }
  }
  /* Guardado: con sesión es automático; sin sesión pide mail + casilla obligatoria */
  bsGuardar(auto) {
    const a = this.state.answers;
    if (this.bsSesion()) {
      this.setState({ save: 'guardando' });
      this.bsFetch('/chequeo/guardar', { quiz: this.QUIZ, respuestas: a, fecha: this.bsHoy() }).then(({ status, j }) => {
        if (j && j.ok) { this.bsMerge(j.historial); this.setState({ save: 'guardado', all: this.bsLoadAll(), srv: j }); }
        else if (status === 401) { try { localStorage.removeItem('bs_chequeos_sesion'); } catch (e) {} this.setState({ save: '', email: '' }); }
        else this.setState({ save: 'error' });
      }).catch(() => this.setState({ save: 'error' }));
      return;
    }
    if (auto) return;
    if (!this.state.cG) { this.setState({ msg: 'Para guardarlo, marcá la primera casilla.' }); return; }
    const inp = document.querySelector('#bs-root input[type=email]') || document.querySelector('input[type=email]');
    const email = inp ? String(inp.value || '').trim() : '';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { this.setState({ msg: 'Revisá tu mail.' }); if (inp) inp.focus(); return; }
    // primera vez: también viajan los resultados que estaban solo en este navegador
    const all = this.bsLoadAll(), historial = [];
    Object.keys(all).forEach((q) => (all[q] || []).forEach((e) => { if (Array.isArray(e.a) && e.a.length === 8 && !(q === this.QUIZ && e.d === this.bsHoy())) historial.push({ quiz: q, respuestas: e.a, fecha: e.d }); }));
    this.setState({ save: 'guardando', msg: '' });
    this.bsFetch('/chequeo/guardar', { quiz: this.QUIZ, respuestas: a, fecha: this.bsHoy(), email, historial: historial.slice(-60),
      consent: { guardar: true, novedades: !!this.state.cN, version: this.state.casillasVersion || this.CASILLAS_VERSION || 'v1' } }).then(({ j }) => {
      if (j && j.ok) { this.setState({ save: 'pendiente', mailEnviado: email }); this.bsTrack('generate_lead', { metodo: 'mail' }); }
      else this.setState({ save: 'error', msg: j && j.error === 'email' ? 'Revisá tu mail.' : 'No pudimos guardarlo. Probá de nuevo en un rato.' });
    }).catch(() => this.setState({ save: 'error', msg: 'No pudimos guardarlo. Probá de nuevo en un rato.' }));
  }
  bsPedirEnlace() {
    const inp = document.querySelector('#bs-root input[name=bs-entrar]');
    const email = inp ? String(inp.value || '').trim() : '';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { if (inp) inp.focus(); return; }
    this.bsFetch('/chequeo/enlace', { email, quiz: this.QUIZ }).catch(() => {});
    this.setState({ enlacePedido: email });
  }
  bsConsulta(esp) {
    this.bsFetch('/chequeo/consulta', { especialidad: esp, quiz: this.QUIZ }).catch(() => {});
    this.bsTrack('consulta_profesional', { especialidad: esp });
    this.setState({ consulta: 'enviada' });
  }

  /* ---------- botones del resultado ---------- */
  bsAgendar() {
    const def = this.bsDef(), all = this.state.all || {}, h = all[this.QUIZ] || [];
    const last = h[h.length - 1]; const start = (last && (last.p || last.d)) || this.bsHoy();
    const d = this.MOTOR.sumarDias(start, 21).replace(/-/g, '');
    const url = 'https://briosoma.com.ar' + def.ruta;
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//BrioSoma//Chequeos//ES', 'BEGIN:VEVENT',
      'UID:' + this.QUIZ + '-' + d + '@briosoma.com.ar', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z',
      'DTSTART;VALUE=DATE:' + d, 'SUMMARY:' + def.titulo + ' (BríoSoma)', 'DESCRIPTION:Repetí tu chequeo y mirá tu evolución: ' + url, 'URL:' + url,
      'BEGIN:VALARM', 'TRIGGER:PT9H', 'ACTION:DISPLAY', 'DESCRIPTION:' + def.titulo, 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    try {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
      a.download = 'proximo-chequeo-briosoma.ics'; document.body.appendChild(a); a.click(); a.remove();
    } catch (e) {}
    this.bsTrack('agendar_chequeo');
  }
  bsImprimir(v) {
    const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const def = this.bsDef();
    const hab = (v.habits || []).map((h) => '<li><b>' + esc(h.title) + '</b>: ' + esc(h.text) + '</li>').join('');
    const evo = (v.evoBars || []).map((e) => esc(e.date) + ': ' + e.i).join(' · ');
    const html = '<!doctype html><html lang="es"><head><meta charset="utf-8"><title>' + esc(def.titulo) + '</title><style>body{font:15px/1.55 Arial,sans-serif;color:#222;max-width:640px;margin:32px auto;padding:0 20px}h1{font:600 24px Georgia,serif}h2{font:600 18px Georgia,serif;margin-top:24px}small{color:#666}</style></head><body>'
      + '<p><b>BríoSoma</b> · ' + esc(this.bsFmt(this.bsHoy())) + '</p><h1>' + esc(def.titulo) + '</h1>'
      + '<p>Índice: <b>' + v.index + ' de 100</b> · ' + esc(v.result.titulo) + '</p><p>' + esc(v.result.texto) + '</p>'
      + (v.sides ? '<p>Tu día: ' + v.dayIndex + ' de 100 · Tu noche: ' + v.nightIndex + ' de 100</p>' : '')
      + (evo ? '<h2>Tu evolución</h2><p>' + evo + '</p>' : '')
      + '<h2>' + esc(v.habitsTitle) + '</h2><ol>' + hab + '</ol>'
      + '<p>Próximo chequeo para comparar: desde el ' + esc(v.nextDate) + '.</p>'
      + '<p><small>' + esc(def.aviso) + '</small></p><script>onload=function(){print()}<\/script></body></html>';
    const w = window.open('', '_blank');
    if (w) { w.document.write(html); w.document.close(); }
    this.bsTrack('imprimir_chequeo');
  }

  /* ---------- ciclo de vida ---------- */
  constructor(props) {
    super(props);
    this.init();
    const all = this.bsLoadAll();
    this.state = { step: -1, answers: [], all, save: '', cG: false, cN: false, msg: '', email: '', consulta: '', aviso: '', defs: null };
    this.bsCargar();
  }
  componentDidMount() {
    this.startVideos = () => {
      document.querySelectorAll('video').forEach((v) => {
        if (v.dataset.ready) return;
        v.dataset.ready = '1';
        v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true;
        v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
        const go = () => { const p = v.play(); if (p && p.catch) p.catch(() => {}); };
        if ('IntersectionObserver' in window) {
          new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) go(); else v.pause(); }), { threshold: 0.2 }).observe(v);
        }
        go();
      });
    };
    this.startVideos();
    this.videoTimer = setInterval(this.startVideos, 1000);
  }
  componentWillUnmount() { clearInterval(this.videoTimer); }

  renderVals() {
    const M = this.MOTOR, def = this.bsDef(), Q = def.preguntas, N = Q.length;
    const { step, answers } = this.state;
    const all = this.state.all || {}, h = Array.isArray(all[this.QUIZ]) ? all[this.QUIZ] : [];
    const t = this.bsHoy(), res = step >= N;
    const logged = !!(this.bsSesion() && this.state.email);

    // Respuestas ya dadas en otro chequeo en los últimos 21 días
    const recientes = [];
    Object.keys(all).forEach((q) => (all[q] || []).forEach((e) => { if (q !== this.QUIZ && e.k) recientes.push({ fecha: e.d, claves: e.k }); }));
    const pre = M.premarcar(def, recientes, t);
    // respuestas dadas en otro celular o compu: las trae el servidor
    const sp = this.state.srv && this.state.srv.premarcadas && this.state.srv.premarcadas[this.QUIZ];
    if (Array.isArray(sp)) sp.forEach((x, i) => { if (pre[i] == null && x != null) pre[i] = x; });

    // Chequeos abiertos (los nuevos se abren de a uno por vuelta de 21 días)
    const fechas = []; Object.keys(all).forEach((q) => (all[q] || []).forEach((e) => fechas.push(e.d)));
    const abiertos = M.desbloqueados(fechas, t, this.state.indice || this.INDICE);
    const bloqueado = !abiertos.includes(this.QUIZ);

    const ev = res ? M.evaluar(def, answers) : null;
    const lp = h[h.length - 1];
    const cur = res ? lp : null, prev = res && h.length > 1 ? h[h.length - 2] : null;
    const v = {
      def, isIntro: step === -1 && !bloqueado, isLocked: step === -1 && bloqueado, isQuestion: step >= 0 && step < N, isResult: res,
      aviso: this.state.aviso, hasAviso: !!this.state.aviso, logged, email: this.state.email,
      hasHist: !!lp && !res, backText: '', backSub: '', hasPrev: !!prev, evoText: '', evoSides: '', evoBars: [], evoAria: '', changes: [], hasChanges: false,
    };
    if (lp) {
      const start = lp.p || lp.d, next = M.sumarDias(start, 21);
      v.backText = 'Tu último chequeo fue el ' + this.bsFmt(lp.d) + ', con un índice de ' + lp.i + '.';
      v.backSub = M.dias(start, t) < 21 ? 'Tu próximo chequeo para comparar es desde el ' + this.bsFmt(next) + '. Si lo hacés hoy, reemplaza el de este período.'
        : 'Ya pasaron ' + M.dias(lp.d, t) + ' días: es un buen momento para ver cómo cambió.';
    }
    v.nextDate = this.bsFmt(M.sumarDias(res && cur ? (cur.p || cur.d) : t, 21));
    // Cuándo se abre (para un chequeo todavía cerrado)
    if (bloqueado) {
      const orden = (this.state.indice || this.INDICE).orden_desbloqueo, pos = orden.indexOf(this.QUIZ);
      const primero = fechas.slice().sort()[0];
      v.lockText = primero ? 'Se abre en tu ' + (pos + 2) + 'ª vuelta de chequeos, desde el ' + this.bsFmt(M.sumarDias(primero, 21 * (pos + 1))) + ', si para entonces hiciste uno en cada vuelta.'
        : 'Se abre después de tu primer chequeo, en tu próxima vuelta de 21 días.';
      v.abiertosLinks = abiertos.map((id) => ({ titulo: (this.bsDef(id) || {}).titulo || id, href: (this.bsDef(id) || {}).ruta || '/' }));
    }
    if (prev) {
      const dlt = cur.i - prev.i;
      v.evoText = dlt > 0 ? 'Tu índice subió ' + dlt + ' puntos desde el ' + this.bsFmt(prev.d) + '.'
        : dlt < 0 ? 'Tu índice bajó ' + (-dlt) + ' puntos desde el ' + this.bsFmt(prev.d) + '. Revisá qué cambió y volvé a los hábitos de abajo.'
        : 'Tu índice se mantiene igual que el ' + this.bsFmt(prev.d) + '.';
      if (prev.day != null && cur.day != null) {
        const sg = (n) => (n > 0 ? '+' : '') + n;
        v.evoSides = 'Tu día: ' + prev.day + ' → ' + cur.day + ' (' + sg(cur.day - prev.day) + '). Tu noche: ' + prev.night + ' → ' + cur.night + ' (' + sg(cur.night - prev.night) + ').';
      }
      const shown = h.slice(-6);
      v.evoBars = shown.map((e, k) => ({ i: e.i, date: this.bsFmt(e.d),
        style: 'width: 100%; max-width: 44px; border-radius: 8px 8px 0 0; height: ' + Math.max(4, Math.round(e.i * 1.2)) + 'px; background: ' + (k === shown.length - 1 ? '#A86344' : '#37644D') + ';' }));
      v.evoAria = 'Índice en cada chequeo: ' + shown.map((e) => this.bsFmt(e.d) + ' ' + e.i).join(', ');
      v.changes = Q.map((q, k) => ({ q: q.texto, o: q.opciones, a: prev.a[k], b: cur.a[k] }))
        .filter((c) => c.a != null && c.b != null && c.a !== c.b).sort((x, y) => (x.b - x.a) - (y.b - y.a)).slice(0, 4)
        .map((c) => ({ q: c.q, from: c.o[c.a], to: c.o[c.b] }));
      v.hasChanges = v.changes.length > 0;
    }

    // Pregunta actual (con la respuesta ya marcada si la diste hace poco en otro chequeo)
    const sel = step >= 0 && step < N ? (answers[step] != null ? answers[step] : pre[step]) : null;
    v.preMarked = step >= 0 && step < N && answers[step] == null && pre[step] != null;
    v.q = step >= 0 && step < N ? Q[step] : Q[0];
    v.qNum = step + 1; v.qTotal = N;
    v.barStyle = 'height: 8px; border-radius: 4px; background: #A86344; width: ' + Math.round(((step + 1) / N) * 100) + '%;';
    const avanzar = (val) => {
      const next = answers.slice(); next[step] = val;
      if (step + 1 >= N) {
        const allN = this.bsRecord(next);
        this.setState({ answers: next, step: step + 1, all: allN, save: '' });
        setTimeout(() => { try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { window.scrollTo(0, 0); } }, 60);
        if (this.bsSesion()) setTimeout(() => this.bsGuardar(true), 0); // guardado automático
      } else this.setState({ answers: next, step: step + 1 });
    };
    v.options = step >= 0 && step < N ? v.q.opciones.map((label, val) => ({ label, pick: () => avanzar(val),
      style: 'min-height: 60px; width: 100%; text-align: left; padding: 14px 18px; border-radius: 14px; cursor: pointer; font-size: 17px; font-weight: 500; font-family: Montserrat, Arial, sans-serif; color: #17382C; '
        + (sel === val ? 'background: #E4ECE6; border: 2.5px solid #17382C;' : 'background: #FFFFFF; border: 1.5px solid #C9D6CC;') })) : [];
    v.keep = () => avanzar(pre[step]);
    v.back = () => this.setState({ step: step - 1 });
    v.start = () => this.setState({ step: 0, answers: [], save: '', msg: '', consulta: '' });
    v.restart = () => this.setState({ step: -1, answers: [], save: '', msg: '', consulta: '' });
    v.startLabel = h.length ? 'Hacer el chequeo de hoy' : 'Empezar';

    // Resultado
    if (ev) {
      v.index = ev.indice; v.result = ev; v.pro = ev.profesional;
      v.ringStyle = 'background: conic-gradient(#A86344 0% ' + ev.indice + '%, #37644D ' + ev.indice + '% 100%);';
      v.sides = ev.dia != null; v.dayIndex = ev.dia; v.nightIndex = ev.noche;
      v.dayBar = 'height: 10px; border-radius: 5px; background: #F8F7DE; width: ' + (ev.dia || 0) + '%;';
      v.nightBar = 'height: 10px; border-radius: 5px; background: #F8F7DE; width: ' + (ev.noche || 0) + '%;';
      const esc = def.escala || ['4', '3', '2', '1'];
      v.scale = esc.map((label, i) => ({ label, style: 'text-align: center; font-size: 11px; font-weight: 600; padding: 6px 2px; border-radius: 8px; '
        + (4 - ev.resultado === i ? 'background: #F8F7DE; color: #17382C;' : 'background: #37644D; color: #C9D6CC;') }));
      v.hasScale = !!def.escala;
      v.habits = ev.habitos.map((x) => ({ n: x.n, title: x.titulo, text: x.texto, why: x.porque, side: x.lado === 'dia' ? 'DE DÍA' : x.lado === 'noche' ? 'DE NOCHE' : '' }));
      v.habitsTitle = ev.resultado === 1 ? 'Tus ' + v.habits.length + ' hábitos para sostenerlo' : ev.resultado === 3 ? 'Tu plan de 3 semanas, de a un hábito' : 'Tus ' + v.habits.length + ' hábitos para esta semana';
      const P = this.PRODUCTOS || {};
      v.product = ev.producto && P[ev.producto] ? Object.assign({ text: ev.productoTexto }, P[ev.producto]) : null;
      v.hasProduct = !!v.product;
      v.especialidad = def.especialidad || 'medico';
      v.espTexto = { medico: 'un médico o médica', nutricionista: 'un nutricionista', entrenador: 'un entrenador', salud_mental: 'un profesional de la salud mental' }[v.especialidad];
    }
    v.onPrint = () => this.bsImprimir(v);
    v.onAgendar = () => this.bsAgendar();
    v.consultaElegir = this.state.consulta === '';
    v.consultaEnviada = this.state.consulta === 'enviada';
    v.pedirConsulta = () => this.bsConsulta(v.especialidad || 'medico');

    // Guardado
    const cas = this.state.casillas || this.CASILLAS;
    v.casG = cas.guardar.replace(/ Ver política de privacidad\.$/, '') + '\u00a0'; v.casN = cas.novedades;
    v.cG = !!this.state.cG; v.cN = !!this.state.cN; v.msg = this.state.msg; v.hasMsg = !!this.state.msg;
    v.toggleG = () => this.setState({ cG: !this.state.cG, msg: '' });
    v.toggleN = () => this.setState({ cN: !this.state.cN });
    v.guardar = () => this.bsGuardar(false);
    v.showForm = !logged && (this.state.save === '' || this.state.save === 'error');
    v.saving = this.state.save === 'guardando';
    v.pendiente = this.state.save === 'pendiente';
    v.mailEnviado = this.state.mailEnviado || '';
    v.guardadoAuto = logged && (this.state.save === 'guardado' || this.state.save === 'guardando');
    v.saveError = logged && this.state.save === 'error';
    v.reintentar = () => this.bsGuardar(true);
    v.baja = this.state.baja || '';
    v.hasBaja = !!this.state.baja;
    v.pedirEnlace = () => this.bsPedirEnlace();
    v.enlacePedido = this.state.enlacePedido || '';
    v.noEnlace = !this.state.enlacePedido;
    v.panelHref = '/mis-chequeos/';
    return v;
  }
}
var __r = Component.prototype.renderVals;
Component.prototype.renderVals = function () { return BS.enhance("Alimentacion.dc.html", this, __r.call(this)); };
return Component; } });
BS.register("Estres.dc.html", { tpl: "<div class=\"bs-page bs-page-estres\" style=\"width: 100%; box-sizing: border-box; background: #FFFFFF; font-family: Montserrat, Arial, sans-serif; color: #36454F; font-size: 17px; line-height: 1.55\">\n\n<header style=\"display: flex; align-items: center; justify-content: space-between; padding: 14px 16px; border-bottom: 1px solid #E6E4CF\">\n<a href=\"/\" style=\"font-family: Lora, Georgia, serif; font-size: 22px; font-weight: 600; color: #17382C; text-decoration: none\">BríoSoma</a>\n<a href=\"/mis-chequeos/\" style=\"font-size: 14px; font-weight: 600; white-space: nowrap; color: #5E5A8B\">Mis chequeos</a>\n</header>\n\n<sc-if value=\"{{ hasAviso }}\" hint-placeholder-val=\"{{ false }}\">\n<div role=\"status\" style=\"margin: 12px 16px 0; padding: 12px 14px; border-radius: 12px; background: #E4ECE6; color: #17382C; font-size: 15px; font-weight: 600\">{{ aviso }}</div>\n</sc-if>\n\n<sc-if value=\"{{ isIntro }}\" hint-placeholder-val=\"{{ true }}\">\n<section style=\"display: flex; flex-direction: column; gap: 14px; padding: 0 0 24px\">\n<div style=\"height: 260px; background: #E9E8F2\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/chequeo-estres.jpg\" alt=\"\" style=\"width: 100%; height: 100%; object-fit: cover; display: block\"></div>\n<div style=\"padding: 8px 16px 0; display: flex; flex-direction: column; gap: 12px\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #5E5A8B\">8 PREGUNTAS · 2 MINUTOS · 5 RESPUESTAS</p>\n<h1 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 30px; line-height: 1.2; color: #17382C\">¿Cómo bajás un cambio?</h1>\n<p style=\"margin: 0\">Pensá en las últimas 3 semanas. Te preguntamos por tus hábitos, no por cómo te sentís: no es un test psicológico. Cada pregunta tiene 5 respuestas, de la mejor a la más difícil. Al final ves tu índice, los hábitos que más te pueden ayudar y, si ya lo hiciste antes, cómo cambió. No te pedimos ningún dato para empezar.</p>\n<sc-if value=\"{{ hasHist }}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"padding: 14px 16px; border-radius: 14px; background: #F8F7DE; display: flex; flex-direction: column; gap: 6px\">\n<p style=\"margin: 0\"><b>Hola de nuevo.</b> {{ backText }}</p>\n<p style=\"margin: 0; font-size: 13px\">{{ backSub }}</p>\n</div>\n</sc-if>\n<button type=\"button\" onClick=\"{{ start }}\" style=\"height: 56px; border-radius: 28px; border: none; background: #17382C; color: #FFFFFF; font-size: 18px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">{{ startLabel }}</button>\n<p style=\"margin: 0; font-size: 13px\">Es un autochequeo orientativo, no un diagnóstico.</p>\n</div>\n</section>\n</sc-if>\n\n<sc-if value=\"{{ isLocked }}\" hint-placeholder-val=\"{{ false }}\">\n<section style=\"display: flex; flex-direction: column; gap: 14px; padding: 0 0 24px\">\n<div style=\"height: 260px; background: #E9E8F2\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/chequeo-estres.jpg\" alt=\"\" style=\"width: 100%; height: 100%; object-fit: cover; display: block\"></div>\n<div style=\"padding: 8px 16px 0; display: flex; flex-direction: column; gap: 12px\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #5E5A8B\">SE ABRE MÁS ADELANTE</p>\n<h1 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 30px; line-height: 1.2; color: #17382C\">¿Cómo bajás un cambio?</h1>\n<p style=\"margin: 0\">Los chequeos nuevos se abren de a uno, cada 21 días, para que trabajes un tema por vez. {{ lockText }}</p>\n<p style=\"margin: 0; font-weight: 600; color: #17382C\">Mientras tanto, podés hacer estos:</p>\n<sc-for list=\"{{ abiertosLinks }}\" as=\"l\" hint-placeholder-count=\"3\">\n<a href=\"{{ l.href }}\" style=\"min-height: 52px; border-radius: 14px; border: 1.5px solid #C9D6CC; display: flex; align-items: center; padding: 0 16px; font-weight: 600; text-decoration: none\">{{ l.titulo }}</a>\n</sc-for>\n</div>\n</section>\n</sc-if>\n\n<sc-if value=\"{{ isQuestion }}\" hint-placeholder-val=\"{{ false }}\">\n<section style=\"padding: 18px 16px 24px; display: flex; flex-direction: column; gap: 14px\">\n<div style=\"display: flex; justify-content: space-between; align-items: center\">\n<button type=\"button\" onClick=\"{{ back }}\" style=\"min-height: 44px; padding: 0 4px; border: none; background: transparent; color: #17382C; font-size: 15px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">← Atrás</button>\n<span style=\"font-size: 14px\">Pregunta {{ qNum }} de {{ qTotal }}</span>\n</div>\n<div style=\"height: 8px; border-radius: 4px; background: #E4ECE6\"><div style=\"{{ barStyle }}\"></div></div>\n<h2 style=\"margin: 8px 0 4px; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 26px; line-height: 1.25; color: #17382C\">{{ q.texto }}</h2>\n<sc-if value=\"{{ preMarked }}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"padding: 12px 14px; border-radius: 12px; background: #F8F7DE; display: flex; flex-direction: column; gap: 8px; font-size: 15px\">\n<span>Esto ya lo respondiste hace poco en otro chequeo. Lo dejamos marcado: si cambió, tocá otra respuesta.</span>\n<button type=\"button\" onClick=\"{{ keep }}\" style=\"align-self: flex-start; min-height: 48px; border-radius: 24px; border: 1.5px solid #17382C; background: #FFFFFF; color: #17382C; font-size: 15px; padding: 0 16px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Sigue igual</button>\n</div>\n</sc-if>\n<sc-for list=\"{{ options }}\" as=\"o\" hint-placeholder-count=\"5\">\n<button type=\"button\" onClick=\"{{ o.pick }}\" style=\"{{ o.style }}\">{{ o.label }}</button>\n</sc-for>\n</section>\n</sc-if>\n\n<sc-if value=\"{{ isResult }}\" hint-placeholder-val=\"{{ false }}\">\n<section style=\"display: flex; flex-direction: column\">\n<div style=\"padding: 24px 16px; background: #2F2C55; color: #F8F7DE; display: flex; flex-direction: column; gap: 10px\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #C9D6CC; text-align: center\">TU ÍNDICE DE MANEJO DEL ESTRÉS</p>\n<div style=\"align-self: center; width: 190px; height: 190px; border-radius: 95px; display: flex; align-items: center; justify-content: center; {{ ringStyle }}\">\n<div style=\"width: 156px; height: 156px; border-radius: 78px; background: #2F2C55; display: flex; flex-direction: column; align-items: center; justify-content: center\">\n<span style=\"font-family: Lora, Georgia, serif; font-weight: 600; font-size: 58px; line-height: 1\">{{ index }}</span>\n<span style=\"font-size: 14px; color: #C9D6CC\">de 100</span>\n</div>\n</div>\n<sc-if value=\"{{ hasScale }}\" hint-placeholder-val=\"{{ true }}\">\n<div style=\"display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 4px; margin-top: 6px\">\n<sc-for list=\"{{ scale }}\" as=\"b\" hint-placeholder-count=\"4\"><span style=\"{{ b.style }}\">{{ b.label }}</span></sc-for>\n</div>\n</sc-if>\n<h1 style=\"margin: 6px 0 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 30px; line-height: 1.2\">{{ result.titulo }}</h1>\n<p style=\"margin: 0\">{{ result.texto }}</p>\n</div>\n\n<sc-if value=\"{{ hasPrev }}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"margin: 16px 16px 0; padding: 16px; border-radius: 16px; border: 1px solid #C9D6CC; display: flex; flex-direction: column; gap: 12px\">\n<h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 24px; color: #17382C\">Tu evolución</h2>\n<p style=\"margin: 0\">{{ evoText }}</p>\n<sc-if value=\"{{ evoSides }}\" hint-placeholder-val=\"{{ false }}\"><p style=\"margin: 0; font-size: 15px\">{{ evoSides }}</p></sc-if>\n<div role=\"img\" aria-label=\"{{ evoAria }}\" style=\"display: flex; align-items: flex-end; gap: 10px; height: 170px; padding: 0 4px; border-bottom: 1px solid #E4ECE6\">\n<sc-for list=\"{{ evoBars }}\" as=\"e\" hint-placeholder-count=\"3\">\n<div style=\"flex: 1; min-width: 0; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; gap: 4px\">\n<span style=\"font-family: Lora, Georgia, serif; font-weight: 600; font-size: 18px; color: #17382C\">{{ e.i }}</span>\n<div style=\"{{ e.style }}\"></div>\n</div>\n</sc-for>\n</div>\n<div style=\"display: flex; gap: 10px; padding: 0 4px; margin-top: -6px\">\n<sc-for list=\"{{ evoBars }}\" as=\"e\" hint-placeholder-count=\"3\"><span style=\"flex: 1; min-width: 0; text-align: center; font-size: 12px; color: #5B6B63\">{{ e.date }}</span></sc-for>\n</div>\n<sc-if value=\"{{ hasChanges }}\" hint-placeholder-val=\"{{ true }}\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #37644D\">QUÉ CAMBIÓ EN TUS RESPUESTAS</p>\n<sc-for list=\"{{ changes }}\" as=\"ch\" hint-placeholder-count=\"3\">\n<div style=\"display: flex; flex-direction: column; gap: 2px; padding: 10px 12px; border-radius: 12px; background: #F8F7DE; font-size: 15px\">\n<span>{{ ch.q }}</span>\n<span style=\"font-weight: 600; color: #17382C\">{{ ch.from }} → {{ ch.to }}</span>\n</div>\n</sc-for>\n</sc-if>\n<p style=\"margin: 0; font-size: 13px\">Guardamos un resultado cada 21 días. Son tus propias respuestas: sirven para ver tu tendencia, no son una medición médica.</p>\n</div>\n</sc-if>\n\n<sc-if value=\"{{ pro }}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"margin: 16px 16px 0; padding: 14px 16px; border-radius: 14px; border: 2px solid #A86344; background: #FFFFFF; display: flex; flex-direction: column; gap: 6px\">\n<p style=\"margin: 0; font-weight: 600; color: #17382C\">Lo primero: consultá a un profesional</p>\n<p style=\"margin: 0; font-size: 15px\">Vale la pena que lo converses con {{ espTexto }}. Mientras tanto, estos hábitos te pueden ayudar.</p>\n</div>\n</sc-if>\n\n<div style=\"padding: 20px 16px 8px; display: flex; flex-direction: column; gap: 10px\">\n<h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 24px; color: #17382C\">{{ habitsTitle }}</h2>\n<p style=\"margin: 0; font-size: 15px\">Ordenados según tus respuestas: arriba, los que más te pueden ayudar.</p>\n<sc-for list=\"{{ habits }}\" as=\"h\" hint-placeholder-count=\"5\">\n<div style=\"display: flex; gap: 12px; padding: 14px; border-radius: 14px; background: #F8F7DE\">\n<span style=\"width: 32px; height: 32px; flex-shrink: 0; border-radius: 16px; background: #17382C; color: #FFFFFF; font-weight: 700; display: flex; align-items: center; justify-content: center; font-size: 15px\">{{ h.n }}</span>\n<span style=\"display: flex; flex-direction: column; gap: 2px\">\n<sc-if value=\"{{ h.side }}\" hint-placeholder-val=\"{{ false }}\"><span style=\"font-size: 12px; font-weight: 700; letter-spacing: 0.08em; color: #5E5A8B\">{{ h.side }}</span></sc-if>\n<span style=\"font-weight: 600; color: #17382C\">{{ h.title }}</span>\n<span style=\"font-size: 15px\">{{ h.text }}</span>\n<sc-if value=\"{{ h.why }}\" hint-placeholder-val=\"{{ false }}\"><span style=\"font-size: 13px; font-weight: 600; color: #A86344\">{{ h.why }}</span></sc-if>\n</span>\n</div>\n</sc-for>\n</div>\n\n<sc-if value=\"{{ hasProduct }}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"margin: 8px 16px 0; border-radius: 14px; border: 1px solid #C9D6CC; overflow: hidden; display: flex; flex-direction: column\">\n<img src=\"{{ product.img }}\" alt=\"{{ product.alt }}\" loading=\"lazy\" style=\"width: 100%; aspect-ratio: 4 / 5; max-height: 460px; object-fit: cover; display: block; background: #EBE5E0\">\n<div style=\"padding: 16px; display: flex; flex-direction: column; gap: 10px\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #37644D\">UN HÁBITO QUE ACOMPAÑA A LOS DEMÁS</p>\n<p style=\"margin: 0; font-size: 15px\">{{ product.text }}</p>\n<a href=\"{{ product.href }}\" style=\"min-height: 52px; border-radius: 26px; background: #17382C; color: #FFFFFF; font-weight: 600; font-size: 16px; display: flex; align-items: center; justify-content: center; text-decoration: none\">{{ product.link }}</a>\n</div>\n</div>\n</sc-if>\n\n<div style=\"margin: 20px 16px 0; padding: 18px 16px; border-radius: 16px; background: #17382C; color: #F8F7DE; display: flex; flex-direction: column; gap: 10px\">\n<sc-if value=\"{{ showForm }}\" hint-placeholder-val=\"{{ true }}\">\n<p style=\"margin: 0; font-family: Lora, Georgia, serif; font-size: 21px\">¿Guardamos tu resultado?</p>\n<p style=\"margin: 0; font-size: 15px\">Así ves tu evolución en cualquier celular o compu, y te avisamos el {{ nextDate }} para que vuelvas a hacerlo y compares. Te mandamos un mail con un enlace para confirmar: no hace falta contraseña.</p>\n<label for=\"mail-c\" style=\"font-size: 14px\">Tu mail</label>\n<input id=\"mail-c\" type=\"email\" autocomplete=\"email\" placeholder=\"nombre@mail.com\" style=\"height: 48px; border-radius: 10px; border: none; padding: 0 12px; font-size: 16px; font-family: Montserrat, Arial, sans-serif\">\n<label style=\"display: flex; gap: 10px; align-items: flex-start; font-size: 14px; cursor: pointer\"><input type=\"checkbox\" name=\"bs-guardar\" checked=\"{{ cG }}\" onClick=\"{{ toggleG }}\" style=\"width: 22px; height: 22px; flex-shrink: 0; margin: 1px 0 0\"><span>{{ casG }} <a href=\"/politica-de-privacidad/\" style=\"color: #F8F7DE; font-weight: 600\">Ver política de privacidad</a>.</span></label>\n<label style=\"display: flex; gap: 10px; align-items: flex-start; font-size: 14px; cursor: pointer\"><input type=\"checkbox\" name=\"bs-novedades\" checked=\"{{ cN }}\" onClick=\"{{ toggleN }}\" style=\"width: 22px; height: 22px; flex-shrink: 0; margin: 1px 0 0\"><span>{{ casN }} (Opcional)</span></label>\n<sc-if value=\"{{ hasMsg }}\" hint-placeholder-val=\"{{ false }}\"><p role=\"alert\" style=\"margin: 0; font-size: 14px; font-weight: 600; color: #F2C7B3\">{{ msg }}</p></sc-if>\n<button type=\"button\" onClick=\"{{ guardar }}\" style=\"height: 52px; border-radius: 26px; border: none; background: #A86344; color: #FFFFFF; font-size: 17px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Guardar y avisarme</button>\n<sc-if value=\"{{ noEnlace }}\" hint-placeholder-val=\"{{ true }}\">\n<p style=\"margin: 6px 0 0; font-size: 14px\">¿Ya guardaste antes con tu mail? Escribilo y te mandamos un enlace para entrar.</p>\n<div style=\"display: flex; gap: 8px\">\n<input name=\"bs-entrar\" type=\"email\" autocomplete=\"email\" placeholder=\"nombre@mail.com\" aria-label=\"Tu mail para entrar\" style=\"flex: 1; min-width: 0; height: 44px; border-radius: 10px; border: none; padding: 0 12px; font-size: 16px; font-family: Montserrat, Arial, sans-serif\">\n<button type=\"button\" onClick=\"{{ pedirEnlace }}\" style=\"height: 44px; border-radius: 22px; border: 1.5px solid #F8F7DE; background: transparent; color: #F8F7DE; font-size: 14px; padding: 0 14px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Entrar</button>\n</div>\n</sc-if>\n<sc-if value=\"{{ enlacePedido }}\" hint-placeholder-val=\"{{ false }}\"><p style=\"margin: 0; font-size: 14px; font-weight: 600\">Si {{ enlacePedido }} tiene chequeos guardados, te llega un enlace en unos minutos. Revisá también la carpeta de spam.</p></sc-if>\n</sc-if>\n<sc-if value=\"{{ saving }}\" hint-placeholder-val=\"{{ false }}\"><p style=\"margin: 0; font-weight: 600\">Guardando…</p></sc-if>\n<sc-if value=\"{{ pendiente }}\" hint-placeholder-val=\"{{ false }}\">\n<p style=\"margin: 0; font-family: Lora, Georgia, serif; font-size: 21px\">Revisá tu mail</p>\n<p style=\"margin: 0; font-size: 15px\">Te mandamos un enlace a <b>{{ mailEnviado }}</b>. Tocalo para confirmar y tu resultado queda guardado. Vence en una hora; si no llega, revisá la carpeta de spam.</p>\n</sc-if>\n<sc-if value=\"{{ guardadoAuto }}\" hint-placeholder-val=\"{{ false }}\">\n<p style=\"margin: 0; font-family: Lora, Georgia, serif; font-size: 21px\">Guardado en tu historial</p>\n<p style=\"margin: 0; font-size: 15px\">Quedó guardado con {{ email }}. Te avisamos el {{ nextDate }} para que lo repitas.</p>\n<a href=\"/mis-chequeos/\" style=\"color: #F8F7DE; font-weight: 600\">Ver todos mis chequeos</a>\n</sc-if>\n<sc-if value=\"{{ saveError }}\" hint-placeholder-val=\"{{ false }}\">\n<p style=\"margin: 0; font-size: 15px\">No pudimos guardarlo ahora. Quedó en este celular o compu.</p>\n<button type=\"button\" onClick=\"{{ reintentar }}\" style=\"height: 48px; border-radius: 24px; border: none; background: #A86344; color: #FFFFFF; font-size: 16px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Probar de nuevo</button>\n</sc-if>\n</div>\n\n<div style=\"padding: 18px 16px 0; display: flex; flex-direction: column; gap: 10px\">\n<button type=\"button\" onClick=\"{{ onAgendar }}\" style=\"min-height: 48px; border-radius: 24px; border: 1.5px solid #17382C; background: #FFFFFF; color: #17382C; font-size: 15px; padding: 0 16px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Agendar el próximo chequeo ({{ nextDate }})</button>\n<button type=\"button\" onClick=\"{{ onPrint }}\" style=\"min-height: 48px; border-radius: 24px; border: 1.5px solid #17382C; background: #FFFFFF; color: #17382C; font-size: 15px; padding: 0 16px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Imprimir o guardar el resumen</button>\n<sc-if value=\"{{ consultaElegir }}\" hint-placeholder-val=\"{{ true }}\">\n<button type=\"button\" onClick=\"{{ pedirConsulta }}\" style=\"min-height: 48px; border-radius: 24px; border: 1.5px solid #17382C; background: #FFFFFF; color: #17382C; font-size: 15px; padding: 0 16px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Quiero hablar con un profesional</button>\n</sc-if>\n<sc-if value=\"{{ consultaEnviada }}\" hint-placeholder-val=\"{{ false }}\">\n<p style=\"margin: 0; padding: 12px 14px; border-radius: 12px; background: #F8F7DE; font-size: 15px\">Gracias, lo anotamos. Te recomendamos hablarlo con {{ espTexto }}: llevá este resumen impreso a la consulta.</p>\n</sc-if>\n</div>\n\n<div style=\"padding: 18px 16px 32px; display: flex; flex-direction: column; gap: 10px\">\n<p style=\"margin: 0; font-weight: 600; color: #17382C\">Volvé a hacerlo en 21 días y mirá tu evolución.</p>\n<button type=\"button\" onClick=\"{{ restart }}\" style=\"min-height: 48px; border-radius: 24px; border: 1.5px solid #17382C; background: #FFFFFF; color: #17382C; font-size: 15px; padding: 0 16px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Hacerlo de nuevo</button>\n<sc-if value=\"{{ hasBaja }}\" hint-placeholder-val=\"{{ false }}\"><a href=\"{{ baja }}\" style=\"font-size: 13px\">Dejar de recibir avisos o borrar mis datos</a></sc-if>\n<p style=\"margin: 0; font-size: 13px\">Este autochequeo es orientativo y no reemplaza la consulta con un profesional de la salud. </p>\n</div>\n</section>\n</sc-if>\n\n\n\n<footer style=\"padding: 4px 16px 32px; background: #17382C; color: #F8F7DE\">\n<div style=\"grid-column: 1 / -1; margin-top: 18px; padding-top: 18px; border-top: 1px solid #37644D; display: flex; flex-direction: column; gap: 12px; font-size: 13px; line-height: 1.5; color: #C9D6CC\">\n<div style=\"display: flex; flex-direction: column; gap: 8px\"><span style=\"font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: #F8F7DE\">MEDIOS DE PAGO</span><div style=\"display: flex; flex-wrap: wrap; gap: 6px\" aria-label=\"Medios de pago\"><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/b937c93e17.png\" alt=\"Mercado Pago\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/87b57bba3d.png\" alt=\"Visa\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/edc90be409.png\" alt=\"Mastercard\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/ca19bde2c0.png\" alt=\"American Express\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/80c0ff649b.png\" alt=\"Diners Club\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/af7006e633.png\" alt=\"Banelco\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/5828757099.png\" alt=\"Cabal\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/99f1091980.png\" alt=\"Link\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/b8960ea4d0.png\" alt=\"Naranja X\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/bc11b1d0be.png\" alt=\"Nativa\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/02419fec81.png\" alt=\"Cencosud\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/ecfe785188.png\" alt=\"Argencard\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/1aaf53f009.png\" alt=\"Cabal Débito\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/1279c76687.png\" alt=\"Provincia NET\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/a34223ab1a.png\" alt=\"Maestro\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/dc8fa6c066.png\" alt=\"Visa Débito\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/74dd55fb50.png\" alt=\"Pago Fácil\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/be977954be.png\" alt=\"Rapipago\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span></div><span style=\"font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: #F8F7DE\">ENVÍOS</span><div style=\"display: flex; flex-wrap: wrap; gap: 6px\" aria-label=\"Envíos\"><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 80px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/e890c634ca.png\" alt=\"Bluemail\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span></div></div>\n<div style=\"display: flex; flex-wrap: wrap; gap: 10px 18px; align-items: center\">\n<a href=\"/contacto/?order_cancellation_without_id=true\" style=\"display: inline-flex; align-items: center; min-height: 44px; padding: 0 16px; border-radius: 22px; border: 1.5px solid #F8F7DE; color: #F8F7DE; font-weight: 600; font-size: 14px; text-decoration: none\">Botón de arrepentimiento</a>\n<a href=\"/terminos-y-condiciones/\" style=\"color: #F8F7DE\">Términos y condiciones</a>\n<a href=\"/politica-de-privacidad/\" style=\"color: #F8F7DE\">Política de privacidad</a>\n<a href=\"/politica-de-devolucion/\" style=\"color: #F8F7DE\">Cambios y devoluciones</a>\n<a href=\"/nuestra-filosofia/\" style=\"color: #F8F7DE\">Quiénes somos</a>\n\n</div>\n<div style=\"display: flex; gap: 14px; align-items: flex-start\">\n<a href=\"http://qr.afip.gob.ar/?qr=2ixuvOLV6cM0JWPS6Zj6Yw,,\" target=\"_F960AFIPInfo\" rel=\"noopener\" style=\"flex-shrink: 0; display: block; width: 64px; background: #FFFFFF; border-radius: 6px; overflow: hidden\"><img src=\"https://www.afip.gob.ar/images/f960/DATAWEB.jpg\" alt=\"Data Fiscal\" border=\"0\" style=\"width: 64px; height: auto; display: block\"></a>\n<p style=\"margin: 0\">BRIOSOMA S.R.L. · CUIT 30-71906101-6 · IVA Responsable Inscripto · Nicaragua 4817, Ciudad Autónoma de Buenos Aires · <a href=\"mailto:info@briosoma.com.ar\" style=\"color: #F8F7DE\">info@briosoma.com.ar</a> · Tel. y WhatsApp <a href=\"https://wa.me/5491121686310\" style=\"color: #F8F7DE\">11 2168-6310</a></p>\n</div>\n<p style=\"margin: 0\">Defensa de las y los consumidores: para reclamos ingresá <a href=\"https://www.argentina.gob.ar/produccion/defensadelconsumidor/formulario\" style=\"color: #F8F7DE\">aquí</a>. En la Ciudad de Buenos Aires, línea gratuita 147.</p>\n<p style=\"margin: 0\">© 2026 BríoSoma. Precios en pesos argentinos con IVA incluido.</p>\n</div>\n</footer>\n</div>", logic: function (DCLogic, BS) {
// BríoSoma · Motor de autochequeos (lo usan el servidor y la web, el mismo código).
// Recibe la definición de un chequeo (definiciones/*.json) y las 8 respuestas (0 = mejor, 4 = más difícil).

const BS_MOTOR = (() => {
  const DIAS = 21;
  const iso = (d) => new Date(d).toISOString().slice(0, 10);
  const sumarDias = (f, n) => { const d = new Date(f + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return iso(d); };
  const dias = (a, b) => Math.round((new Date(b + "T12:00:00Z") - new Date(a + "T12:00:00Z")) / 86400000);
  const pct = (pts, max) => Math.round(((max - pts) / max) * 100);

  function validarRespuestas(def, r) {
    if (!Array.isArray(r) || r.length !== def.preguntas.length) return null;
    const out = r.map((x) => Number(x));
    return out.every((x) => Number.isInteger(x) && x >= 0 && x <= 4) ? out : null;
  }

  // Resultado completo de un chequeo
  function evaluar(def, respuestas) {
    const a = validarRespuestas(def, respuestas);
    if (!a) return null;
    const max = a.length * 4;
    const puntos = a.reduce((s, v) => s + v, 0);
    const indice = pct(puntos, max);
    const nb = def.bandas.findIndex((b) => puntos <= b.max);
    const banda = def.bandas[nb < 0 ? def.bandas.length - 1 : nb];
    const resultado = (nb < 0 ? def.bandas.length - 1 : nb) + 1; // 1 = mejor ... 4 = peor
    const out = { indice, puntos, resultado, titulo: banda.titulo || "", texto: banda.texto || "",
      profesional: !!banda.profesional, dia: null, noche: null, lado_bajo: null, producto: null, productoTexto: "" };

    // Lados día / noche (chequeo de ritmo)
    const lados = def.preguntas.some((q) => q.lado);
    if (lados) {
      const sum = (l) => a.reduce((s, v, i) => s + (def.preguntas[i].lado === l ? v : 0), 0);
      const nDia = def.preguntas.filter((q) => q.lado === "dia").length * 4;
      const nNoche = def.preguntas.filter((q) => q.lado === "noche").length * 4;
      const pd = sum("dia"), pn = sum("noche");
      out.dia = pct(pd, nDia); out.noche = pct(pn, nNoche);
      if (def.profesionalDesde != null) out.profesional = puntos >= def.profesionalDesde;
      const p = def.producto || {};
      let tipo = "equilibrio";
      if (puntos > (p.sinProductoHasta ?? 8)) {
        if (pd - pn >= (p.diferencia ?? 4)) tipo = "dia";
        else if (pn - pd >= (p.diferencia ?? 4)) tipo = "noche";
        else tipo = "ambos";
      }
      const t = (def.tipos || {})[tipo] || {};
      out.titulo = t.titulo || out.titulo; out.texto = t.texto || out.texto;
      if (tipo !== "equilibrio") {
        out.lado_bajo = tipo;
        out.producto = tipo === "dia" ? "FOCUS" : tipo === "noche" ? "NOCTIS" : "PROTOCOLO";
        out.productoTexto = t.productoTexto || "";
        if (out.profesional && def.productoProfesional) {
          const nombre = out.producto === "PROTOCOLO" ? "el Protocolo Circadiano" : out.producto;
          out.productoTexto = def.productoProfesional.replace("{producto}", nombre);
        }
      }
    } else if (def.producto && def.producto.tipo === "fijo" && resultado >= 2) {
      // Producto desde el segundo resultado (regla de Diego)
      out.producto = def.producto.valor;
      out.lado_bajo = def.producto.lado || null;
      out.productoTexto = banda.productoTexto || "";
    }

    // Hábitos ordenados según la respuesta más difícil de sus preguntas
    const cuantos = banda.habitos || 5;
    out.habitos = def.habitos
      .map((h, k) => ({ k, h, rel: Math.max(...h.rel.map((i) => a[i] || 0)) }))
      .sort((x, y) => y.rel - x.rel || x.k - y.k)
      .slice(0, cuantos)
      .map((x, i) => ({ n: i + 1, titulo: x.h.titulo, texto: x.h.texto, lado: x.h.lado || null, porque: x.rel >= 3 ? x.h.porque : "" }));
    return out;
  }

  // Período de 21 días: si el último resultado empezó hace menos de 21 días, se reemplaza y conserva el inicio.
  function periodo(ultimoInicio, hoy) {
    if (ultimoInicio && dias(ultimoInicio, hoy) < DIAS) return ultimoInicio;
    return hoy;
  }

  // Índice de Autonomía: promedio del último índice de cada pilar completado
  function autonomia(ultimosPorChequeo, defs) {
    const porPilar = {};
    for (const [id, r] of Object.entries(ultimosPorChequeo)) {
      const def = defs[id]; if (!def || !r) continue;
      const p = def.pilar || id;
      if (!porPilar[p] || r.fecha > porPilar[p].fecha) porPilar[p] = r;
    }
    const v = Object.values(porPilar).map((r) => r.indice);
    return v.length ? { indice: Math.round(v.reduce((s, x) => s + x, 0) / v.length), pilares: v.length } : { indice: null, pilares: 0 };
  }

  // Chequeos nuevos abiertos: uno por cada vuelta de 21 días con actividad, desde el primer resultado
  function desbloqueados(fechas, hoy, indice) {
    const base = (indice && indice.siempre_abiertos) || [];
    const orden = (indice && indice.orden_desbloqueo) || [];
    if (!fechas.length) return base.slice();
    const primero = fechas.slice().sort()[0];
    const actual = Math.floor(dias(primero, hoy) / DIAS);
    const vueltas = new Set(fechas.map((f) => Math.floor(dias(primero, f) / DIAS)).filter((n) => n < actual));
    return base.concat(orden.slice(0, Math.min(orden.length, vueltas.size)));
  }

  // Respuestas ya dadas (en otro chequeo) en los últimos 21 días, por clave de pregunta
  function premarcar(def, recientes, hoy) {
    const m = {};
    for (const r of recientes) {
      if (dias(r.fecha, hoy) >= DIAS || !r.claves) continue;
      for (const [k, v] of Object.entries(r.claves)) if (!(k in m) || r.fecha > m[k].fecha) m[k] = { v, fecha: r.fecha };
    }
    return def.preguntas.map((q) => (q.clave in m ? m[q.clave].v : null));
  }

  return { DIAS, iso, sumarDias, dias, evaluar, periodo, autonomia, desbloqueados, premarcar, validarRespuestas };
})();
/* BríoSoma · lógica común de los autochequeos (v2). La usan las 8 páginas; cada una fija this.QUIZ.
   Definiciones: vienen del servidor (/chequeo/definiciones) y la página trae una copia por si no responde.
   Historial local: localStorage bs_chequeos_v1 {quiz: [{d, p, a, i, r, day?, night?, k}]}; sesión: bs_chequeos_sesion. */
class Component extends DCLogic {
  init() {
    this.QUIZ = "estres";
    this.MOTOR = BS_MOTOR;
    this.DEFS = {"alimentacion": {"id": "alimentacion", "titulo": "Autochequeo de alimentación", "ruta": "/chequeo-alimentacion/"}, "descanso": {"id": "descanso", "titulo": "Autochequeo de descanso", "ruta": "/chequeo-descanso/"}, "energia": {"id": "energia", "titulo": "Autochequeo de energía mental", "ruta": "/chequeo-energia/"}, "movimiento": {"id": "movimiento", "titulo": "Autochequeo de movimiento", "ruta": "/chequeo-movimiento/"}, "ritmo": {"id": "ritmo", "titulo": "Autochequeo de ritmo", "ruta": "/chequeo-ritmo/"}, "sustancias": {"id": "sustancias", "titulo": "Autochequeo de alcohol y tabaco", "ruta": "/chequeo-alcohol-tabaco/"}, "vinculos": {"id": "vinculos", "titulo": "Autochequeo de vínculos", "ruta": "/chequeo-vinculos/"}, "estres": {"id": "estres", "version": 1, "pilar": "estres", "titulo": "Autochequeo de estrés", "ruta": "/chequeo-estres/", "pregunta": "¿Cómo bajás un cambio?", "bajada": "Pensá en las últimas 3 semanas. Te preguntamos por tus hábitos, no por cómo te sentís: no es un test psicológico.", "preguntas": [{"clave": "tiempo_propio", "texto": "¿Tenés un rato del día solo para vos, sin obligaciones?", "opciones": ["Todos los días", "Casi todos los días", "Algunos días", "Rara vez", "Nunca"]}, {"clave": "bajar_cambio", "texto": "¿Hacés algo para bajar un cambio (respirar, caminar, meditar, rezar, un hobby)?", "opciones": ["Todos los días", "Varias veces por semana", "Una vez por semana", "Rara vez", "Nunca"]}, {"clave": "mensajes_trabajo", "texto": "¿Mirás mensajes de trabajo fuera de horario?", "opciones": ["Nunca", "Rara vez", "Algunos días", "Casi todos los días", "Todo el tiempo"]}, {"clave": "manejo_estres", "texto": "¿La mayoría de los días sentís que podés manejar lo que te estresa?", "opciones": ["Siempre", "Casi siempre", "A veces", "Pocas veces", "Casi nunca"]}, {"clave": "pendientes", "texto": "¿Cómo manejás tus pendientes?", "opciones": ["Los anoto y los ordeno", "Casi siempre los ordeno", "A veces se me acumulan", "Se me acumulan seguido", "Me desbordan"]}, {"clave": "naturaleza", "texto": "¿Cuánto tiempo por semana pasás al aire libre o en contacto con la naturaleza?", "opciones": ["2 horas o más", "Entre 1 y 2 horas", "Menos de una hora", "Rara vez", "Nunca"]}, {"clave": "decir_no", "texto": "¿Podés decir que no cuando algo no te entra en la agenda?", "opciones": ["Siempre", "Casi siempre", "A veces", "Me cuesta", "Nunca"]}, {"clave": "corte_dia", "texto": "¿Cómo cortás al terminar el día?", "opciones": ["Tengo un corte claro", "Casi siempre corto", "A veces sigo pensando", "Me cuesta cortar", "Sigo enganchado hasta dormir"]}], "bandas": [{"titulo": "Calma sostenida", "texto": "Tenés hábitos que te ayudan a bajar un cambio. Estos te ayudan a sostenerlos.", "habitos": 3, "max": 8}, {"titulo": "Tensión a ratos", "texto": "Sabés cortar, pero no todos los días. Con unos pocos cambios se nota la diferencia.", "habitos": 5, "max": 16}, {"titulo": "Tensión acumulada", "texto": "Tu día tiene pocos momentos para bajar un cambio. Te proponemos sumar estos hábitos de a uno, en 3 semanas.", "habitos": 5, "max": 24}, {"titulo": "Sin pausa", "texto": "Tus respuestas muestran un día casi sin pausas. Si sentís que la tensión te desborda, hablalo con un profesional de la salud. Mientras tanto, estos hábitos son un buen comienzo.", "habitos": 5, "profesional": true, "max": 32}], "producto": null, "habitos": [{"titulo": "Quince minutos solo para vos", "texto": "Agendalos como una reunión: leer, tomar un mate tranquilo, no hacer nada.", "rel": [0], "porque": "Por tu respuesta sobre el tiempo propio"}, {"titulo": "Respiración 4-6", "texto": "Inhalá en 4 tiempos y exhalá en 6, durante dos minutos. Dos veces por día.", "rel": [1], "porque": "Por cómo bajás un cambio"}, {"titulo": "Un horario de corte para el trabajo", "texto": "Después de esa hora, las notificaciones de trabajo en silencio.", "rel": [2, 7], "porque": "Por cómo cortás al terminar el día"}, {"titulo": "Separar lo que depende de vos", "texto": "Escribí qué te preocupa y marcá qué parte depende de vos. Empezá por esa.", "rel": [3], "porque": "Por cómo manejás lo que te estresa"}, {"titulo": "Lista de pendientes en papel", "texto": "A la noche, anotá los tres pendientes de mañana y dejá el resto para después.", "rel": [4], "porque": "Por tu respuesta sobre los pendientes"}, {"titulo": "Veinte minutos al aire libre", "texto": "Una plaza, un parque o una vereda con árboles.", "rel": [5], "porque": "Por tu tiempo al aire libre"}, {"titulo": "Un \"no\" por semana", "texto": "Elegí un pedido que no te entra y decilo con amabilidad.", "rel": [6], "porque": "Por tu respuesta sobre decir que no"}], "especialidad": "salud_mental", "aviso": "Este autochequeo es orientativo y no reemplaza la consulta con un profesional de la salud.", "desbloqueo": 3}};
    this.INDICE = {"version": 1, "orden_desbloqueo": ["movimiento", "alimentacion", "estres", "vinculos", "sustancias"], "siempre_abiertos": ["descanso", "energia", "ritmo"], "dias_periodo": 21};
    this.CASILLAS = {"guardar": "Acepto que BríoSoma guarde mis respuestas y resultados junto a mi mail para mostrarme mi evolución y avisarme cuándo repetir el chequeo, y recibir por mail un hábito por semana, el mail de cada chequeo con un producto relacionado y novedades de BríoSoma. Puedo darme de baja de los mails en cualquier momento. Los datos se guardan en servidores de Cloudflare, que pueden estar fuera de la Argentina, y puedo pedir que los borren cuando quiera. Mi mail también le llega cifrado a Meta, para medir la publicidad de BríoSoma. Ver política de privacidad.", "novedades": "Quiero una experiencia personalizada. Acepto que BríoSoma use mis resultados y mis respuestas de los chequeos para elegir qué consejos y contenidos darme en la web y en los mails. Aparte del producto relacionado que muestra cada chequeo, BríoSoma no los usa para ofertas ni para elegir anuncios. Sé que son datos sobre mi salud y mis hábitos. Puedo desmarcar esta casilla cuando quiera desde Mis chequeos."};
    this.CASILLAS_VERSION = "v2";
    this.PRODUCTOS = {};
  }

  /* ---------- utilidades ---------- */
  bsSrv() { return 'https://briosoma-chequeos.ceo-aa3.workers.dev'; }
  bsIso(d) { const x = new Date(d); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); }
  bsHoy() { return this.bsIso(new Date()); }
  bsFmt(iso) { const p = String(iso).split('-').map(Number); return p[2] + '/' + p[1]; }
  bsLoadAll() { try { const o = JSON.parse(localStorage.getItem('bs_chequeos_v1') || '{}'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } }
  bsSaveAll(o) { try { localStorage.setItem('bs_chequeos_v1', JSON.stringify(o)); } catch (e) {} }
  bsSesion() { try { return localStorage.getItem('bs_chequeos_sesion') || ''; } catch (e) { return ''; } }
  bsTrack(ev, p) { try { if (window.BS && BS.track) BS.track(ev, Object.assign({ origen: this.QUIZ }, p || {})); } catch (e) {} }
  bsDef(id) { return (this.state.defs || this.DEFS)[id || this.QUIZ]; }
  bsFetch(path, body) {
    const h = { 'content-type': 'application/json' };
    const s = this.bsSesion(); if (s) h.authorization = 'Bearer ' + s;
    return fetch(this.bsSrv() + path, body ? { method: 'POST', headers: h, body: JSON.stringify(body) } : { headers: h })
      .then((r) => r.json().then((j) => ({ status: r.status, j })));
  }

  /* Une el historial del servidor con el del navegador (un resultado por período, gana el más nuevo) */
  bsMerge(srv) {
    const all = this.bsLoadAll();
    Object.keys(srv || {}).forEach((q) => {
      const m = new Map();
      [...(Array.isArray(all[q]) ? all[q] : []), ...(srv[q] || [])].forEach((e) => { const p = e.p || e.d; const o = m.get(p); if (!o || e.d >= o.d) m.set(p, Object.assign({}, o || {}, e)); });
      all[q] = [...m.values()].sort((x, y) => String(x.p || x.d).localeCompare(String(y.p || y.d))).slice(-12);
    });
    this.bsSaveAll(all);
    return all;
  }
  bsClaves(id, a) { const d = this.bsDef(id); const k = {}; if (d) d.preguntas.forEach((q, i) => { k[q.clave] = a[i]; }); return k; }

  /* Guarda el resultado de hoy en el navegador (reemplaza el del período abierto) */
  bsRecord(a) {
    const M = this.MOTOR, def = this.bsDef(), all = this.bsLoadAll();
    const h = Array.isArray(all[this.QUIZ]) ? all[this.QUIZ] : [];
    const t = this.bsHoy(), ev = M.evaluar(def, a);
    const last = h[h.length - 1];
    const p = M.periodo(last && (last.p || last.d), t);
    const e = { d: t, p, a: a.slice(), i: ev.indice, r: ev.resultado, k: this.bsClaves(this.QUIZ, a) };
    if (ev.dia != null) { e.day = ev.dia; e.night = ev.noche; }
    if (last && (last.p || last.d) === p) h[h.length - 1] = e; else h.push(e);
    all[this.QUIZ] = h.slice(-12);
    this.bsSaveAll(all);
    return all;
  }

  /* ---------- servidor ---------- */
  bsCargar() {
    // definiciones nuevas (si cambió una versión)
    fetch(this.bsSrv() + '/chequeo/definiciones').then((r) => r.json()).then((j) => {
      if (!j || !Array.isArray(j.chequeos)) return;
      const defs = {}; j.chequeos.forEach((d) => { defs[d.id] = d; });
      if (defs[this.QUIZ]) this.setState({ defs, indice: j.indice || this.INDICE, casillas: (j.casillas_por_version && j.casillas_por_version[this.CASILLAS_VERSION]) || this.CASILLAS, casillasVersion: this.CASILLAS_VERSION });
      /* La página siempre muestra y manda su propia versión de los textos; del servidor solo toma esa misma versión */
    }).catch(() => {});
    // enlace del mail (?ingreso=...): entra sin contraseña
    let tk = '';
    try { tk = new URLSearchParams(location.search).get('ingreso') || ''; } catch (e) {}
    if (/^[a-f0-9]{48}$/.test(tk)) {
      try { history.replaceState(null, '', location.pathname); } catch (e) {}
      this.bsFetch('/chequeo/ingresar', { token: tk }).then(({ j }) => {
        if (j && j.ok && j.sesion) {
          try { localStorage.setItem('bs_chequeos_sesion', j.sesion); } catch (e) {}
          this.bsMerge(j.historial);
          this.setState({ all: this.bsLoadAll(), email: j.email, cons: j.consentimientos, baja: j.baja, srv: j, aviso: 'Listo, entraste. Tus chequeos quedan guardados en ' + j.email + '.' });
          /* Sin Lead: quien entra con el enlace ya mandó su Lead (con el mail) al guardar */
        } else this.setState({ aviso: 'Ese enlace ya se usó o venció. Pedí uno nuevo abajo, con tu mail.' });
      }).catch(() => {});
    } else if (this.bsSesion()) {
      this.bsFetch('/chequeo/historial').then(({ status, j }) => {
        if (status === 401) { try { localStorage.removeItem('bs_chequeos_sesion'); } catch (e) {} this.setState({ email: '' }); return; }
        if (j && j.ok) { this.bsMerge(j.historial); this.setState({ all: this.bsLoadAll(), email: j.email, cons: j.consentimientos, baja: j.baja, srv: j }); }
      }).catch(() => {});
    }
  }
  /* Guardado: con sesión es automático; sin sesión pide mail + casilla obligatoria */
  bsGuardar(auto) {
    const a = this.state.answers;
    if (this.bsSesion()) {
      this.setState({ save: 'guardando' });
      this.bsFetch('/chequeo/guardar', { quiz: this.QUIZ, respuestas: a, fecha: this.bsHoy() }).then(({ status, j }) => {
        if (j && j.ok) { this.bsMerge(j.historial); this.setState({ save: 'guardado', all: this.bsLoadAll(), srv: j }); }
        else if (status === 401) { try { localStorage.removeItem('bs_chequeos_sesion'); } catch (e) {} this.setState({ save: '', email: '' }); }
        else this.setState({ save: 'error' });
      }).catch(() => this.setState({ save: 'error' }));
      return;
    }
    if (auto) return;
    if (!this.state.cG) { this.setState({ msg: 'Para guardarlo, marcá la primera casilla.' }); return; }
    const inp = document.querySelector('#bs-root input[type=email]') || document.querySelector('input[type=email]');
    const email = inp ? String(inp.value || '').trim() : '';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { this.setState({ msg: 'Revisá tu mail.' }); if (inp) inp.focus(); return; }
    // primera vez: también viajan los resultados que estaban solo en este navegador
    const all = this.bsLoadAll(), historial = [];
    Object.keys(all).forEach((q) => (all[q] || []).forEach((e) => { if (Array.isArray(e.a) && e.a.length === 8 && !(q === this.QUIZ && e.d === this.bsHoy())) historial.push({ quiz: q, respuestas: e.a, fecha: e.d }); }));
    this.setState({ save: 'guardando', msg: '' });
    this.bsFetch('/chequeo/guardar', { quiz: this.QUIZ, respuestas: a, fecha: this.bsHoy(), email, historial: historial.slice(-60),
      consent: { guardar: true, novedades: !!this.state.cN, version: this.state.casillasVersion || this.CASILLAS_VERSION || 'v1' } }).then(({ j }) => {
      if (j && j.ok) { this.setState({ save: 'pendiente', mailEnviado: email }); this.bsTrack('generate_lead', { metodo: 'mail' }); }
      else this.setState({ save: 'error', msg: j && j.error === 'email' ? 'Revisá tu mail.' : 'No pudimos guardarlo. Probá de nuevo en un rato.' });
    }).catch(() => this.setState({ save: 'error', msg: 'No pudimos guardarlo. Probá de nuevo en un rato.' }));
  }
  bsPedirEnlace() {
    const inp = document.querySelector('#bs-root input[name=bs-entrar]');
    const email = inp ? String(inp.value || '').trim() : '';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { if (inp) inp.focus(); return; }
    this.bsFetch('/chequeo/enlace', { email, quiz: this.QUIZ }).catch(() => {});
    this.setState({ enlacePedido: email });
  }
  bsConsulta(esp) {
    this.bsFetch('/chequeo/consulta', { especialidad: esp, quiz: this.QUIZ }).catch(() => {});
    this.bsTrack('consulta_profesional', { especialidad: esp });
    this.setState({ consulta: 'enviada' });
  }

  /* ---------- botones del resultado ---------- */
  bsAgendar() {
    const def = this.bsDef(), all = this.state.all || {}, h = all[this.QUIZ] || [];
    const last = h[h.length - 1]; const start = (last && (last.p || last.d)) || this.bsHoy();
    const d = this.MOTOR.sumarDias(start, 21).replace(/-/g, '');
    const url = 'https://briosoma.com.ar' + def.ruta;
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//BrioSoma//Chequeos//ES', 'BEGIN:VEVENT',
      'UID:' + this.QUIZ + '-' + d + '@briosoma.com.ar', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z',
      'DTSTART;VALUE=DATE:' + d, 'SUMMARY:' + def.titulo + ' (BríoSoma)', 'DESCRIPTION:Repetí tu chequeo y mirá tu evolución: ' + url, 'URL:' + url,
      'BEGIN:VALARM', 'TRIGGER:PT9H', 'ACTION:DISPLAY', 'DESCRIPTION:' + def.titulo, 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    try {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
      a.download = 'proximo-chequeo-briosoma.ics'; document.body.appendChild(a); a.click(); a.remove();
    } catch (e) {}
    this.bsTrack('agendar_chequeo');
  }
  bsImprimir(v) {
    const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const def = this.bsDef();
    const hab = (v.habits || []).map((h) => '<li><b>' + esc(h.title) + '</b>: ' + esc(h.text) + '</li>').join('');
    const evo = (v.evoBars || []).map((e) => esc(e.date) + ': ' + e.i).join(' · ');
    const html = '<!doctype html><html lang="es"><head><meta charset="utf-8"><title>' + esc(def.titulo) + '</title><style>body{font:15px/1.55 Arial,sans-serif;color:#222;max-width:640px;margin:32px auto;padding:0 20px}h1{font:600 24px Georgia,serif}h2{font:600 18px Georgia,serif;margin-top:24px}small{color:#666}</style></head><body>'
      + '<p><b>BríoSoma</b> · ' + esc(this.bsFmt(this.bsHoy())) + '</p><h1>' + esc(def.titulo) + '</h1>'
      + '<p>Índice: <b>' + v.index + ' de 100</b> · ' + esc(v.result.titulo) + '</p><p>' + esc(v.result.texto) + '</p>'
      + (v.sides ? '<p>Tu día: ' + v.dayIndex + ' de 100 · Tu noche: ' + v.nightIndex + ' de 100</p>' : '')
      + (evo ? '<h2>Tu evolución</h2><p>' + evo + '</p>' : '')
      + '<h2>' + esc(v.habitsTitle) + '</h2><ol>' + hab + '</ol>'
      + '<p>Próximo chequeo para comparar: desde el ' + esc(v.nextDate) + '.</p>'
      + '<p><small>' + esc(def.aviso) + '</small></p><script>onload=function(){print()}<\/script></body></html>';
    const w = window.open('', '_blank');
    if (w) { w.document.write(html); w.document.close(); }
    this.bsTrack('imprimir_chequeo');
  }

  /* ---------- ciclo de vida ---------- */
  constructor(props) {
    super(props);
    this.init();
    const all = this.bsLoadAll();
    this.state = { step: -1, answers: [], all, save: '', cG: false, cN: false, msg: '', email: '', consulta: '', aviso: '', defs: null };
    this.bsCargar();
  }
  componentDidMount() {
    this.startVideos = () => {
      document.querySelectorAll('video').forEach((v) => {
        if (v.dataset.ready) return;
        v.dataset.ready = '1';
        v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true;
        v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
        const go = () => { const p = v.play(); if (p && p.catch) p.catch(() => {}); };
        if ('IntersectionObserver' in window) {
          new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) go(); else v.pause(); }), { threshold: 0.2 }).observe(v);
        }
        go();
      });
    };
    this.startVideos();
    this.videoTimer = setInterval(this.startVideos, 1000);
  }
  componentWillUnmount() { clearInterval(this.videoTimer); }

  renderVals() {
    const M = this.MOTOR, def = this.bsDef(), Q = def.preguntas, N = Q.length;
    const { step, answers } = this.state;
    const all = this.state.all || {}, h = Array.isArray(all[this.QUIZ]) ? all[this.QUIZ] : [];
    const t = this.bsHoy(), res = step >= N;
    const logged = !!(this.bsSesion() && this.state.email);

    // Respuestas ya dadas en otro chequeo en los últimos 21 días
    const recientes = [];
    Object.keys(all).forEach((q) => (all[q] || []).forEach((e) => { if (q !== this.QUIZ && e.k) recientes.push({ fecha: e.d, claves: e.k }); }));
    const pre = M.premarcar(def, recientes, t);
    // respuestas dadas en otro celular o compu: las trae el servidor
    const sp = this.state.srv && this.state.srv.premarcadas && this.state.srv.premarcadas[this.QUIZ];
    if (Array.isArray(sp)) sp.forEach((x, i) => { if (pre[i] == null && x != null) pre[i] = x; });

    // Chequeos abiertos (los nuevos se abren de a uno por vuelta de 21 días)
    const fechas = []; Object.keys(all).forEach((q) => (all[q] || []).forEach((e) => fechas.push(e.d)));
    const abiertos = M.desbloqueados(fechas, t, this.state.indice || this.INDICE);
    const bloqueado = !abiertos.includes(this.QUIZ);

    const ev = res ? M.evaluar(def, answers) : null;
    const lp = h[h.length - 1];
    const cur = res ? lp : null, prev = res && h.length > 1 ? h[h.length - 2] : null;
    const v = {
      def, isIntro: step === -1 && !bloqueado, isLocked: step === -1 && bloqueado, isQuestion: step >= 0 && step < N, isResult: res,
      aviso: this.state.aviso, hasAviso: !!this.state.aviso, logged, email: this.state.email,
      hasHist: !!lp && !res, backText: '', backSub: '', hasPrev: !!prev, evoText: '', evoSides: '', evoBars: [], evoAria: '', changes: [], hasChanges: false,
    };
    if (lp) {
      const start = lp.p || lp.d, next = M.sumarDias(start, 21);
      v.backText = 'Tu último chequeo fue el ' + this.bsFmt(lp.d) + ', con un índice de ' + lp.i + '.';
      v.backSub = M.dias(start, t) < 21 ? 'Tu próximo chequeo para comparar es desde el ' + this.bsFmt(next) + '. Si lo hacés hoy, reemplaza el de este período.'
        : 'Ya pasaron ' + M.dias(lp.d, t) + ' días: es un buen momento para ver cómo cambió.';
    }
    v.nextDate = this.bsFmt(M.sumarDias(res && cur ? (cur.p || cur.d) : t, 21));
    // Cuándo se abre (para un chequeo todavía cerrado)
    if (bloqueado) {
      const orden = (this.state.indice || this.INDICE).orden_desbloqueo, pos = orden.indexOf(this.QUIZ);
      const primero = fechas.slice().sort()[0];
      v.lockText = primero ? 'Se abre en tu ' + (pos + 2) + 'ª vuelta de chequeos, desde el ' + this.bsFmt(M.sumarDias(primero, 21 * (pos + 1))) + ', si para entonces hiciste uno en cada vuelta.'
        : 'Se abre después de tu primer chequeo, en tu próxima vuelta de 21 días.';
      v.abiertosLinks = abiertos.map((id) => ({ titulo: (this.bsDef(id) || {}).titulo || id, href: (this.bsDef(id) || {}).ruta || '/' }));
    }
    if (prev) {
      const dlt = cur.i - prev.i;
      v.evoText = dlt > 0 ? 'Tu índice subió ' + dlt + ' puntos desde el ' + this.bsFmt(prev.d) + '.'
        : dlt < 0 ? 'Tu índice bajó ' + (-dlt) + ' puntos desde el ' + this.bsFmt(prev.d) + '. Revisá qué cambió y volvé a los hábitos de abajo.'
        : 'Tu índice se mantiene igual que el ' + this.bsFmt(prev.d) + '.';
      if (prev.day != null && cur.day != null) {
        const sg = (n) => (n > 0 ? '+' : '') + n;
        v.evoSides = 'Tu día: ' + prev.day + ' → ' + cur.day + ' (' + sg(cur.day - prev.day) + '). Tu noche: ' + prev.night + ' → ' + cur.night + ' (' + sg(cur.night - prev.night) + ').';
      }
      const shown = h.slice(-6);
      v.evoBars = shown.map((e, k) => ({ i: e.i, date: this.bsFmt(e.d),
        style: 'width: 100%; max-width: 44px; border-radius: 8px 8px 0 0; height: ' + Math.max(4, Math.round(e.i * 1.2)) + 'px; background: ' + (k === shown.length - 1 ? '#A86344' : '#37644D') + ';' }));
      v.evoAria = 'Índice en cada chequeo: ' + shown.map((e) => this.bsFmt(e.d) + ' ' + e.i).join(', ');
      v.changes = Q.map((q, k) => ({ q: q.texto, o: q.opciones, a: prev.a[k], b: cur.a[k] }))
        .filter((c) => c.a != null && c.b != null && c.a !== c.b).sort((x, y) => (x.b - x.a) - (y.b - y.a)).slice(0, 4)
        .map((c) => ({ q: c.q, from: c.o[c.a], to: c.o[c.b] }));
      v.hasChanges = v.changes.length > 0;
    }

    // Pregunta actual (con la respuesta ya marcada si la diste hace poco en otro chequeo)
    const sel = step >= 0 && step < N ? (answers[step] != null ? answers[step] : pre[step]) : null;
    v.preMarked = step >= 0 && step < N && answers[step] == null && pre[step] != null;
    v.q = step >= 0 && step < N ? Q[step] : Q[0];
    v.qNum = step + 1; v.qTotal = N;
    v.barStyle = 'height: 8px; border-radius: 4px; background: #A86344; width: ' + Math.round(((step + 1) / N) * 100) + '%;';
    const avanzar = (val) => {
      const next = answers.slice(); next[step] = val;
      if (step + 1 >= N) {
        const allN = this.bsRecord(next);
        this.setState({ answers: next, step: step + 1, all: allN, save: '' });
        setTimeout(() => { try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { window.scrollTo(0, 0); } }, 60);
        if (this.bsSesion()) setTimeout(() => this.bsGuardar(true), 0); // guardado automático
      } else this.setState({ answers: next, step: step + 1 });
    };
    v.options = step >= 0 && step < N ? v.q.opciones.map((label, val) => ({ label, pick: () => avanzar(val),
      style: 'min-height: 60px; width: 100%; text-align: left; padding: 14px 18px; border-radius: 14px; cursor: pointer; font-size: 17px; font-weight: 500; font-family: Montserrat, Arial, sans-serif; color: #17382C; '
        + (sel === val ? 'background: #E4ECE6; border: 2.5px solid #17382C;' : 'background: #FFFFFF; border: 1.5px solid #C9D6CC;') })) : [];
    v.keep = () => avanzar(pre[step]);
    v.back = () => this.setState({ step: step - 1 });
    v.start = () => this.setState({ step: 0, answers: [], save: '', msg: '', consulta: '' });
    v.restart = () => this.setState({ step: -1, answers: [], save: '', msg: '', consulta: '' });
    v.startLabel = h.length ? 'Hacer el chequeo de hoy' : 'Empezar';

    // Resultado
    if (ev) {
      v.index = ev.indice; v.result = ev; v.pro = ev.profesional;
      v.ringStyle = 'background: conic-gradient(#A86344 0% ' + ev.indice + '%, #37644D ' + ev.indice + '% 100%);';
      v.sides = ev.dia != null; v.dayIndex = ev.dia; v.nightIndex = ev.noche;
      v.dayBar = 'height: 10px; border-radius: 5px; background: #F8F7DE; width: ' + (ev.dia || 0) + '%;';
      v.nightBar = 'height: 10px; border-radius: 5px; background: #F8F7DE; width: ' + (ev.noche || 0) + '%;';
      const esc = def.escala || ['4', '3', '2', '1'];
      v.scale = esc.map((label, i) => ({ label, style: 'text-align: center; font-size: 11px; font-weight: 600; padding: 6px 2px; border-radius: 8px; '
        + (4 - ev.resultado === i ? 'background: #F8F7DE; color: #17382C;' : 'background: #37644D; color: #C9D6CC;') }));
      v.hasScale = !!def.escala;
      v.habits = ev.habitos.map((x) => ({ n: x.n, title: x.titulo, text: x.texto, why: x.porque, side: x.lado === 'dia' ? 'DE DÍA' : x.lado === 'noche' ? 'DE NOCHE' : '' }));
      v.habitsTitle = ev.resultado === 1 ? 'Tus ' + v.habits.length + ' hábitos para sostenerlo' : ev.resultado === 3 ? 'Tu plan de 3 semanas, de a un hábito' : 'Tus ' + v.habits.length + ' hábitos para esta semana';
      const P = this.PRODUCTOS || {};
      v.product = ev.producto && P[ev.producto] ? Object.assign({ text: ev.productoTexto }, P[ev.producto]) : null;
      v.hasProduct = !!v.product;
      v.especialidad = def.especialidad || 'medico';
      v.espTexto = { medico: 'un médico o médica', nutricionista: 'un nutricionista', entrenador: 'un entrenador', salud_mental: 'un profesional de la salud mental' }[v.especialidad];
    }
    v.onPrint = () => this.bsImprimir(v);
    v.onAgendar = () => this.bsAgendar();
    v.consultaElegir = this.state.consulta === '';
    v.consultaEnviada = this.state.consulta === 'enviada';
    v.pedirConsulta = () => this.bsConsulta(v.especialidad || 'medico');

    // Guardado
    const cas = this.state.casillas || this.CASILLAS;
    v.casG = cas.guardar.replace(/ Ver política de privacidad\.$/, '') + '\u00a0'; v.casN = cas.novedades;
    v.cG = !!this.state.cG; v.cN = !!this.state.cN; v.msg = this.state.msg; v.hasMsg = !!this.state.msg;
    v.toggleG = () => this.setState({ cG: !this.state.cG, msg: '' });
    v.toggleN = () => this.setState({ cN: !this.state.cN });
    v.guardar = () => this.bsGuardar(false);
    v.showForm = !logged && (this.state.save === '' || this.state.save === 'error');
    v.saving = this.state.save === 'guardando';
    v.pendiente = this.state.save === 'pendiente';
    v.mailEnviado = this.state.mailEnviado || '';
    v.guardadoAuto = logged && (this.state.save === 'guardado' || this.state.save === 'guardando');
    v.saveError = logged && this.state.save === 'error';
    v.reintentar = () => this.bsGuardar(true);
    v.baja = this.state.baja || '';
    v.hasBaja = !!this.state.baja;
    v.pedirEnlace = () => this.bsPedirEnlace();
    v.enlacePedido = this.state.enlacePedido || '';
    v.noEnlace = !this.state.enlacePedido;
    v.panelHref = '/mis-chequeos/';
    return v;
  }
}
var __r = Component.prototype.renderVals;
Component.prototype.renderVals = function () { return BS.enhance("Estres.dc.html", this, __r.call(this)); };
return Component; } });
BS.register("Vinculos.dc.html", { tpl: "<div class=\"bs-page bs-page-vinculos\" style=\"width: 100%; box-sizing: border-box; background: #FFFFFF; font-family: Montserrat, Arial, sans-serif; color: #36454F; font-size: 17px; line-height: 1.55\">\n\n<header style=\"display: flex; align-items: center; justify-content: space-between; padding: 14px 16px; border-bottom: 1px solid #E6E4CF\">\n<a href=\"/\" style=\"font-family: Lora, Georgia, serif; font-size: 22px; font-weight: 600; color: #17382C; text-decoration: none\">BríoSoma</a>\n<a href=\"/mis-chequeos/\" style=\"font-size: 14px; font-weight: 600; white-space: nowrap; color: #A86344\">Mis chequeos</a>\n</header>\n\n<sc-if value=\"{{ hasAviso }}\" hint-placeholder-val=\"{{ false }}\">\n<div role=\"status\" style=\"margin: 12px 16px 0; padding: 12px 14px; border-radius: 12px; background: #E4ECE6; color: #17382C; font-size: 15px; font-weight: 600\">{{ aviso }}</div>\n</sc-if>\n\n<sc-if value=\"{{ isIntro }}\" hint-placeholder-val=\"{{ true }}\">\n<section style=\"display: flex; flex-direction: column; gap: 14px; padding: 0 0 24px\">\n<div style=\"height: 260px; background: #F3E9DF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/chequeo-vinculos.jpg\" alt=\"\" style=\"width: 100%; height: 100%; object-fit: cover; display: block\"></div>\n<div style=\"padding: 8px 16px 0; display: flex; flex-direction: column; gap: 12px\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #A86344\">8 PREGUNTAS · 2 MINUTOS · 5 RESPUESTAS</p>\n<h1 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 30px; line-height: 1.2; color: #17382C\">¿Cómo están tus vínculos?</h1>\n<p style=\"margin: 0\">Pensá en las últimas 3 semanas. Estar con otros también es un hábito que se cuida. Cada pregunta tiene 5 respuestas, de la mejor a la más difícil. Al final ves tu índice, los hábitos que más te pueden ayudar y, si ya lo hiciste antes, cómo cambió. No te pedimos ningún dato para empezar.</p>\n<sc-if value=\"{{ hasHist }}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"padding: 14px 16px; border-radius: 14px; background: #F8F7DE; display: flex; flex-direction: column; gap: 6px\">\n<p style=\"margin: 0\"><b>Hola de nuevo.</b> {{ backText }}</p>\n<p style=\"margin: 0; font-size: 13px\">{{ backSub }}</p>\n</div>\n</sc-if>\n<button type=\"button\" onClick=\"{{ start }}\" style=\"height: 56px; border-radius: 28px; border: none; background: #17382C; color: #FFFFFF; font-size: 18px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">{{ startLabel }}</button>\n<p style=\"margin: 0; font-size: 13px\">Es un autochequeo orientativo, no un diagnóstico.</p>\n</div>\n</section>\n</sc-if>\n\n<sc-if value=\"{{ isLocked }}\" hint-placeholder-val=\"{{ false }}\">\n<section style=\"display: flex; flex-direction: column; gap: 14px; padding: 0 0 24px\">\n<div style=\"height: 260px; background: #F3E9DF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/chequeo-vinculos.jpg\" alt=\"\" style=\"width: 100%; height: 100%; object-fit: cover; display: block\"></div>\n<div style=\"padding: 8px 16px 0; display: flex; flex-direction: column; gap: 12px\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #A86344\">SE ABRE MÁS ADELANTE</p>\n<h1 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 30px; line-height: 1.2; color: #17382C\">¿Cómo están tus vínculos?</h1>\n<p style=\"margin: 0\">Los chequeos nuevos se abren de a uno, cada 21 días, para que trabajes un tema por vez. {{ lockText }}</p>\n<p style=\"margin: 0; font-weight: 600; color: #17382C\">Mientras tanto, podés hacer estos:</p>\n<sc-for list=\"{{ abiertosLinks }}\" as=\"l\" hint-placeholder-count=\"3\">\n<a href=\"{{ l.href }}\" style=\"min-height: 52px; border-radius: 14px; border: 1.5px solid #C9D6CC; display: flex; align-items: center; padding: 0 16px; font-weight: 600; text-decoration: none\">{{ l.titulo }}</a>\n</sc-for>\n</div>\n</section>\n</sc-if>\n\n<sc-if value=\"{{ isQuestion }}\" hint-placeholder-val=\"{{ false }}\">\n<section style=\"padding: 18px 16px 24px; display: flex; flex-direction: column; gap: 14px\">\n<div style=\"display: flex; justify-content: space-between; align-items: center\">\n<button type=\"button\" onClick=\"{{ back }}\" style=\"min-height: 44px; padding: 0 4px; border: none; background: transparent; color: #17382C; font-size: 15px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">← Atrás</button>\n<span style=\"font-size: 14px\">Pregunta {{ qNum }} de {{ qTotal }}</span>\n</div>\n<div style=\"height: 8px; border-radius: 4px; background: #E4ECE6\"><div style=\"{{ barStyle }}\"></div></div>\n<h2 style=\"margin: 8px 0 4px; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 26px; line-height: 1.25; color: #17382C\">{{ q.texto }}</h2>\n<sc-if value=\"{{ preMarked }}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"padding: 12px 14px; border-radius: 12px; background: #F8F7DE; display: flex; flex-direction: column; gap: 8px; font-size: 15px\">\n<span>Esto ya lo respondiste hace poco en otro chequeo. Lo dejamos marcado: si cambió, tocá otra respuesta.</span>\n<button type=\"button\" onClick=\"{{ keep }}\" style=\"align-self: flex-start; min-height: 48px; border-radius: 24px; border: 1.5px solid #17382C; background: #FFFFFF; color: #17382C; font-size: 15px; padding: 0 16px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Sigue igual</button>\n</div>\n</sc-if>\n<sc-for list=\"{{ options }}\" as=\"o\" hint-placeholder-count=\"5\">\n<button type=\"button\" onClick=\"{{ o.pick }}\" style=\"{{ o.style }}\">{{ o.label }}</button>\n</sc-for>\n</section>\n</sc-if>\n\n<sc-if value=\"{{ isResult }}\" hint-placeholder-val=\"{{ false }}\">\n<section style=\"display: flex; flex-direction: column\">\n<div style=\"padding: 24px 16px; background: #4A3B32; color: #F8F7DE; display: flex; flex-direction: column; gap: 10px\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #C9D6CC; text-align: center\">TU ÍNDICE DE VÍNCULOS</p>\n<div style=\"align-self: center; width: 190px; height: 190px; border-radius: 95px; display: flex; align-items: center; justify-content: center; {{ ringStyle }}\">\n<div style=\"width: 156px; height: 156px; border-radius: 78px; background: #4A3B32; display: flex; flex-direction: column; align-items: center; justify-content: center\">\n<span style=\"font-family: Lora, Georgia, serif; font-weight: 600; font-size: 58px; line-height: 1\">{{ index }}</span>\n<span style=\"font-size: 14px; color: #C9D6CC\">de 100</span>\n</div>\n</div>\n<sc-if value=\"{{ hasScale }}\" hint-placeholder-val=\"{{ true }}\">\n<div style=\"display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 4px; margin-top: 6px\">\n<sc-for list=\"{{ scale }}\" as=\"b\" hint-placeholder-count=\"4\"><span style=\"{{ b.style }}\">{{ b.label }}</span></sc-for>\n</div>\n</sc-if>\n<h1 style=\"margin: 6px 0 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 30px; line-height: 1.2\">{{ result.titulo }}</h1>\n<p style=\"margin: 0\">{{ result.texto }}</p>\n</div>\n\n<sc-if value=\"{{ hasPrev }}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"margin: 16px 16px 0; padding: 16px; border-radius: 16px; border: 1px solid #C9D6CC; display: flex; flex-direction: column; gap: 12px\">\n<h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 24px; color: #17382C\">Tu evolución</h2>\n<p style=\"margin: 0\">{{ evoText }}</p>\n<sc-if value=\"{{ evoSides }}\" hint-placeholder-val=\"{{ false }}\"><p style=\"margin: 0; font-size: 15px\">{{ evoSides }}</p></sc-if>\n<div role=\"img\" aria-label=\"{{ evoAria }}\" style=\"display: flex; align-items: flex-end; gap: 10px; height: 170px; padding: 0 4px; border-bottom: 1px solid #E4ECE6\">\n<sc-for list=\"{{ evoBars }}\" as=\"e\" hint-placeholder-count=\"3\">\n<div style=\"flex: 1; min-width: 0; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; gap: 4px\">\n<span style=\"font-family: Lora, Georgia, serif; font-weight: 600; font-size: 18px; color: #17382C\">{{ e.i }}</span>\n<div style=\"{{ e.style }}\"></div>\n</div>\n</sc-for>\n</div>\n<div style=\"display: flex; gap: 10px; padding: 0 4px; margin-top: -6px\">\n<sc-for list=\"{{ evoBars }}\" as=\"e\" hint-placeholder-count=\"3\"><span style=\"flex: 1; min-width: 0; text-align: center; font-size: 12px; color: #5B6B63\">{{ e.date }}</span></sc-for>\n</div>\n<sc-if value=\"{{ hasChanges }}\" hint-placeholder-val=\"{{ true }}\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #37644D\">QUÉ CAMBIÓ EN TUS RESPUESTAS</p>\n<sc-for list=\"{{ changes }}\" as=\"ch\" hint-placeholder-count=\"3\">\n<div style=\"display: flex; flex-direction: column; gap: 2px; padding: 10px 12px; border-radius: 12px; background: #F8F7DE; font-size: 15px\">\n<span>{{ ch.q }}</span>\n<span style=\"font-weight: 600; color: #17382C\">{{ ch.from }} → {{ ch.to }}</span>\n</div>\n</sc-for>\n</sc-if>\n<p style=\"margin: 0; font-size: 13px\">Guardamos un resultado cada 21 días. Son tus propias respuestas: sirven para ver tu tendencia, no son una medición médica.</p>\n</div>\n</sc-if>\n\n<sc-if value=\"{{ pro }}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"margin: 16px 16px 0; padding: 14px 16px; border-radius: 14px; border: 2px solid #A86344; background: #FFFFFF; display: flex; flex-direction: column; gap: 6px\">\n<p style=\"margin: 0; font-weight: 600; color: #17382C\">Lo primero: consultá a un profesional</p>\n<p style=\"margin: 0; font-size: 15px\">Vale la pena que lo converses con {{ espTexto }}. Mientras tanto, estos hábitos te pueden ayudar.</p>\n</div>\n</sc-if>\n\n<div style=\"padding: 20px 16px 8px; display: flex; flex-direction: column; gap: 10px\">\n<h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 24px; color: #17382C\">{{ habitsTitle }}</h2>\n<p style=\"margin: 0; font-size: 15px\">Ordenados según tus respuestas: arriba, los que más te pueden ayudar.</p>\n<sc-for list=\"{{ habits }}\" as=\"h\" hint-placeholder-count=\"5\">\n<div style=\"display: flex; gap: 12px; padding: 14px; border-radius: 14px; background: #F8F7DE\">\n<span style=\"width: 32px; height: 32px; flex-shrink: 0; border-radius: 16px; background: #17382C; color: #FFFFFF; font-weight: 700; display: flex; align-items: center; justify-content: center; font-size: 15px\">{{ h.n }}</span>\n<span style=\"display: flex; flex-direction: column; gap: 2px\">\n<sc-if value=\"{{ h.side }}\" hint-placeholder-val=\"{{ false }}\"><span style=\"font-size: 12px; font-weight: 700; letter-spacing: 0.08em; color: #5E5A8B\">{{ h.side }}</span></sc-if>\n<span style=\"font-weight: 600; color: #17382C\">{{ h.title }}</span>\n<span style=\"font-size: 15px\">{{ h.text }}</span>\n<sc-if value=\"{{ h.why }}\" hint-placeholder-val=\"{{ false }}\"><span style=\"font-size: 13px; font-weight: 600; color: #A86344\">{{ h.why }}</span></sc-if>\n</span>\n</div>\n</sc-for>\n</div>\n\n<sc-if value=\"{{ hasProduct }}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"margin: 8px 16px 0; border-radius: 14px; border: 1px solid #C9D6CC; overflow: hidden; display: flex; flex-direction: column\">\n<img src=\"{{ product.img }}\" alt=\"{{ product.alt }}\" loading=\"lazy\" style=\"width: 100%; aspect-ratio: 4 / 5; max-height: 460px; object-fit: cover; display: block; background: #EBE5E0\">\n<div style=\"padding: 16px; display: flex; flex-direction: column; gap: 10px\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #37644D\">UN HÁBITO QUE ACOMPAÑA A LOS DEMÁS</p>\n<p style=\"margin: 0; font-size: 15px\">{{ product.text }}</p>\n<a href=\"{{ product.href }}\" style=\"min-height: 52px; border-radius: 26px; background: #17382C; color: #FFFFFF; font-weight: 600; font-size: 16px; display: flex; align-items: center; justify-content: center; text-decoration: none\">{{ product.link }}</a>\n</div>\n</div>\n</sc-if>\n\n<div style=\"margin: 20px 16px 0; padding: 18px 16px; border-radius: 16px; background: #17382C; color: #F8F7DE; display: flex; flex-direction: column; gap: 10px\">\n<sc-if value=\"{{ showForm }}\" hint-placeholder-val=\"{{ true }}\">\n<p style=\"margin: 0; font-family: Lora, Georgia, serif; font-size: 21px\">¿Guardamos tu resultado?</p>\n<p style=\"margin: 0; font-size: 15px\">Así ves tu evolución en cualquier celular o compu, y te avisamos el {{ nextDate }} para que vuelvas a hacerlo y compares. Te mandamos un mail con un enlace para confirmar: no hace falta contraseña.</p>\n<label for=\"mail-c\" style=\"font-size: 14px\">Tu mail</label>\n<input id=\"mail-c\" type=\"email\" autocomplete=\"email\" placeholder=\"nombre@mail.com\" style=\"height: 48px; border-radius: 10px; border: none; padding: 0 12px; font-size: 16px; font-family: Montserrat, Arial, sans-serif\">\n<label style=\"display: flex; gap: 10px; align-items: flex-start; font-size: 14px; cursor: pointer\"><input type=\"checkbox\" name=\"bs-guardar\" checked=\"{{ cG }}\" onClick=\"{{ toggleG }}\" style=\"width: 22px; height: 22px; flex-shrink: 0; margin: 1px 0 0\"><span>{{ casG }} <a href=\"/politica-de-privacidad/\" style=\"color: #F8F7DE; font-weight: 600\">Ver política de privacidad</a>.</span></label>\n<label style=\"display: flex; gap: 10px; align-items: flex-start; font-size: 14px; cursor: pointer\"><input type=\"checkbox\" name=\"bs-novedades\" checked=\"{{ cN }}\" onClick=\"{{ toggleN }}\" style=\"width: 22px; height: 22px; flex-shrink: 0; margin: 1px 0 0\"><span>{{ casN }} (Opcional)</span></label>\n<sc-if value=\"{{ hasMsg }}\" hint-placeholder-val=\"{{ false }}\"><p role=\"alert\" style=\"margin: 0; font-size: 14px; font-weight: 600; color: #F2C7B3\">{{ msg }}</p></sc-if>\n<button type=\"button\" onClick=\"{{ guardar }}\" style=\"height: 52px; border-radius: 26px; border: none; background: #A86344; color: #FFFFFF; font-size: 17px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Guardar y avisarme</button>\n<sc-if value=\"{{ noEnlace }}\" hint-placeholder-val=\"{{ true }}\">\n<p style=\"margin: 6px 0 0; font-size: 14px\">¿Ya guardaste antes con tu mail? Escribilo y te mandamos un enlace para entrar.</p>\n<div style=\"display: flex; gap: 8px\">\n<input name=\"bs-entrar\" type=\"email\" autocomplete=\"email\" placeholder=\"nombre@mail.com\" aria-label=\"Tu mail para entrar\" style=\"flex: 1; min-width: 0; height: 44px; border-radius: 10px; border: none; padding: 0 12px; font-size: 16px; font-family: Montserrat, Arial, sans-serif\">\n<button type=\"button\" onClick=\"{{ pedirEnlace }}\" style=\"height: 44px; border-radius: 22px; border: 1.5px solid #F8F7DE; background: transparent; color: #F8F7DE; font-size: 14px; padding: 0 14px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Entrar</button>\n</div>\n</sc-if>\n<sc-if value=\"{{ enlacePedido }}\" hint-placeholder-val=\"{{ false }}\"><p style=\"margin: 0; font-size: 14px; font-weight: 600\">Si {{ enlacePedido }} tiene chequeos guardados, te llega un enlace en unos minutos. Revisá también la carpeta de spam.</p></sc-if>\n</sc-if>\n<sc-if value=\"{{ saving }}\" hint-placeholder-val=\"{{ false }}\"><p style=\"margin: 0; font-weight: 600\">Guardando…</p></sc-if>\n<sc-if value=\"{{ pendiente }}\" hint-placeholder-val=\"{{ false }}\">\n<p style=\"margin: 0; font-family: Lora, Georgia, serif; font-size: 21px\">Revisá tu mail</p>\n<p style=\"margin: 0; font-size: 15px\">Te mandamos un enlace a <b>{{ mailEnviado }}</b>. Tocalo para confirmar y tu resultado queda guardado. Vence en una hora; si no llega, revisá la carpeta de spam.</p>\n</sc-if>\n<sc-if value=\"{{ guardadoAuto }}\" hint-placeholder-val=\"{{ false }}\">\n<p style=\"margin: 0; font-family: Lora, Georgia, serif; font-size: 21px\">Guardado en tu historial</p>\n<p style=\"margin: 0; font-size: 15px\">Quedó guardado con {{ email }}. Te avisamos el {{ nextDate }} para que lo repitas.</p>\n<a href=\"/mis-chequeos/\" style=\"color: #F8F7DE; font-weight: 600\">Ver todos mis chequeos</a>\n</sc-if>\n<sc-if value=\"{{ saveError }}\" hint-placeholder-val=\"{{ false }}\">\n<p style=\"margin: 0; font-size: 15px\">No pudimos guardarlo ahora. Quedó en este celular o compu.</p>\n<button type=\"button\" onClick=\"{{ reintentar }}\" style=\"height: 48px; border-radius: 24px; border: none; background: #A86344; color: #FFFFFF; font-size: 16px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Probar de nuevo</button>\n</sc-if>\n</div>\n\n<div style=\"padding: 18px 16px 0; display: flex; flex-direction: column; gap: 10px\">\n<button type=\"button\" onClick=\"{{ onAgendar }}\" style=\"min-height: 48px; border-radius: 24px; border: 1.5px solid #17382C; background: #FFFFFF; color: #17382C; font-size: 15px; padding: 0 16px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Agendar el próximo chequeo ({{ nextDate }})</button>\n<button type=\"button\" onClick=\"{{ onPrint }}\" style=\"min-height: 48px; border-radius: 24px; border: 1.5px solid #17382C; background: #FFFFFF; color: #17382C; font-size: 15px; padding: 0 16px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Imprimir o guardar el resumen</button>\n<sc-if value=\"{{ consultaElegir }}\" hint-placeholder-val=\"{{ true }}\">\n<button type=\"button\" onClick=\"{{ pedirConsulta }}\" style=\"min-height: 48px; border-radius: 24px; border: 1.5px solid #17382C; background: #FFFFFF; color: #17382C; font-size: 15px; padding: 0 16px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Quiero hablar con un profesional</button>\n</sc-if>\n<sc-if value=\"{{ consultaEnviada }}\" hint-placeholder-val=\"{{ false }}\">\n<p style=\"margin: 0; padding: 12px 14px; border-radius: 12px; background: #F8F7DE; font-size: 15px\">Gracias, lo anotamos. Te recomendamos hablarlo con {{ espTexto }}: llevá este resumen impreso a la consulta.</p>\n</sc-if>\n</div>\n\n<div style=\"padding: 18px 16px 32px; display: flex; flex-direction: column; gap: 10px\">\n<p style=\"margin: 0; font-weight: 600; color: #17382C\">Volvé a hacerlo en 21 días y mirá tu evolución.</p>\n<button type=\"button\" onClick=\"{{ restart }}\" style=\"min-height: 48px; border-radius: 24px; border: 1.5px solid #17382C; background: #FFFFFF; color: #17382C; font-size: 15px; padding: 0 16px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Hacerlo de nuevo</button>\n<sc-if value=\"{{ hasBaja }}\" hint-placeholder-val=\"{{ false }}\"><a href=\"{{ baja }}\" style=\"font-size: 13px\">Dejar de recibir avisos o borrar mis datos</a></sc-if>\n<p style=\"margin: 0; font-size: 13px\">Este autochequeo es orientativo y no reemplaza la consulta con un profesional de la salud. </p>\n</div>\n</section>\n</sc-if>\n\n\n\n<footer style=\"padding: 4px 16px 32px; background: #17382C; color: #F8F7DE\">\n<div style=\"grid-column: 1 / -1; margin-top: 18px; padding-top: 18px; border-top: 1px solid #37644D; display: flex; flex-direction: column; gap: 12px; font-size: 13px; line-height: 1.5; color: #C9D6CC\">\n<div style=\"display: flex; flex-direction: column; gap: 8px\"><span style=\"font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: #F8F7DE\">MEDIOS DE PAGO</span><div style=\"display: flex; flex-wrap: wrap; gap: 6px\" aria-label=\"Medios de pago\"><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/b937c93e17.png\" alt=\"Mercado Pago\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/87b57bba3d.png\" alt=\"Visa\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/edc90be409.png\" alt=\"Mastercard\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/ca19bde2c0.png\" alt=\"American Express\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/80c0ff649b.png\" alt=\"Diners Club\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/af7006e633.png\" alt=\"Banelco\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/5828757099.png\" alt=\"Cabal\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/99f1091980.png\" alt=\"Link\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/b8960ea4d0.png\" alt=\"Naranja X\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/bc11b1d0be.png\" alt=\"Nativa\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/02419fec81.png\" alt=\"Cencosud\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/ecfe785188.png\" alt=\"Argencard\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/1aaf53f009.png\" alt=\"Cabal Débito\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/1279c76687.png\" alt=\"Provincia NET\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/a34223ab1a.png\" alt=\"Maestro\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/dc8fa6c066.png\" alt=\"Visa Débito\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/74dd55fb50.png\" alt=\"Pago Fácil\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/be977954be.png\" alt=\"Rapipago\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span></div><span style=\"font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: #F8F7DE\">ENVÍOS</span><div style=\"display: flex; flex-wrap: wrap; gap: 6px\" aria-label=\"Envíos\"><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 80px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/e890c634ca.png\" alt=\"Bluemail\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span></div></div>\n<div style=\"display: flex; flex-wrap: wrap; gap: 10px 18px; align-items: center\">\n<a href=\"/contacto/?order_cancellation_without_id=true\" style=\"display: inline-flex; align-items: center; min-height: 44px; padding: 0 16px; border-radius: 22px; border: 1.5px solid #F8F7DE; color: #F8F7DE; font-weight: 600; font-size: 14px; text-decoration: none\">Botón de arrepentimiento</a>\n<a href=\"/terminos-y-condiciones/\" style=\"color: #F8F7DE\">Términos y condiciones</a>\n<a href=\"/politica-de-privacidad/\" style=\"color: #F8F7DE\">Política de privacidad</a>\n<a href=\"/politica-de-devolucion/\" style=\"color: #F8F7DE\">Cambios y devoluciones</a>\n<a href=\"/nuestra-filosofia/\" style=\"color: #F8F7DE\">Quiénes somos</a>\n\n</div>\n<div style=\"display: flex; gap: 14px; align-items: flex-start\">\n<a href=\"http://qr.afip.gob.ar/?qr=2ixuvOLV6cM0JWPS6Zj6Yw,,\" target=\"_F960AFIPInfo\" rel=\"noopener\" style=\"flex-shrink: 0; display: block; width: 64px; background: #FFFFFF; border-radius: 6px; overflow: hidden\"><img src=\"https://www.afip.gob.ar/images/f960/DATAWEB.jpg\" alt=\"Data Fiscal\" border=\"0\" style=\"width: 64px; height: auto; display: block\"></a>\n<p style=\"margin: 0\">BRIOSOMA S.R.L. · CUIT 30-71906101-6 · IVA Responsable Inscripto · Nicaragua 4817, Ciudad Autónoma de Buenos Aires · <a href=\"mailto:info@briosoma.com.ar\" style=\"color: #F8F7DE\">info@briosoma.com.ar</a> · Tel. y WhatsApp <a href=\"https://wa.me/5491121686310\" style=\"color: #F8F7DE\">11 2168-6310</a></p>\n</div>\n<p style=\"margin: 0\">Defensa de las y los consumidores: para reclamos ingresá <a href=\"https://www.argentina.gob.ar/produccion/defensadelconsumidor/formulario\" style=\"color: #F8F7DE\">aquí</a>. En la Ciudad de Buenos Aires, línea gratuita 147.</p>\n<p style=\"margin: 0\">© 2026 BríoSoma. Precios en pesos argentinos con IVA incluido.</p>\n</div>\n</footer>\n</div>", logic: function (DCLogic, BS) {
// BríoSoma · Motor de autochequeos (lo usan el servidor y la web, el mismo código).
// Recibe la definición de un chequeo (definiciones/*.json) y las 8 respuestas (0 = mejor, 4 = más difícil).

const BS_MOTOR = (() => {
  const DIAS = 21;
  const iso = (d) => new Date(d).toISOString().slice(0, 10);
  const sumarDias = (f, n) => { const d = new Date(f + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return iso(d); };
  const dias = (a, b) => Math.round((new Date(b + "T12:00:00Z") - new Date(a + "T12:00:00Z")) / 86400000);
  const pct = (pts, max) => Math.round(((max - pts) / max) * 100);

  function validarRespuestas(def, r) {
    if (!Array.isArray(r) || r.length !== def.preguntas.length) return null;
    const out = r.map((x) => Number(x));
    return out.every((x) => Number.isInteger(x) && x >= 0 && x <= 4) ? out : null;
  }

  // Resultado completo de un chequeo
  function evaluar(def, respuestas) {
    const a = validarRespuestas(def, respuestas);
    if (!a) return null;
    const max = a.length * 4;
    const puntos = a.reduce((s, v) => s + v, 0);
    const indice = pct(puntos, max);
    const nb = def.bandas.findIndex((b) => puntos <= b.max);
    const banda = def.bandas[nb < 0 ? def.bandas.length - 1 : nb];
    const resultado = (nb < 0 ? def.bandas.length - 1 : nb) + 1; // 1 = mejor ... 4 = peor
    const out = { indice, puntos, resultado, titulo: banda.titulo || "", texto: banda.texto || "",
      profesional: !!banda.profesional, dia: null, noche: null, lado_bajo: null, producto: null, productoTexto: "" };

    // Lados día / noche (chequeo de ritmo)
    const lados = def.preguntas.some((q) => q.lado);
    if (lados) {
      const sum = (l) => a.reduce((s, v, i) => s + (def.preguntas[i].lado === l ? v : 0), 0);
      const nDia = def.preguntas.filter((q) => q.lado === "dia").length * 4;
      const nNoche = def.preguntas.filter((q) => q.lado === "noche").length * 4;
      const pd = sum("dia"), pn = sum("noche");
      out.dia = pct(pd, nDia); out.noche = pct(pn, nNoche);
      if (def.profesionalDesde != null) out.profesional = puntos >= def.profesionalDesde;
      const p = def.producto || {};
      let tipo = "equilibrio";
      if (puntos > (p.sinProductoHasta ?? 8)) {
        if (pd - pn >= (p.diferencia ?? 4)) tipo = "dia";
        else if (pn - pd >= (p.diferencia ?? 4)) tipo = "noche";
        else tipo = "ambos";
      }
      const t = (def.tipos || {})[tipo] || {};
      out.titulo = t.titulo || out.titulo; out.texto = t.texto || out.texto;
      if (tipo !== "equilibrio") {
        out.lado_bajo = tipo;
        out.producto = tipo === "dia" ? "FOCUS" : tipo === "noche" ? "NOCTIS" : "PROTOCOLO";
        out.productoTexto = t.productoTexto || "";
        if (out.profesional && def.productoProfesional) {
          const nombre = out.producto === "PROTOCOLO" ? "el Protocolo Circadiano" : out.producto;
          out.productoTexto = def.productoProfesional.replace("{producto}", nombre);
        }
      }
    } else if (def.producto && def.producto.tipo === "fijo" && resultado >= 2) {
      // Producto desde el segundo resultado (regla de Diego)
      out.producto = def.producto.valor;
      out.lado_bajo = def.producto.lado || null;
      out.productoTexto = banda.productoTexto || "";
    }

    // Hábitos ordenados según la respuesta más difícil de sus preguntas
    const cuantos = banda.habitos || 5;
    out.habitos = def.habitos
      .map((h, k) => ({ k, h, rel: Math.max(...h.rel.map((i) => a[i] || 0)) }))
      .sort((x, y) => y.rel - x.rel || x.k - y.k)
      .slice(0, cuantos)
      .map((x, i) => ({ n: i + 1, titulo: x.h.titulo, texto: x.h.texto, lado: x.h.lado || null, porque: x.rel >= 3 ? x.h.porque : "" }));
    return out;
  }

  // Período de 21 días: si el último resultado empezó hace menos de 21 días, se reemplaza y conserva el inicio.
  function periodo(ultimoInicio, hoy) {
    if (ultimoInicio && dias(ultimoInicio, hoy) < DIAS) return ultimoInicio;
    return hoy;
  }

  // Índice de Autonomía: promedio del último índice de cada pilar completado
  function autonomia(ultimosPorChequeo, defs) {
    const porPilar = {};
    for (const [id, r] of Object.entries(ultimosPorChequeo)) {
      const def = defs[id]; if (!def || !r) continue;
      const p = def.pilar || id;
      if (!porPilar[p] || r.fecha > porPilar[p].fecha) porPilar[p] = r;
    }
    const v = Object.values(porPilar).map((r) => r.indice);
    return v.length ? { indice: Math.round(v.reduce((s, x) => s + x, 0) / v.length), pilares: v.length } : { indice: null, pilares: 0 };
  }

  // Chequeos nuevos abiertos: uno por cada vuelta de 21 días con actividad, desde el primer resultado
  function desbloqueados(fechas, hoy, indice) {
    const base = (indice && indice.siempre_abiertos) || [];
    const orden = (indice && indice.orden_desbloqueo) || [];
    if (!fechas.length) return base.slice();
    const primero = fechas.slice().sort()[0];
    const actual = Math.floor(dias(primero, hoy) / DIAS);
    const vueltas = new Set(fechas.map((f) => Math.floor(dias(primero, f) / DIAS)).filter((n) => n < actual));
    return base.concat(orden.slice(0, Math.min(orden.length, vueltas.size)));
  }

  // Respuestas ya dadas (en otro chequeo) en los últimos 21 días, por clave de pregunta
  function premarcar(def, recientes, hoy) {
    const m = {};
    for (const r of recientes) {
      if (dias(r.fecha, hoy) >= DIAS || !r.claves) continue;
      for (const [k, v] of Object.entries(r.claves)) if (!(k in m) || r.fecha > m[k].fecha) m[k] = { v, fecha: r.fecha };
    }
    return def.preguntas.map((q) => (q.clave in m ? m[q.clave].v : null));
  }

  return { DIAS, iso, sumarDias, dias, evaluar, periodo, autonomia, desbloqueados, premarcar, validarRespuestas };
})();
/* BríoSoma · lógica común de los autochequeos (v2). La usan las 8 páginas; cada una fija this.QUIZ.
   Definiciones: vienen del servidor (/chequeo/definiciones) y la página trae una copia por si no responde.
   Historial local: localStorage bs_chequeos_v1 {quiz: [{d, p, a, i, r, day?, night?, k}]}; sesión: bs_chequeos_sesion. */
class Component extends DCLogic {
  init() {
    this.QUIZ = "vinculos";
    this.MOTOR = BS_MOTOR;
    this.DEFS = {"alimentacion": {"id": "alimentacion", "titulo": "Autochequeo de alimentación", "ruta": "/chequeo-alimentacion/"}, "descanso": {"id": "descanso", "titulo": "Autochequeo de descanso", "ruta": "/chequeo-descanso/"}, "energia": {"id": "energia", "titulo": "Autochequeo de energía mental", "ruta": "/chequeo-energia/"}, "estres": {"id": "estres", "titulo": "Autochequeo de estrés", "ruta": "/chequeo-estres/"}, "movimiento": {"id": "movimiento", "titulo": "Autochequeo de movimiento", "ruta": "/chequeo-movimiento/"}, "ritmo": {"id": "ritmo", "titulo": "Autochequeo de ritmo", "ruta": "/chequeo-ritmo/"}, "sustancias": {"id": "sustancias", "titulo": "Autochequeo de alcohol y tabaco", "ruta": "/chequeo-alcohol-tabaco/"}, "vinculos": {"id": "vinculos", "version": 1, "pilar": "vinculos", "titulo": "Autochequeo de vínculos", "ruta": "/chequeo-vinculos/", "pregunta": "¿Cómo están tus vínculos?", "bajada": "Pensá en las últimas 3 semanas. Estar con otros también es un hábito que se cuida.", "preguntas": [{"clave": "contacto_cercano", "texto": "¿Cuántas veces por semana ves o hablás con un amigo o familiar cercano?", "opciones": ["Todos los días", "4 o 5", "3", "1 o 2", "Casi nunca"]}, {"clave": "red_ayuda", "texto": "Si necesitás ayuda o hablar, ¿tenés a quién llamar?", "opciones": ["Varias personas", "Dos o tres", "Una", "No estoy seguro", "Nadie"]}, {"clave": "comer_acompanado", "texto": "¿Comés acompañado?", "opciones": ["Casi siempre", "Seguido", "A veces", "Rara vez", "Casi nunca"]}, {"clave": "grupos", "texto": "¿Participás de algún grupo (club, deporte, comunidad, voluntariado)?", "opciones": ["Varias veces por semana", "Una vez por semana", "Algunas veces por mes", "Rara vez", "Nunca"]}, {"clave": "proposito", "texto": "¿Sentís que tu vida tiene un propósito, algo que le da sentido a tus días?", "opciones": ["Siempre", "Casi siempre", "A veces", "Pocas veces", "Casi nunca"]}, {"clave": "escuchado", "texto": "¿Sentís que la gente cercana te escucha?", "opciones": ["Siempre", "Casi siempre", "A veces", "Rara vez", "Nunca"]}, {"clave": "practica_espiritual", "texto": "¿Tenés alguna práctica espiritual, religiosa o de reflexión (rezar, meditar, ir a tu comunidad)?", "opciones": ["Varias veces por semana", "Una vez por semana", "Algunas veces por mes", "Rara vez", "Nunca"]}, {"clave": "soledad", "texto": "¿Te sentís solo?", "opciones": ["Nunca", "Rara vez", "A veces", "Seguido", "Casi siempre"]}], "bandas": [{"titulo": "Vínculos fuertes", "texto": "Tenés gente cerca y la cuidás. Estos hábitos te ayudan a sostenerlo.", "habitos": 3, "max": 8}, {"titulo": "Vínculos para cuidar", "texto": "Tenés con quién contar, pero la rutina a veces te aleja. Con unos pocos cambios se nota la diferencia.", "habitos": 5, "max": 16}, {"titulo": "Vínculos en pausa", "texto": "Pasás poco tiempo con otros. Te proponemos sumar estos hábitos de a uno, en 3 semanas.", "habitos": 5, "max": 24}, {"titulo": "Poca gente cerca", "texto": "Tus respuestas muestran que pasás mucho tiempo solo. Hablarlo con un profesional de la salud puede ayudarte. Mientras tanto, estos hábitos son un buen comienzo.", "habitos": 5, "profesional": true, "max": 32}], "producto": null, "habitos": [{"titulo": "Un encuentro fijo por semana", "texto": "El mismo día y a la misma hora: un café, una caminata, una cena.", "rel": [0, 7], "porque": "Por cuánto ves a tu gente"}, {"titulo": "Una llamada por semana", "texto": "A alguien que no ves seguido. Diez minutos alcanzan.", "rel": [1], "porque": "Por tu red de ayuda"}, {"titulo": "Una comida compartida por día", "texto": "En casa o en el trabajo, sin pantallas en la mesa.", "rel": [2], "porque": "Por tu respuesta sobre las comidas"}, {"titulo": "Sumarte a un grupo", "texto": "Un club, un taller, un grupo de caminata o un voluntariado cerca de tu casa.", "rel": [3], "porque": "Por tu respuesta sobre los grupos"}, {"titulo": "Un rato para lo que te importa", "texto": "Anotá una cosa que le da sentido a tus días y dedicale un rato esta semana.", "rel": [4], "porque": "Por tu respuesta sobre el propósito"}, {"titulo": "Diez minutos de reflexión", "texto": "Rezar, meditar o escribir, a la misma hora todos los días.", "rel": [6], "porque": "Por tu respuesta sobre la reflexión"}], "especialidad": "salud_mental", "aviso": "Este autochequeo es orientativo y no reemplaza la consulta con un profesional de la salud.", "desbloqueo": 4}};
    this.INDICE = {"version": 1, "orden_desbloqueo": ["movimiento", "alimentacion", "estres", "vinculos", "sustancias"], "siempre_abiertos": ["descanso", "energia", "ritmo"], "dias_periodo": 21};
    this.CASILLAS = {"guardar": "Acepto que BríoSoma guarde mis respuestas y resultados junto a mi mail para mostrarme mi evolución y avisarme cuándo repetir el chequeo, y recibir por mail un hábito por semana, el mail de cada chequeo con un producto relacionado y novedades de BríoSoma. Puedo darme de baja de los mails en cualquier momento. Los datos se guardan en servidores de Cloudflare, que pueden estar fuera de la Argentina, y puedo pedir que los borren cuando quiera. Mi mail también le llega cifrado a Meta, para medir la publicidad de BríoSoma. Ver política de privacidad.", "novedades": "Quiero una experiencia personalizada. Acepto que BríoSoma use mis resultados y mis respuestas de los chequeos para elegir qué consejos y contenidos darme en la web y en los mails. Aparte del producto relacionado que muestra cada chequeo, BríoSoma no los usa para ofertas ni para elegir anuncios. Sé que son datos sobre mi salud y mis hábitos. Puedo desmarcar esta casilla cuando quiera desde Mis chequeos."};
    this.CASILLAS_VERSION = "v2";
    this.PRODUCTOS = {};
  }

  /* ---------- utilidades ---------- */
  bsSrv() { return 'https://briosoma-chequeos.ceo-aa3.workers.dev'; }
  bsIso(d) { const x = new Date(d); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); }
  bsHoy() { return this.bsIso(new Date()); }
  bsFmt(iso) { const p = String(iso).split('-').map(Number); return p[2] + '/' + p[1]; }
  bsLoadAll() { try { const o = JSON.parse(localStorage.getItem('bs_chequeos_v1') || '{}'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } }
  bsSaveAll(o) { try { localStorage.setItem('bs_chequeos_v1', JSON.stringify(o)); } catch (e) {} }
  bsSesion() { try { return localStorage.getItem('bs_chequeos_sesion') || ''; } catch (e) { return ''; } }
  bsTrack(ev, p) { try { if (window.BS && BS.track) BS.track(ev, Object.assign({ origen: this.QUIZ }, p || {})); } catch (e) {} }
  bsDef(id) { return (this.state.defs || this.DEFS)[id || this.QUIZ]; }
  bsFetch(path, body) {
    const h = { 'content-type': 'application/json' };
    const s = this.bsSesion(); if (s) h.authorization = 'Bearer ' + s;
    return fetch(this.bsSrv() + path, body ? { method: 'POST', headers: h, body: JSON.stringify(body) } : { headers: h })
      .then((r) => r.json().then((j) => ({ status: r.status, j })));
  }

  /* Une el historial del servidor con el del navegador (un resultado por período, gana el más nuevo) */
  bsMerge(srv) {
    const all = this.bsLoadAll();
    Object.keys(srv || {}).forEach((q) => {
      const m = new Map();
      [...(Array.isArray(all[q]) ? all[q] : []), ...(srv[q] || [])].forEach((e) => { const p = e.p || e.d; const o = m.get(p); if (!o || e.d >= o.d) m.set(p, Object.assign({}, o || {}, e)); });
      all[q] = [...m.values()].sort((x, y) => String(x.p || x.d).localeCompare(String(y.p || y.d))).slice(-12);
    });
    this.bsSaveAll(all);
    return all;
  }
  bsClaves(id, a) { const d = this.bsDef(id); const k = {}; if (d) d.preguntas.forEach((q, i) => { k[q.clave] = a[i]; }); return k; }

  /* Guarda el resultado de hoy en el navegador (reemplaza el del período abierto) */
  bsRecord(a) {
    const M = this.MOTOR, def = this.bsDef(), all = this.bsLoadAll();
    const h = Array.isArray(all[this.QUIZ]) ? all[this.QUIZ] : [];
    const t = this.bsHoy(), ev = M.evaluar(def, a);
    const last = h[h.length - 1];
    const p = M.periodo(last && (last.p || last.d), t);
    const e = { d: t, p, a: a.slice(), i: ev.indice, r: ev.resultado, k: this.bsClaves(this.QUIZ, a) };
    if (ev.dia != null) { e.day = ev.dia; e.night = ev.noche; }
    if (last && (last.p || last.d) === p) h[h.length - 1] = e; else h.push(e);
    all[this.QUIZ] = h.slice(-12);
    this.bsSaveAll(all);
    return all;
  }

  /* ---------- servidor ---------- */
  bsCargar() {
    // definiciones nuevas (si cambió una versión)
    fetch(this.bsSrv() + '/chequeo/definiciones').then((r) => r.json()).then((j) => {
      if (!j || !Array.isArray(j.chequeos)) return;
      const defs = {}; j.chequeos.forEach((d) => { defs[d.id] = d; });
      if (defs[this.QUIZ]) this.setState({ defs, indice: j.indice || this.INDICE, casillas: (j.casillas_por_version && j.casillas_por_version[this.CASILLAS_VERSION]) || this.CASILLAS, casillasVersion: this.CASILLAS_VERSION });
      /* La página siempre muestra y manda su propia versión de los textos; del servidor solo toma esa misma versión */
    }).catch(() => {});
    // enlace del mail (?ingreso=...): entra sin contraseña
    let tk = '';
    try { tk = new URLSearchParams(location.search).get('ingreso') || ''; } catch (e) {}
    if (/^[a-f0-9]{48}$/.test(tk)) {
      try { history.replaceState(null, '', location.pathname); } catch (e) {}
      this.bsFetch('/chequeo/ingresar', { token: tk }).then(({ j }) => {
        if (j && j.ok && j.sesion) {
          try { localStorage.setItem('bs_chequeos_sesion', j.sesion); } catch (e) {}
          this.bsMerge(j.historial);
          this.setState({ all: this.bsLoadAll(), email: j.email, cons: j.consentimientos, baja: j.baja, srv: j, aviso: 'Listo, entraste. Tus chequeos quedan guardados en ' + j.email + '.' });
          /* Sin Lead: quien entra con el enlace ya mandó su Lead (con el mail) al guardar */
        } else this.setState({ aviso: 'Ese enlace ya se usó o venció. Pedí uno nuevo abajo, con tu mail.' });
      }).catch(() => {});
    } else if (this.bsSesion()) {
      this.bsFetch('/chequeo/historial').then(({ status, j }) => {
        if (status === 401) { try { localStorage.removeItem('bs_chequeos_sesion'); } catch (e) {} this.setState({ email: '' }); return; }
        if (j && j.ok) { this.bsMerge(j.historial); this.setState({ all: this.bsLoadAll(), email: j.email, cons: j.consentimientos, baja: j.baja, srv: j }); }
      }).catch(() => {});
    }
  }
  /* Guardado: con sesión es automático; sin sesión pide mail + casilla obligatoria */
  bsGuardar(auto) {
    const a = this.state.answers;
    if (this.bsSesion()) {
      this.setState({ save: 'guardando' });
      this.bsFetch('/chequeo/guardar', { quiz: this.QUIZ, respuestas: a, fecha: this.bsHoy() }).then(({ status, j }) => {
        if (j && j.ok) { this.bsMerge(j.historial); this.setState({ save: 'guardado', all: this.bsLoadAll(), srv: j }); }
        else if (status === 401) { try { localStorage.removeItem('bs_chequeos_sesion'); } catch (e) {} this.setState({ save: '', email: '' }); }
        else this.setState({ save: 'error' });
      }).catch(() => this.setState({ save: 'error' }));
      return;
    }
    if (auto) return;
    if (!this.state.cG) { this.setState({ msg: 'Para guardarlo, marcá la primera casilla.' }); return; }
    const inp = document.querySelector('#bs-root input[type=email]') || document.querySelector('input[type=email]');
    const email = inp ? String(inp.value || '').trim() : '';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { this.setState({ msg: 'Revisá tu mail.' }); if (inp) inp.focus(); return; }
    // primera vez: también viajan los resultados que estaban solo en este navegador
    const all = this.bsLoadAll(), historial = [];
    Object.keys(all).forEach((q) => (all[q] || []).forEach((e) => { if (Array.isArray(e.a) && e.a.length === 8 && !(q === this.QUIZ && e.d === this.bsHoy())) historial.push({ quiz: q, respuestas: e.a, fecha: e.d }); }));
    this.setState({ save: 'guardando', msg: '' });
    this.bsFetch('/chequeo/guardar', { quiz: this.QUIZ, respuestas: a, fecha: this.bsHoy(), email, historial: historial.slice(-60),
      consent: { guardar: true, novedades: !!this.state.cN, version: this.state.casillasVersion || this.CASILLAS_VERSION || 'v1' } }).then(({ j }) => {
      if (j && j.ok) { this.setState({ save: 'pendiente', mailEnviado: email }); this.bsTrack('generate_lead', { metodo: 'mail' }); }
      else this.setState({ save: 'error', msg: j && j.error === 'email' ? 'Revisá tu mail.' : 'No pudimos guardarlo. Probá de nuevo en un rato.' });
    }).catch(() => this.setState({ save: 'error', msg: 'No pudimos guardarlo. Probá de nuevo en un rato.' }));
  }
  bsPedirEnlace() {
    const inp = document.querySelector('#bs-root input[name=bs-entrar]');
    const email = inp ? String(inp.value || '').trim() : '';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { if (inp) inp.focus(); return; }
    this.bsFetch('/chequeo/enlace', { email, quiz: this.QUIZ }).catch(() => {});
    this.setState({ enlacePedido: email });
  }
  bsConsulta(esp) {
    this.bsFetch('/chequeo/consulta', { especialidad: esp, quiz: this.QUIZ }).catch(() => {});
    this.bsTrack('consulta_profesional', { especialidad: esp });
    this.setState({ consulta: 'enviada' });
  }

  /* ---------- botones del resultado ---------- */
  bsAgendar() {
    const def = this.bsDef(), all = this.state.all || {}, h = all[this.QUIZ] || [];
    const last = h[h.length - 1]; const start = (last && (last.p || last.d)) || this.bsHoy();
    const d = this.MOTOR.sumarDias(start, 21).replace(/-/g, '');
    const url = 'https://briosoma.com.ar' + def.ruta;
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//BrioSoma//Chequeos//ES', 'BEGIN:VEVENT',
      'UID:' + this.QUIZ + '-' + d + '@briosoma.com.ar', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z',
      'DTSTART;VALUE=DATE:' + d, 'SUMMARY:' + def.titulo + ' (BríoSoma)', 'DESCRIPTION:Repetí tu chequeo y mirá tu evolución: ' + url, 'URL:' + url,
      'BEGIN:VALARM', 'TRIGGER:PT9H', 'ACTION:DISPLAY', 'DESCRIPTION:' + def.titulo, 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    try {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
      a.download = 'proximo-chequeo-briosoma.ics'; document.body.appendChild(a); a.click(); a.remove();
    } catch (e) {}
    this.bsTrack('agendar_chequeo');
  }
  bsImprimir(v) {
    const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const def = this.bsDef();
    const hab = (v.habits || []).map((h) => '<li><b>' + esc(h.title) + '</b>: ' + esc(h.text) + '</li>').join('');
    const evo = (v.evoBars || []).map((e) => esc(e.date) + ': ' + e.i).join(' · ');
    const html = '<!doctype html><html lang="es"><head><meta charset="utf-8"><title>' + esc(def.titulo) + '</title><style>body{font:15px/1.55 Arial,sans-serif;color:#222;max-width:640px;margin:32px auto;padding:0 20px}h1{font:600 24px Georgia,serif}h2{font:600 18px Georgia,serif;margin-top:24px}small{color:#666}</style></head><body>'
      + '<p><b>BríoSoma</b> · ' + esc(this.bsFmt(this.bsHoy())) + '</p><h1>' + esc(def.titulo) + '</h1>'
      + '<p>Índice: <b>' + v.index + ' de 100</b> · ' + esc(v.result.titulo) + '</p><p>' + esc(v.result.texto) + '</p>'
      + (v.sides ? '<p>Tu día: ' + v.dayIndex + ' de 100 · Tu noche: ' + v.nightIndex + ' de 100</p>' : '')
      + (evo ? '<h2>Tu evolución</h2><p>' + evo + '</p>' : '')
      + '<h2>' + esc(v.habitsTitle) + '</h2><ol>' + hab + '</ol>'
      + '<p>Próximo chequeo para comparar: desde el ' + esc(v.nextDate) + '.</p>'
      + '<p><small>' + esc(def.aviso) + '</small></p><script>onload=function(){print()}<\/script></body></html>';
    const w = window.open('', '_blank');
    if (w) { w.document.write(html); w.document.close(); }
    this.bsTrack('imprimir_chequeo');
  }

  /* ---------- ciclo de vida ---------- */
  constructor(props) {
    super(props);
    this.init();
    const all = this.bsLoadAll();
    this.state = { step: -1, answers: [], all, save: '', cG: false, cN: false, msg: '', email: '', consulta: '', aviso: '', defs: null };
    this.bsCargar();
  }
  componentDidMount() {
    this.startVideos = () => {
      document.querySelectorAll('video').forEach((v) => {
        if (v.dataset.ready) return;
        v.dataset.ready = '1';
        v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true;
        v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
        const go = () => { const p = v.play(); if (p && p.catch) p.catch(() => {}); };
        if ('IntersectionObserver' in window) {
          new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) go(); else v.pause(); }), { threshold: 0.2 }).observe(v);
        }
        go();
      });
    };
    this.startVideos();
    this.videoTimer = setInterval(this.startVideos, 1000);
  }
  componentWillUnmount() { clearInterval(this.videoTimer); }

  renderVals() {
    const M = this.MOTOR, def = this.bsDef(), Q = def.preguntas, N = Q.length;
    const { step, answers } = this.state;
    const all = this.state.all || {}, h = Array.isArray(all[this.QUIZ]) ? all[this.QUIZ] : [];
    const t = this.bsHoy(), res = step >= N;
    const logged = !!(this.bsSesion() && this.state.email);

    // Respuestas ya dadas en otro chequeo en los últimos 21 días
    const recientes = [];
    Object.keys(all).forEach((q) => (all[q] || []).forEach((e) => { if (q !== this.QUIZ && e.k) recientes.push({ fecha: e.d, claves: e.k }); }));
    const pre = M.premarcar(def, recientes, t);
    // respuestas dadas en otro celular o compu: las trae el servidor
    const sp = this.state.srv && this.state.srv.premarcadas && this.state.srv.premarcadas[this.QUIZ];
    if (Array.isArray(sp)) sp.forEach((x, i) => { if (pre[i] == null && x != null) pre[i] = x; });

    // Chequeos abiertos (los nuevos se abren de a uno por vuelta de 21 días)
    const fechas = []; Object.keys(all).forEach((q) => (all[q] || []).forEach((e) => fechas.push(e.d)));
    const abiertos = M.desbloqueados(fechas, t, this.state.indice || this.INDICE);
    const bloqueado = !abiertos.includes(this.QUIZ);

    const ev = res ? M.evaluar(def, answers) : null;
    const lp = h[h.length - 1];
    const cur = res ? lp : null, prev = res && h.length > 1 ? h[h.length - 2] : null;
    const v = {
      def, isIntro: step === -1 && !bloqueado, isLocked: step === -1 && bloqueado, isQuestion: step >= 0 && step < N, isResult: res,
      aviso: this.state.aviso, hasAviso: !!this.state.aviso, logged, email: this.state.email,
      hasHist: !!lp && !res, backText: '', backSub: '', hasPrev: !!prev, evoText: '', evoSides: '', evoBars: [], evoAria: '', changes: [], hasChanges: false,
    };
    if (lp) {
      const start = lp.p || lp.d, next = M.sumarDias(start, 21);
      v.backText = 'Tu último chequeo fue el ' + this.bsFmt(lp.d) + ', con un índice de ' + lp.i + '.';
      v.backSub = M.dias(start, t) < 21 ? 'Tu próximo chequeo para comparar es desde el ' + this.bsFmt(next) + '. Si lo hacés hoy, reemplaza el de este período.'
        : 'Ya pasaron ' + M.dias(lp.d, t) + ' días: es un buen momento para ver cómo cambió.';
    }
    v.nextDate = this.bsFmt(M.sumarDias(res && cur ? (cur.p || cur.d) : t, 21));
    // Cuándo se abre (para un chequeo todavía cerrado)
    if (bloqueado) {
      const orden = (this.state.indice || this.INDICE).orden_desbloqueo, pos = orden.indexOf(this.QUIZ);
      const primero = fechas.slice().sort()[0];
      v.lockText = primero ? 'Se abre en tu ' + (pos + 2) + 'ª vuelta de chequeos, desde el ' + this.bsFmt(M.sumarDias(primero, 21 * (pos + 1))) + ', si para entonces hiciste uno en cada vuelta.'
        : 'Se abre después de tu primer chequeo, en tu próxima vuelta de 21 días.';
      v.abiertosLinks = abiertos.map((id) => ({ titulo: (this.bsDef(id) || {}).titulo || id, href: (this.bsDef(id) || {}).ruta || '/' }));
    }
    if (prev) {
      const dlt = cur.i - prev.i;
      v.evoText = dlt > 0 ? 'Tu índice subió ' + dlt + ' puntos desde el ' + this.bsFmt(prev.d) + '.'
        : dlt < 0 ? 'Tu índice bajó ' + (-dlt) + ' puntos desde el ' + this.bsFmt(prev.d) + '. Revisá qué cambió y volvé a los hábitos de abajo.'
        : 'Tu índice se mantiene igual que el ' + this.bsFmt(prev.d) + '.';
      if (prev.day != null && cur.day != null) {
        const sg = (n) => (n > 0 ? '+' : '') + n;
        v.evoSides = 'Tu día: ' + prev.day + ' → ' + cur.day + ' (' + sg(cur.day - prev.day) + '). Tu noche: ' + prev.night + ' → ' + cur.night + ' (' + sg(cur.night - prev.night) + ').';
      }
      const shown = h.slice(-6);
      v.evoBars = shown.map((e, k) => ({ i: e.i, date: this.bsFmt(e.d),
        style: 'width: 100%; max-width: 44px; border-radius: 8px 8px 0 0; height: ' + Math.max(4, Math.round(e.i * 1.2)) + 'px; background: ' + (k === shown.length - 1 ? '#A86344' : '#37644D') + ';' }));
      v.evoAria = 'Índice en cada chequeo: ' + shown.map((e) => this.bsFmt(e.d) + ' ' + e.i).join(', ');
      v.changes = Q.map((q, k) => ({ q: q.texto, o: q.opciones, a: prev.a[k], b: cur.a[k] }))
        .filter((c) => c.a != null && c.b != null && c.a !== c.b).sort((x, y) => (x.b - x.a) - (y.b - y.a)).slice(0, 4)
        .map((c) => ({ q: c.q, from: c.o[c.a], to: c.o[c.b] }));
      v.hasChanges = v.changes.length > 0;
    }

    // Pregunta actual (con la respuesta ya marcada si la diste hace poco en otro chequeo)
    const sel = step >= 0 && step < N ? (answers[step] != null ? answers[step] : pre[step]) : null;
    v.preMarked = step >= 0 && step < N && answers[step] == null && pre[step] != null;
    v.q = step >= 0 && step < N ? Q[step] : Q[0];
    v.qNum = step + 1; v.qTotal = N;
    v.barStyle = 'height: 8px; border-radius: 4px; background: #A86344; width: ' + Math.round(((step + 1) / N) * 100) + '%;';
    const avanzar = (val) => {
      const next = answers.slice(); next[step] = val;
      if (step + 1 >= N) {
        const allN = this.bsRecord(next);
        this.setState({ answers: next, step: step + 1, all: allN, save: '' });
        setTimeout(() => { try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { window.scrollTo(0, 0); } }, 60);
        if (this.bsSesion()) setTimeout(() => this.bsGuardar(true), 0); // guardado automático
      } else this.setState({ answers: next, step: step + 1 });
    };
    v.options = step >= 0 && step < N ? v.q.opciones.map((label, val) => ({ label, pick: () => avanzar(val),
      style: 'min-height: 60px; width: 100%; text-align: left; padding: 14px 18px; border-radius: 14px; cursor: pointer; font-size: 17px; font-weight: 500; font-family: Montserrat, Arial, sans-serif; color: #17382C; '
        + (sel === val ? 'background: #E4ECE6; border: 2.5px solid #17382C;' : 'background: #FFFFFF; border: 1.5px solid #C9D6CC;') })) : [];
    v.keep = () => avanzar(pre[step]);
    v.back = () => this.setState({ step: step - 1 });
    v.start = () => this.setState({ step: 0, answers: [], save: '', msg: '', consulta: '' });
    v.restart = () => this.setState({ step: -1, answers: [], save: '', msg: '', consulta: '' });
    v.startLabel = h.length ? 'Hacer el chequeo de hoy' : 'Empezar';

    // Resultado
    if (ev) {
      v.index = ev.indice; v.result = ev; v.pro = ev.profesional;
      v.ringStyle = 'background: conic-gradient(#A86344 0% ' + ev.indice + '%, #37644D ' + ev.indice + '% 100%);';
      v.sides = ev.dia != null; v.dayIndex = ev.dia; v.nightIndex = ev.noche;
      v.dayBar = 'height: 10px; border-radius: 5px; background: #F8F7DE; width: ' + (ev.dia || 0) + '%;';
      v.nightBar = 'height: 10px; border-radius: 5px; background: #F8F7DE; width: ' + (ev.noche || 0) + '%;';
      const esc = def.escala || ['4', '3', '2', '1'];
      v.scale = esc.map((label, i) => ({ label, style: 'text-align: center; font-size: 11px; font-weight: 600; padding: 6px 2px; border-radius: 8px; '
        + (4 - ev.resultado === i ? 'background: #F8F7DE; color: #17382C;' : 'background: #37644D; color: #C9D6CC;') }));
      v.hasScale = !!def.escala;
      v.habits = ev.habitos.map((x) => ({ n: x.n, title: x.titulo, text: x.texto, why: x.porque, side: x.lado === 'dia' ? 'DE DÍA' : x.lado === 'noche' ? 'DE NOCHE' : '' }));
      v.habitsTitle = ev.resultado === 1 ? 'Tus ' + v.habits.length + ' hábitos para sostenerlo' : ev.resultado === 3 ? 'Tu plan de 3 semanas, de a un hábito' : 'Tus ' + v.habits.length + ' hábitos para esta semana';
      const P = this.PRODUCTOS || {};
      v.product = ev.producto && P[ev.producto] ? Object.assign({ text: ev.productoTexto }, P[ev.producto]) : null;
      v.hasProduct = !!v.product;
      v.especialidad = def.especialidad || 'medico';
      v.espTexto = { medico: 'un médico o médica', nutricionista: 'un nutricionista', entrenador: 'un entrenador', salud_mental: 'un profesional de la salud mental' }[v.especialidad];
    }
    v.onPrint = () => this.bsImprimir(v);
    v.onAgendar = () => this.bsAgendar();
    v.consultaElegir = this.state.consulta === '';
    v.consultaEnviada = this.state.consulta === 'enviada';
    v.pedirConsulta = () => this.bsConsulta(v.especialidad || 'medico');

    // Guardado
    const cas = this.state.casillas || this.CASILLAS;
    v.casG = cas.guardar.replace(/ Ver política de privacidad\.$/, '') + '\u00a0'; v.casN = cas.novedades;
    v.cG = !!this.state.cG; v.cN = !!this.state.cN; v.msg = this.state.msg; v.hasMsg = !!this.state.msg;
    v.toggleG = () => this.setState({ cG: !this.state.cG, msg: '' });
    v.toggleN = () => this.setState({ cN: !this.state.cN });
    v.guardar = () => this.bsGuardar(false);
    v.showForm = !logged && (this.state.save === '' || this.state.save === 'error');
    v.saving = this.state.save === 'guardando';
    v.pendiente = this.state.save === 'pendiente';
    v.mailEnviado = this.state.mailEnviado || '';
    v.guardadoAuto = logged && (this.state.save === 'guardado' || this.state.save === 'guardando');
    v.saveError = logged && this.state.save === 'error';
    v.reintentar = () => this.bsGuardar(true);
    v.baja = this.state.baja || '';
    v.hasBaja = !!this.state.baja;
    v.pedirEnlace = () => this.bsPedirEnlace();
    v.enlacePedido = this.state.enlacePedido || '';
    v.noEnlace = !this.state.enlacePedido;
    v.panelHref = '/mis-chequeos/';
    return v;
  }
}
var __r = Component.prototype.renderVals;
Component.prototype.renderVals = function () { return BS.enhance("Vinculos.dc.html", this, __r.call(this)); };
return Component; } });
BS.register("AlcoholTabaco.dc.html", { tpl: "<div class=\"bs-page bs-page-alcoholtabaco\" style=\"width: 100%; box-sizing: border-box; background: #FFFFFF; font-family: Montserrat, Arial, sans-serif; color: #36454F; font-size: 17px; line-height: 1.55\">\n\n<header style=\"display: flex; align-items: center; justify-content: space-between; padding: 14px 16px; border-bottom: 1px solid #E6E4CF\">\n<a href=\"/\" style=\"font-family: Lora, Georgia, serif; font-size: 22px; font-weight: 600; color: #17382C; text-decoration: none\">BríoSoma</a>\n<a href=\"/mis-chequeos/\" style=\"font-size: 14px; font-weight: 600; white-space: nowrap; color: #37644D\">Mis chequeos</a>\n</header>\n\n<sc-if value=\"{{ hasAviso }}\" hint-placeholder-val=\"{{ false }}\">\n<div role=\"status\" style=\"margin: 12px 16px 0; padding: 12px 14px; border-radius: 12px; background: #E4ECE6; color: #17382C; font-size: 15px; font-weight: 600\">{{ aviso }}</div>\n</sc-if>\n\n<sc-if value=\"{{ isIntro }}\" hint-placeholder-val=\"{{ true }}\">\n<section style=\"display: flex; flex-direction: column; gap: 14px; padding: 0 0 24px\">\n<div style=\"height: 260px; background: #E4ECE6\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/chequeo-alcohol.jpg\" alt=\"\" style=\"width: 100%; height: 100%; object-fit: cover; display: block\"></div>\n<div style=\"padding: 8px 16px 0; display: flex; flex-direction: column; gap: 12px\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #37644D\">8 PREGUNTAS · 2 MINUTOS · 5 RESPUESTAS</p>\n<h1 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 30px; line-height: 1.2; color: #17382C\">¿Cómo te llevás con el alcohol y el tabaco?</h1>\n<p style=\"margin: 0\">Pensá en las últimas 3 semanas. Nadie te juzga: es para que veas tus hábitos con claridad. Cada pregunta tiene 5 respuestas, de la mejor a la más difícil. Al final ves tu índice, los hábitos que más te pueden ayudar y, si ya lo hiciste antes, cómo cambió. No te pedimos ningún dato para empezar.</p>\n<sc-if value=\"{{ hasHist }}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"padding: 14px 16px; border-radius: 14px; background: #F8F7DE; display: flex; flex-direction: column; gap: 6px\">\n<p style=\"margin: 0\"><b>Hola de nuevo.</b> {{ backText }}</p>\n<p style=\"margin: 0; font-size: 13px\">{{ backSub }}</p>\n</div>\n</sc-if>\n<button type=\"button\" onClick=\"{{ start }}\" style=\"height: 56px; border-radius: 28px; border: none; background: #17382C; color: #FFFFFF; font-size: 18px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">{{ startLabel }}</button>\n<p style=\"margin: 0; font-size: 13px\">Es un autochequeo orientativo, no un diagnóstico.</p>\n</div>\n</section>\n</sc-if>\n\n<sc-if value=\"{{ isLocked }}\" hint-placeholder-val=\"{{ false }}\">\n<section style=\"display: flex; flex-direction: column; gap: 14px; padding: 0 0 24px\">\n<div style=\"height: 260px; background: #E4ECE6\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/chequeo-alcohol.jpg\" alt=\"\" style=\"width: 100%; height: 100%; object-fit: cover; display: block\"></div>\n<div style=\"padding: 8px 16px 0; display: flex; flex-direction: column; gap: 12px\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #37644D\">SE ABRE MÁS ADELANTE</p>\n<h1 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 30px; line-height: 1.2; color: #17382C\">¿Cómo te llevás con el alcohol y el tabaco?</h1>\n<p style=\"margin: 0\">Los chequeos nuevos se abren de a uno, cada 21 días, para que trabajes un tema por vez. {{ lockText }}</p>\n<p style=\"margin: 0; font-weight: 600; color: #17382C\">Mientras tanto, podés hacer estos:</p>\n<sc-for list=\"{{ abiertosLinks }}\" as=\"l\" hint-placeholder-count=\"3\">\n<a href=\"{{ l.href }}\" style=\"min-height: 52px; border-radius: 14px; border: 1.5px solid #C9D6CC; display: flex; align-items: center; padding: 0 16px; font-weight: 600; text-decoration: none\">{{ l.titulo }}</a>\n</sc-for>\n</div>\n</section>\n</sc-if>\n\n<sc-if value=\"{{ isQuestion }}\" hint-placeholder-val=\"{{ false }}\">\n<section style=\"padding: 18px 16px 24px; display: flex; flex-direction: column; gap: 14px\">\n<div style=\"display: flex; justify-content: space-between; align-items: center\">\n<button type=\"button\" onClick=\"{{ back }}\" style=\"min-height: 44px; padding: 0 4px; border: none; background: transparent; color: #17382C; font-size: 15px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">← Atrás</button>\n<span style=\"font-size: 14px\">Pregunta {{ qNum }} de {{ qTotal }}</span>\n</div>\n<div style=\"height: 8px; border-radius: 4px; background: #E4ECE6\"><div style=\"{{ barStyle }}\"></div></div>\n<h2 style=\"margin: 8px 0 4px; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 26px; line-height: 1.25; color: #17382C\">{{ q.texto }}</h2>\n<sc-if value=\"{{ preMarked }}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"padding: 12px 14px; border-radius: 12px; background: #F8F7DE; display: flex; flex-direction: column; gap: 8px; font-size: 15px\">\n<span>Esto ya lo respondiste hace poco en otro chequeo. Lo dejamos marcado: si cambió, tocá otra respuesta.</span>\n<button type=\"button\" onClick=\"{{ keep }}\" style=\"align-self: flex-start; min-height: 48px; border-radius: 24px; border: 1.5px solid #17382C; background: #FFFFFF; color: #17382C; font-size: 15px; padding: 0 16px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Sigue igual</button>\n</div>\n</sc-if>\n<sc-for list=\"{{ options }}\" as=\"o\" hint-placeholder-count=\"5\">\n<button type=\"button\" onClick=\"{{ o.pick }}\" style=\"{{ o.style }}\">{{ o.label }}</button>\n</sc-for>\n</section>\n</sc-if>\n\n<sc-if value=\"{{ isResult }}\" hint-placeholder-val=\"{{ false }}\">\n<section style=\"display: flex; flex-direction: column\">\n<div style=\"padding: 24px 16px; background: #24372E; color: #F8F7DE; display: flex; flex-direction: column; gap: 10px\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #C9D6CC; text-align: center\">TU ÍNDICE DE ALCOHOL Y TABACO</p>\n<div style=\"align-self: center; width: 190px; height: 190px; border-radius: 95px; display: flex; align-items: center; justify-content: center; {{ ringStyle }}\">\n<div style=\"width: 156px; height: 156px; border-radius: 78px; background: #24372E; display: flex; flex-direction: column; align-items: center; justify-content: center\">\n<span style=\"font-family: Lora, Georgia, serif; font-weight: 600; font-size: 58px; line-height: 1\">{{ index }}</span>\n<span style=\"font-size: 14px; color: #C9D6CC\">de 100</span>\n</div>\n</div>\n<sc-if value=\"{{ hasScale }}\" hint-placeholder-val=\"{{ true }}\">\n<div style=\"display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 4px; margin-top: 6px\">\n<sc-for list=\"{{ scale }}\" as=\"b\" hint-placeholder-count=\"4\"><span style=\"{{ b.style }}\">{{ b.label }}</span></sc-for>\n</div>\n</sc-if>\n<h1 style=\"margin: 6px 0 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 30px; line-height: 1.2\">{{ result.titulo }}</h1>\n<p style=\"margin: 0\">{{ result.texto }}</p>\n</div>\n\n<sc-if value=\"{{ hasPrev }}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"margin: 16px 16px 0; padding: 16px; border-radius: 16px; border: 1px solid #C9D6CC; display: flex; flex-direction: column; gap: 12px\">\n<h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 24px; color: #17382C\">Tu evolución</h2>\n<p style=\"margin: 0\">{{ evoText }}</p>\n<sc-if value=\"{{ evoSides }}\" hint-placeholder-val=\"{{ false }}\"><p style=\"margin: 0; font-size: 15px\">{{ evoSides }}</p></sc-if>\n<div role=\"img\" aria-label=\"{{ evoAria }}\" style=\"display: flex; align-items: flex-end; gap: 10px; height: 170px; padding: 0 4px; border-bottom: 1px solid #E4ECE6\">\n<sc-for list=\"{{ evoBars }}\" as=\"e\" hint-placeholder-count=\"3\">\n<div style=\"flex: 1; min-width: 0; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; gap: 4px\">\n<span style=\"font-family: Lora, Georgia, serif; font-weight: 600; font-size: 18px; color: #17382C\">{{ e.i }}</span>\n<div style=\"{{ e.style }}\"></div>\n</div>\n</sc-for>\n</div>\n<div style=\"display: flex; gap: 10px; padding: 0 4px; margin-top: -6px\">\n<sc-for list=\"{{ evoBars }}\" as=\"e\" hint-placeholder-count=\"3\"><span style=\"flex: 1; min-width: 0; text-align: center; font-size: 12px; color: #5B6B63\">{{ e.date }}</span></sc-for>\n</div>\n<sc-if value=\"{{ hasChanges }}\" hint-placeholder-val=\"{{ true }}\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #37644D\">QUÉ CAMBIÓ EN TUS RESPUESTAS</p>\n<sc-for list=\"{{ changes }}\" as=\"ch\" hint-placeholder-count=\"3\">\n<div style=\"display: flex; flex-direction: column; gap: 2px; padding: 10px 12px; border-radius: 12px; background: #F8F7DE; font-size: 15px\">\n<span>{{ ch.q }}</span>\n<span style=\"font-weight: 600; color: #17382C\">{{ ch.from }} → {{ ch.to }}</span>\n</div>\n</sc-for>\n</sc-if>\n<p style=\"margin: 0; font-size: 13px\">Guardamos un resultado cada 21 días. Son tus propias respuestas: sirven para ver tu tendencia, no son una medición médica.</p>\n</div>\n</sc-if>\n\n<sc-if value=\"{{ pro }}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"margin: 16px 16px 0; padding: 14px 16px; border-radius: 14px; border: 2px solid #A86344; background: #FFFFFF; display: flex; flex-direction: column; gap: 6px\">\n<p style=\"margin: 0; font-weight: 600; color: #17382C\">Lo primero: consultá a un profesional</p>\n<p style=\"margin: 0; font-size: 15px\">Vale la pena que lo converses con {{ espTexto }}. Mientras tanto, estos hábitos te pueden ayudar.</p>\n</div>\n</sc-if>\n\n<div style=\"padding: 20px 16px 8px; display: flex; flex-direction: column; gap: 10px\">\n<h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 24px; color: #17382C\">{{ habitsTitle }}</h2>\n<p style=\"margin: 0; font-size: 15px\">Ordenados según tus respuestas: arriba, los que más te pueden ayudar.</p>\n<sc-for list=\"{{ habits }}\" as=\"h\" hint-placeholder-count=\"5\">\n<div style=\"display: flex; gap: 12px; padding: 14px; border-radius: 14px; background: #F8F7DE\">\n<span style=\"width: 32px; height: 32px; flex-shrink: 0; border-radius: 16px; background: #17382C; color: #FFFFFF; font-weight: 700; display: flex; align-items: center; justify-content: center; font-size: 15px\">{{ h.n }}</span>\n<span style=\"display: flex; flex-direction: column; gap: 2px\">\n<sc-if value=\"{{ h.side }}\" hint-placeholder-val=\"{{ false }}\"><span style=\"font-size: 12px; font-weight: 700; letter-spacing: 0.08em; color: #5E5A8B\">{{ h.side }}</span></sc-if>\n<span style=\"font-weight: 600; color: #17382C\">{{ h.title }}</span>\n<span style=\"font-size: 15px\">{{ h.text }}</span>\n<sc-if value=\"{{ h.why }}\" hint-placeholder-val=\"{{ false }}\"><span style=\"font-size: 13px; font-weight: 600; color: #A86344\">{{ h.why }}</span></sc-if>\n</span>\n</div>\n</sc-for>\n</div>\n\n<sc-if value=\"{{ hasProduct }}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"margin: 8px 16px 0; border-radius: 14px; border: 1px solid #C9D6CC; overflow: hidden; display: flex; flex-direction: column\">\n<img src=\"{{ product.img }}\" alt=\"{{ product.alt }}\" loading=\"lazy\" style=\"width: 100%; aspect-ratio: 4 / 5; max-height: 460px; object-fit: cover; display: block; background: #EBE5E0\">\n<div style=\"padding: 16px; display: flex; flex-direction: column; gap: 10px\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #37644D\">UN HÁBITO QUE ACOMPAÑA A LOS DEMÁS</p>\n<p style=\"margin: 0; font-size: 15px\">{{ product.text }}</p>\n<a href=\"{{ product.href }}\" style=\"min-height: 52px; border-radius: 26px; background: #17382C; color: #FFFFFF; font-weight: 600; font-size: 16px; display: flex; align-items: center; justify-content: center; text-decoration: none\">{{ product.link }}</a>\n</div>\n</div>\n</sc-if>\n\n<div style=\"margin: 20px 16px 0; padding: 18px 16px; border-radius: 16px; background: #17382C; color: #F8F7DE; display: flex; flex-direction: column; gap: 10px\">\n<sc-if value=\"{{ showForm }}\" hint-placeholder-val=\"{{ true }}\">\n<p style=\"margin: 0; font-family: Lora, Georgia, serif; font-size: 21px\">¿Guardamos tu resultado?</p>\n<p style=\"margin: 0; font-size: 15px\">Así ves tu evolución en cualquier celular o compu, y te avisamos el {{ nextDate }} para que vuelvas a hacerlo y compares. Te mandamos un mail con un enlace para confirmar: no hace falta contraseña.</p>\n<label for=\"mail-c\" style=\"font-size: 14px\">Tu mail</label>\n<input id=\"mail-c\" type=\"email\" autocomplete=\"email\" placeholder=\"nombre@mail.com\" style=\"height: 48px; border-radius: 10px; border: none; padding: 0 12px; font-size: 16px; font-family: Montserrat, Arial, sans-serif\">\n<label style=\"display: flex; gap: 10px; align-items: flex-start; font-size: 14px; cursor: pointer\"><input type=\"checkbox\" name=\"bs-guardar\" checked=\"{{ cG }}\" onClick=\"{{ toggleG }}\" style=\"width: 22px; height: 22px; flex-shrink: 0; margin: 1px 0 0\"><span>{{ casG }} <a href=\"/politica-de-privacidad/\" style=\"color: #F8F7DE; font-weight: 600\">Ver política de privacidad</a>.</span></label>\n<label style=\"display: flex; gap: 10px; align-items: flex-start; font-size: 14px; cursor: pointer\"><input type=\"checkbox\" name=\"bs-novedades\" checked=\"{{ cN }}\" onClick=\"{{ toggleN }}\" style=\"width: 22px; height: 22px; flex-shrink: 0; margin: 1px 0 0\"><span>{{ casN }} (Opcional)</span></label>\n<sc-if value=\"{{ hasMsg }}\" hint-placeholder-val=\"{{ false }}\"><p role=\"alert\" style=\"margin: 0; font-size: 14px; font-weight: 600; color: #F2C7B3\">{{ msg }}</p></sc-if>\n<button type=\"button\" onClick=\"{{ guardar }}\" style=\"height: 52px; border-radius: 26px; border: none; background: #A86344; color: #FFFFFF; font-size: 17px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Guardar y avisarme</button>\n<sc-if value=\"{{ noEnlace }}\" hint-placeholder-val=\"{{ true }}\">\n<p style=\"margin: 6px 0 0; font-size: 14px\">¿Ya guardaste antes con tu mail? Escribilo y te mandamos un enlace para entrar.</p>\n<div style=\"display: flex; gap: 8px\">\n<input name=\"bs-entrar\" type=\"email\" autocomplete=\"email\" placeholder=\"nombre@mail.com\" aria-label=\"Tu mail para entrar\" style=\"flex: 1; min-width: 0; height: 44px; border-radius: 10px; border: none; padding: 0 12px; font-size: 16px; font-family: Montserrat, Arial, sans-serif\">\n<button type=\"button\" onClick=\"{{ pedirEnlace }}\" style=\"height: 44px; border-radius: 22px; border: 1.5px solid #F8F7DE; background: transparent; color: #F8F7DE; font-size: 14px; padding: 0 14px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Entrar</button>\n</div>\n</sc-if>\n<sc-if value=\"{{ enlacePedido }}\" hint-placeholder-val=\"{{ false }}\"><p style=\"margin: 0; font-size: 14px; font-weight: 600\">Si {{ enlacePedido }} tiene chequeos guardados, te llega un enlace en unos minutos. Revisá también la carpeta de spam.</p></sc-if>\n</sc-if>\n<sc-if value=\"{{ saving }}\" hint-placeholder-val=\"{{ false }}\"><p style=\"margin: 0; font-weight: 600\">Guardando…</p></sc-if>\n<sc-if value=\"{{ pendiente }}\" hint-placeholder-val=\"{{ false }}\">\n<p style=\"margin: 0; font-family: Lora, Georgia, serif; font-size: 21px\">Revisá tu mail</p>\n<p style=\"margin: 0; font-size: 15px\">Te mandamos un enlace a <b>{{ mailEnviado }}</b>. Tocalo para confirmar y tu resultado queda guardado. Vence en una hora; si no llega, revisá la carpeta de spam.</p>\n</sc-if>\n<sc-if value=\"{{ guardadoAuto }}\" hint-placeholder-val=\"{{ false }}\">\n<p style=\"margin: 0; font-family: Lora, Georgia, serif; font-size: 21px\">Guardado en tu historial</p>\n<p style=\"margin: 0; font-size: 15px\">Quedó guardado con {{ email }}. Te avisamos el {{ nextDate }} para que lo repitas.</p>\n<a href=\"/mis-chequeos/\" style=\"color: #F8F7DE; font-weight: 600\">Ver todos mis chequeos</a>\n</sc-if>\n<sc-if value=\"{{ saveError }}\" hint-placeholder-val=\"{{ false }}\">\n<p style=\"margin: 0; font-size: 15px\">No pudimos guardarlo ahora. Quedó en este celular o compu.</p>\n<button type=\"button\" onClick=\"{{ reintentar }}\" style=\"height: 48px; border-radius: 24px; border: none; background: #A86344; color: #FFFFFF; font-size: 16px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Probar de nuevo</button>\n</sc-if>\n</div>\n\n<div style=\"padding: 18px 16px 0; display: flex; flex-direction: column; gap: 10px\">\n<button type=\"button\" onClick=\"{{ onAgendar }}\" style=\"min-height: 48px; border-radius: 24px; border: 1.5px solid #17382C; background: #FFFFFF; color: #17382C; font-size: 15px; padding: 0 16px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Agendar el próximo chequeo ({{ nextDate }})</button>\n<button type=\"button\" onClick=\"{{ onPrint }}\" style=\"min-height: 48px; border-radius: 24px; border: 1.5px solid #17382C; background: #FFFFFF; color: #17382C; font-size: 15px; padding: 0 16px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Imprimir o guardar el resumen</button>\n<sc-if value=\"{{ consultaElegir }}\" hint-placeholder-val=\"{{ true }}\">\n<button type=\"button\" onClick=\"{{ pedirConsulta }}\" style=\"min-height: 48px; border-radius: 24px; border: 1.5px solid #17382C; background: #FFFFFF; color: #17382C; font-size: 15px; padding: 0 16px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Quiero hablar con un profesional</button>\n</sc-if>\n<sc-if value=\"{{ consultaEnviada }}\" hint-placeholder-val=\"{{ false }}\">\n<p style=\"margin: 0; padding: 12px 14px; border-radius: 12px; background: #F8F7DE; font-size: 15px\">Gracias, lo anotamos. Te recomendamos hablarlo con {{ espTexto }}: llevá este resumen impreso a la consulta.</p>\n</sc-if>\n</div>\n\n<div style=\"padding: 18px 16px 32px; display: flex; flex-direction: column; gap: 10px\">\n<p style=\"margin: 0; font-weight: 600; color: #17382C\">Volvé a hacerlo en 21 días y mirá tu evolución.</p>\n<button type=\"button\" onClick=\"{{ restart }}\" style=\"min-height: 48px; border-radius: 24px; border: 1.5px solid #17382C; background: #FFFFFF; color: #17382C; font-size: 15px; padding: 0 16px; font-family: Montserrat, Arial, sans-serif; cursor: pointer; font-weight: 600\">Hacerlo de nuevo</button>\n<sc-if value=\"{{ hasBaja }}\" hint-placeholder-val=\"{{ false }}\"><a href=\"{{ baja }}\" style=\"font-size: 13px\">Dejar de recibir avisos o borrar mis datos</a></sc-if>\n<p style=\"margin: 0; font-size: 13px\">Este autochequeo es orientativo y no reemplaza la consulta con un profesional de la salud. </p>\n</div>\n</section>\n</sc-if>\n\n\n\n<footer style=\"padding: 4px 16px 32px; background: #17382C; color: #F8F7DE\">\n<div style=\"grid-column: 1 / -1; margin-top: 18px; padding-top: 18px; border-top: 1px solid #37644D; display: flex; flex-direction: column; gap: 12px; font-size: 13px; line-height: 1.5; color: #C9D6CC\">\n<div style=\"display: flex; flex-direction: column; gap: 8px\"><span style=\"font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: #F8F7DE\">MEDIOS DE PAGO</span><div style=\"display: flex; flex-wrap: wrap; gap: 6px\" aria-label=\"Medios de pago\"><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/b937c93e17.png\" alt=\"Mercado Pago\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/87b57bba3d.png\" alt=\"Visa\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/edc90be409.png\" alt=\"Mastercard\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/ca19bde2c0.png\" alt=\"American Express\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/80c0ff649b.png\" alt=\"Diners Club\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/af7006e633.png\" alt=\"Banelco\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/5828757099.png\" alt=\"Cabal\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/99f1091980.png\" alt=\"Link\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/b8960ea4d0.png\" alt=\"Naranja X\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/bc11b1d0be.png\" alt=\"Nativa\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/02419fec81.png\" alt=\"Cencosud\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/ecfe785188.png\" alt=\"Argencard\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/1aaf53f009.png\" alt=\"Cabal Débito\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/1279c76687.png\" alt=\"Provincia NET\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/a34223ab1a.png\" alt=\"Maestro\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/dc8fa6c066.png\" alt=\"Visa Débito\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/74dd55fb50.png\" alt=\"Pago Fácil\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/be977954be.png\" alt=\"Rapipago\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span></div><span style=\"font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: #F8F7DE\">ENVÍOS</span><div style=\"display: flex; flex-wrap: wrap; gap: 6px\" aria-label=\"Envíos\"><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 80px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/e890c634ca.png\" alt=\"Bluemail\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span></div></div>\n<div style=\"display: flex; flex-wrap: wrap; gap: 10px 18px; align-items: center\">\n<a href=\"/contacto/?order_cancellation_without_id=true\" style=\"display: inline-flex; align-items: center; min-height: 44px; padding: 0 16px; border-radius: 22px; border: 1.5px solid #F8F7DE; color: #F8F7DE; font-weight: 600; font-size: 14px; text-decoration: none\">Botón de arrepentimiento</a>\n<a href=\"/terminos-y-condiciones/\" style=\"color: #F8F7DE\">Términos y condiciones</a>\n<a href=\"/politica-de-privacidad/\" style=\"color: #F8F7DE\">Política de privacidad</a>\n<a href=\"/politica-de-devolucion/\" style=\"color: #F8F7DE\">Cambios y devoluciones</a>\n<a href=\"/nuestra-filosofia/\" style=\"color: #F8F7DE\">Quiénes somos</a>\n\n</div>\n<div style=\"display: flex; gap: 14px; align-items: flex-start\">\n<a href=\"http://qr.afip.gob.ar/?qr=2ixuvOLV6cM0JWPS6Zj6Yw,,\" target=\"_F960AFIPInfo\" rel=\"noopener\" style=\"flex-shrink: 0; display: block; width: 64px; background: #FFFFFF; border-radius: 6px; overflow: hidden\"><img src=\"https://www.afip.gob.ar/images/f960/DATAWEB.jpg\" alt=\"Data Fiscal\" border=\"0\" style=\"width: 64px; height: auto; display: block\"></a>\n<p style=\"margin: 0\">BRIOSOMA S.R.L. · CUIT 30-71906101-6 · IVA Responsable Inscripto · Nicaragua 4817, Ciudad Autónoma de Buenos Aires · <a href=\"mailto:info@briosoma.com.ar\" style=\"color: #F8F7DE\">info@briosoma.com.ar</a> · Tel. y WhatsApp <a href=\"https://wa.me/5491121686310\" style=\"color: #F8F7DE\">11 2168-6310</a></p>\n</div>\n<p style=\"margin: 0\">Defensa de las y los consumidores: para reclamos ingresá <a href=\"https://www.argentina.gob.ar/produccion/defensadelconsumidor/formulario\" style=\"color: #F8F7DE\">aquí</a>. En la Ciudad de Buenos Aires, línea gratuita 147.</p>\n<p style=\"margin: 0\">© 2026 BríoSoma. Precios en pesos argentinos con IVA incluido.</p>\n</div>\n</footer>\n</div>", logic: function (DCLogic, BS) {
// BríoSoma · Motor de autochequeos (lo usan el servidor y la web, el mismo código).
// Recibe la definición de un chequeo (definiciones/*.json) y las 8 respuestas (0 = mejor, 4 = más difícil).

const BS_MOTOR = (() => {
  const DIAS = 21;
  const iso = (d) => new Date(d).toISOString().slice(0, 10);
  const sumarDias = (f, n) => { const d = new Date(f + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return iso(d); };
  const dias = (a, b) => Math.round((new Date(b + "T12:00:00Z") - new Date(a + "T12:00:00Z")) / 86400000);
  const pct = (pts, max) => Math.round(((max - pts) / max) * 100);

  function validarRespuestas(def, r) {
    if (!Array.isArray(r) || r.length !== def.preguntas.length) return null;
    const out = r.map((x) => Number(x));
    return out.every((x) => Number.isInteger(x) && x >= 0 && x <= 4) ? out : null;
  }

  // Resultado completo de un chequeo
  function evaluar(def, respuestas) {
    const a = validarRespuestas(def, respuestas);
    if (!a) return null;
    const max = a.length * 4;
    const puntos = a.reduce((s, v) => s + v, 0);
    const indice = pct(puntos, max);
    const nb = def.bandas.findIndex((b) => puntos <= b.max);
    const banda = def.bandas[nb < 0 ? def.bandas.length - 1 : nb];
    const resultado = (nb < 0 ? def.bandas.length - 1 : nb) + 1; // 1 = mejor ... 4 = peor
    const out = { indice, puntos, resultado, titulo: banda.titulo || "", texto: banda.texto || "",
      profesional: !!banda.profesional, dia: null, noche: null, lado_bajo: null, producto: null, productoTexto: "" };

    // Lados día / noche (chequeo de ritmo)
    const lados = def.preguntas.some((q) => q.lado);
    if (lados) {
      const sum = (l) => a.reduce((s, v, i) => s + (def.preguntas[i].lado === l ? v : 0), 0);
      const nDia = def.preguntas.filter((q) => q.lado === "dia").length * 4;
      const nNoche = def.preguntas.filter((q) => q.lado === "noche").length * 4;
      const pd = sum("dia"), pn = sum("noche");
      out.dia = pct(pd, nDia); out.noche = pct(pn, nNoche);
      if (def.profesionalDesde != null) out.profesional = puntos >= def.profesionalDesde;
      const p = def.producto || {};
      let tipo = "equilibrio";
      if (puntos > (p.sinProductoHasta ?? 8)) {
        if (pd - pn >= (p.diferencia ?? 4)) tipo = "dia";
        else if (pn - pd >= (p.diferencia ?? 4)) tipo = "noche";
        else tipo = "ambos";
      }
      const t = (def.tipos || {})[tipo] || {};
      out.titulo = t.titulo || out.titulo; out.texto = t.texto || out.texto;
      if (tipo !== "equilibrio") {
        out.lado_bajo = tipo;
        out.producto = tipo === "dia" ? "FOCUS" : tipo === "noche" ? "NOCTIS" : "PROTOCOLO";
        out.productoTexto = t.productoTexto || "";
        if (out.profesional && def.productoProfesional) {
          const nombre = out.producto === "PROTOCOLO" ? "el Protocolo Circadiano" : out.producto;
          out.productoTexto = def.productoProfesional.replace("{producto}", nombre);
        }
      }
    } else if (def.producto && def.producto.tipo === "fijo" && resultado >= 2) {
      // Producto desde el segundo resultado (regla de Diego)
      out.producto = def.producto.valor;
      out.lado_bajo = def.producto.lado || null;
      out.productoTexto = banda.productoTexto || "";
    }

    // Hábitos ordenados según la respuesta más difícil de sus preguntas
    const cuantos = banda.habitos || 5;
    out.habitos = def.habitos
      .map((h, k) => ({ k, h, rel: Math.max(...h.rel.map((i) => a[i] || 0)) }))
      .sort((x, y) => y.rel - x.rel || x.k - y.k)
      .slice(0, cuantos)
      .map((x, i) => ({ n: i + 1, titulo: x.h.titulo, texto: x.h.texto, lado: x.h.lado || null, porque: x.rel >= 3 ? x.h.porque : "" }));
    return out;
  }

  // Período de 21 días: si el último resultado empezó hace menos de 21 días, se reemplaza y conserva el inicio.
  function periodo(ultimoInicio, hoy) {
    if (ultimoInicio && dias(ultimoInicio, hoy) < DIAS) return ultimoInicio;
    return hoy;
  }

  // Índice de Autonomía: promedio del último índice de cada pilar completado
  function autonomia(ultimosPorChequeo, defs) {
    const porPilar = {};
    for (const [id, r] of Object.entries(ultimosPorChequeo)) {
      const def = defs[id]; if (!def || !r) continue;
      const p = def.pilar || id;
      if (!porPilar[p] || r.fecha > porPilar[p].fecha) porPilar[p] = r;
    }
    const v = Object.values(porPilar).map((r) => r.indice);
    return v.length ? { indice: Math.round(v.reduce((s, x) => s + x, 0) / v.length), pilares: v.length } : { indice: null, pilares: 0 };
  }

  // Chequeos nuevos abiertos: uno por cada vuelta de 21 días con actividad, desde el primer resultado
  function desbloqueados(fechas, hoy, indice) {
    const base = (indice && indice.siempre_abiertos) || [];
    const orden = (indice && indice.orden_desbloqueo) || [];
    if (!fechas.length) return base.slice();
    const primero = fechas.slice().sort()[0];
    const actual = Math.floor(dias(primero, hoy) / DIAS);
    const vueltas = new Set(fechas.map((f) => Math.floor(dias(primero, f) / DIAS)).filter((n) => n < actual));
    return base.concat(orden.slice(0, Math.min(orden.length, vueltas.size)));
  }

  // Respuestas ya dadas (en otro chequeo) en los últimos 21 días, por clave de pregunta
  function premarcar(def, recientes, hoy) {
    const m = {};
    for (const r of recientes) {
      if (dias(r.fecha, hoy) >= DIAS || !r.claves) continue;
      for (const [k, v] of Object.entries(r.claves)) if (!(k in m) || r.fecha > m[k].fecha) m[k] = { v, fecha: r.fecha };
    }
    return def.preguntas.map((q) => (q.clave in m ? m[q.clave].v : null));
  }

  return { DIAS, iso, sumarDias, dias, evaluar, periodo, autonomia, desbloqueados, premarcar, validarRespuestas };
})();
/* BríoSoma · lógica común de los autochequeos (v2). La usan las 8 páginas; cada una fija this.QUIZ.
   Definiciones: vienen del servidor (/chequeo/definiciones) y la página trae una copia por si no responde.
   Historial local: localStorage bs_chequeos_v1 {quiz: [{d, p, a, i, r, day?, night?, k}]}; sesión: bs_chequeos_sesion. */
class Component extends DCLogic {
  init() {
    this.QUIZ = "sustancias";
    this.MOTOR = BS_MOTOR;
    this.DEFS = {"alimentacion": {"id": "alimentacion", "titulo": "Autochequeo de alimentación", "ruta": "/chequeo-alimentacion/"}, "descanso": {"id": "descanso", "titulo": "Autochequeo de descanso", "ruta": "/chequeo-descanso/"}, "energia": {"id": "energia", "titulo": "Autochequeo de energía mental", "ruta": "/chequeo-energia/"}, "estres": {"id": "estres", "titulo": "Autochequeo de estrés", "ruta": "/chequeo-estres/"}, "movimiento": {"id": "movimiento", "titulo": "Autochequeo de movimiento", "ruta": "/chequeo-movimiento/"}, "ritmo": {"id": "ritmo", "titulo": "Autochequeo de ritmo", "ruta": "/chequeo-ritmo/"}, "vinculos": {"id": "vinculos", "titulo": "Autochequeo de vínculos", "ruta": "/chequeo-vinculos/"}, "sustancias": {"id": "sustancias", "version": 1, "pilar": "sustancias", "titulo": "Autochequeo de alcohol y tabaco", "ruta": "/chequeo-alcohol-tabaco/", "pregunta": "¿Cómo te llevás con el alcohol y el tabaco?", "bajada": "Pensá en las últimas 3 semanas. Nadie te juzga: es para que veas tus hábitos con claridad.", "preguntas": [{"clave": "alcohol_dias", "texto": "¿Cuántos días por semana tomás alcohol?", "opciones": ["Ninguno", "1", "2 o 3", "4 a 6", "Todos los días"]}, {"clave": "alcohol_cantidad", "texto": "Los días que tomás, ¿cuántos vasos o copas tomás?", "opciones": ["No tomo", "1", "2", "3 o 4", "5 o más"]}, {"clave": "alcohol_ocasion", "texto": "¿Cuántas veces por mes tomás 4 tragos o más en una misma salida o comida?", "opciones": ["Nunca", "Menos de una vez", "Una vez", "2 o 3 veces", "Todas las semanas"]}, {"clave": "alcohol_dormir", "texto": "¿Tomás alcohol para relajarte o para dormir?", "opciones": ["Nunca", "Rara vez", "A veces", "Seguido", "Casi siempre"]}, {"clave": "alcohol_planes", "texto": "Cuando te juntás con gente, ¿el plan gira alrededor del alcohol?", "opciones": ["Nunca", "Rara vez", "A veces", "Seguido", "Siempre"]}, {"clave": "tabaco", "texto": "¿Fumás o vapeás?", "opciones": ["No", "Dejé hace más de un año", "Dejé hace poco", "De vez en cuando", "Todos los días"]}, {"clave": "humo_otros", "texto": "¿Estás cerca del humo de otros (en casa, el auto o el trabajo)?", "opciones": ["Nunca", "Rara vez", "A veces", "Seguido", "Todos los días"]}, {"clave": "energizantes", "texto": "¿Tomás bebidas energizantes?", "opciones": ["Nunca", "Rara vez", "Una por semana", "Varias por semana", "Todos los días"]}], "bandas": [{"titulo": "Hábitos en orden", "texto": "El alcohol y el tabaco ocupan poco lugar en tu vida. Estos hábitos te ayudan a sostenerlo.", "habitos": 3, "max": 8}, {"titulo": "Hábitos para revisar", "texto": "Hay algunos momentos de la semana para revisar. Con unos pocos cambios se nota la diferencia.", "habitos": 5, "max": 16}, {"titulo": "Hábitos frecuentes", "texto": "El alcohol o el tabaco están en muchos de tus días. Te proponemos sumar estos hábitos de a uno, en 3 semanas.", "habitos": 5, "max": 24}, {"titulo": "Hábitos muy presentes", "texto": "Tus respuestas muestran que el alcohol o el tabaco están muy presentes. Hablalo con un médico. También podés llamar a la línea 141 de SEDRONAR, gratuita y anónima, o a la línea para dejar de fumar del Ministerio de Salud.", "habitos": 5, "profesional": true, "max": 32}], "producto": null, "habitos": [{"titulo": "Dos días seguidos sin alcohol", "texto": "Elegí dos días fijos de la semana y respetalos.", "rel": [0], "porque": "Por cuántos días tomás"}, {"titulo": "Un vaso de agua entre copa y copa", "texto": "Tomás menos sin darte cuenta y al otro día te sentís mejor.", "rel": [1, 2], "porque": "Por cuánto tomás cada vez"}, {"titulo": "Otra forma de relajarte a la noche", "texto": "Un té, una ducha tibia o diez minutos de respiración lenta.", "rel": [3], "porque": "Por tu respuesta sobre relajarte"}, {"titulo": "Planes sin alcohol", "texto": "Una caminata, un café o un partido con amigos.", "rel": [4], "porque": "Por cómo son tus planes"}, {"titulo": "Un plan para dejar de fumar", "texto": "Elegí una fecha, contáselo a alguien y pedí ayuda a tu médico.", "rel": [5], "porque": "Por tu respuesta sobre el tabaco"}, {"titulo": "Casa y auto sin humo", "texto": "Un acuerdo con los que viven con vos: se fuma afuera.", "rel": [6], "porque": "Por el humo de otros"}, {"titulo": "Agua o infusiones en vez de energizantes", "texto": "Si necesitás un empujón, una caminata corta al aire libre.", "rel": [7], "porque": "Por tu respuesta sobre los energizantes"}], "especialidad": "medico", "aviso": "Este autochequeo es orientativo y no reemplaza la consulta con un profesional de la salud.", "desbloqueo": 5}};
    this.INDICE = {"version": 1, "orden_desbloqueo": ["movimiento", "alimentacion", "estres", "vinculos", "sustancias"], "siempre_abiertos": ["descanso", "energia", "ritmo"], "dias_periodo": 21};
    this.CASILLAS = {"guardar": "Acepto que BríoSoma guarde mis respuestas y resultados junto a mi mail para mostrarme mi evolución y avisarme cuándo repetir el chequeo, y recibir por mail un hábito por semana, el mail de cada chequeo con un producto relacionado y novedades de BríoSoma. Puedo darme de baja de los mails en cualquier momento. Los datos se guardan en servidores de Cloudflare, que pueden estar fuera de la Argentina, y puedo pedir que los borren cuando quiera. Mi mail también le llega cifrado a Meta, para medir la publicidad de BríoSoma. Ver política de privacidad.", "novedades": "Quiero una experiencia personalizada. Acepto que BríoSoma use mis resultados y mis respuestas de los chequeos para elegir qué consejos y contenidos darme en la web y en los mails. Aparte del producto relacionado que muestra cada chequeo, BríoSoma no los usa para ofertas ni para elegir anuncios. Sé que son datos sobre mi salud y mis hábitos. Puedo desmarcar esta casilla cuando quiera desde Mis chequeos."};
    this.CASILLAS_VERSION = "v2";
    this.PRODUCTOS = {};
  }

  /* ---------- utilidades ---------- */
  bsSrv() { return 'https://briosoma-chequeos.ceo-aa3.workers.dev'; }
  bsIso(d) { const x = new Date(d); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); }
  bsHoy() { return this.bsIso(new Date()); }
  bsFmt(iso) { const p = String(iso).split('-').map(Number); return p[2] + '/' + p[1]; }
  bsLoadAll() { try { const o = JSON.parse(localStorage.getItem('bs_chequeos_v1') || '{}'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } }
  bsSaveAll(o) { try { localStorage.setItem('bs_chequeos_v1', JSON.stringify(o)); } catch (e) {} }
  bsSesion() { try { return localStorage.getItem('bs_chequeos_sesion') || ''; } catch (e) { return ''; } }
  bsTrack(ev, p) { try { if (window.BS && BS.track) BS.track(ev, Object.assign({ origen: this.QUIZ }, p || {})); } catch (e) {} }
  bsDef(id) { return (this.state.defs || this.DEFS)[id || this.QUIZ]; }
  bsFetch(path, body) {
    const h = { 'content-type': 'application/json' };
    const s = this.bsSesion(); if (s) h.authorization = 'Bearer ' + s;
    return fetch(this.bsSrv() + path, body ? { method: 'POST', headers: h, body: JSON.stringify(body) } : { headers: h })
      .then((r) => r.json().then((j) => ({ status: r.status, j })));
  }

  /* Une el historial del servidor con el del navegador (un resultado por período, gana el más nuevo) */
  bsMerge(srv) {
    const all = this.bsLoadAll();
    Object.keys(srv || {}).forEach((q) => {
      const m = new Map();
      [...(Array.isArray(all[q]) ? all[q] : []), ...(srv[q] || [])].forEach((e) => { const p = e.p || e.d; const o = m.get(p); if (!o || e.d >= o.d) m.set(p, Object.assign({}, o || {}, e)); });
      all[q] = [...m.values()].sort((x, y) => String(x.p || x.d).localeCompare(String(y.p || y.d))).slice(-12);
    });
    this.bsSaveAll(all);
    return all;
  }
  bsClaves(id, a) { const d = this.bsDef(id); const k = {}; if (d) d.preguntas.forEach((q, i) => { k[q.clave] = a[i]; }); return k; }

  /* Guarda el resultado de hoy en el navegador (reemplaza el del período abierto) */
  bsRecord(a) {
    const M = this.MOTOR, def = this.bsDef(), all = this.bsLoadAll();
    const h = Array.isArray(all[this.QUIZ]) ? all[this.QUIZ] : [];
    const t = this.bsHoy(), ev = M.evaluar(def, a);
    const last = h[h.length - 1];
    const p = M.periodo(last && (last.p || last.d), t);
    const e = { d: t, p, a: a.slice(), i: ev.indice, r: ev.resultado, k: this.bsClaves(this.QUIZ, a) };
    if (ev.dia != null) { e.day = ev.dia; e.night = ev.noche; }
    if (last && (last.p || last.d) === p) h[h.length - 1] = e; else h.push(e);
    all[this.QUIZ] = h.slice(-12);
    this.bsSaveAll(all);
    return all;
  }

  /* ---------- servidor ---------- */
  bsCargar() {
    // definiciones nuevas (si cambió una versión)
    fetch(this.bsSrv() + '/chequeo/definiciones').then((r) => r.json()).then((j) => {
      if (!j || !Array.isArray(j.chequeos)) return;
      const defs = {}; j.chequeos.forEach((d) => { defs[d.id] = d; });
      if (defs[this.QUIZ]) this.setState({ defs, indice: j.indice || this.INDICE, casillas: (j.casillas_por_version && j.casillas_por_version[this.CASILLAS_VERSION]) || this.CASILLAS, casillasVersion: this.CASILLAS_VERSION });
      /* La página siempre muestra y manda su propia versión de los textos; del servidor solo toma esa misma versión */
    }).catch(() => {});
    // enlace del mail (?ingreso=...): entra sin contraseña
    let tk = '';
    try { tk = new URLSearchParams(location.search).get('ingreso') || ''; } catch (e) {}
    if (/^[a-f0-9]{48}$/.test(tk)) {
      try { history.replaceState(null, '', location.pathname); } catch (e) {}
      this.bsFetch('/chequeo/ingresar', { token: tk }).then(({ j }) => {
        if (j && j.ok && j.sesion) {
          try { localStorage.setItem('bs_chequeos_sesion', j.sesion); } catch (e) {}
          this.bsMerge(j.historial);
          this.setState({ all: this.bsLoadAll(), email: j.email, cons: j.consentimientos, baja: j.baja, srv: j, aviso: 'Listo, entraste. Tus chequeos quedan guardados en ' + j.email + '.' });
          /* Sin Lead: quien entra con el enlace ya mandó su Lead (con el mail) al guardar */
        } else this.setState({ aviso: 'Ese enlace ya se usó o venció. Pedí uno nuevo abajo, con tu mail.' });
      }).catch(() => {});
    } else if (this.bsSesion()) {
      this.bsFetch('/chequeo/historial').then(({ status, j }) => {
        if (status === 401) { try { localStorage.removeItem('bs_chequeos_sesion'); } catch (e) {} this.setState({ email: '' }); return; }
        if (j && j.ok) { this.bsMerge(j.historial); this.setState({ all: this.bsLoadAll(), email: j.email, cons: j.consentimientos, baja: j.baja, srv: j }); }
      }).catch(() => {});
    }
  }
  /* Guardado: con sesión es automático; sin sesión pide mail + casilla obligatoria */
  bsGuardar(auto) {
    const a = this.state.answers;
    if (this.bsSesion()) {
      this.setState({ save: 'guardando' });
      this.bsFetch('/chequeo/guardar', { quiz: this.QUIZ, respuestas: a, fecha: this.bsHoy() }).then(({ status, j }) => {
        if (j && j.ok) { this.bsMerge(j.historial); this.setState({ save: 'guardado', all: this.bsLoadAll(), srv: j }); }
        else if (status === 401) { try { localStorage.removeItem('bs_chequeos_sesion'); } catch (e) {} this.setState({ save: '', email: '' }); }
        else this.setState({ save: 'error' });
      }).catch(() => this.setState({ save: 'error' }));
      return;
    }
    if (auto) return;
    if (!this.state.cG) { this.setState({ msg: 'Para guardarlo, marcá la primera casilla.' }); return; }
    const inp = document.querySelector('#bs-root input[type=email]') || document.querySelector('input[type=email]');
    const email = inp ? String(inp.value || '').trim() : '';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { this.setState({ msg: 'Revisá tu mail.' }); if (inp) inp.focus(); return; }
    // primera vez: también viajan los resultados que estaban solo en este navegador
    const all = this.bsLoadAll(), historial = [];
    Object.keys(all).forEach((q) => (all[q] || []).forEach((e) => { if (Array.isArray(e.a) && e.a.length === 8 && !(q === this.QUIZ && e.d === this.bsHoy())) historial.push({ quiz: q, respuestas: e.a, fecha: e.d }); }));
    this.setState({ save: 'guardando', msg: '' });
    this.bsFetch('/chequeo/guardar', { quiz: this.QUIZ, respuestas: a, fecha: this.bsHoy(), email, historial: historial.slice(-60),
      consent: { guardar: true, novedades: !!this.state.cN, version: this.state.casillasVersion || this.CASILLAS_VERSION || 'v1' } }).then(({ j }) => {
      if (j && j.ok) { this.setState({ save: 'pendiente', mailEnviado: email }); this.bsTrack('generate_lead', { metodo: 'mail' }); }
      else this.setState({ save: 'error', msg: j && j.error === 'email' ? 'Revisá tu mail.' : 'No pudimos guardarlo. Probá de nuevo en un rato.' });
    }).catch(() => this.setState({ save: 'error', msg: 'No pudimos guardarlo. Probá de nuevo en un rato.' }));
  }
  bsPedirEnlace() {
    const inp = document.querySelector('#bs-root input[name=bs-entrar]');
    const email = inp ? String(inp.value || '').trim() : '';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { if (inp) inp.focus(); return; }
    this.bsFetch('/chequeo/enlace', { email, quiz: this.QUIZ }).catch(() => {});
    this.setState({ enlacePedido: email });
  }
  bsConsulta(esp) {
    this.bsFetch('/chequeo/consulta', { especialidad: esp, quiz: this.QUIZ }).catch(() => {});
    this.bsTrack('consulta_profesional', { especialidad: esp });
    this.setState({ consulta: 'enviada' });
  }

  /* ---------- botones del resultado ---------- */
  bsAgendar() {
    const def = this.bsDef(), all = this.state.all || {}, h = all[this.QUIZ] || [];
    const last = h[h.length - 1]; const start = (last && (last.p || last.d)) || this.bsHoy();
    const d = this.MOTOR.sumarDias(start, 21).replace(/-/g, '');
    const url = 'https://briosoma.com.ar' + def.ruta;
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//BrioSoma//Chequeos//ES', 'BEGIN:VEVENT',
      'UID:' + this.QUIZ + '-' + d + '@briosoma.com.ar', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z',
      'DTSTART;VALUE=DATE:' + d, 'SUMMARY:' + def.titulo + ' (BríoSoma)', 'DESCRIPTION:Repetí tu chequeo y mirá tu evolución: ' + url, 'URL:' + url,
      'BEGIN:VALARM', 'TRIGGER:PT9H', 'ACTION:DISPLAY', 'DESCRIPTION:' + def.titulo, 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    try {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
      a.download = 'proximo-chequeo-briosoma.ics'; document.body.appendChild(a); a.click(); a.remove();
    } catch (e) {}
    this.bsTrack('agendar_chequeo');
  }
  bsImprimir(v) {
    const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const def = this.bsDef();
    const hab = (v.habits || []).map((h) => '<li><b>' + esc(h.title) + '</b>: ' + esc(h.text) + '</li>').join('');
    const evo = (v.evoBars || []).map((e) => esc(e.date) + ': ' + e.i).join(' · ');
    const html = '<!doctype html><html lang="es"><head><meta charset="utf-8"><title>' + esc(def.titulo) + '</title><style>body{font:15px/1.55 Arial,sans-serif;color:#222;max-width:640px;margin:32px auto;padding:0 20px}h1{font:600 24px Georgia,serif}h2{font:600 18px Georgia,serif;margin-top:24px}small{color:#666}</style></head><body>'
      + '<p><b>BríoSoma</b> · ' + esc(this.bsFmt(this.bsHoy())) + '</p><h1>' + esc(def.titulo) + '</h1>'
      + '<p>Índice: <b>' + v.index + ' de 100</b> · ' + esc(v.result.titulo) + '</p><p>' + esc(v.result.texto) + '</p>'
      + (v.sides ? '<p>Tu día: ' + v.dayIndex + ' de 100 · Tu noche: ' + v.nightIndex + ' de 100</p>' : '')
      + (evo ? '<h2>Tu evolución</h2><p>' + evo + '</p>' : '')
      + '<h2>' + esc(v.habitsTitle) + '</h2><ol>' + hab + '</ol>'
      + '<p>Próximo chequeo para comparar: desde el ' + esc(v.nextDate) + '.</p>'
      + '<p><small>' + esc(def.aviso) + '</small></p><script>onload=function(){print()}<\/script></body></html>';
    const w = window.open('', '_blank');
    if (w) { w.document.write(html); w.document.close(); }
    this.bsTrack('imprimir_chequeo');
  }

  /* ---------- ciclo de vida ---------- */
  constructor(props) {
    super(props);
    this.init();
    const all = this.bsLoadAll();
    this.state = { step: -1, answers: [], all, save: '', cG: false, cN: false, msg: '', email: '', consulta: '', aviso: '', defs: null };
    this.bsCargar();
  }
  componentDidMount() {
    this.startVideos = () => {
      document.querySelectorAll('video').forEach((v) => {
        if (v.dataset.ready) return;
        v.dataset.ready = '1';
        v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true;
        v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
        const go = () => { const p = v.play(); if (p && p.catch) p.catch(() => {}); };
        if ('IntersectionObserver' in window) {
          new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) go(); else v.pause(); }), { threshold: 0.2 }).observe(v);
        }
        go();
      });
    };
    this.startVideos();
    this.videoTimer = setInterval(this.startVideos, 1000);
  }
  componentWillUnmount() { clearInterval(this.videoTimer); }

  renderVals() {
    const M = this.MOTOR, def = this.bsDef(), Q = def.preguntas, N = Q.length;
    const { step, answers } = this.state;
    const all = this.state.all || {}, h = Array.isArray(all[this.QUIZ]) ? all[this.QUIZ] : [];
    const t = this.bsHoy(), res = step >= N;
    const logged = !!(this.bsSesion() && this.state.email);

    // Respuestas ya dadas en otro chequeo en los últimos 21 días
    const recientes = [];
    Object.keys(all).forEach((q) => (all[q] || []).forEach((e) => { if (q !== this.QUIZ && e.k) recientes.push({ fecha: e.d, claves: e.k }); }));
    const pre = M.premarcar(def, recientes, t);
    // respuestas dadas en otro celular o compu: las trae el servidor
    const sp = this.state.srv && this.state.srv.premarcadas && this.state.srv.premarcadas[this.QUIZ];
    if (Array.isArray(sp)) sp.forEach((x, i) => { if (pre[i] == null && x != null) pre[i] = x; });

    // Chequeos abiertos (los nuevos se abren de a uno por vuelta de 21 días)
    const fechas = []; Object.keys(all).forEach((q) => (all[q] || []).forEach((e) => fechas.push(e.d)));
    const abiertos = M.desbloqueados(fechas, t, this.state.indice || this.INDICE);
    const bloqueado = !abiertos.includes(this.QUIZ);

    const ev = res ? M.evaluar(def, answers) : null;
    const lp = h[h.length - 1];
    const cur = res ? lp : null, prev = res && h.length > 1 ? h[h.length - 2] : null;
    const v = {
      def, isIntro: step === -1 && !bloqueado, isLocked: step === -1 && bloqueado, isQuestion: step >= 0 && step < N, isResult: res,
      aviso: this.state.aviso, hasAviso: !!this.state.aviso, logged, email: this.state.email,
      hasHist: !!lp && !res, backText: '', backSub: '', hasPrev: !!prev, evoText: '', evoSides: '', evoBars: [], evoAria: '', changes: [], hasChanges: false,
    };
    if (lp) {
      const start = lp.p || lp.d, next = M.sumarDias(start, 21);
      v.backText = 'Tu último chequeo fue el ' + this.bsFmt(lp.d) + ', con un índice de ' + lp.i + '.';
      v.backSub = M.dias(start, t) < 21 ? 'Tu próximo chequeo para comparar es desde el ' + this.bsFmt(next) + '. Si lo hacés hoy, reemplaza el de este período.'
        : 'Ya pasaron ' + M.dias(lp.d, t) + ' días: es un buen momento para ver cómo cambió.';
    }
    v.nextDate = this.bsFmt(M.sumarDias(res && cur ? (cur.p || cur.d) : t, 21));
    // Cuándo se abre (para un chequeo todavía cerrado)
    if (bloqueado) {
      const orden = (this.state.indice || this.INDICE).orden_desbloqueo, pos = orden.indexOf(this.QUIZ);
      const primero = fechas.slice().sort()[0];
      v.lockText = primero ? 'Se abre en tu ' + (pos + 2) + 'ª vuelta de chequeos, desde el ' + this.bsFmt(M.sumarDias(primero, 21 * (pos + 1))) + ', si para entonces hiciste uno en cada vuelta.'
        : 'Se abre después de tu primer chequeo, en tu próxima vuelta de 21 días.';
      v.abiertosLinks = abiertos.map((id) => ({ titulo: (this.bsDef(id) || {}).titulo || id, href: (this.bsDef(id) || {}).ruta || '/' }));
    }
    if (prev) {
      const dlt = cur.i - prev.i;
      v.evoText = dlt > 0 ? 'Tu índice subió ' + dlt + ' puntos desde el ' + this.bsFmt(prev.d) + '.'
        : dlt < 0 ? 'Tu índice bajó ' + (-dlt) + ' puntos desde el ' + this.bsFmt(prev.d) + '. Revisá qué cambió y volvé a los hábitos de abajo.'
        : 'Tu índice se mantiene igual que el ' + this.bsFmt(prev.d) + '.';
      if (prev.day != null && cur.day != null) {
        const sg = (n) => (n > 0 ? '+' : '') + n;
        v.evoSides = 'Tu día: ' + prev.day + ' → ' + cur.day + ' (' + sg(cur.day - prev.day) + '). Tu noche: ' + prev.night + ' → ' + cur.night + ' (' + sg(cur.night - prev.night) + ').';
      }
      const shown = h.slice(-6);
      v.evoBars = shown.map((e, k) => ({ i: e.i, date: this.bsFmt(e.d),
        style: 'width: 100%; max-width: 44px; border-radius: 8px 8px 0 0; height: ' + Math.max(4, Math.round(e.i * 1.2)) + 'px; background: ' + (k === shown.length - 1 ? '#A86344' : '#37644D') + ';' }));
      v.evoAria = 'Índice en cada chequeo: ' + shown.map((e) => this.bsFmt(e.d) + ' ' + e.i).join(', ');
      v.changes = Q.map((q, k) => ({ q: q.texto, o: q.opciones, a: prev.a[k], b: cur.a[k] }))
        .filter((c) => c.a != null && c.b != null && c.a !== c.b).sort((x, y) => (x.b - x.a) - (y.b - y.a)).slice(0, 4)
        .map((c) => ({ q: c.q, from: c.o[c.a], to: c.o[c.b] }));
      v.hasChanges = v.changes.length > 0;
    }

    // Pregunta actual (con la respuesta ya marcada si la diste hace poco en otro chequeo)
    const sel = step >= 0 && step < N ? (answers[step] != null ? answers[step] : pre[step]) : null;
    v.preMarked = step >= 0 && step < N && answers[step] == null && pre[step] != null;
    v.q = step >= 0 && step < N ? Q[step] : Q[0];
    v.qNum = step + 1; v.qTotal = N;
    v.barStyle = 'height: 8px; border-radius: 4px; background: #A86344; width: ' + Math.round(((step + 1) / N) * 100) + '%;';
    const avanzar = (val) => {
      const next = answers.slice(); next[step] = val;
      if (step + 1 >= N) {
        const allN = this.bsRecord(next);
        this.setState({ answers: next, step: step + 1, all: allN, save: '' });
        setTimeout(() => { try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { window.scrollTo(0, 0); } }, 60);
        if (this.bsSesion()) setTimeout(() => this.bsGuardar(true), 0); // guardado automático
      } else this.setState({ answers: next, step: step + 1 });
    };
    v.options = step >= 0 && step < N ? v.q.opciones.map((label, val) => ({ label, pick: () => avanzar(val),
      style: 'min-height: 60px; width: 100%; text-align: left; padding: 14px 18px; border-radius: 14px; cursor: pointer; font-size: 17px; font-weight: 500; font-family: Montserrat, Arial, sans-serif; color: #17382C; '
        + (sel === val ? 'background: #E4ECE6; border: 2.5px solid #17382C;' : 'background: #FFFFFF; border: 1.5px solid #C9D6CC;') })) : [];
    v.keep = () => avanzar(pre[step]);
    v.back = () => this.setState({ step: step - 1 });
    v.start = () => this.setState({ step: 0, answers: [], save: '', msg: '', consulta: '' });
    v.restart = () => this.setState({ step: -1, answers: [], save: '', msg: '', consulta: '' });
    v.startLabel = h.length ? 'Hacer el chequeo de hoy' : 'Empezar';

    // Resultado
    if (ev) {
      v.index = ev.indice; v.result = ev; v.pro = ev.profesional;
      v.ringStyle = 'background: conic-gradient(#A86344 0% ' + ev.indice + '%, #37644D ' + ev.indice + '% 100%);';
      v.sides = ev.dia != null; v.dayIndex = ev.dia; v.nightIndex = ev.noche;
      v.dayBar = 'height: 10px; border-radius: 5px; background: #F8F7DE; width: ' + (ev.dia || 0) + '%;';
      v.nightBar = 'height: 10px; border-radius: 5px; background: #F8F7DE; width: ' + (ev.noche || 0) + '%;';
      const esc = def.escala || ['4', '3', '2', '1'];
      v.scale = esc.map((label, i) => ({ label, style: 'text-align: center; font-size: 11px; font-weight: 600; padding: 6px 2px; border-radius: 8px; '
        + (4 - ev.resultado === i ? 'background: #F8F7DE; color: #17382C;' : 'background: #37644D; color: #C9D6CC;') }));
      v.hasScale = !!def.escala;
      v.habits = ev.habitos.map((x) => ({ n: x.n, title: x.titulo, text: x.texto, why: x.porque, side: x.lado === 'dia' ? 'DE DÍA' : x.lado === 'noche' ? 'DE NOCHE' : '' }));
      v.habitsTitle = ev.resultado === 1 ? 'Tus ' + v.habits.length + ' hábitos para sostenerlo' : ev.resultado === 3 ? 'Tu plan de 3 semanas, de a un hábito' : 'Tus ' + v.habits.length + ' hábitos para esta semana';
      const P = this.PRODUCTOS || {};
      v.product = ev.producto && P[ev.producto] ? Object.assign({ text: ev.productoTexto }, P[ev.producto]) : null;
      v.hasProduct = !!v.product;
      v.especialidad = def.especialidad || 'medico';
      v.espTexto = { medico: 'un médico o médica', nutricionista: 'un nutricionista', entrenador: 'un entrenador', salud_mental: 'un profesional de la salud mental' }[v.especialidad];
    }
    v.onPrint = () => this.bsImprimir(v);
    v.onAgendar = () => this.bsAgendar();
    v.consultaElegir = this.state.consulta === '';
    v.consultaEnviada = this.state.consulta === 'enviada';
    v.pedirConsulta = () => this.bsConsulta(v.especialidad || 'medico');

    // Guardado
    const cas = this.state.casillas || this.CASILLAS;
    v.casG = cas.guardar.replace(/ Ver política de privacidad\.$/, '') + '\u00a0'; v.casN = cas.novedades;
    v.cG = !!this.state.cG; v.cN = !!this.state.cN; v.msg = this.state.msg; v.hasMsg = !!this.state.msg;
    v.toggleG = () => this.setState({ cG: !this.state.cG, msg: '' });
    v.toggleN = () => this.setState({ cN: !this.state.cN });
    v.guardar = () => this.bsGuardar(false);
    v.showForm = !logged && (this.state.save === '' || this.state.save === 'error');
    v.saving = this.state.save === 'guardando';
    v.pendiente = this.state.save === 'pendiente';
    v.mailEnviado = this.state.mailEnviado || '';
    v.guardadoAuto = logged && (this.state.save === 'guardado' || this.state.save === 'guardando');
    v.saveError = logged && this.state.save === 'error';
    v.reintentar = () => this.bsGuardar(true);
    v.baja = this.state.baja || '';
    v.hasBaja = !!this.state.baja;
    v.pedirEnlace = () => this.bsPedirEnlace();
    v.enlacePedido = this.state.enlacePedido || '';
    v.noEnlace = !this.state.enlacePedido;
    v.panelHref = '/mis-chequeos/';
    return v;
  }
}
var __r = Component.prototype.renderVals;
Component.prototype.renderVals = function () { return BS.enhance("AlcoholTabaco.dc.html", this, __r.call(this)); };
return Component; } });
BS.register("MisChequeos.dc.html", { tpl: "<div class=\"bs-page bs-page-mischequeos\" style=\"width: 100%; box-sizing: border-box; background: #FFFFFF; font-family: Montserrat, Arial, sans-serif; color: #36454F; font-size: 17px; line-height: 1.55\">\n<header style=\"display: flex; align-items: center; justify-content: space-between; padding: 14px 16px; border-bottom: 1px solid #E6E4CF\">\n<a href=\"/\" style=\"font-family: Lora, Georgia, serif; font-size: 22px; font-weight: 600; color: #17382C; text-decoration: none\">BríoSoma</a>\n<span style=\"font-size: 14px; font-weight: 600; white-space: nowrap; color: #37644D\">Mis chequeos</span>\n</header>\n<sc-if value=\"{{ hasAviso }}\" hint-placeholder-val=\"{{ false }}\">\n<div role=\"status\" style=\"margin: 12px 16px 0; padding: 12px 14px; border-radius: 12px; background: #E4ECE6; color: #17382C; font-size: 15px; font-weight: 600\">{{ aviso }}</div>\n</sc-if>\n<section style=\"padding: 24px 16px; background: #17382C; color: #F8F7DE; display: flex; flex-direction: column; gap: 10px; margin-top: 12px\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #C9D6CC; text-align: center\">TU ÍNDICE DE AUTONOMÍA</p>\n<div style=\"align-self: center; width: 170px; height: 170px; border-radius: 85px; display: flex; align-items: center; justify-content: center; {{ ringStyle }}\">\n<div style=\"width: 138px; height: 138px; border-radius: 69px; background: #17382C; display: flex; flex-direction: column; align-items: center; justify-content: center\">\n<span style=\"font-family: Lora, Georgia, serif; font-weight: 600; font-size: 52px; line-height: 1\">{{ autonomia }}</span>\n<span style=\"font-size: 14px; color: #C9D6CC\">de 100</span>\n</div>\n</div>\n<sc-if value=\"{{ hayDatos }}\" hint-placeholder-val=\"{{ true }}\"><p style=\"margin: 0; font-size: 15px; text-align: center\">{{ autoTexto }}</p></sc-if>\n<sc-if value=\"{{ sinDatos }}\" hint-placeholder-val=\"{{ false }}\"><p style=\"margin: 0; font-size: 15px; text-align: center\">Todavía no hiciste ningún chequeo. Empezá por el de descanso, energía o ritmo: tarda 2 minutos.</p></sc-if>\n</section>\n<section style=\"padding: 20px 16px; display: flex; flex-direction: column; gap: 10px\">\n<h1 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 26px; color: #17382C\">Tus pilares</h1>\n<p style=\"margin: 0; font-size: 15px\">Repetí cada chequeo cada 21 días para ver tu evolución. Los nuevos se abren de a uno por vuelta.</p>\n<sc-for list=\"{{ items }}\" as=\"it\" hint-placeholder-count=\"8\">\n<a href=\"{{ it.href }}\" style=\"{{ it.cardStyle }}\">\n<span style=\"display: flex; justify-content: space-between; align-items: baseline; gap: 10px\"><span style=\"font-weight: 700; color: #17382C\">{{ it.titulo }}</span><sc-if value=\"{{ it.hecho }}\" hint-placeholder-val=\"{{ true }}\"><span style=\"font-family: Lora, Georgia, serif; font-weight: 600; font-size: 22px; color: #17382C\">{{ it.indice }}</span></sc-if></span>\n<sc-if value=\"{{ it.hecho }}\" hint-placeholder-val=\"{{ true }}\"><div style=\"height: 8px; border-radius: 4px; background: #E4ECE6\"><div style=\"{{ it.barStyle }}\"></div></div><span style=\"font-size: 13px\">{{ it.ultimo }}</span></sc-if>\n<span style=\"display: flex; justify-content: space-between; font-size: 14px\"><span>{{ it.estado }}</span><sc-if value=\"{{ it.abierto }}\" hint-placeholder-val=\"{{ true }}\"><span style=\"font-weight: 700; color: #A86344\">{{ it.boton }} →</span></sc-if></span>\n</a>\n</sc-for>\n</section>\n<section style=\"margin: 0 16px 24px; padding: 18px 16px; border-radius: 16px; background: #17382C; color: #F8F7DE; display: flex; flex-direction: column; gap: 10px\">\n<sc-if value=\"{{ logged }}\" hint-placeholder-val=\"{{ false }}\">\n<p style=\"margin: 0; font-family: Lora, Georgia, serif; font-size: 21px\">Tu cuenta</p>\n<p style=\"margin: 0; font-size: 15px\">Tus chequeos se guardan con <b>{{ email }}</b> y te avisamos cuando toca repetirlos.</p>\n<label style=\"display: flex; gap: 10px; align-items: flex-start; font-size: 14px; cursor: pointer\"><input type=\"checkbox\" name=\"bs-novedades\" checked=\"{{ cN }}\" onClick=\"{{ toggleN }}\" style=\"width: 22px; height: 22px; flex-shrink: 0; margin: 1px 0 0\"><span>{{ casN }} (Opcional)</span></label>\n<sc-if value=\"{{ viejo }}\" hint-placeholder-val=\"{{ false }}\"><p style=\"margin: 0; font-size: 14px\">Hoy tenés aceptado el texto anterior: usamos solo tus resultados, no tus respuestas. <a href=\"#\" onClick=\"{{ retirarViejo }}\" style=\"color: #F8F7DE\">Retirar ese permiso</a></p></sc-if>\n<sc-if value=\"{{ hasBaja }}\" hint-placeholder-val=\"{{ true }}\"><a href=\"{{ baja }}\" style=\"color: #F8F7DE; font-size: 14px\">Dejar de recibir avisos o borrar mis datos</a></sc-if>\n<button type=\"button\" onClick=\"{{ salir }}\" style=\"height: 44px; border-radius: 22px; border: 1.5px solid #F8F7DE; background: transparent; color: #F8F7DE; font-size: 14px; font-weight: 600; cursor: pointer; font-family: Montserrat, Arial, sans-serif\">Cerrar sesión en este dispositivo</button>\n</sc-if>\n<sc-if value=\"{{ noLogged }}\" hint-placeholder-val=\"{{ true }}\">\n<p style=\"margin: 0; font-family: Lora, Georgia, serif; font-size: 21px\">Entrá con tu mail</p>\n<p style=\"margin: 0; font-size: 15px\">Si ya guardaste tus chequeos, te mandamos un enlace para verlos en este celular o compu. Sin contraseña.</p>\n<sc-if value=\"{{ noEnlace }}\" hint-placeholder-val=\"{{ true }}\">\n<div style=\"display: flex; gap: 8px\">\n<input name=\"bs-entrar\" type=\"email\" autocomplete=\"email\" placeholder=\"nombre@mail.com\" aria-label=\"Tu mail para entrar\" style=\"flex: 1; min-width: 0; height: 44px; border-radius: 10px; border: none; padding: 0 12px; font-size: 16px; font-family: Montserrat, Arial, sans-serif\">\n<button type=\"button\" onClick=\"{{ pedirEnlace }}\" style=\"height: 44px; border-radius: 22px; border: none; background: #A86344; color: #FFFFFF; font-size: 14px; font-weight: 600; padding: 0 16px; cursor: pointer; font-family: Montserrat, Arial, sans-serif\">Entrar</button>\n</div>\n</sc-if>\n<sc-if value=\"{{ enlacePedido }}\" hint-placeholder-val=\"{{ false }}\"><p style=\"margin: 0; font-size: 14px; font-weight: 600\">Si {{ enlacePedido }} tiene chequeos guardados, te llega un enlace en unos minutos. Revisá también la carpeta de spam.</p></sc-if>\n</sc-if>\n</section>\n<p style=\"margin: 0 16px 24px; font-size: 13px\">Los autochequeos son orientativos y no reemplazan la consulta con un profesional de la salud.</p>\n<footer style=\"padding: 4px 16px 32px; background: #17382C; color: #F8F7DE\">\n<div style=\"grid-column: 1 / -1; margin-top: 18px; padding-top: 18px; border-top: 1px solid #37644D; display: flex; flex-direction: column; gap: 12px; font-size: 13px; line-height: 1.5; color: #C9D6CC\">\n<div style=\"display: flex; flex-direction: column; gap: 8px\"><span style=\"font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: #F8F7DE\">MEDIOS DE PAGO</span><div style=\"display: flex; flex-wrap: wrap; gap: 6px\" aria-label=\"Medios de pago\"><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/b937c93e17.png\" alt=\"Mercado Pago\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/87b57bba3d.png\" alt=\"Visa\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/edc90be409.png\" alt=\"Mastercard\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/ca19bde2c0.png\" alt=\"American Express\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/80c0ff649b.png\" alt=\"Diners Club\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/af7006e633.png\" alt=\"Banelco\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/5828757099.png\" alt=\"Cabal\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/99f1091980.png\" alt=\"Link\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/b8960ea4d0.png\" alt=\"Naranja X\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/bc11b1d0be.png\" alt=\"Nativa\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/02419fec81.png\" alt=\"Cencosud\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/ecfe785188.png\" alt=\"Argencard\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/1aaf53f009.png\" alt=\"Cabal Débito\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/1279c76687.png\" alt=\"Provincia NET\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/a34223ab1a.png\" alt=\"Maestro\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/dc8fa6c066.png\" alt=\"Visa Débito\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/74dd55fb50.png\" alt=\"Pago Fácil\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/be977954be.png\" alt=\"Rapipago\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span></div><span style=\"font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: #F8F7DE\">ENVÍOS</span><div style=\"display: flex; flex-wrap: wrap; gap: 6px\" aria-label=\"Envíos\"><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 80px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/e890c634ca.png\" alt=\"Bluemail\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span></div></div>\n<div style=\"display: flex; flex-wrap: wrap; gap: 10px 18px; align-items: center\">\n<a href=\"/contacto/?order_cancellation_without_id=true\" style=\"display: inline-flex; align-items: center; min-height: 44px; padding: 0 16px; border-radius: 22px; border: 1.5px solid #F8F7DE; color: #F8F7DE; font-weight: 600; font-size: 14px; text-decoration: none\">Botón de arrepentimiento</a>\n<a href=\"/terminos-y-condiciones/\" style=\"color: #F8F7DE\">Términos y condiciones</a>\n<a href=\"/politica-de-privacidad/\" style=\"color: #F8F7DE\">Política de privacidad</a>\n<a href=\"/politica-de-devolucion/\" style=\"color: #F8F7DE\">Cambios y devoluciones</a>\n<a href=\"/nuestra-filosofia/\" style=\"color: #F8F7DE\">Quiénes somos</a>\n\n</div>\n<div style=\"display: flex; gap: 14px; align-items: flex-start\">\n<a href=\"http://qr.afip.gob.ar/?qr=2ixuvOLV6cM0JWPS6Zj6Yw,,\" target=\"_F960AFIPInfo\" rel=\"noopener\" style=\"flex-shrink: 0; display: block; width: 64px; background: #FFFFFF; border-radius: 6px; overflow: hidden\"><img src=\"https://www.afip.gob.ar/images/f960/DATAWEB.jpg\" alt=\"Data Fiscal\" border=\"0\" style=\"width: 64px; height: auto; display: block\"></a>\n<p style=\"margin: 0\">BRIOSOMA S.R.L. · CUIT 30-71906101-6 · IVA Responsable Inscripto · Nicaragua 4817, Ciudad Autónoma de Buenos Aires · <a href=\"mailto:info@briosoma.com.ar\" style=\"color: #F8F7DE\">info@briosoma.com.ar</a> · Tel. y WhatsApp <a href=\"https://wa.me/5491121686310\" style=\"color: #F8F7DE\">11 2168-6310</a></p>\n</div>\n<p style=\"margin: 0\">Defensa de las y los consumidores: para reclamos ingresá <a href=\"https://www.argentina.gob.ar/produccion/defensadelconsumidor/formulario\" style=\"color: #F8F7DE\">aquí</a>. En la Ciudad de Buenos Aires, línea gratuita 147.</p>\n<p style=\"margin: 0\">© 2026 BríoSoma. Precios en pesos argentinos con IVA incluido.</p>\n</div>\n</footer>\n</div>", logic: function (DCLogic, BS) {
// BríoSoma · Motor de autochequeos (lo usan el servidor y la web, el mismo código).
// Recibe la definición de un chequeo (definiciones/*.json) y las 8 respuestas (0 = mejor, 4 = más difícil).

const BS_MOTOR = (() => {
  const DIAS = 21;
  const iso = (d) => new Date(d).toISOString().slice(0, 10);
  const sumarDias = (f, n) => { const d = new Date(f + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return iso(d); };
  const dias = (a, b) => Math.round((new Date(b + "T12:00:00Z") - new Date(a + "T12:00:00Z")) / 86400000);
  const pct = (pts, max) => Math.round(((max - pts) / max) * 100);

  function validarRespuestas(def, r) {
    if (!Array.isArray(r) || r.length !== def.preguntas.length) return null;
    const out = r.map((x) => Number(x));
    return out.every((x) => Number.isInteger(x) && x >= 0 && x <= 4) ? out : null;
  }

  // Resultado completo de un chequeo
  function evaluar(def, respuestas) {
    const a = validarRespuestas(def, respuestas);
    if (!a) return null;
    const max = a.length * 4;
    const puntos = a.reduce((s, v) => s + v, 0);
    const indice = pct(puntos, max);
    const nb = def.bandas.findIndex((b) => puntos <= b.max);
    const banda = def.bandas[nb < 0 ? def.bandas.length - 1 : nb];
    const resultado = (nb < 0 ? def.bandas.length - 1 : nb) + 1; // 1 = mejor ... 4 = peor
    const out = { indice, puntos, resultado, titulo: banda.titulo || "", texto: banda.texto || "",
      profesional: !!banda.profesional, dia: null, noche: null, lado_bajo: null, producto: null, productoTexto: "" };

    // Lados día / noche (chequeo de ritmo)
    const lados = def.preguntas.some((q) => q.lado);
    if (lados) {
      const sum = (l) => a.reduce((s, v, i) => s + (def.preguntas[i].lado === l ? v : 0), 0);
      const nDia = def.preguntas.filter((q) => q.lado === "dia").length * 4;
      const nNoche = def.preguntas.filter((q) => q.lado === "noche").length * 4;
      const pd = sum("dia"), pn = sum("noche");
      out.dia = pct(pd, nDia); out.noche = pct(pn, nNoche);
      if (def.profesionalDesde != null) out.profesional = puntos >= def.profesionalDesde;
      const p = def.producto || {};
      let tipo = "equilibrio";
      if (puntos > (p.sinProductoHasta ?? 8)) {
        if (pd - pn >= (p.diferencia ?? 4)) tipo = "dia";
        else if (pn - pd >= (p.diferencia ?? 4)) tipo = "noche";
        else tipo = "ambos";
      }
      const t = (def.tipos || {})[tipo] || {};
      out.titulo = t.titulo || out.titulo; out.texto = t.texto || out.texto;
      if (tipo !== "equilibrio") {
        out.lado_bajo = tipo;
        out.producto = tipo === "dia" ? "FOCUS" : tipo === "noche" ? "NOCTIS" : "PROTOCOLO";
        out.productoTexto = t.productoTexto || "";
        if (out.profesional && def.productoProfesional) {
          const nombre = out.producto === "PROTOCOLO" ? "el Protocolo Circadiano" : out.producto;
          out.productoTexto = def.productoProfesional.replace("{producto}", nombre);
        }
      }
    } else if (def.producto && def.producto.tipo === "fijo" && resultado >= 2) {
      // Producto desde el segundo resultado (regla de Diego)
      out.producto = def.producto.valor;
      out.lado_bajo = def.producto.lado || null;
      out.productoTexto = banda.productoTexto || "";
    }

    // Hábitos ordenados según la respuesta más difícil de sus preguntas
    const cuantos = banda.habitos || 5;
    out.habitos = def.habitos
      .map((h, k) => ({ k, h, rel: Math.max(...h.rel.map((i) => a[i] || 0)) }))
      .sort((x, y) => y.rel - x.rel || x.k - y.k)
      .slice(0, cuantos)
      .map((x, i) => ({ n: i + 1, titulo: x.h.titulo, texto: x.h.texto, lado: x.h.lado || null, porque: x.rel >= 3 ? x.h.porque : "" }));
    return out;
  }

  // Período de 21 días: si el último resultado empezó hace menos de 21 días, se reemplaza y conserva el inicio.
  function periodo(ultimoInicio, hoy) {
    if (ultimoInicio && dias(ultimoInicio, hoy) < DIAS) return ultimoInicio;
    return hoy;
  }

  // Índice de Autonomía: promedio del último índice de cada pilar completado
  function autonomia(ultimosPorChequeo, defs) {
    const porPilar = {};
    for (const [id, r] of Object.entries(ultimosPorChequeo)) {
      const def = defs[id]; if (!def || !r) continue;
      const p = def.pilar || id;
      if (!porPilar[p] || r.fecha > porPilar[p].fecha) porPilar[p] = r;
    }
    const v = Object.values(porPilar).map((r) => r.indice);
    return v.length ? { indice: Math.round(v.reduce((s, x) => s + x, 0) / v.length), pilares: v.length } : { indice: null, pilares: 0 };
  }

  // Chequeos nuevos abiertos: uno por cada vuelta de 21 días con actividad, desde el primer resultado
  function desbloqueados(fechas, hoy, indice) {
    const base = (indice && indice.siempre_abiertos) || [];
    const orden = (indice && indice.orden_desbloqueo) || [];
    if (!fechas.length) return base.slice();
    const primero = fechas.slice().sort()[0];
    const actual = Math.floor(dias(primero, hoy) / DIAS);
    const vueltas = new Set(fechas.map((f) => Math.floor(dias(primero, f) / DIAS)).filter((n) => n < actual));
    return base.concat(orden.slice(0, Math.min(orden.length, vueltas.size)));
  }

  // Respuestas ya dadas (en otro chequeo) en los últimos 21 días, por clave de pregunta
  function premarcar(def, recientes, hoy) {
    const m = {};
    for (const r of recientes) {
      if (dias(r.fecha, hoy) >= DIAS || !r.claves) continue;
      for (const [k, v] of Object.entries(r.claves)) if (!(k in m) || r.fecha > m[k].fecha) m[k] = { v, fecha: r.fecha };
    }
    return def.preguntas.map((q) => (q.clave in m ? m[q.clave].v : null));
  }

  return { DIAS, iso, sumarDias, dias, evaluar, periodo, autonomia, desbloqueados, premarcar, validarRespuestas };
})();
/* BríoSoma · Mi panel de chequeos (/mis-chequeos/). Muestra el Índice de Autonomía, cada chequeo con su último
   resultado y cuándo toca, y la cuenta (casilla opcional, baja, salir). Funciona también sin cuenta, con lo
   guardado en este navegador. */
class Component extends DCLogic {
  init() {
    this.MOTOR = BS_MOTOR;
    this.DEFS = {"alimentacion": {"id": "alimentacion", "titulo": "Autochequeo de alimentación", "ruta": "/chequeo-alimentacion/", "pilar": "alimentacion"}, "descanso": {"id": "descanso", "titulo": "Autochequeo de descanso", "ruta": "/chequeo-descanso/", "pilar": "descanso"}, "energia": {"id": "energia", "titulo": "Autochequeo de energía mental", "ruta": "/chequeo-energia/", "pilar": "energia"}, "estres": {"id": "estres", "titulo": "Autochequeo de estrés", "ruta": "/chequeo-estres/", "pilar": "estres"}, "movimiento": {"id": "movimiento", "titulo": "Autochequeo de movimiento", "ruta": "/chequeo-movimiento/", "pilar": "movimiento"}, "ritmo": {"id": "ritmo", "titulo": "Autochequeo de ritmo", "ruta": "/chequeo-ritmo/", "pilar": "ritmo"}, "sustancias": {"id": "sustancias", "titulo": "Autochequeo de alcohol y tabaco", "ruta": "/chequeo-alcohol-tabaco/", "pilar": "sustancias"}, "vinculos": {"id": "vinculos", "titulo": "Autochequeo de vínculos", "ruta": "/chequeo-vinculos/", "pilar": "vinculos"}};
    this.INDICE = {"version": 1, "orden_desbloqueo": ["movimiento", "alimentacion", "estres", "vinculos", "sustancias"], "siempre_abiertos": ["descanso", "energia", "ritmo"], "dias_periodo": 21};
    this.CASILLAS = {"guardar": "Acepto que BríoSoma guarde mis respuestas y resultados junto a mi mail para mostrarme mi evolución y avisarme cuándo repetir el chequeo, y recibir por mail un hábito por semana, el mail de cada chequeo con un producto relacionado y novedades de BríoSoma. Puedo darme de baja de los mails en cualquier momento. Los datos se guardan en servidores de Cloudflare, que pueden estar fuera de la Argentina, y puedo pedir que los borren cuando quiera. Mi mail también le llega cifrado a Meta, para medir la publicidad de BríoSoma. Ver política de privacidad.", "novedades": "Quiero una experiencia personalizada. Acepto que BríoSoma use mis resultados y mis respuestas de los chequeos para elegir qué consejos y contenidos darme en la web y en los mails. Aparte del producto relacionado que muestra cada chequeo, BríoSoma no los usa para ofertas ni para elegir anuncios. Sé que son datos sobre mi salud y mis hábitos. Puedo desmarcar esta casilla cuando quiera desde Mis chequeos."};
    this.CASILLAS_VERSION = "v2";
  }

  bsSrv() { return 'https://briosoma-chequeos.ceo-aa3.workers.dev'; }
  bsIso(d) { const x = new Date(d); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); }
  bsHoy() { return this.bsIso(new Date()); }
  bsFmt(iso) { const p = String(iso).split('-').map(Number); return p[2] + '/' + p[1]; }
  bsLoadAll() { try { const o = JSON.parse(localStorage.getItem('bs_chequeos_v1') || '{}'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } }
  bsSesion() { try { return localStorage.getItem('bs_chequeos_sesion') || ''; } catch (e) { return ''; } }
  bsFetch(path, body) {
    const h = { 'content-type': 'application/json' };
    const s = this.bsSesion(); if (s) h.authorization = 'Bearer ' + s;
    return fetch(this.bsSrv() + path, body ? { method: 'POST', headers: h, body: JSON.stringify(body) } : { headers: h })
      .then((r) => r.json().then((j) => ({ status: r.status, j })));
  }
  bsMerge(srv) {
    const all = this.bsLoadAll();
    Object.keys(srv || {}).forEach((q) => {
      const m = new Map();
      [...(Array.isArray(all[q]) ? all[q] : []), ...(srv[q] || [])].forEach((e) => { const p = e.p || e.d; const o = m.get(p); if (!o || e.d >= o.d) m.set(p, Object.assign({}, o || {}, e)); });
      all[q] = [...m.values()].sort((x, y) => String(x.p || x.d).localeCompare(String(y.p || y.d))).slice(-12);
    });
    try { localStorage.setItem('bs_chequeos_v1', JSON.stringify(all)); } catch (e) {}
    return all;
  }
  bsCuenta(j) { this.bsMerge(j.historial); this.setState({ all: this.bsLoadAll(), email: j.email, cons: j.consentimientos || {}, baja: j.baja || '' }); }
  bsCargar() {
    let tk = '';
    try { tk = new URLSearchParams(location.search).get('ingreso') || ''; } catch (e) {}
    if (/^[a-f0-9]{48}$/.test(tk)) {
      try { history.replaceState(null, '', location.pathname); } catch (e) {}
      this.bsFetch('/chequeo/ingresar', { token: tk }).then(({ j }) => {
        if (j && j.ok && j.sesion) {
          try { localStorage.setItem('bs_chequeos_sesion', j.sesion); } catch (e) {}
          this.bsCuenta(j); this.setState({ aviso: 'Listo, entraste con ' + j.email + '.' });
        } else this.setState({ aviso: 'Ese enlace ya se usó o venció. Pedí uno nuevo abajo, con tu mail.' });
      }).catch(() => {});
    } else if (this.bsSesion()) {
      this.bsFetch('/chequeo/historial').then(({ status, j }) => {
        if (status === 401) { try { localStorage.removeItem('bs_chequeos_sesion'); } catch (e) {} this.setState({ email: '' }); return; }
        if (j && j.ok) this.bsCuenta(j);
      }).catch(() => {});
    }
  }
  constructor(props) {
    super(props);
    this.init();
    this.state = { all: this.bsLoadAll(), email: '', cons: {}, baja: '', aviso: '', enlacePedido: '', guardandoN: false };
    this.bsCargar();
  }
  renderVals() {
    const M = this.MOTOR, D = this.DEFS, I = this.INDICE, all = this.state.all || {}, t = this.bsHoy();
    const fechas = []; Object.keys(all).forEach((q) => (all[q] || []).forEach((e) => fechas.push(e.d)));
    const abiertos = M.desbloqueados(fechas, t, I);
    const ultimos = {};
    Object.keys(D).forEach((id) => { const h = all[id] || []; const l = h[h.length - 1]; if (l) ultimos[id] = { fecha: l.d, indice: l.i }; });
    const au = M.autonomia(ultimos, D);
    const primero = fechas.slice().sort()[0];
    const orden = [...I.siempre_abiertos, ...I.orden_desbloqueo];
    const items = orden.filter((id) => D[id]).map((id) => {
      const d = D[id], h = all[id] || [], l = h[h.length - 1], prev = h.length > 1 ? h[h.length - 2] : null;
      const abierto = abiertos.includes(id);
      const start = l ? (l.p || l.d) : null, prox = start ? M.sumarDias(start, 21) : null;
      const toca = !!l && M.dias(start, t) >= 21;
      const pos = I.orden_desbloqueo.indexOf(id);
      const dl = l && prev ? l.i - prev.i : null;
      return {
        titulo: d.titulo.replace('Autochequeo de ', '').replace(/^./, (c) => c.toUpperCase()), href: d.ruta, abierto, cerrado: !abierto, hecho: !!l, nuevo: abierto && !l,
        indice: l ? l.i : '', fecha: l ? this.bsFmt(l.d) : '',
        estado: !abierto ? (primero ? 'Se abre desde el ' + this.bsFmt(M.sumarDias(primero, 21 * (pos + 1))) : 'Se abre después de tu primera vuelta')
          : !l ? 'Todavía no lo hiciste' : toca ? 'Ya podés repetirlo' : 'Próximo desde el ' + this.bsFmt(prox),
        delta: dl == null ? '' : dl > 0 ? '+' + dl + ' desde el anterior' : dl < 0 ? dl + ' desde el anterior' : 'igual que el anterior',
        ultimo: l ? 'Último: ' + this.bsFmt(l.d) + (dl == null ? '' : ' · ' + (dl > 0 ? '+' + dl : dl === 0 ? 'igual que' : dl) + (dl === 0 ? ' el anterior' : ' desde el anterior')) : '',
        boton: !l ? 'Hacerlo' : toca ? 'Repetirlo' : 'Ver',
        barStyle: 'height: 8px; border-radius: 4px; background: #37644D; width: ' + (l ? l.i : 0) + '%;',
        cardStyle: 'display: flex; flex-direction: column; gap: 6px; padding: 14px 16px; border-radius: 14px; text-decoration: none; color: #36454F; '
          + (abierto ? 'background: #FFFFFF; border: 1.5px solid #C9D6CC;' : 'background: #F4F3EC; border: 1.5px dashed #C9D6CC;')
      };
    });
    const logged = !!(this.bsSesion() && this.state.email);
    const n0 = this.state.cons && this.state.cons.novedades;
    const ver = this.CASILLAS_VERSION || 'v1';
    // Marcada solo si aceptó el texto vigente; si aceptó uno anterior se avisa aparte y puede retirarlo
    const nov = !!(n0 && n0.aceptado && (n0.version || ver) === ver);
    const viejo = !!(n0 && n0.aceptado && !nov);
    return {
      aviso: this.state.aviso, hasAviso: !!this.state.aviso,
      hayDatos: fechas.length > 0, sinDatos: fechas.length === 0,
      autonomia: au.indice == null ? '–' : au.indice, pilares: au.pilares,
      autoTexto: au.pilares ? 'Promedio de tus últimos resultados en ' + au.pilares + (au.pilares === 1 ? ' pilar' : ' pilares') + '. Repetí tus chequeos para ver cómo cambia.' : '',
      ringStyle: 'background: conic-gradient(#A86344 0% ' + (au.indice || 0) + '%, #37644D ' + (au.indice || 0) + '% 100%);',
      items,
      logged, noLogged: !logged, email: this.state.email,
      casN: this.CASILLAS.novedades, cN: nov, viejo,
      toggleN: () => {
        const val = !nov;
        this.setState({ cons: Object.assign({}, this.state.cons, { novedades: { aceptado: val, version: ver } }) });
        this.bsFetch('/chequeo/consentimiento', { novedades: val, version: ver }).then(({ j }) => { if (j && j.ok) this.setState({ cons: j.consentimientos }); }).catch(() => {});
      },
      retirarViejo: (e) => {
        if (e && e.preventDefault) e.preventDefault();
        this.setState({ cons: Object.assign({}, this.state.cons, { novedades: { aceptado: false, version: ver } }) });
        this.bsFetch('/chequeo/consentimiento', { novedades: false, version: ver }).then(({ j }) => { if (j && j.ok) this.setState({ cons: j.consentimientos }); }).catch(() => {});
      },
      baja: this.state.baja, hasBaja: !!this.state.baja,
      salir: () => {
        this.bsFetch('/chequeo/salir', {}).catch(() => {});
        try { localStorage.removeItem('bs_chequeos_sesion'); } catch (e) {}
        this.setState({ email: '', cons: {}, baja: '', aviso: 'Cerraste la sesión en este celular o compu. Tus resultados siguen guardados.' });
      },
      pedirEnlace: () => {
        const inp = document.querySelector('#bs-root input[name=bs-entrar]');
        const email = inp ? String(inp.value || '').trim() : '';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { if (inp) inp.focus(); return; }
        this.bsFetch('/chequeo/enlace', { email, quiz: 'panel' }).catch(() => {});
        this.setState({ enlacePedido: email });
      },
      enlacePedido: this.state.enlacePedido, noEnlace: !this.state.enlacePedido
    };
  }
}
var __r = Component.prototype.renderVals;
Component.prototype.renderVals = function () { return BS.enhance("MisChequeos.dc.html", this, __r.call(this)); };
return Component; } });
BS.register("Devoluciones.dc.html", { tpl: "<div class=\"bs-page bs-page-devoluciones\" style=\"width: 100%; box-sizing: border-box; background: #FFFFFF; font-family: Montserrat, Arial, sans-serif; color: #36454F; font-size: 17px; line-height: 1.55\">\n\n<header style=\"display: flex; align-items: center; justify-content: space-between; padding: 14px 16px; border-bottom: 1px solid #E6E4CF; background: #FFFFFF\">\n<a href=\"/\" style=\"font-family: Lora, Georgia, serif; font-size: 22px; font-weight: 600; color: #17382C; text-decoration: none\">BríoSoma</a>\n<div style=\"display: flex; gap: 8px\">\n<a href=\"https://wa.me/5491121686310\" aria-label=\"Escribinos por WhatsApp\" style=\"width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; border-radius: 22px; background: #F8F7DE; color: #17382C\">\n<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.6-5.4A8.4 8.4 0 1 1 21 11.5z\"></path></svg>\n</a>\n<a href=\"/comprar/\" aria-label=\"Carrito\" onClick=\"{{ openCart }}\" style=\"width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; border-radius: 22px; background: #F8F7DE; color: #17382C; position: relative\">\n<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 4h2l2.4 11h11l2-8H6.2\"></path><circle cx=\"9\" cy=\"20\" r=\"1.3\"></circle><circle cx=\"18\" cy=\"20\" r=\"1.3\"></circle></svg>\n<sc-if value=\"{{ hasCart }}\" hint-placeholder-val=\"{{ false }}\">\n<span style=\"position: absolute; top: 2px; right: 2px; min-width: 18px; height: 18px; border-radius: 9px; background: #A86344; color: #FFFFFF; font-size: 11px; font-weight: 700; display: flex; align-items: center; justify-content: center\">{{ cartCount }}</span>\n</sc-if>\n</a>\n</div>\n</header>\n\n<section aria-label=\"Cambios y devoluciones\" style=\"padding: 28px 16px 24px; display: flex; flex-direction: column; gap: 12px; background: #F8F7DE\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #A86344\">COMPRA SEGURA</p>\n<h1 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 31px; line-height: 1.15\">Cambios y devoluciones, claros y simples</h1>\n<p style=\"margin: 0\">Queremos que pruebes BríoSoma sin riesgo. Esto es todo lo que tenés que saber, en un minuto.</p>\n<div style=\"margin-top: 6px; padding: 18px; border-radius: 16px; background: #17382C; color: #F8F7DE; display: flex; flex-direction: column; gap: 6px\">\n<span style=\"font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: #E8C9A8\">GARANTÍA DE SATISFACCIÓN · 30 DÍAS</span>\n<p style=\"margin: 0; font-family: Lora, Georgia, serif; font-size: 21px; line-height: 1.3; color: #FFFFFF\">Si en tu primera compra no te convence, te devolvemos el valor del producto.</p>\n<p style=\"margin: 0; font-size: 15px\">Mandanos el frasco, aunque esté abierto, y contanos brevemente tu experiencia.</p>\n</div>\n</section>\n\n<section aria-label=\"Cada caso\" style=\"padding: 24px 16px; display: flex; flex-direction: column; gap: 12px\">\n<h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 24px; line-height: 1.2\">Cada caso, en resumen</h2>\n<div style=\"padding: 16px; border-radius: 14px; background: #FFFFFF; border: 1px solid #E6E4CF; display: flex; flex-direction: column; gap: 6px\"><span style=\"align-self: flex-start; font-size: 12px; font-weight: 600; color: #37644D; background: #E4ECE6; border-radius: 999px; padding: 2px 10px\">Días 1 a 10</span><h3 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 19px; color: #17382C\">Te arrepentiste</h3><p style=\"margin: 0; font-size: 14px; font-weight: 600; color: #37644D\">10 días desde que lo recibís</p><p style=\"margin: 0; font-size: 15px\">Devolvelo cerrado y sellado. Pagamos el envío de vuelta y te reintegramos todo, incluido el envío original. Es tu derecho por ley, también en packs.</p></div>\n<div style=\"padding: 16px; border-radius: 14px; background: #FFFFFF; border: 1px solid #E6E4CF; display: flex; flex-direction: column; gap: 6px\"><span style=\"align-self: flex-start; font-size: 12px; font-weight: 600; color: #A86344; background: #F3E6DC; border-radius: 999px; padding: 2px 10px\">Primera compra</span><h3 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 19px; color: #17382C\">Probaste y no te convenció</h3><p style=\"margin: 0; font-size: 14px; font-weight: 600; color: #37644D\">Hasta 30 días desde que lo recibís</p><p style=\"margin: 0; font-size: 15px\">Mandanos el frasco, aunque esté abierto, y contanos tu experiencia. El envío de vuelta corre por tu cuenta y te reintegramos el valor del producto, sin el envío original.</p></div>\n<div style=\"padding: 16px; border-radius: 14px; background: #FFFFFF; border: 1px solid #E6E4CF; display: flex; flex-direction: column; gap: 6px\"><span style=\"align-self: flex-start; font-size: 12px; font-weight: 600; color: #A86344; background: #F3E6DC; border-radius: 999px; padding: 2px 10px\">Packs</span><h3 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 19px; color: #17382C\">Compraste un pack</h3><p style=\"margin: 0; font-size: 14px; font-weight: 600; color: #37644D\">Hasta 30 días desde que lo recibís</p><p style=\"margin: 0; font-size: 15px\">La garantía cubre el frasco que abriste. Los demás vuelven cerrados y sellados, con el envío a tu cargo, y te reintegramos lo que pagaste por cada uno, con el descuento del pack.</p></div>\n<div style=\"padding: 16px; border-radius: 14px; background: #FFFFFF; border: 1px solid #E6E4CF; display: flex; flex-direction: column; gap: 6px\"><span style=\"align-self: flex-start; font-size: 12px; font-weight: 600; color: #4A4772; background: #E9E8F2; border-radius: 999px; padding: 2px 10px\">Hasta 48 horas</span><h3 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 19px; color: #17382C\">Llegó con un problema</h3><p style=\"margin: 0; font-size: 14px; font-weight: 600; color: #37644D\">48 horas desde que lo recibís</p><p style=\"margin: 0; font-size: 15px\">Si el sello está roto, el envase dañado o no es lo que pediste, mandanos una foto. Lo retiramos y te enviamos el correcto sin costo.</p></div>\n</section>\n\n<section aria-label=\"Cómo pedirlo\" style=\"padding: 24px 16px; background: #F8F7DE; display: flex; flex-direction: column; gap: 14px\">\n<h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 24px; line-height: 1.2\">Cómo pedirlo</h2>\n<div style=\"display: flex; gap: 12px; align-items: flex-start\"><span style=\"flex-shrink: 0; width: 32px; height: 32px; border-radius: 16px; background: #17382C; color: #FFFFFF; font-weight: 700; display: flex; align-items: center; justify-content: center\">1</span><p style=\"margin: 4px 0 0; font-size: 15px\">Escribinos a <a href=\"mailto:info@briosoma.com.ar\">info@briosoma.com.ar</a> o por WhatsApp con tu número de pedido.</p></div>\n<div style=\"display: flex; gap: 12px; align-items: flex-start\"><span style=\"flex-shrink: 0; width: 32px; height: 32px; border-radius: 16px; background: #17382C; color: #FFFFFF; font-weight: 700; display: flex; align-items: center; justify-content: center\">2</span><p style=\"margin: 4px 0 0; font-size: 15px\">Te respondemos con los pasos a seguir y, si hace falta, la etiqueta de envío.</p></div>\n<div style=\"display: flex; gap: 12px; align-items: flex-start\"><span style=\"flex-shrink: 0; width: 32px; height: 32px; border-radius: 16px; background: #17382C; color: #FFFFFF; font-weight: 700; display: flex; align-items: center; justify-content: center\">3</span><p style=\"margin: 4px 0 0; font-size: 15px\">Te reintegramos el dinero por el mismo medio con el que pagaste.</p></div>\n<a href=\"https://wa.me/5491121686310?text=Hola%2C%20quiero%20iniciar%20una%20devoluci%C3%B3n.%20Mi%20pedido%20es%3A%20\" style=\"display: flex; align-items: center; justify-content: space-between; min-height: 54px; padding: 0 18px; border-radius: 27px; text-decoration: none; font-weight: 600; margin-top: 6px; background: #17382C; color: #FFFFFF\"><span>Escribinos por WhatsApp</span><span aria-hidden=\"true\">→</span></a>\n<a href=\"mailto:info@briosoma.com.ar\" style=\"display: flex; align-items: center; justify-content: space-between; min-height: 54px; padding: 0 18px; border-radius: 27px; text-decoration: none; font-weight: 600; border: 2px solid #17382C; color: #17382C\"><span>Escribinos por mail</span><span aria-hidden=\"true\">→</span></a>\n</section>\n\n<section aria-label=\"Letra chica\" style=\"padding: 24px 16px 28px; display: flex; flex-direction: column; gap: 10px\">\n<details style=\"border-radius: 14px; border: 1px solid #E6E4CF; padding: 14px 16px\">\n<summary style=\"cursor: pointer; font-weight: 600; color: #17382C\">Condiciones completas</summary>\n<ul style=\"margin: 12px 0 0; padding-left: 18px; font-size: 15px; display: flex; flex-direction: column; gap: 8px\">\n<li>Para devolver un producto, tiene que estar sin uso, con el sello de seguridad intacto y en su envase original.</li>\n<li>Los primeros 10 días son tu Derecho de Arrepentimiento (Art. 34 de la Ley 24.240 y Art. 1110 del Código Civil y Comercial).</li>\n<li>La Garantía de Satisfacción vale solo en tu primer pedido. Hay que devolver el frasco, aunque esté abierto, con el envío a cargo del cliente. No aplica a compras posteriores del mismo producto.</li>\n<li>En packs, la garantía cubre el frasco abierto. Los demás vuelven cerrados y sellados, con el envío a cargo del cliente, y se reintegra lo pagado por cada uno con el descuento del pack aplicado.</li><li>Pasados los 10 días, solo se aceptan devoluciones por la Garantía de Satisfacción o por producto fallado.</li>\n<li>El reintegro se hace por el mismo medio de pago, una vez que recibimos y revisamos el producto.</li>\n</ul>\n</details>\n<a href=\"/contacto/?order_cancellation_without_id=true\" style=\"align-self: flex-start; display: inline-flex; align-items: center; min-height: 44px; padding: 0 16px; border-radius: 22px; border: 1.5px solid #17382C; color: #17382C; font-weight: 600; font-size: 14px; text-decoration: none\">Botón de arrepentimiento</a>\n</section>\n\n<footer style=\"padding: 24px 16px 40px; background: #17382C; color: #F8F7DE; display: flex; flex-direction: column; gap: 10px\">\n<p style=\"margin: 0; font-family: Lora, Georgia, serif; font-size: 21px\">Un hábito por semana, en tu mail</p>\n<p style=\"margin: 0; font-size: 15px\">Te mandamos el autochequeo que elijas y, cada semana, un hábito simple para tu día y tu noche.</p>\n<label for=\"mail-h\" style=\"font-size: 14px\">Tu mail</label>\n<input id=\"mail-h\" type=\"email\" placeholder=\"nombre@mail.com\" style=\"height: 48px; border-radius: 10px; border: none; padding: 0 12px; font-size: 16px; font-family: Montserrat, Arial, sans-serif\">\n<a href=\"#\" onClick=\"{{ subscribe }}\" style=\"display: flex; align-items: center; justify-content: center; height: 52px; border-radius: 26px; background: #A86344; color: #FFFFFF; font-weight: 600; text-decoration: none\">Quiero recibirlo</a>\n<div style=\"height: 1px; background: #37644D; margin: 14px 0 6px\"></div>\n<div style=\"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; font-size: 15px\">\n<a href=\"/productos/briosoma-focus-suplemento-concentracion/\" style=\"color: #F8F7DE\">FOCUS</a>\n<a href=\"/blog/\" style=\"color: #F8F7DE\">La ciencia</a>\n<a href=\"/productos/briosoma-noctis/\" style=\"color: #F8F7DE\">NOCTIS</a>\n<a href=\"/politica-de-devolucion/\" style=\"color: #F8F7DE\">Envíos y cambios</a>\n<a href=\"/productos/protocolo-circadiano/\" style=\"color: #F8F7DE\">Protocolo Circadiano</a>\n<a href=\"https://wa.me/5491121686310\" style=\"color: #F8F7DE\">Ayuda por WhatsApp</a>\n</div>\n<div style=\"grid-column: 1 / -1; margin-top: 18px; padding-top: 18px; border-top: 1px solid #37644D; display: flex; flex-direction: column; gap: 12px; font-size: 13px; line-height: 1.5; color: #C9D6CC\">\n<div style=\"display: flex; flex-direction: column; gap: 8px\"><span style=\"font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: #F8F7DE\">MEDIOS DE PAGO</span><div style=\"display: flex; flex-wrap: wrap; gap: 6px\" aria-label=\"Medios de pago\"><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/b937c93e17.png\" alt=\"Mercado Pago\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/87b57bba3d.png\" alt=\"Visa\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/edc90be409.png\" alt=\"Mastercard\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/ca19bde2c0.png\" alt=\"American Express\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/80c0ff649b.png\" alt=\"Diners Club\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/af7006e633.png\" alt=\"Banelco\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/5828757099.png\" alt=\"Cabal\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/99f1091980.png\" alt=\"Link\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/b8960ea4d0.png\" alt=\"Naranja X\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/bc11b1d0be.png\" alt=\"Nativa\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/02419fec81.png\" alt=\"Cencosud\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/ecfe785188.png\" alt=\"Argencard\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/1aaf53f009.png\" alt=\"Cabal Débito\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/1279c76687.png\" alt=\"Provincia NET\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/a34223ab1a.png\" alt=\"Maestro\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/dc8fa6c066.png\" alt=\"Visa Débito\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/74dd55fb50.png\" alt=\"Pago Fácil\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/be977954be.png\" alt=\"Rapipago\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span></div><span style=\"font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: #F8F7DE\">ENVÍOS</span><div style=\"display: flex; flex-wrap: wrap; gap: 6px\" aria-label=\"Envíos\"><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 80px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/e890c634ca.png\" alt=\"Bluemail\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span></div></div>\n<div style=\"display: flex; flex-wrap: wrap; gap: 10px 18px; align-items: center\">\n<a href=\"/contacto/?order_cancellation_without_id=true\" style=\"display: inline-flex; align-items: center; min-height: 44px; padding: 0 16px; border-radius: 22px; border: 1.5px solid #F8F7DE; color: #F8F7DE; font-weight: 600; font-size: 14px; text-decoration: none\">Botón de arrepentimiento</a>\n<a href=\"/terminos-y-condiciones/\" style=\"color: #F8F7DE\">Términos y condiciones</a>\n<a href=\"/politica-de-privacidad/\" style=\"color: #F8F7DE\">Política de privacidad</a>\n<a href=\"/politica-de-devolucion/\" style=\"color: #F8F7DE\">Cambios y devoluciones</a>\n<a href=\"/nuestra-filosofia/\" style=\"color: #F8F7DE\">Quiénes somos</a>\n<a href=\"/compra-mayorista/\" style=\"color: #F8F7DE\">Compra mayorista</a>\n</div>\n<div style=\"display: flex; gap: 14px; align-items: flex-start\">\n<a href=\"http://qr.afip.gob.ar/?qr=2ixuvOLV6cM0JWPS6Zj6Yw,,\" target=\"_F960AFIPInfo\" rel=\"noopener\" style=\"flex-shrink: 0; display: block; width: 64px; background: #FFFFFF; border-radius: 6px; overflow: hidden\"><img src=\"https://www.afip.gob.ar/images/f960/DATAWEB.jpg\" alt=\"Data Fiscal\" border=\"0\" style=\"width: 64px; height: auto; display: block\"></a>\n<p style=\"margin: 0\">BRIOSOMA S.R.L. · CUIT 30-71906101-6 · IVA Responsable Inscripto · Nicaragua 4817, Ciudad Autónoma de Buenos Aires · <a href=\"mailto:info@briosoma.com.ar\" style=\"color: #F8F7DE\">info@briosoma.com.ar</a> · Tel. y WhatsApp <a href=\"https://wa.me/5491121686310\" style=\"color: #F8F7DE\">11 2168-6310</a></p>\n</div>\n<p style=\"margin: 0\">Defensa de las y los consumidores: para reclamos ingresá <a href=\"https://www.argentina.gob.ar/produccion/defensadelconsumidor/formulario\" style=\"color: #F8F7DE\">aquí</a>. En la Ciudad de Buenos Aires, línea gratuita 147.</p>\n<p style=\"margin: 0\">© 2026 BríoSoma. Precios en pesos argentinos con IVA incluido.</p>\n</div>\n</footer>\n</div>", logic: function (DCLogic, BS) {
class Component extends DCLogic {
  renderVals() { return { hasCart: false, cartCount: 0 }; }
}
var __r = Component.prototype.renderVals;
Component.prototype.renderVals = function () { return BS.enhance("Devoluciones.dc.html", this, __r.call(this)); };
return Component; } });
BS.register("Nosotros.dc.html", { tpl: "<div class=\"bs-page bs-page-nosotros\" style=\"width: 100%; box-sizing: border-box; background: #FFFFFF; font-family: Montserrat, Arial, sans-serif; color: #36454F; font-size: 17px; line-height: 1.55\">\n\n<header style=\"display: flex; align-items: center; justify-content: space-between; padding: 14px 16px; border-bottom: 1px solid #E6E4CF; background: #FFFFFF\">\n<a href=\"/\" style=\"font-family: Lora, Georgia, serif; font-size: 22px; font-weight: 600; color: #17382C; text-decoration: none\">BríoSoma</a>\n<div style=\"display: flex; gap: 8px\">\n<a href=\"https://wa.me/5491121686310\" aria-label=\"Escribinos por WhatsApp\" style=\"width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; border-radius: 22px; background: #F8F7DE; color: #17382C\">\n<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.6-5.4A8.4 8.4 0 1 1 21 11.5z\"></path></svg>\n</a>\n<a href=\"/comprar/\" aria-label=\"Carrito\" onClick=\"{{ openCart }}\" style=\"width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; border-radius: 22px; background: #F8F7DE; color: #17382C; position: relative\">\n<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 4h2l2.4 11h11l2-8H6.2\"></path><circle cx=\"9\" cy=\"20\" r=\"1.3\"></circle><circle cx=\"18\" cy=\"20\" r=\"1.3\"></circle></svg>\n<sc-if value=\"{{ hasCart }}\" hint-placeholder-val=\"{{ false }}\">\n<span style=\"position: absolute; top: 2px; right: 2px; min-width: 18px; height: 18px; border-radius: 9px; background: #A86344; color: #FFFFFF; font-size: 11px; font-weight: 700; display: flex; align-items: center; justify-content: center\">{{ cartCount }}</span>\n</sc-if>\n</a>\n</div>\n</header>\n\n<section aria-label=\"Quiénes somos\" style=\"padding: 28px 16px 24px; display: flex; flex-direction: column; gap: 12px; background: #F8F7DE\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #A86344\">QUIÉNES SOMOS</p>\n<h1 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 31px; line-height: 1.15\">Detrás de cada frasco, estamos nosotros</h1>\n<p style=\"margin: 0\">Somos Luciana, psicóloga que ejerce de forma independiente hace 26 años, y Diego, gerente de hotel que llegó a la dirección después de recorrer toda la carrera interna. BríoSoma es el proyecto que armamos juntos.</p>\n<div style=\"display: flex; align-items: center; gap: 16px; padding: 14px; border-radius: 16px; background: #FFFFFF; border: 1px solid #E6E4CF; max-width: 420px\"><div style=\"position: relative; flex: 0 0 auto; width: 96px; height: 96px\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/fundadores-luciana-diego.jpg\" alt=\"Luciana y Diego, fundadores de BríoSoma\" style=\"width: 96px; height: 96px; border-radius: 48px; object-fit: cover; object-position: 50% 22%; display: block; border: 2px solid #FFFFFF\"><span style=\"position: absolute; right: -4px; bottom: -4px; width: 34px; height: 34px; border-radius: 17px; background: #FFFFFF; border: 1px solid #E6E4CF; display: flex; align-items: center; justify-content: center\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/briosoma-logo-mark.png\" alt=\"\" style=\"height: 22px; width: auto; display: block\"></span></div><div style=\"min-width: 0; display: flex; flex-direction: column; gap: 2px\"><span style=\"font-family: Lora, Georgia, serif; font-size: 19px; font-weight: 600; color: #17382C; line-height: 1.2\">Luciana y Diego</span><span style=\"font-size: 13px; color: #5B6B63; line-height: 1.4\">Fundadores de BríoSoma</span></div></div>\n</section>\n\n<section aria-label=\"Cómo nació\" style=\"padding: 24px 16px; display: flex; flex-direction: column; gap: 12px\">\n<h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 24px; line-height: 1.2\">Cómo nació BríoSoma</h2>\n<p style=\"margin: 0\">Al llegar a nuestra madurez, algunos episodios de salud nos hicieron tomar conciencia de cuidar el cuerpo y la mente. Buscamos suplementos naturales y seguros para acompañar ese cambio de hábitos, y no encontramos lo que queríamos.</p>\n<p style=\"margin: 0\">Así nació BríoSoma: una marca hecha por consumidores exigentes, para quienes buscan lo mismo que nosotros.</p>\n<div style=\"border-radius: 16px; overflow: hidden; background: #8A8F78; border: 1px solid #E6E4CF\"><div style=\"display: flex; align-items: center; justify-content: center; gap: 10px; padding: 16px; background: #F8F7DE\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/briosoma-logo-mark.png\" alt=\"\" style=\"height: 44px; width: auto; display: block\"><span style=\"font-family: Lora, Georgia, serif; font-size: 30px; font-weight: 600; color: #17382C\">BríoSoma</span></div><video src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/bc8768c970.mp4\" autoplay muted loop playsinline aria-label=\"Frascos de FOCUS y NOCTIS juntos, la luz pasa del día a la noche\" style=\"width: 100%; aspect-ratio: 1 / 1; object-fit: cover; display: block\"></video></div>\n</section>\n\n<section aria-label=\"Nuestro enfoque\" style=\"padding: 24px 16px; background: #F8F7DE; display: flex; flex-direction: column; gap: 12px\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #A86344\">NUESTRO ENFOQUE</p>\n<h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 24px; line-height: 1.2\">Biorregulación sistémica</h2>\n<p style=\"margin: 0\">Cada fórmula sigue dos reglas:</p>\n<div style=\"padding: 16px; border-radius: 14px; background: #FFFFFF; border: 1px solid #E6E4CF; display: flex; flex-direction: column; gap: 6px\"><h3 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 19px; color: #17382C\">Darle al cuerpo la materia prima</h3><p style=\"margin: 0; font-size: 15px\">Tu organismo sabe regularse. Le aportamos precursores, extractos botánicos y cofactores para que funcione en su mejor versión, sin forzar ni reemplazar ninguna función.</p></div>\n<div style=\"padding: 16px; border-radius: 14px; background: #FFFFFF; border: 1px solid #E6E4CF; display: flex; flex-direction: column; gap: 6px\"><h3 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 19px; color: #17382C\">Pensar el cuerpo como una red</h3><p style=\"margin: 0; font-size: 15px\">Todo está conectado. Por eso acompañamos varias vías a la vez, de forma armónica, para un equilibrio que se sostenga.</p></div>\n</section>\n\n<section aria-label=\"Cómo cuidamos lo que ofrecemos\" style=\"padding: 24px 16px; display: flex; flex-direction: column; gap: 12px\">\n<h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 24px; line-height: 1.2\">Cómo cuidamos lo que ofrecemos</h2>\n<p style=\"margin: 0\">Nosotros somos los primeros en tomarlos. Cada fórmula se valida con profesionales de la salud y la alimentación, y se hace en laboratorios que cumplen la normativa.</p>\n<div style=\"display: flex; flex-wrap: wrap; gap: 8px\"><span style=\"display: inline-flex; align-items: center; gap: 6px; min-height: 36px; padding: 0 12px; border-radius: 18px; background: #FFFFFF; border: 1px solid #C9D6CC; font-size: 14px; font-weight: 600; color: #17382C\"><span aria-hidden=\"true\" style=\"color: #37644D\">✓</span>Laboratorio con RNE vigente</span><span style=\"display: inline-flex; align-items: center; gap: 6px; min-height: 36px; padding: 0 12px; border-radius: 18px; background: #FFFFFF; border: 1px solid #C9D6CC; font-size: 14px; font-weight: 600; color: #17382C\"><span aria-hidden=\"true\" style=\"color: #37644D\">✓</span>Buenas Prácticas de Manufactura</span><span style=\"display: inline-flex; align-items: center; gap: 6px; min-height: 36px; padding: 0 12px; border-radius: 18px; background: #FFFFFF; border: 1px solid #C9D6CC; font-size: 14px; font-weight: 600; color: #17382C\"><span aria-hidden=\"true\" style=\"color: #37644D\">✓</span>Cada producto con su RNPA</span></div>\n</section>\n\n<section aria-label=\"Hacia dónde vamos\" style=\"padding: 24px 16px 28px; background: #F8F7DE; display: flex; flex-direction: column; gap: 12px\">\n<h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 24px; line-height: 1.2\">Hacia dónde vamos</h2>\n<p style=\"margin: 0\">En la familia vimos de cerca lo que la edad puede hacerle a la mente, y queremos cuidarla con tiempo. Empezamos por la agilidad mental y el descanso, pensando en el largo plazo y en un envejecimiento saludable.</p>\n<p style=\"margin: 0; font-family: Lora, Georgia, serif; font-size: 19px; color: #17382C\">Te damos la bienvenida a la comunidad.</p>\n<a href=\"/productos/briosoma-focus-suplemento-concentracion/\" style=\"display: flex; align-items: center; justify-content: space-between; min-height: 54px; padding: 0 18px; border-radius: 27px; text-decoration: none; font-weight: 600; background: #17382C; color: #FFFFFF\"><span>Conocé FOCUS</span><span aria-hidden=\"true\">→</span></a>\n<a href=\"/productos/briosoma-noctis/\" style=\"display: flex; align-items: center; justify-content: space-between; min-height: 54px; padding: 0 18px; border-radius: 27px; text-decoration: none; font-weight: 600; border: 2px solid #17382C; color: #17382C\"><span>Conocé NOCTIS</span><span aria-hidden=\"true\">→</span></a>\n<a href=\"/productos/protocolo-circadiano/\" style=\"display: flex; align-items: center; justify-content: space-between; min-height: 54px; padding: 0 18px; border-radius: 27px; text-decoration: none; font-weight: 600; border: 2px solid #17382C; color: #17382C\"><span>Conocé el Protocolo Circadiano</span><span aria-hidden=\"true\">→</span></a>\n</section>\n\n<footer style=\"padding: 24px 16px 40px; background: #17382C; color: #F8F7DE; display: flex; flex-direction: column; gap: 10px\">\n<p style=\"margin: 0; font-family: Lora, Georgia, serif; font-size: 21px\">Un hábito por semana, en tu mail</p>\n<p style=\"margin: 0; font-size: 15px\">Te mandamos el autochequeo que elijas y, cada semana, un hábito simple para tu día y tu noche.</p>\n<label for=\"mail-h\" style=\"font-size: 14px\">Tu mail</label>\n<input id=\"mail-h\" type=\"email\" placeholder=\"nombre@mail.com\" style=\"height: 48px; border-radius: 10px; border: none; padding: 0 12px; font-size: 16px; font-family: Montserrat, Arial, sans-serif\">\n<a href=\"#\" onClick=\"{{ subscribe }}\" style=\"display: flex; align-items: center; justify-content: center; height: 52px; border-radius: 26px; background: #A86344; color: #FFFFFF; font-weight: 600; text-decoration: none\">Quiero recibirlo</a>\n<div style=\"height: 1px; background: #37644D; margin: 14px 0 6px\"></div>\n<div style=\"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; font-size: 15px\">\n<a href=\"/productos/briosoma-focus-suplemento-concentracion/\" style=\"color: #F8F7DE\">FOCUS</a>\n<a href=\"/blog/\" style=\"color: #F8F7DE\">La ciencia</a>\n<a href=\"/productos/briosoma-noctis/\" style=\"color: #F8F7DE\">NOCTIS</a>\n<a href=\"/politica-de-devolucion/\" style=\"color: #F8F7DE\">Envíos y cambios</a>\n<a href=\"/productos/protocolo-circadiano/\" style=\"color: #F8F7DE\">Protocolo Circadiano</a>\n<a href=\"https://wa.me/5491121686310\" style=\"color: #F8F7DE\">Ayuda por WhatsApp</a>\n</div>\n<div style=\"grid-column: 1 / -1; margin-top: 18px; padding-top: 18px; border-top: 1px solid #37644D; display: flex; flex-direction: column; gap: 12px; font-size: 13px; line-height: 1.5; color: #C9D6CC\">\n<div style=\"display: flex; flex-direction: column; gap: 8px\"><span style=\"font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: #F8F7DE\">MEDIOS DE PAGO</span><div style=\"display: flex; flex-wrap: wrap; gap: 6px\" aria-label=\"Medios de pago\"><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/b937c93e17.png\" alt=\"Mercado Pago\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/87b57bba3d.png\" alt=\"Visa\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/edc90be409.png\" alt=\"Mastercard\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/ca19bde2c0.png\" alt=\"American Express\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/80c0ff649b.png\" alt=\"Diners Club\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/af7006e633.png\" alt=\"Banelco\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/5828757099.png\" alt=\"Cabal\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/99f1091980.png\" alt=\"Link\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/b8960ea4d0.png\" alt=\"Naranja X\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/bc11b1d0be.png\" alt=\"Nativa\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/02419fec81.png\" alt=\"Cencosud\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/ecfe785188.png\" alt=\"Argencard\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/1aaf53f009.png\" alt=\"Cabal Débito\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/1279c76687.png\" alt=\"Provincia NET\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/a34223ab1a.png\" alt=\"Maestro\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/dc8fa6c066.png\" alt=\"Visa Débito\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/74dd55fb50.png\" alt=\"Pago Fácil\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/be977954be.png\" alt=\"Rapipago\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span></div><span style=\"font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: #F8F7DE\">ENVÍOS</span><div style=\"display: flex; flex-wrap: wrap; gap: 6px\" aria-label=\"Envíos\"><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 80px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/e890c634ca.png\" alt=\"Bluemail\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span></div></div>\n<div style=\"display: flex; flex-wrap: wrap; gap: 10px 18px; align-items: center\">\n<a href=\"/contacto/?order_cancellation_without_id=true\" style=\"display: inline-flex; align-items: center; min-height: 44px; padding: 0 16px; border-radius: 22px; border: 1.5px solid #F8F7DE; color: #F8F7DE; font-weight: 600; font-size: 14px; text-decoration: none\">Botón de arrepentimiento</a>\n<a href=\"/terminos-y-condiciones/\" style=\"color: #F8F7DE\">Términos y condiciones</a>\n<a href=\"/politica-de-privacidad/\" style=\"color: #F8F7DE\">Política de privacidad</a>\n<a href=\"/politica-de-devolucion/\" style=\"color: #F8F7DE\">Cambios y devoluciones</a>\n<a href=\"/nuestra-filosofia/\" style=\"color: #F8F7DE\">Quiénes somos</a>\n<a href=\"/compra-mayorista/\" style=\"color: #F8F7DE\">Compra mayorista</a>\n</div>\n<div style=\"display: flex; gap: 14px; align-items: flex-start\">\n<a href=\"http://qr.afip.gob.ar/?qr=2ixuvOLV6cM0JWPS6Zj6Yw,,\" target=\"_F960AFIPInfo\" rel=\"noopener\" style=\"flex-shrink: 0; display: block; width: 64px; background: #FFFFFF; border-radius: 6px; overflow: hidden\"><img src=\"https://www.afip.gob.ar/images/f960/DATAWEB.jpg\" alt=\"Data Fiscal\" border=\"0\" style=\"width: 64px; height: auto; display: block\"></a>\n<p style=\"margin: 0\">BRIOSOMA S.R.L. · CUIT 30-71906101-6 · IVA Responsable Inscripto · Nicaragua 4817, Ciudad Autónoma de Buenos Aires · <a href=\"mailto:info@briosoma.com.ar\" style=\"color: #F8F7DE\">info@briosoma.com.ar</a> · Tel. y WhatsApp <a href=\"https://wa.me/5491121686310\" style=\"color: #F8F7DE\">11 2168-6310</a></p>\n</div>\n<p style=\"margin: 0\">Defensa de las y los consumidores: para reclamos ingresá <a href=\"https://www.argentina.gob.ar/produccion/defensadelconsumidor/formulario\" style=\"color: #F8F7DE\">aquí</a>. En la Ciudad de Buenos Aires, línea gratuita 147.</p>\n<p style=\"margin: 0\">© 2026 BríoSoma. Precios en pesos argentinos con IVA incluido.</p>\n</div>\n</footer>\n</div>", logic: function (DCLogic, BS) {
class Component extends DCLogic {
  renderVals() { return { hasCart: false, cartCount: 0 }; }
}
var __r = Component.prototype.renderVals;
Component.prototype.renderVals = function () { return BS.enhance("Nosotros.dc.html", this, __r.call(this)); };
return Component; } });
BS.register("Mayorista.dc.html", { tpl: "<div class=\"bs-page bs-page-mayorista\" style=\"width: 100%; box-sizing: border-box; background: #FFFFFF; font-family: Montserrat, Arial, sans-serif; color: #36454F; font-size: 17px; line-height: 1.55\">\n\n<header style=\"display: flex; align-items: center; justify-content: space-between; padding: 14px 16px; border-bottom: 1px solid #E6E4CF; background: #FFFFFF\">\n<a href=\"/\" style=\"font-family: Lora, Georgia, serif; font-size: 22px; font-weight: 600; color: #17382C; text-decoration: none\">BríoSoma</a>\n<div style=\"display: flex; gap: 8px\">\n<a href=\"https://wa.me/5491121686310\" aria-label=\"Escribinos por WhatsApp\" style=\"width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; border-radius: 22px; background: #F8F7DE; color: #17382C\">\n<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.6-5.4A8.4 8.4 0 1 1 21 11.5z\"></path></svg>\n</a>\n<a href=\"/comprar/\" aria-label=\"Carrito\" onClick=\"{{ openCart }}\" style=\"width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; border-radius: 22px; background: #F8F7DE; color: #17382C; position: relative\">\n<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 4h2l2.4 11h11l2-8H6.2\"></path><circle cx=\"9\" cy=\"20\" r=\"1.3\"></circle><circle cx=\"18\" cy=\"20\" r=\"1.3\"></circle></svg>\n<sc-if value=\"{{ hasCart }}\" hint-placeholder-val=\"{{ false }}\">\n<span style=\"position: absolute; top: 2px; right: 2px; min-width: 18px; height: 18px; border-radius: 9px; background: #A86344; color: #FFFFFF; font-size: 11px; font-weight: 700; display: flex; align-items: center; justify-content: center\">{{ cartCount }}</span>\n</sc-if>\n</a>\n</div>\n</header>\n\n<section aria-label=\"Compra mayorista\" style=\"padding: 28px 16px 24px; display: flex; flex-direction: column; gap: 12px; background: #F8F7DE\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #A86344\">PRECIO MAYORISTA · DIETÉTICAS Y COMERCIOS</p>\n<h1 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 31px; line-height: 1.15\">BríoSoma en tu dietética, con la pauta en tu zona a cargo nuestro</h1>\n<p style=\"margin: 0\">Suplementos con registro RNPA, pedido mínimo de 10 unidades combinables, envío sin cargo y exclusividad en tu zona durante los primeros 6 meses.</p>\n<div style=\"display: flex; flex-wrap: wrap; gap: 6px\"><span style=\"font-size: 13px; font-weight: 600; color: #37644D; background: #E4ECE6; border-radius: 999px; padding: 4px 10px\">Registro RNPA</span><span style=\"font-size: 13px; font-weight: 600; color: #37644D; background: #E4ECE6; border-radius: 999px; padding: 4px 10px\">Envío sin cargo</span><span style=\"font-size: 13px; font-weight: 600; color: #37644D; background: #E4ECE6; border-radius: 999px; padding: 4px 10px\">6 cuotas sin interés</span><span style=\"font-size: 13px; font-weight: 600; color: #37644D; background: #E4ECE6; border-radius: 999px; padding: 4px 10px\">Devolución del stock no vendido</span></div>\n<div style=\"margin-top: 6px\"><a href=\"https://tally.so/r/BzvyzA\" style=\"display: flex; align-items: center; justify-content: space-between; min-height: 54px; padding: 0 18px; border-radius: 27px; text-decoration: none; font-weight: 600; background: #17382C; color: #FFFFFF\"><span>Quiero cotizar</span><span aria-hidden=\"true\">→</span></a></div>\n</section>\n\n<section aria-label=\"Los productos\" style=\"padding: 24px 16px; display: flex; flex-direction: column; gap: 14px\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #A86344\">LOS PRODUCTOS</p>\n<h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 24px; line-height: 1.2\">Uno para el día, uno para la noche</h2>\n<p style=\"margin: 0\">Fórmulas multiingrediente que aportan sustratos y cofactores, sin estimulantes. Cada envase trae 30 porciones: dura un mes, y el que lo usa vuelve a comprarlo.</p>\n<div style=\"border-radius: 16px; overflow: hidden; border: 1px solid #E6E4CF; background: #FFFFFF; display: flex; flex-direction: column\">\n<img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/focus-frasco-poster.jpg\" alt=\"Frasco de FOCUS\" style=\"width: 100%; aspect-ratio: 4 / 3; object-fit: cover; display: block; background: #5E5A8B\">\n<div style=\"padding: 16px; display: flex; flex-direction: column; gap: 8px\">\n<h3 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 22px; color: #5E5A8B\">FOCUS</h3>\n<p style=\"margin: 0; font-size: 15px\">Aporta sustratos para sostener el foco y la energía mental durante el día.</p>\n<p style=\"margin: 0; font-size: 14px; color: #5B6B63\"><b style=\"color: #17382C\">Por porción (2 cápsulas):</b> Centella asiática 500 mg · Panax ginseng 200 mg · Ginkgo biloba 120 mg · Melena de León 100 mg · Vitamina B6 6 mg · Vitamina B12.</p>\n<p style=\"margin: 0; font-size: 13px; color: #5B6B63\">60 cápsulas · 30 porciones · Lote actual con vencimiento 11/2028</p>\n</div></div>\n<div style=\"border-radius: 16px; overflow: hidden; border: 1px solid #E6E4CF; background: #FFFFFF; display: flex; flex-direction: column\">\n<img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/noctis-frasco-poster.jpg\" alt=\"Frasco de NOCTIS\" style=\"width: 100%; aspect-ratio: 4 / 3; object-fit: cover; display: block; background: #1F3A2E\">\n<div style=\"padding: 16px; display: flex; flex-direction: column; gap: 8px\">\n<h3 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 22px; color: #1F3A2E\">NOCTIS</h3>\n<p style=\"margin: 0; font-size: 15px\">Proporciona cofactores para que el organismo restaure un ciclo de descanso profundo.</p>\n<p style=\"margin: 0; font-size: 14px; color: #5B6B63\"><b style=\"color: #17382C\">Por porción (2 cápsulas):</b> Magnesio glicinato 260 mg (78 mg de magnesio elemental) · L-Triptófano 250 mg · L-Teanina 200 mg · Melisa 140 mg · Zinc glicinato 30 mg (8,6 mg de zinc elemental) · Vitamina B6 1,3 mg.</p>\n<p style=\"margin: 0; font-size: 13px; color: #5B6B63\">60 cápsulas · 30 porciones · Lote actual con vencimiento 04/2029</p>\n</div></div>\n</section>\n\n<section aria-label=\"Precios\" style=\"padding: 24px 16px; background: #F8F7DE; display: flex; flex-direction: column; gap: 12px\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #A86344\">PRECIOS</p>\n<h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 24px; line-height: 1.2\">Precio por unidad según tu pedido</h2>\n<p style=\"margin: 0\">Combiná FOCUS y NOCTIS como quieras: cuenta el total de unidades del pedido.</p>\n<div style=\"padding: 18px; border-radius: 16px; background: #FFFFFF; color: #36454F; border: 1px solid #E6E4CF; display: flex; flex-direction: column; gap: 6px\">\n<div style=\"display: flex; justify-content: space-between; align-items: baseline; gap: 8px\"><h3 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 21px; color: #17382C\">Inicio</h3><span style=\"font-size: 14px; font-weight: 600\">10 a 24 unidades</span></div>\n<p style=\"margin: 0; font-family: Lora, Georgia, serif; font-size: 30px; font-weight: 600; color: #17382C; line-height: 1.1\">$33.600 <span style=\"font-family: Montserrat, Arial, sans-serif; font-size: 13px; font-weight: 500\">por unidad, IVA incluido</span></p>\n<p style=\"margin: 0; font-size: 15px\">Margen sobre tu costo: <b style=\"color: #A86344\">34%</b> · $11.400 por unidad</p>\n<p style=\"margin: 0; font-size: 13px\">Pedido mínimo: $336.000</p>\n</div>\n<div style=\"padding: 18px; border-radius: 16px; background: #17382C; color: #F8F7DE; border: 1px solid #17382C; display: flex; flex-direction: column; gap: 6px\">\n<span style=\"align-self: flex-start; font-size: 11px; font-weight: 700; letter-spacing: 0.08em; color: #17382C; background: #E8C9A8; border-radius: 999px; padding: 3px 10px\">RECOMENDADO</span><div style=\"display: flex; justify-content: space-between; align-items: baseline; gap: 8px\"><h3 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 21px; color: #FFFFFF\">Base</h3><span style=\"font-size: 14px; font-weight: 600\">25 a 49 unidades</span></div>\n<p style=\"margin: 0; font-family: Lora, Georgia, serif; font-size: 30px; font-weight: 600; color: #FFFFFF; line-height: 1.1\">$30.250 <span style=\"font-family: Montserrat, Arial, sans-serif; font-size: 13px; font-weight: 500\">por unidad, IVA incluido</span></p>\n<p style=\"margin: 0; font-size: 15px\">Margen sobre tu costo: <b style=\"color: #E8C9A8\">49%</b> · $14.750 por unidad</p>\n<p style=\"margin: 0; font-size: 13px\">Pedido mínimo: $756.250</p>\n</div>\n<div style=\"padding: 18px; border-radius: 16px; background: #FFFFFF; color: #36454F; border: 1px solid #E6E4CF; display: flex; flex-direction: column; gap: 6px\">\n<div style=\"display: flex; justify-content: space-between; align-items: baseline; gap: 8px\"><h3 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 21px; color: #17382C\">Plata</h3><span style=\"font-size: 14px; font-weight: 600\">50 unidades o más</span></div>\n<p style=\"margin: 0; font-family: Lora, Georgia, serif; font-size: 30px; font-weight: 600; color: #17382C; line-height: 1.1\">$25.400 <span style=\"font-family: Montserrat, Arial, sans-serif; font-size: 13px; font-weight: 500\">por unidad, IVA incluido</span></p>\n<p style=\"margin: 0; font-size: 15px\">Margen sobre tu costo: <b style=\"color: #A86344\">77%</b> · $19.600 por unidad</p>\n<p style=\"margin: 0; font-size: 13px\">Pedido mínimo: $1.270.000</p>\n</div>\n<p style=\"margin: 0; font-size: 13px; color: #5B6B63\">Margen calculado vendiendo al precio de nuestra tienda ($45.000 por unidad). El precio de venta en tu local lo definís vos. Precios de referencia al dólar BNA del día; se confirman al cotizar.</p>\n</section>\n\n<section aria-label=\"Condiciones\" style=\"padding: 24px 16px; display: flex; flex-direction: column; gap: 12px\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #A86344\">CONDICIONES</p>\n<h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 24px; line-height: 1.2\">Lo que te damos para arrancar</h2>\n<div style=\"padding: 16px; border-radius: 14px; background: #FFFFFF; border: 1px solid #E6E4CF; display: flex; flex-direction: column; gap: 6px\"><h3 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 19px; color: #17382C\">Pauta en tu zona, pagada por nosotros</h3><p style=\"margin: 0; font-size: 15px\">Publicidad geolocalizada en Instagram y Facebook para que la gente de tu zona sepa que BríoSoma está en tu local. 15 días garantizados, y la idea es acompañarte hasta que tengas clientela propia.</p></div>\n<div style=\"padding: 16px; border-radius: 14px; background: #FFFFFF; border: 1px solid #E6E4CF; display: flex; flex-direction: column; gap: 6px\"><h3 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 19px; color: #17382C\">Exclusividad por 6 meses</h3><p style=\"margin: 0; font-size: 15px\">No ofrecemos los productos ni estas condiciones a otros comercios del ramo en un radio de 3 km de tu local. En ciudades chicas, en toda la localidad.</p></div>\n<div style=\"padding: 16px; border-radius: 14px; background: #FFFFFF; border: 1px solid #E6E4CF; display: flex; flex-direction: column; gap: 6px\"><h3 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 19px; color: #17382C\">Devolución del stock no vendido</h3><p style=\"margin: 0; font-size: 15px\">A los 6 meses te devolvemos en pesos lo que pagaste por el stock que no vendiste, hasta 50 unidades por comercio. El producto tiene que estar cerrado y a más de 6 meses de su vencimiento. El flete de la devolución corre por tu cuenta.</p></div>\n<div style=\"padding: 16px; border-radius: 14px; background: #FFFFFF; border: 1px solid #E6E4CF; display: flex; flex-direction: column; gap: 6px\"><h3 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 19px; color: #17382C\">Sin inmovilizar capital</h3><p style=\"margin: 0; font-size: 15px\">6 cuotas sin interés con tarjeta de crédito, o eCheq a 30, 60 y 90 días.</p></div>\n<div style=\"padding: 16px; border-radius: 14px; background: #FFFFFF; border: 1px solid #E6E4CF; display: flex; flex-direction: column; gap: 6px\"><h3 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 19px; color: #17382C\">Envío sin cargo</h3><p style=\"margin: 0; font-size: 15px\">Te mandamos el pedido a tu local sin costo, a todo el país.</p></div>\n<div style=\"padding: 16px; border-radius: 14px; background: #FFFFFF; border: 1px solid #E6E4CF; display: flex; flex-direction: column; gap: 6px\"><h3 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 19px; color: #17382C\">Mínimo de 10 unidades</h3><p style=\"margin: 0; font-size: 15px\">Combinables entre FOCUS y NOCTIS. Te damos la ficha técnica y las fotos de producto.</p></div>\n</section>\n\n<section aria-label=\"Quiénes somos\" style=\"padding: 24px 16px; background: #F8F7DE; display: flex; flex-direction: column; gap: 12px\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #A86344\">QUIÉNES SOMOS</p>\n<h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 24px; line-height: 1.2\">Una marca argentina de biorregulación</h2>\n<p style=\"margin: 0\">BríoSoma formula suplementos que aportan sustratos y cofactores para que el organismo haga su trabajo: sin estimulantes y sin reemplazar funciones. Trabajamos varias vías metabólicas a la vez, con dosis por porción declaradas en la etiqueta y registro RNPA.</p>\n<a href=\"/nuestra-filosofia/\" style=\"align-self: flex-start; font-weight: 600\">Conocé quiénes somos</a>\n</section>\n\n<section aria-label=\"Pedí tu cotización\" style=\"padding: 28px 16px 32px; display: flex; flex-direction: column; gap: 12px\">\n<h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 24px; line-height: 1.2\">Pedí tu cotización</h2>\n<p style=\"margin: 0\">Completá un formulario corto y te escribimos por WhatsApp para confirmar precio, disponibilidad en tu zona y forma de pago.</p>\n<a href=\"https://tally.so/r/BzvyzA\" style=\"display: flex; align-items: center; justify-content: space-between; min-height: 54px; padding: 0 18px; border-radius: 27px; text-decoration: none; font-weight: 600; background: #17382C; color: #FFFFFF\"><span>Completar el formulario</span><span aria-hidden=\"true\">→</span></a>\n<p style=\"margin: 6px 0 0; font-size: 15px\">¿Preferís hablar directo?</p>\n<a href=\"https://wa.me/5491121686310?text=Hola%2C%20tengo%20una%20diet%C3%A9tica%20y%20quiero%20cotizar%20precio%20mayorista%20de%20Br%C3%ADoSoma.\" style=\"display: flex; align-items: center; justify-content: space-between; min-height: 54px; padding: 0 18px; border-radius: 27px; text-decoration: none; font-weight: 600; border: 2px solid #17382C; color: #17382C\"><span>Escribinos por WhatsApp</span><span aria-hidden=\"true\">→</span></a>\n</section>\n\n<footer style=\"padding: 24px 16px 40px; background: #17382C; color: #F8F7DE; display: flex; flex-direction: column; gap: 10px\">\n<p style=\"margin: 0; font-family: Lora, Georgia, serif; font-size: 21px\">Un hábito por semana, en tu mail</p>\n<p style=\"margin: 0; font-size: 15px\">Te mandamos el autochequeo que elijas y, cada semana, un hábito simple para tu día y tu noche.</p>\n<label for=\"mail-h\" style=\"font-size: 14px\">Tu mail</label>\n<input id=\"mail-h\" type=\"email\" placeholder=\"nombre@mail.com\" style=\"height: 48px; border-radius: 10px; border: none; padding: 0 12px; font-size: 16px; font-family: Montserrat, Arial, sans-serif\">\n<a href=\"#\" onClick=\"{{ subscribe }}\" style=\"display: flex; align-items: center; justify-content: center; height: 52px; border-radius: 26px; background: #A86344; color: #FFFFFF; font-weight: 600; text-decoration: none\">Quiero recibirlo</a>\n<div style=\"height: 1px; background: #37644D; margin: 14px 0 6px\"></div>\n<div style=\"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; font-size: 15px\">\n<a href=\"/productos/briosoma-focus-suplemento-concentracion/\" style=\"color: #F8F7DE\">FOCUS</a>\n<a href=\"/blog/\" style=\"color: #F8F7DE\">La ciencia</a>\n<a href=\"/productos/briosoma-noctis/\" style=\"color: #F8F7DE\">NOCTIS</a>\n<a href=\"/politica-de-devolucion/\" style=\"color: #F8F7DE\">Envíos y cambios</a>\n<a href=\"/productos/protocolo-circadiano/\" style=\"color: #F8F7DE\">Protocolo Circadiano</a>\n<a href=\"https://wa.me/5491121686310\" style=\"color: #F8F7DE\">Ayuda por WhatsApp</a>\n</div>\n<div style=\"grid-column: 1 / -1; margin-top: 18px; padding-top: 18px; border-top: 1px solid #37644D; display: flex; flex-direction: column; gap: 12px; font-size: 13px; line-height: 1.5; color: #C9D6CC\">\n<div style=\"display: flex; flex-direction: column; gap: 8px\"><span style=\"font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: #F8F7DE\">MEDIOS DE PAGO</span><div style=\"display: flex; flex-wrap: wrap; gap: 6px\" aria-label=\"Medios de pago\"><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/b937c93e17.png\" alt=\"Mercado Pago\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/87b57bba3d.png\" alt=\"Visa\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/edc90be409.png\" alt=\"Mastercard\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/ca19bde2c0.png\" alt=\"American Express\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/80c0ff649b.png\" alt=\"Diners Club\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/af7006e633.png\" alt=\"Banelco\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/5828757099.png\" alt=\"Cabal\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/99f1091980.png\" alt=\"Link\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/b8960ea4d0.png\" alt=\"Naranja X\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/bc11b1d0be.png\" alt=\"Nativa\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/02419fec81.png\" alt=\"Cencosud\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/ecfe785188.png\" alt=\"Argencard\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/1aaf53f009.png\" alt=\"Cabal Débito\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/1279c76687.png\" alt=\"Provincia NET\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/a34223ab1a.png\" alt=\"Maestro\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/dc8fa6c066.png\" alt=\"Visa Débito\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/74dd55fb50.png\" alt=\"Pago Fácil\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/be977954be.png\" alt=\"Rapipago\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span></div><span style=\"font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: #F8F7DE\">ENVÍOS</span><div style=\"display: flex; flex-wrap: wrap; gap: 6px\" aria-label=\"Envíos\"><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 80px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/e890c634ca.png\" alt=\"Bluemail\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span></div></div>\n<div style=\"display: flex; flex-wrap: wrap; gap: 10px 18px; align-items: center\">\n<a href=\"/contacto/?order_cancellation_without_id=true\" style=\"display: inline-flex; align-items: center; min-height: 44px; padding: 0 16px; border-radius: 22px; border: 1.5px solid #F8F7DE; color: #F8F7DE; font-weight: 600; font-size: 14px; text-decoration: none\">Botón de arrepentimiento</a>\n<a href=\"/terminos-y-condiciones/\" style=\"color: #F8F7DE\">Términos y condiciones</a>\n<a href=\"/politica-de-privacidad/\" style=\"color: #F8F7DE\">Política de privacidad</a>\n<a href=\"/politica-de-devolucion/\" style=\"color: #F8F7DE\">Cambios y devoluciones</a>\n<a href=\"/nuestra-filosofia/\" style=\"color: #F8F7DE\">Quiénes somos</a>\n<a href=\"/compra-mayorista/\" style=\"color: #F8F7DE\">Compra mayorista</a>\n</div>\n<div style=\"display: flex; gap: 14px; align-items: flex-start\">\n<a href=\"http://qr.afip.gob.ar/?qr=2ixuvOLV6cM0JWPS6Zj6Yw,,\" target=\"_F960AFIPInfo\" rel=\"noopener\" style=\"flex-shrink: 0; display: block; width: 64px; background: #FFFFFF; border-radius: 6px; overflow: hidden\"><img src=\"https://www.afip.gob.ar/images/f960/DATAWEB.jpg\" alt=\"Data Fiscal\" border=\"0\" style=\"width: 64px; height: auto; display: block\"></a>\n<p style=\"margin: 0\">BRIOSOMA S.R.L. · CUIT 30-71906101-6 · IVA Responsable Inscripto · Nicaragua 4817, Ciudad Autónoma de Buenos Aires · <a href=\"mailto:info@briosoma.com.ar\" style=\"color: #F8F7DE\">info@briosoma.com.ar</a> · Tel. y WhatsApp <a href=\"https://wa.me/5491121686310\" style=\"color: #F8F7DE\">11 2168-6310</a></p>\n</div>\n<p style=\"margin: 0\">Defensa de las y los consumidores: para reclamos ingresá <a href=\"https://www.argentina.gob.ar/produccion/defensadelconsumidor/formulario\" style=\"color: #F8F7DE\">aquí</a>. En la Ciudad de Buenos Aires, línea gratuita 147.</p>\n<p style=\"margin: 0\">© 2026 BríoSoma. Precios en pesos argentinos con IVA incluido.</p>\n</div>\n</footer>\n</div>", logic: function (DCLogic, BS) {
class Component extends DCLogic {
  renderVals() { return { hasCart: false, cartCount: 0 }; }
}
var __r = Component.prototype.renderVals;
Component.prototype.renderVals = function () { return BS.enhance("Mayorista.dc.html", this, __r.call(this)); };
return Component; } });
BS.register("Terminos.dc.html", { tpl: "<div class=\"bs-page bs-page-terminos\" style=\"width: 100%; box-sizing: border-box; background: #FFFFFF; font-family: Montserrat, Arial, sans-serif; color: #36454F; font-size: 17px; line-height: 1.55\">\n\n<header style=\"display: flex; align-items: center; justify-content: space-between; padding: 14px 16px; border-bottom: 1px solid #E6E4CF; background: #FFFFFF\">\n<a href=\"/\" style=\"font-family: Lora, Georgia, serif; font-size: 22px; font-weight: 600; color: #17382C; text-decoration: none\">BríoSoma</a>\n<div style=\"display: flex; gap: 8px\">\n<a href=\"https://wa.me/5491121686310\" aria-label=\"Escribinos por WhatsApp\" style=\"width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; border-radius: 22px; background: #F8F7DE; color: #17382C\">\n<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.6-5.4A8.4 8.4 0 1 1 21 11.5z\"></path></svg>\n</a>\n<a href=\"/comprar/\" aria-label=\"Carrito\" onClick=\"{{ openCart }}\" style=\"width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; border-radius: 22px; background: #F8F7DE; color: #17382C; position: relative\">\n<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 4h2l2.4 11h11l2-8H6.2\"></path><circle cx=\"9\" cy=\"20\" r=\"1.3\"></circle><circle cx=\"18\" cy=\"20\" r=\"1.3\"></circle></svg>\n<sc-if value=\"{{ hasCart }}\" hint-placeholder-val=\"{{ false }}\">\n<span style=\"position: absolute; top: 2px; right: 2px; min-width: 18px; height: 18px; border-radius: 9px; background: #A86344; color: #FFFFFF; font-size: 11px; font-weight: 700; display: flex; align-items: center; justify-content: center\">{{ cartCount }}</span>\n</sc-if>\n</a>\n</div>\n</header>\n\n<section aria-label=\"Términos y condiciones\" style=\"padding: 28px 16px 24px; display: flex; flex-direction: column; gap: 12px; background: #F8F7DE\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #A86344\">LEGALES</p>\n<h1 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 31px; line-height: 1.15\">Términos y condiciones</h1>\n<p style=\"margin: 0\">Estas son las reglas para usar briosoma.com.ar y comprar nuestros productos. Al navegar el sitio o hacer un pedido, las aceptás.</p>\n<p style=\"margin: 0; font-size: 13px; color: #5B6B63\">Última actualización: diciembre de 2026</p>\n<div style=\"margin-top: 6px; padding: 18px; border-radius: 16px; background: #17382C; color: #F8F7DE; display: flex; flex-direction: column; gap: 8px\">\n<span style=\"font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: #E8C9A8\">EN RESUMEN</span>\n<ul style=\"margin: 0; padding-left: 18px; font-size: 15px; display: flex; flex-direction: column; gap: 6px\"><li>Vendemos suplementos dietarios con registro RNPA. No son medicamentos ni reemplazan la consulta médica.</li><li>Los precios están en pesos argentinos, con IVA incluido. Vale el precio que ves al confirmar la compra.</li><li>Enviamos a todo el país. El costo y el plazo los ves en el carrito antes de pagar.</li><li>Tenés 10 días para arrepentirte de la compra y una garantía de satisfacción en tu primer pedido.</li></ul>\n</div>\n</section>\n\n<section aria-label=\"Índice\" style=\"padding: 20px 16px 4px\">\n<details style=\"border-radius: 14px; border: 1px solid #E6E4CF; padding: 14px 16px\">\n<summary style=\"cursor: pointer; font-weight: 600; color: #17382C\">Ir a una sección</summary>\n<ol style=\"margin: 12px 0 0; padding-left: 20px; font-size: 15px; display: flex; flex-direction: column; gap: 6px\"><li><a href=\"#quienes-somos\" style=\"color: #17382C\">Quiénes somos</a></li><li><a href=\"#uso-del-sitio\" style=\"color: #17382C\">Uso del sitio</a></li><li><a href=\"#nuestros-productos\" style=\"color: #17382C\">Nuestros productos</a></li><li><a href=\"#precios-y-disponibilidad\" style=\"color: #17382C\">Precios y disponibilidad</a></li><li><a href=\"#como-comprar-y-pagar\" style=\"color: #17382C\">Cómo comprar y pagar</a></li><li><a href=\"#envios\" style=\"color: #17382C\">Envíos</a></li><li><a href=\"#cambios-devoluciones-y-arrepentimiento\" style=\"color: #17382C\">Cambios, devoluciones y arrepentimiento</a></li><li><a href=\"#resenas-y-testimonios\" style=\"color: #17382C\">Reseñas y testimonios</a></li><li><a href=\"#propiedad-intelectual\" style=\"color: #17382C\">Propiedad intelectual</a></li><li><a href=\"#responsabilidad\" style=\"color: #17382C\">Responsabilidad</a></li><li><a href=\"#tus-datos-personales\" style=\"color: #17382C\">Tus datos personales</a></li><li><a href=\"#compras-mayoristas\" style=\"color: #17382C\">Compras mayoristas</a></li><li><a href=\"#cambios-en-estos-terminos\" style=\"color: #17382C\">Cambios en estos términos</a></li><li><a href=\"#ley-aplicable-y-reclamos\" style=\"color: #17382C\">Ley aplicable y reclamos</a></li></ol>\n</details>\n</section>\n\n<section aria-label=\"Texto completo\" style=\"padding: 12px 16px 32px; display: flex; flex-direction: column; gap: 22px; font-size: 16px\">\n<div id=\"quienes-somos\" style=\"display: flex; flex-direction: column; gap: 8px; scroll-margin-top: 80px\"><h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 22px; line-height: 1.25\">1. Quiénes somos</h2><p style=\"margin: 0\">El sitio briosoma.com.ar y la marca BríoSoma pertenecen a BRIOSOMA S.R.L., CUIT 30-71906101-6, con domicilio en Nicaragua 4817, Ciudad Autónoma de Buenos Aires, Argentina. Mail: <a href=\"mailto:info@briosoma.com.ar\">info@briosoma.com.ar</a>. Tel. y WhatsApp: 11 2168-6310.</p></div>\n<div id=\"uso-del-sitio\" style=\"display: flex; flex-direction: column; gap: 8px; scroll-margin-top: 80px\"><h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 22px; line-height: 1.25\">2. Uso del sitio</h2><p style=\"margin: 0\">Podés usar el sitio para informarte y comprar para vos o para regalar. No está permitido usarlo para fines ilegales, copiar su contenido de forma masiva o intentar afectar su funcionamiento.</p><p style=\"margin: 0\">Para comprar tenés que ser mayor de 18 años y darnos datos verdaderos. Sos responsable de la información que cargás al hacer el pedido.</p></div>\n<div id=\"nuestros-productos\" style=\"display: flex; flex-direction: column; gap: 8px; scroll-margin-top: 80px\"><h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 22px; line-height: 1.25\">3. Nuestros productos</h2><p style=\"margin: 0\">FOCUS, NOCTIS y el Protocolo Circadiano son suplementos dietarios inscriptos en el Registro Nacional de Productos Alimenticios (RNPA). No son medicamentos: no previenen, tratan ni curan enfermedades, y no reemplazan una alimentación variada y equilibrada.</p><p style=\"margin: 0\">Antes de tomarlos, leé el rótulo, la dosis y las advertencias de cada producto. Si estás embarazada o amamantando, tomás medicación o tenés una condición de salud, consultá antes con tu médico.</p><p style=\"margin: 0\">La información del sitio, del blog, de los autochequeos y del asistente del chat es general y orientativa. No es un diagnóstico ni un consejo médico personal. Los resultados de cada persona pueden variar.</p></div>\n<div id=\"precios-y-disponibilidad\" style=\"display: flex; flex-direction: column; gap: 8px; scroll-margin-top: 80px\"><h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 22px; line-height: 1.25\">4. Precios y disponibilidad</h2><p style=\"margin: 0\">Los precios están expresados en pesos argentinos e incluyen IVA. Pueden cambiar sin aviso, pero el precio que vale es el que ves al confirmar tu pedido.</p><p style=\"margin: 0\">Las promociones, packs y descuentos valen mientras estén publicados o hasta agotar stock, y no se combinan entre sí salvo que lo digamos. Si una promoción tiene condiciones propias, las publicamos en sus bases.</p><p style=\"margin: 0\">Si por un error evidente un precio se publica muy por debajo del real, o un producto se queda sin stock después de tu compra, te avisamos y te devolvemos el total de lo que pagaste.</p></div>\n<div id=\"como-comprar-y-pagar\" style=\"display: flex; flex-direction: column; gap: 8px; scroll-margin-top: 80px\"><h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 22px; line-height: 1.25\">5. Cómo comprar y pagar</h2><p style=\"margin: 0\">Elegís los productos, los agregás al carrito y completás tus datos de contacto, facturación y envío. Al confirmar el pago, te llega un mail con el detalle del pedido.</p><p style=\"margin: 0\">Los pagos se procesan con Pago Nube y Mercado Pago: tarjetas de crédito y débito, transferencia, billeteras virtuales y efectivo en Pago Fácil o Rapipago. Las cuotas disponibles se muestran al pagar. Nosotros no vemos ni guardamos los datos de tu tarjeta.</p><p style=\"margin: 0\">El pedido se prepara una vez que el pago queda acreditado. Emitimos la factura electrónica correspondiente.</p></div>\n<div id=\"envios\" style=\"display: flex; flex-direction: column; gap: 8px; scroll-margin-top: 80px\"><h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 22px; line-height: 1.25\">6. Envíos</h2><p style=\"margin: 0\">Enviamos a todo el país con Bluemail, a domicilio o a sucursal. El costo y el plazo estimado los ves en el carrito, según tu código postal, antes de pagar.</p><p style=\"margin: 0\">Como referencia: en CABA, si comprás a la mañana, puede llegarte en el día o al día siguiente; en el resto del AMBA, hasta 72 horas; en el interior, hasta 5 días hábiles. Son plazos estimados y pueden demorarse por causas ajenas a nosotros.</p><p style=\"margin: 0\">Revisá que la dirección sea correcta. Si el envío vuelve por un dato mal cargado o porque nadie lo recibió, coordinamos con vos el reenvío, que puede tener un costo adicional.</p></div>\n<div id=\"cambios-devoluciones-y-arrepentimiento\" style=\"display: flex; flex-direction: column; gap: 8px; scroll-margin-top: 80px\"><h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 22px; line-height: 1.25\">7. Cambios, devoluciones y arrepentimiento</h2><p style=\"margin: 0\">Tenés derecho a arrepentirte de tu compra dentro de los 10 días corridos desde que la recibís (Art. 34 de la Ley 24.240 y Art. 1110 del Código Civil y Comercial). Podés pedirlo con el Botón de arrepentimiento que está al pie de cada página.</p><p style=\"margin: 0\">Además, en tu primera compra tenés una Garantía de Satisfacción de 30 días. Todos los casos y condiciones están en <a href=\"/politica-de-devolucion/\">Cambios y devoluciones</a>.</p></div>\n<div id=\"resenas-y-testimonios\" style=\"display: flex; flex-direction: column; gap: 8px; scroll-margin-top: 80px\"><h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 22px; line-height: 1.25\">8. Reseñas y testimonios</h2><p style=\"margin: 0\">Las reseñas del sitio son de compradores reales: se las pedimos a quienes compraron, después de recibir su pedido. Publicamos solo las que nos autorizan a publicar, sin cambiar su contenido, con el nombre de pila y la inicial del apellido. Podemos no publicar las que tengan insultos, datos personales o información que no corresponda.</p><p style=\"margin: 0\">Si nos mandás una foto o un video, nos autorizás a mostrarlo en el sitio y en nuestras redes, con tu nombre de pila e inicial. Podés pedirnos que lo saquemos cuando quieras.</p></div>\n<div id=\"propiedad-intelectual\" style=\"display: flex; flex-direction: column; gap: 8px; scroll-margin-top: 80px\"><h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 22px; line-height: 1.25\">9. Propiedad intelectual</h2><p style=\"margin: 0\">La marca BríoSoma, el logo, los textos, las fotos, los videos y el diseño del sitio son de BRIOSOMA S.R.L. o los usamos con permiso. No se pueden copiar ni usar con fines comerciales sin nuestra autorización por escrito.</p></div>\n<div id=\"responsabilidad\" style=\"display: flex; flex-direction: column; gap: 8px; scroll-margin-top: 80px\"><h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 22px; line-height: 1.25\">10. Responsabilidad</h2><p style=\"margin: 0\">Hacemos lo posible para que el sitio funcione bien y la información sea correcta, pero puede haber interrupciones o errores. No respondemos por el uso de los productos en forma distinta a la indicada en el rótulo, ni por daños causados por terceros, como cortes de servicio o problemas de tu conexión.</p><p style=\"margin: 0\">Nada de lo dicho en estos términos limita los derechos que te da la Ley 24.240 de Defensa del Consumidor.</p></div>\n<div id=\"tus-datos-personales\" style=\"display: flex; flex-direction: column; gap: 8px; scroll-margin-top: 80px\"><h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 22px; line-height: 1.25\">11. Tus datos personales</h2><p style=\"margin: 0\">Cómo usamos y cuidamos tus datos está explicado en nuestra <a href=\"/politica-de-privacidad/\">Política de privacidad</a>.</p></div>\n<div id=\"compras-mayoristas\" style=\"display: flex; flex-direction: column; gap: 8px; scroll-margin-top: 80px\"><h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 22px; line-height: 1.25\">12. Compras mayoristas</h2><p style=\"margin: 0\">Las ventas a comercios tienen precios y condiciones propias, que se informan en la página de <a href=\"/compra-mayorista/\">Compra mayorista</a> y se confirman en cada cotización.</p></div>\n<div id=\"cambios-en-estos-terminos\" style=\"display: flex; flex-direction: column; gap: 8px; scroll-margin-top: 80px\"><h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 22px; line-height: 1.25\">13. Cambios en estos términos</h2><p style=\"margin: 0\">Podemos actualizar estos términos. La versión vigente es la publicada en esta página, con su fecha. Los cambios no afectan los pedidos que ya hiciste.</p></div>\n<div id=\"ley-aplicable-y-reclamos\" style=\"display: flex; flex-direction: column; gap: 8px; scroll-margin-top: 80px\"><h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 22px; line-height: 1.25\">14. Ley aplicable y reclamos</h2><p style=\"margin: 0\">Estos términos se rigen por las leyes de la República Argentina. Si tenés un problema, escribinos primero: queremos resolverlo.</p><p style=\"margin: 0\">También podés hacer un reclamo ante Defensa de las y los Consumidores en <a href=\"https://www.argentina.gob.ar/produccion/defensadelconsumidor/formulario\">argentina.gob.ar</a>, o en la Ciudad de Buenos Aires llamando al 147. Para cualquier conflicto serán competentes los tribunales que correspondan según la Ley 24.240.</p></div>\n<div style=\"padding: 16px; border-radius: 14px; background: #F8F7DE; display: flex; flex-direction: column; gap: 6px\"><p style=\"margin: 0; font-weight: 600; color: #17382C\">¿Dudas sobre este texto?</p><p style=\"margin: 0; font-size: 15px\">Escribinos a <a href=\"mailto:info@briosoma.com.ar\">info@briosoma.com.ar</a> o por WhatsApp al 11 2168-6310.</p></div>\n</section>\n\n<footer style=\"padding: 24px 16px 40px; background: #17382C; color: #F8F7DE; display: flex; flex-direction: column; gap: 10px\">\n<p style=\"margin: 0; font-family: Lora, Georgia, serif; font-size: 21px\">Un hábito por semana, en tu mail</p>\n<p style=\"margin: 0; font-size: 15px\">Te mandamos el autochequeo que elijas y, cada semana, un hábito simple para tu día y tu noche.</p>\n<label for=\"mail-h\" style=\"font-size: 14px\">Tu mail</label>\n<input id=\"mail-h\" type=\"email\" placeholder=\"nombre@mail.com\" style=\"height: 48px; border-radius: 10px; border: none; padding: 0 12px; font-size: 16px; font-family: Montserrat, Arial, sans-serif\">\n<a href=\"#\" onClick=\"{{ subscribe }}\" style=\"display: flex; align-items: center; justify-content: center; height: 52px; border-radius: 26px; background: #A86344; color: #FFFFFF; font-weight: 600; text-decoration: none\">Quiero recibirlo</a>\n<div style=\"height: 1px; background: #37644D; margin: 14px 0 6px\"></div>\n<div style=\"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; font-size: 15px\">\n<a href=\"/productos/briosoma-focus-suplemento-concentracion/\" style=\"color: #F8F7DE\">FOCUS</a>\n<a href=\"/blog/\" style=\"color: #F8F7DE\">La ciencia</a>\n<a href=\"/productos/briosoma-noctis/\" style=\"color: #F8F7DE\">NOCTIS</a>\n<a href=\"/politica-de-devolucion/\" style=\"color: #F8F7DE\">Envíos y cambios</a>\n<a href=\"/productos/protocolo-circadiano/\" style=\"color: #F8F7DE\">Protocolo Circadiano</a>\n<a href=\"https://wa.me/5491121686310\" style=\"color: #F8F7DE\">Ayuda por WhatsApp</a>\n</div>\n<div style=\"grid-column: 1 / -1; margin-top: 18px; padding-top: 18px; border-top: 1px solid #37644D; display: flex; flex-direction: column; gap: 12px; font-size: 13px; line-height: 1.5; color: #C9D6CC\">\n<div style=\"display: flex; flex-direction: column; gap: 8px\"><span style=\"font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: #F8F7DE\">MEDIOS DE PAGO</span><div style=\"display: flex; flex-wrap: wrap; gap: 6px\" aria-label=\"Medios de pago\"><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/b937c93e17.png\" alt=\"Mercado Pago\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/87b57bba3d.png\" alt=\"Visa\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/edc90be409.png\" alt=\"Mastercard\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/ca19bde2c0.png\" alt=\"American Express\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/80c0ff649b.png\" alt=\"Diners Club\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/af7006e633.png\" alt=\"Banelco\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/5828757099.png\" alt=\"Cabal\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/99f1091980.png\" alt=\"Link\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/b8960ea4d0.png\" alt=\"Naranja X\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/bc11b1d0be.png\" alt=\"Nativa\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/02419fec81.png\" alt=\"Cencosud\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/ecfe785188.png\" alt=\"Argencard\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/1aaf53f009.png\" alt=\"Cabal Débito\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/1279c76687.png\" alt=\"Provincia NET\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/a34223ab1a.png\" alt=\"Maestro\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/dc8fa6c066.png\" alt=\"Visa Débito\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/74dd55fb50.png\" alt=\"Pago Fácil\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/be977954be.png\" alt=\"Rapipago\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span></div><span style=\"font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: #F8F7DE\">ENVÍOS</span><div style=\"display: flex; flex-wrap: wrap; gap: 6px\" aria-label=\"Envíos\"><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 80px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/e890c634ca.png\" alt=\"Bluemail\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span></div></div>\n<div style=\"display: flex; flex-wrap: wrap; gap: 10px 18px; align-items: center\">\n<a href=\"/contacto/?order_cancellation_without_id=true\" style=\"display: inline-flex; align-items: center; min-height: 44px; padding: 0 16px; border-radius: 22px; border: 1.5px solid #F8F7DE; color: #F8F7DE; font-weight: 600; font-size: 14px; text-decoration: none\">Botón de arrepentimiento</a>\n<a href=\"/terminos-y-condiciones/\" style=\"color: #F8F7DE\">Términos y condiciones</a>\n<a href=\"/politica-de-privacidad/\" style=\"color: #F8F7DE\">Política de privacidad</a>\n<a href=\"/politica-de-devolucion/\" style=\"color: #F8F7DE\">Cambios y devoluciones</a>\n<a href=\"/nuestra-filosofia/\" style=\"color: #F8F7DE\">Quiénes somos</a>\n<a href=\"/compra-mayorista/\" style=\"color: #F8F7DE\">Compra mayorista</a>\n</div>\n<div style=\"display: flex; gap: 14px; align-items: flex-start\">\n<a href=\"http://qr.afip.gob.ar/?qr=2ixuvOLV6cM0JWPS6Zj6Yw,,\" target=\"_F960AFIPInfo\" rel=\"noopener\" style=\"flex-shrink: 0; display: block; width: 64px; background: #FFFFFF; border-radius: 6px; overflow: hidden\"><img src=\"https://www.afip.gob.ar/images/f960/DATAWEB.jpg\" alt=\"Data Fiscal\" border=\"0\" style=\"width: 64px; height: auto; display: block\"></a>\n<p style=\"margin: 0\">BRIOSOMA S.R.L. · CUIT 30-71906101-6 · IVA Responsable Inscripto · Nicaragua 4817, Ciudad Autónoma de Buenos Aires · <a href=\"mailto:info@briosoma.com.ar\" style=\"color: #F8F7DE\">info@briosoma.com.ar</a> · Tel. y WhatsApp <a href=\"https://wa.me/5491121686310\" style=\"color: #F8F7DE\">11 2168-6310</a></p>\n</div>\n<p style=\"margin: 0\">Defensa de las y los consumidores: para reclamos ingresá <a href=\"https://www.argentina.gob.ar/produccion/defensadelconsumidor/formulario\" style=\"color: #F8F7DE\">aquí</a>. En la Ciudad de Buenos Aires, línea gratuita 147.</p>\n<p style=\"margin: 0\">© 2026 BríoSoma. Precios en pesos argentinos con IVA incluido.</p>\n</div>\n</footer>\n</div>", logic: function (DCLogic, BS) {
class Component extends DCLogic {
  renderVals() { return { hasCart: false, cartCount: 0 }; }
}
var __r = Component.prototype.renderVals;
Component.prototype.renderVals = function () { return BS.enhance("Terminos.dc.html", this, __r.call(this)); };
return Component; } });
BS.register("Privacidad.dc.html", { tpl: "<div class=\"bs-page bs-page-privacidad\" style=\"width: 100%; box-sizing: border-box; background: #FFFFFF; font-family: Montserrat, Arial, sans-serif; color: #36454F; font-size: 17px; line-height: 1.55\">\n\n<header style=\"display: flex; align-items: center; justify-content: space-between; padding: 14px 16px; border-bottom: 1px solid #E6E4CF; background: #FFFFFF\">\n<a href=\"/\" style=\"font-family: Lora, Georgia, serif; font-size: 22px; font-weight: 600; color: #17382C; text-decoration: none\">BríoSoma</a>\n<div style=\"display: flex; gap: 8px\">\n<a href=\"https://wa.me/5491121686310\" aria-label=\"Escribinos por WhatsApp\" style=\"width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; border-radius: 22px; background: #F8F7DE; color: #17382C\">\n<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.6-5.4A8.4 8.4 0 1 1 21 11.5z\"></path></svg>\n</a>\n<a href=\"/comprar/\" aria-label=\"Carrito\" onClick=\"{{ openCart }}\" style=\"width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; border-radius: 22px; background: #F8F7DE; color: #17382C; position: relative\">\n<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 4h2l2.4 11h11l2-8H6.2\"></path><circle cx=\"9\" cy=\"20\" r=\"1.3\"></circle><circle cx=\"18\" cy=\"20\" r=\"1.3\"></circle></svg>\n<sc-if value=\"{{ hasCart }}\" hint-placeholder-val=\"{{ false }}\">\n<span style=\"position: absolute; top: 2px; right: 2px; min-width: 18px; height: 18px; border-radius: 9px; background: #A86344; color: #FFFFFF; font-size: 11px; font-weight: 700; display: flex; align-items: center; justify-content: center\">{{ cartCount }}</span>\n</sc-if>\n</a>\n</div>\n</header>\n\n<section aria-label=\"Política de privacidad\" style=\"padding: 28px 16px 24px; display: flex; flex-direction: column; gap: 12px; background: #F8F7DE\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #A86344\">LEGALES</p>\n<h1 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 31px; line-height: 1.15\">Política de privacidad</h1>\n<p style=\"margin: 0\">Qué datos tuyos guardamos, para qué los usamos y cómo podés pedirnos que los cambiemos o los borremos. Cumplimos la Ley 25.326 de Protección de los Datos Personales.</p>\n<p style=\"margin: 0; font-size: 13px; color: #5B6B63\">Última actualización: diciembre de 2026</p>\n<div style=\"margin-top: 6px; padding: 18px; border-radius: 16px; background: #17382C; color: #F8F7DE; display: flex; flex-direction: column; gap: 8px\">\n<span style=\"font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: #E8C9A8\">EN RESUMEN</span>\n<ul style=\"margin: 0; padding-left: 18px; font-size: 15px; display: flex; flex-direction: column; gap: 6px\"><li>Usamos tus datos para procesar tu compra, enviarte el pedido y responderte. No los vendemos.</li><li>Los autochequeos se guardan en tu navegador. Si querés guardarlos con tu mail para ver tu evolución, te pedimos permiso aparte, que incluye recibir nuestros mails (podés darte de baja cuando quieras), y los borramos a los 2 años sin actividad o antes si nos lo pedís.</li><li>Usamos herramientas de medición y publicidad, como las de Meta y Google, para entender cómo se usa el sitio. En los autochequeos, Meta recibe el texto de las respuestas que tocás, y tu mail cifrado si guardás tus chequeos o te suscribís al newsletter.</li><li>Podés pedirnos ver, corregir o borrar tus datos cuando quieras, escribiendo a info@briosoma.com.ar.</li></ul>\n</div>\n</section>\n\n<section aria-label=\"Índice\" style=\"padding: 20px 16px 4px\">\n<details style=\"border-radius: 14px; border: 1px solid #E6E4CF; padding: 14px 16px\">\n<summary style=\"cursor: pointer; font-weight: 600; color: #17382C\">Ir a una sección</summary>\n<ol style=\"margin: 12px 0 0; padding-left: 20px; font-size: 15px; display: flex; flex-direction: column; gap: 6px\"><li><a href=\"#quien-es-responsable-de-tus-datos\" style=\"color: #17382C\">Quién es responsable de tus datos</a></li><li><a href=\"#que-datos-recolectamos\" style=\"color: #17382C\">Qué datos recolectamos</a></li><li><a href=\"#datos-de-salud\" style=\"color: #17382C\">Datos de salud</a></li><li><a href=\"#para-que-usamos-tus-datos\" style=\"color: #17382C\">Para qué usamos tus datos</a></li><li><a href=\"#con-quien-los-compartimos\" style=\"color: #17382C\">Con quién los compartimos</a></li><li><a href=\"#cookies-y-medicion\" style=\"color: #17382C\">Cookies y medición</a></li><li><a href=\"#cuanto-tiempo-los-guardamos\" style=\"color: #17382C\">Cuánto tiempo los guardamos</a></li><li><a href=\"#como-los-cuidamos\" style=\"color: #17382C\">Cómo los cuidamos</a></li><li><a href=\"#tus-derechos\" style=\"color: #17382C\">Tus derechos</a></li><li><a href=\"#menores-de-edad\" style=\"color: #17382C\">Menores de edad</a></li><li><a href=\"#cambios-en-esta-politica\" style=\"color: #17382C\">Cambios en esta política</a></li></ol>\n</details>\n</section>\n\n<section aria-label=\"Texto completo\" style=\"padding: 12px 16px 32px; display: flex; flex-direction: column; gap: 22px; font-size: 16px\">\n<div id=\"quien-es-responsable-de-tus-datos\" style=\"display: flex; flex-direction: column; gap: 8px; scroll-margin-top: 80px\"><h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 22px; line-height: 1.25\">1. Quién es responsable de tus datos</h2><p style=\"margin: 0\">El responsable de la base de datos es BRIOSOMA S.R.L., CUIT 30-71906101-6, con domicilio en Nicaragua 4817, Ciudad Autónoma de Buenos Aires, Argentina. Mail: <a href=\"mailto:info@briosoma.com.ar\">info@briosoma.com.ar</a>. Tel. y WhatsApp: 11 2168-6310.</p></div>\n<div id=\"que-datos-recolectamos\" style=\"display: flex; flex-direction: column; gap: 8px; scroll-margin-top: 80px\"><h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 22px; line-height: 1.25\">2. Qué datos recolectamos</h2><p style=\"margin: 0\">Solo los que necesitamos para cada cosa:</p><ul style=\"margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 6px\"><li><b>Cuando comprás:</b> nombre, documento, mail, teléfono, dirección de envío y de facturación, y el detalle del pedido. Los datos de tu tarjeta los procesa directamente el medio de pago: nosotros no los vemos ni los guardamos.</li><li><b>Cuando te suscribís:</b> tu mail, para mandarte los hábitos de la semana y novedades.</li><li><b>Cuando hacés un autochequeo:</b> tus respuestas y tu resultado se guardan en tu navegador, no en nuestros servidores. Solo si dejás tu mail y marcás la casilla de aceptación, guardamos tu mail, tus respuestas y tus resultados para que puedas ver tu evolución desde otro dispositivo y para avisarte cuando sea momento de repetirlo. Si tocás \"Quiero hablar con un profesional\", guardamos la especialidad y la fecha. Estos datos quedan en nuestra base de los chequeos. Tu mail se suma a Marketing Nube para recibir nuestro newsletter, sin tus resultados. Si armamos ahí una lista según los chequeos, le pasamos qué chequeos hiciste y la fecha; el índice y el resultado solo si marcaste la casilla de experiencia personalizada, para mandarte consejos y contenidos. Tus respuestas, una por una, no van a Marketing Nube.</li><li><b>Cuando usás el chat:</b> lo que escribís, para poder responderte. Guardamos las conversaciones sin teléfonos ni mails, por un máximo de 90 días, para mejorar las respuestas.</li><li><b>Cuando nos dejás una reseña:</b> tu calificación, tu comentario y, si nos los mandás, tu foto o video.</li><li><b>Cuando navegás:</b> datos técnicos como tu tipo de dispositivo, páginas visitadas y de dónde llegaste, a través de cookies y herramientas de medición.</li></ul></div>\n<div id=\"datos-de-salud\" style=\"display: flex; flex-direction: column; gap: 8px; scroll-margin-top: 80px\"><h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 22px; line-height: 1.25\">3. Datos de salud</h2><p style=\"margin: 0\">Las respuestas de los autochequeos pueden dar información sobre tu salud, que la ley considera un dato sensible. Por eso nunca te pedimos identificarte para hacerlos, y solo guardamos tus resultados junto a tu mail si nos das tu consentimiento expreso marcando la casilla.</p><p style=\"margin: 0\">Tus resultados no se los mandamos a plataformas de publicidad. El texto de tus respuestas sí le llega a Meta, como explicamos más abajo. Si marcás la casilla de experiencia personalizada, usamos tus resultados y algunas de tus respuestas (por ejemplo, a qué hora dejás el celular o tomás el último café) para elegir qué consejos y contenidos darte en la web y en los mails. Nosotros no los usamos para otras ofertas de productos ni para elegir qué anuncios mostrarte. Esa información la procesa nuestro propio sistema de clientes (CRM). Si no marcás esa casilla, nosotros usamos tus respuestas solo para mostrarte tu resultado y tu evolución. Al terminar un chequeo, la pantalla del resultado puede mostrarte un producto de BríoSoma relacionado con ese chequeo y con tu resultado. Si guardaste tus chequeos, el mail de cada chequeo también trae un producto relacionado con ese tema. Esto lo ven todos, marquen o no la casilla de experiencia personalizada. Fuera de eso, nosotros no usamos tus resultados ni tus respuestas para ofertas de productos ni para elegir anuncios.</p><p style=\"margin: 0; font-size: 16px\">Como en todo el sitio, las herramientas de medición de Meta, Google, TikTok y OpenAI registran qué páginas visitás, también las de los chequeos. A Meta, además, le llega qué chequeo empezaste o terminaste (por ejemplo, el de descanso), el texto de los botones que tocás, incluidas tus respuestas, y tu mail cifrado cuando lo escribís para guardar tus chequeos. También le llega tu mail cifrado si te suscribís al newsletter. El texto de tus respuestas le llega aunque no guardes tus chequeos. Lo usamos para medir nuestra publicidad, y Meta puede usar esa información según sus propias reglas. Microsoft Clarity graba cómo se usa cada página, incluidas las de los chequeos, así que puede ver lo que aparece en pantalla, como tus respuestas y tu resultado. No vendemos tus datos.</p><p style=\"margin: 0\"> Podés pedirnos que borremos tu historial en cualquier momento.</p></div>\n<div id=\"para-que-usamos-tus-datos\" style=\"display: flex; flex-direction: column; gap: 8px; scroll-margin-top: 80px\"><h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 22px; line-height: 1.25\">4. Para qué usamos tus datos</h2><ul style=\"margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 6px\"><li>Procesar tu pedido, cobrarlo, emitir la factura y enviártelo.</li><li>Responder tus consultas por mail, WhatsApp o el chat del sitio.</li><li>Escribirte después de la entrega para saber cómo te fue y pedirte una reseña.</li><li>Mandarte el enlace para entrar a tus chequeos y el aviso cuando toca repetirlos, si marcaste la casilla para guardarlos. Son mails de servicio y no llevan publicidad.</li><li>Mandarte un hábito por semana y novedades de BríoSoma, porque lo aceptás en la misma casilla al guardar tus chequeos. Cada mail trae un enlace para darte de baja, y darte de baja no borra tus chequeos. Si solo te das de baja del newsletter de Marketing Nube, igual te avisamos cuando toque repetir el chequeo; para dejar de recibir ese aviso, usá el enlace de baja de los mails de los chequeos o de Mis chequeos.</li><li>Si marcaste la casilla de experiencia personalizada: usar tus resultados y algunas de tus respuestas de los autochequeos para elegir qué consejos y contenidos darte, nunca para otras ofertas de productos ni para elegir anuncios. Podés retirar ese permiso cuando quieras desde Mis chequeos o escribiendo a info@briosoma.com.ar, y desde ese momento dejamos de usar tus resultados y tus respuestas. Si aceptaste el texto anterior de esa casilla, no usamos tus respuestas hasta que aceptes el nuevo.</li><li>Mandarte mails con hábitos, avisos y promociones, si te suscribiste. Podés darte de baja con el link al pie de cada mail.</li><li>Entender cómo se usa el sitio, mejorarlo y medir nuestras publicidades.</li><li>Cumplir obligaciones legales, impositivas y contables.</li></ul></div>\n<div id=\"con-quien-los-compartimos\" style=\"display: flex; flex-direction: column; gap: 8px; scroll-margin-top: 80px\"><h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 22px; line-height: 1.25\">5. Con quién los compartimos</h2><p style=\"margin: 0\">No vendemos ni alquilamos tus datos. Los compartimos solo con los proveedores que necesitamos para funcionar, que los usan para prestarnos su servicio. Las herramientas de medición y publicidad además usan lo que reciben según sus propias reglas:</p><ul style=\"margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 6px\"><li>Tiendanube, la plataforma de la tienda, y Marketing Nube, para el newsletter. Si guardaste tus chequeos, a Marketing Nube le llega tu mail y, solo si armamos una lista según los chequeos, qué chequeos hiciste; tus resultados solo si marcaste la casilla de experiencia personalizada.</li><li>Resend, que envía los mails de los autochequeos: el enlace para entrar, el aviso de los 21 días y el mail con hábitos de cada chequeo.</li><li>Google, que además de la medición procesa nuestro correo (Gmail).</li><li>Pago Nube y Mercado Pago, para los pagos.</li><li>Bluemail, para los envíos.</li><li>Cloudflare, donde funcionan nuestro chat, las reseñas y el guardado de los autochequeos, y el proveedor de inteligencia artificial que genera las respuestas del chat.</li><li>Meta (Facebook e Instagram), Google (Google Analytics y Google Ads), TikTok, OpenAI y Microsoft Clarity, para medición y publicidad. Reciben qué páginas visitás, también las de los chequeos. Meta recibe además el texto de tus respuestas y tu mail cifrado si guardás tus chequeos o te suscribís al newsletter.</li></ul><p style=\"margin: 0\">Algunos de estos proveedores guardan datos en servidores fuera de la Argentina. Algunos están en países, como Estados Unidos, que la Agencia de Acceso a la Información Pública no considera con un nivel de protección adecuado. Por eso, para guardar tus autochequeos, te pedimos tu consentimiento expreso en la casilla, y les exigimos a estos proveedores que usen tus datos solo para prestarnos su servicio, salvo las herramientas de medición y publicidad (Meta, Google, TikTok, OpenAI y Microsoft Clarity), que usan lo que reciben según sus propias reglas. También podemos entregar datos si una autoridad competente nos los pide por ley.</p></div>\n<div id=\"cookies-y-medicion\" style=\"display: flex; flex-direction: column; gap: 8px; scroll-margin-top: 80px\"><h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 22px; line-height: 1.25\">6. Cookies y medición</h2><p style=\"margin: 0\">Usamos cookies y tecnologías similares para que el sitio funcione (por ejemplo, para recordar tu carrito), para medir visitas con Google Analytics y Microsoft Clarity, y para medir y mostrar publicidad con el píxel de Meta, el de TikTok, el de OpenAI y Google Ads. Microsoft Clarity graba cómo se usa cada página: clics, movimiento y lo que aparece en pantalla.</p><p style=\"margin: 0\">Podés borrar o bloquear las cookies desde la configuración de tu navegador. Si lo hacés, algunas partes del sitio pueden no funcionar bien.</p></div>\n<div id=\"cuanto-tiempo-los-guardamos\" style=\"display: flex; flex-direction: column; gap: 8px; scroll-margin-top: 80px\"><h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 22px; line-height: 1.25\">7. Cuánto tiempo los guardamos</h2><p style=\"margin: 0\">Los datos de tus compras, el tiempo que exige la ley para la contabilidad y los impuestos. Tu mail de suscripción, hasta que te des de baja. Tus autochequeos guardados, hasta 2 años desde tu última actividad: pasado ese plazo los borramos solos. Si no confirmás tu mail, los borramos a los 7 días. Podés borrarlos antes con el enlace \"borrar mis datos\" que va en cada mail y en Mis chequeos, y ese borrado llega también a nuestras listas de Marketing Nube. Las conversaciones del chat, hasta 90 días. Las copias de seguridad se borran solas a los 30 días.</p></div>\n<div id=\"como-los-cuidamos\" style=\"display: flex; flex-direction: column; gap: 8px; scroll-margin-top: 80px\"><h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 22px; line-height: 1.25\">8. Cómo los cuidamos</h2><p style=\"margin: 0\">Usamos conexiones seguras (HTTPS) y limitamos el acceso a tus datos a las personas y proveedores que los necesitan. Ningún sistema es infalible, pero si hubiera un problema de seguridad que te afecte, te vamos a avisar.</p></div>\n<div id=\"tus-derechos\" style=\"display: flex; flex-direction: column; gap: 8px; scroll-margin-top: 80px\"><h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 22px; line-height: 1.25\">9. Tus derechos</h2><p style=\"margin: 0\">Podés pedirnos acceder a tus datos, corregirlos, actualizarlos o borrarlos, y retirar tu consentimiento cuando quieras. Escribinos a <a href=\"mailto:info@briosoma.com.ar\">info@briosoma.com.ar</a> y te respondemos dentro de los plazos de la ley: 10 días corridos para el acceso y 5 días hábiles para corregir o borrar.</p><p style=\"margin: 0\">El titular de los datos personales tiene la facultad de ejercer el derecho de acceso a los mismos en forma gratuita a intervalos no inferiores a seis meses, salvo que se acredite un interés legítimo al efecto conforme lo establecido en el artículo 14, inciso 3 de la Ley Nº 25.326.</p><p style=\"margin: 0\">La AGENCIA DE ACCESO A LA INFORMACIÓN PÚBLICA, en su carácter de Órgano de Control de la Ley Nº 25.326, tiene la atribución de atender las denuncias y reclamos que interpongan quienes resulten afectados en sus derechos por incumplimiento de las normas vigentes en materia de protección de datos personales.</p></div>\n<div id=\"menores-de-edad\" style=\"display: flex; flex-direction: column; gap: 8px; scroll-margin-top: 80px\"><h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 22px; line-height: 1.25\">10. Menores de edad</h2><p style=\"margin: 0\">El sitio y nuestros productos son para mayores de 18 años. No recolectamos a sabiendas datos de menores.</p></div>\n<div id=\"cambios-en-esta-politica\" style=\"display: flex; flex-direction: column; gap: 8px; scroll-margin-top: 80px\"><h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 22px; line-height: 1.25\">11. Cambios en esta política</h2><p style=\"margin: 0\">Si cambiamos algo importante, lo publicamos en esta página con su fecha y, si corresponde, te avisamos por mail.</p></div>\n<div style=\"padding: 16px; border-radius: 14px; background: #F8F7DE; display: flex; flex-direction: column; gap: 6px\"><p style=\"margin: 0; font-weight: 600; color: #17382C\">¿Dudas sobre este texto?</p><p style=\"margin: 0; font-size: 15px\">Escribinos a <a href=\"mailto:info@briosoma.com.ar\">info@briosoma.com.ar</a> o por WhatsApp al 11 2168-6310.</p></div>\n</section>\n\n<footer style=\"padding: 24px 16px 40px; background: #17382C; color: #F8F7DE; display: flex; flex-direction: column; gap: 10px\">\n<p style=\"margin: 0; font-family: Lora, Georgia, serif; font-size: 21px\">Un hábito por semana, en tu mail</p>\n<p style=\"margin: 0; font-size: 15px\">Te mandamos el autochequeo que elijas y, cada semana, un hábito simple para tu día y tu noche.</p>\n<label for=\"mail-h\" style=\"font-size: 14px\">Tu mail</label>\n<input id=\"mail-h\" type=\"email\" placeholder=\"nombre@mail.com\" style=\"height: 48px; border-radius: 10px; border: none; padding: 0 12px; font-size: 16px; font-family: Montserrat, Arial, sans-serif\">\n<a href=\"#\" onClick=\"{{ subscribe }}\" style=\"display: flex; align-items: center; justify-content: center; height: 52px; border-radius: 26px; background: #A86344; color: #FFFFFF; font-weight: 600; text-decoration: none\">Quiero recibirlo</a>\n<div style=\"height: 1px; background: #37644D; margin: 14px 0 6px\"></div>\n<div style=\"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; font-size: 15px\">\n<a href=\"/productos/briosoma-focus-suplemento-concentracion/\" style=\"color: #F8F7DE\">FOCUS</a>\n<a href=\"/blog/\" style=\"color: #F8F7DE\">La ciencia</a>\n<a href=\"/productos/briosoma-noctis/\" style=\"color: #F8F7DE\">NOCTIS</a>\n<a href=\"/politica-de-devolucion/\" style=\"color: #F8F7DE\">Envíos y cambios</a>\n<a href=\"/productos/protocolo-circadiano/\" style=\"color: #F8F7DE\">Protocolo Circadiano</a>\n<a href=\"https://wa.me/5491121686310\" style=\"color: #F8F7DE\">Ayuda por WhatsApp</a>\n</div>\n<div style=\"grid-column: 1 / -1; margin-top: 18px; padding-top: 18px; border-top: 1px solid #37644D; display: flex; flex-direction: column; gap: 12px; font-size: 13px; line-height: 1.5; color: #C9D6CC\">\n<div style=\"display: flex; flex-direction: column; gap: 8px\"><span style=\"font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: #F8F7DE\">MEDIOS DE PAGO</span><div style=\"display: flex; flex-wrap: wrap; gap: 6px\" aria-label=\"Medios de pago\"><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/b937c93e17.png\" alt=\"Mercado Pago\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/87b57bba3d.png\" alt=\"Visa\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/edc90be409.png\" alt=\"Mastercard\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/ca19bde2c0.png\" alt=\"American Express\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/80c0ff649b.png\" alt=\"Diners Club\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/af7006e633.png\" alt=\"Banelco\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/5828757099.png\" alt=\"Cabal\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/99f1091980.png\" alt=\"Link\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/b8960ea4d0.png\" alt=\"Naranja X\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/bc11b1d0be.png\" alt=\"Nativa\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/02419fec81.png\" alt=\"Cencosud\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/ecfe785188.png\" alt=\"Argencard\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/1aaf53f009.png\" alt=\"Cabal Débito\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/1279c76687.png\" alt=\"Provincia NET\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/a34223ab1a.png\" alt=\"Maestro\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/dc8fa6c066.png\" alt=\"Visa Débito\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/74dd55fb50.png\" alt=\"Pago Fácil\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/be977954be.png\" alt=\"Rapipago\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span></div><span style=\"font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: #F8F7DE\">ENVÍOS</span><div style=\"display: flex; flex-wrap: wrap; gap: 6px\" aria-label=\"Envíos\"><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 80px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/e890c634ca.png\" alt=\"Bluemail\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span></div></div>\n<div style=\"display: flex; flex-wrap: wrap; gap: 10px 18px; align-items: center\">\n<a href=\"/contacto/?order_cancellation_without_id=true\" style=\"display: inline-flex; align-items: center; min-height: 44px; padding: 0 16px; border-radius: 22px; border: 1.5px solid #F8F7DE; color: #F8F7DE; font-weight: 600; font-size: 14px; text-decoration: none\">Botón de arrepentimiento</a>\n<a href=\"/terminos-y-condiciones/\" style=\"color: #F8F7DE\">Términos y condiciones</a>\n<a href=\"/politica-de-privacidad/\" style=\"color: #F8F7DE\">Política de privacidad</a>\n<a href=\"/politica-de-devolucion/\" style=\"color: #F8F7DE\">Cambios y devoluciones</a>\n<a href=\"/nuestra-filosofia/\" style=\"color: #F8F7DE\">Quiénes somos</a>\n<a href=\"/compra-mayorista/\" style=\"color: #F8F7DE\">Compra mayorista</a>\n</div>\n<div style=\"display: flex; gap: 14px; align-items: flex-start\">\n<a href=\"http://qr.afip.gob.ar/?qr=2ixuvOLV6cM0JWPS6Zj6Yw,,\" target=\"_F960AFIPInfo\" rel=\"noopener\" style=\"flex-shrink: 0; display: block; width: 64px; background: #FFFFFF; border-radius: 6px; overflow: hidden\"><img src=\"https://www.afip.gob.ar/images/f960/DATAWEB.jpg\" alt=\"Data Fiscal\" border=\"0\" style=\"width: 64px; height: auto; display: block\"></a>\n<p style=\"margin: 0\">BRIOSOMA S.R.L. · CUIT 30-71906101-6 · IVA Responsable Inscripto · Nicaragua 4817, Ciudad Autónoma de Buenos Aires · <a href=\"mailto:info@briosoma.com.ar\" style=\"color: #F8F7DE\">info@briosoma.com.ar</a> · Tel. y WhatsApp <a href=\"https://wa.me/5491121686310\" style=\"color: #F8F7DE\">11 2168-6310</a></p>\n</div>\n<p style=\"margin: 0\">Defensa de las y los consumidores: para reclamos ingresá <a href=\"https://www.argentina.gob.ar/produccion/defensadelconsumidor/formulario\" style=\"color: #F8F7DE\">aquí</a>. En la Ciudad de Buenos Aires, línea gratuita 147.</p>\n<p style=\"margin: 0\">© 2026 BríoSoma. Precios en pesos argentinos con IVA incluido.</p>\n</div>\n</footer>\n</div>", logic: function (DCLogic, BS) {
class Component extends DCLogic {
  renderVals() { return { hasCart: false, cartCount: 0 }; }
}
var __r = Component.prototype.renderVals;
Component.prototype.renderVals = function () { return BS.enhance("Privacidad.dc.html", this, __r.call(this)); };
return Component; } });
BS.register("Generico.dc.html", { tpl: "<div class=\"bs-page bs-page-generico\" style=\"width: 100%; box-sizing: border-box; background: #FFFFFF; font-family: Montserrat, Arial, sans-serif; color: #36454F; font-size: 17px; line-height: 1.55\">\n\n<header style=\"display: flex; align-items: center; justify-content: space-between; padding: 14px 16px; border-bottom: 1px solid #E6E4CF; background: #FFFFFF\">\n<a href=\"/\" style=\"font-family: Lora, Georgia, serif; font-size: 22px; font-weight: 600; color: #17382C; text-decoration: none\">BríoSoma</a>\n<div style=\"display: flex; gap: 8px\">\n<a href=\"https://wa.me/5491121686310\" aria-label=\"Escribinos por WhatsApp\" style=\"width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; border-radius: 22px; background: #F8F7DE; color: #17382C\">\n<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.6-5.4A8.4 8.4 0 1 1 21 11.5z\"></path></svg>\n</a>\n<a href=\"/comprar/\" aria-label=\"Carrito\" onClick=\"{{ openCart }}\" style=\"width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; border-radius: 22px; background: #F8F7DE; color: #17382C; position: relative\">\n<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 4h2l2.4 11h11l2-8H6.2\"></path><circle cx=\"9\" cy=\"20\" r=\"1.3\"></circle><circle cx=\"18\" cy=\"20\" r=\"1.3\"></circle></svg>\n<sc-if value=\"{{ hasCart }}\" hint-placeholder-val=\"{{ false }}\">\n<span style=\"position: absolute; top: 2px; right: 2px; min-width: 18px; height: 18px; border-radius: 9px; background: #A86344; color: #FFFFFF; font-size: 11px; font-weight: 700; display: flex; align-items: center; justify-content: center\">{{ cartCount }}</span>\n</sc-if>\n</a>\n</div>\n</header>\n\n<main id=\"bs-native-slot\" data-bs-keep=\"1\" aria-label=\"Contenido\" style=\"padding: 8px 16px 40px; min-height: 360px\"></main>\n\n\n<footer style=\"padding: 24px 16px 40px; background: #17382C; color: #F8F7DE; display: flex; flex-direction: column; gap: 10px\">\n<p style=\"margin: 0; font-family: Lora, Georgia, serif; font-size: 21px\">Un hábito por semana, en tu mail</p>\n<p style=\"margin: 0; font-size: 15px\">Te mandamos el autochequeo que elijas y, cada semana, un hábito simple para tu día y tu noche.</p>\n<label for=\"mail-h\" style=\"font-size: 14px\">Tu mail</label>\n<input id=\"mail-h\" type=\"email\" placeholder=\"nombre@mail.com\" style=\"height: 48px; border-radius: 10px; border: none; padding: 0 12px; font-size: 16px; font-family: Montserrat, Arial, sans-serif\">\n<a href=\"#\" onClick=\"{{ subscribe }}\" style=\"display: flex; align-items: center; justify-content: center; height: 52px; border-radius: 26px; background: #A86344; color: #FFFFFF; font-weight: 600; text-decoration: none\">Quiero recibirlo</a>\n<div style=\"height: 1px; background: #37644D; margin: 14px 0 6px\"></div>\n<div style=\"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; font-size: 15px\">\n<a href=\"/productos/briosoma-focus-suplemento-concentracion/\" style=\"color: #F8F7DE\">FOCUS</a>\n<a href=\"/blog/\" style=\"color: #F8F7DE\">La ciencia</a>\n<a href=\"/productos/briosoma-noctis/\" style=\"color: #F8F7DE\">NOCTIS</a>\n<a href=\"/politica-de-devolucion/\" style=\"color: #F8F7DE\">Envíos y cambios</a>\n<a href=\"/productos/protocolo-circadiano/\" style=\"color: #F8F7DE\">Protocolo Circadiano</a>\n<a href=\"https://wa.me/5491121686310\" style=\"color: #F8F7DE\">Ayuda por WhatsApp</a>\n</div>\n<div style=\"grid-column: 1 / -1; margin-top: 18px; padding-top: 18px; border-top: 1px solid #37644D; display: flex; flex-direction: column; gap: 12px; font-size: 13px; line-height: 1.5; color: #C9D6CC\">\n<div style=\"display: flex; flex-direction: column; gap: 8px\"><span style=\"font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: #F8F7DE\">MEDIOS DE PAGO</span><div style=\"display: flex; flex-wrap: wrap; gap: 6px\" aria-label=\"Medios de pago\"><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/b937c93e17.png\" alt=\"Mercado Pago\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/87b57bba3d.png\" alt=\"Visa\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/edc90be409.png\" alt=\"Mastercard\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/ca19bde2c0.png\" alt=\"American Express\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/80c0ff649b.png\" alt=\"Diners Club\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/af7006e633.png\" alt=\"Banelco\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/5828757099.png\" alt=\"Cabal\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/99f1091980.png\" alt=\"Link\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/b8960ea4d0.png\" alt=\"Naranja X\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/bc11b1d0be.png\" alt=\"Nativa\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/02419fec81.png\" alt=\"Cencosud\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/ecfe785188.png\" alt=\"Argencard\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/1aaf53f009.png\" alt=\"Cabal Débito\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/1279c76687.png\" alt=\"Provincia NET\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/a34223ab1a.png\" alt=\"Maestro\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/dc8fa6c066.png\" alt=\"Visa Débito\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/74dd55fb50.png\" alt=\"Pago Fácil\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/be977954be.png\" alt=\"Rapipago\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span></div><span style=\"font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: #F8F7DE\">ENVÍOS</span><div style=\"display: flex; flex-wrap: wrap; gap: 6px\" aria-label=\"Envíos\"><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 80px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/e890c634ca.png\" alt=\"Bluemail\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span></div></div>\n<div style=\"display: flex; flex-wrap: wrap; gap: 10px 18px; align-items: center\">\n<a href=\"/contacto/?order_cancellation_without_id=true\" style=\"display: inline-flex; align-items: center; min-height: 44px; padding: 0 16px; border-radius: 22px; border: 1.5px solid #F8F7DE; color: #F8F7DE; font-weight: 600; font-size: 14px; text-decoration: none\">Botón de arrepentimiento</a>\n<a href=\"/terminos-y-condiciones/\" style=\"color: #F8F7DE\">Términos y condiciones</a>\n<a href=\"/politica-de-privacidad/\" style=\"color: #F8F7DE\">Política de privacidad</a>\n<a href=\"/politica-de-devolucion/\" style=\"color: #F8F7DE\">Cambios y devoluciones</a>\n<a href=\"/nuestra-filosofia/\" style=\"color: #F8F7DE\">Quiénes somos</a>\n<a href=\"/compra-mayorista/\" style=\"color: #F8F7DE\">Compra mayorista</a>\n</div>\n<div style=\"display: flex; gap: 14px; align-items: flex-start\">\n<a href=\"http://qr.afip.gob.ar/?qr=2ixuvOLV6cM0JWPS6Zj6Yw,,\" target=\"_F960AFIPInfo\" rel=\"noopener\" style=\"flex-shrink: 0; display: block; width: 64px; background: #FFFFFF; border-radius: 6px; overflow: hidden\"><img src=\"https://www.afip.gob.ar/images/f960/DATAWEB.jpg\" alt=\"Data Fiscal\" border=\"0\" style=\"width: 64px; height: auto; display: block\"></a>\n<p style=\"margin: 0\">BRIOSOMA S.R.L. · CUIT 30-71906101-6 · IVA Responsable Inscripto · Nicaragua 4817, Ciudad Autónoma de Buenos Aires · <a href=\"mailto:info@briosoma.com.ar\" style=\"color: #F8F7DE\">info@briosoma.com.ar</a> · Tel. y WhatsApp <a href=\"https://wa.me/5491121686310\" style=\"color: #F8F7DE\">11 2168-6310</a></p>\n</div>\n<p style=\"margin: 0\">Defensa de las y los consumidores: para reclamos ingresá <a href=\"https://www.argentina.gob.ar/produccion/defensadelconsumidor/formulario\" style=\"color: #F8F7DE\">aquí</a>. En la Ciudad de Buenos Aires, línea gratuita 147.</p>\n<p style=\"margin: 0\">© 2026 BríoSoma. Precios en pesos argentinos con IVA incluido.</p>\n</div>\n</footer>\n</div>", logic: function (DCLogic, BS) {
class Component extends DCLogic {
  renderVals() { return { hasCart: false, cartCount: 0 }; }
}
var __r = Component.prototype.renderVals;
Component.prototype.renderVals = function () { return BS.enhance("Generico.dc.html", this, __r.call(this)); };
return Component; } });
/* BríoSoma · Desafío 5 chequeos (dic 2026). Solo actúa en /chequeo-1/ a /chequeo-5/.
   Fuente: este archivo. Se sube por FTP a /static/js/briosoma-desafio.js y se carga desde layout.tpl.
   ENDPOINT: aplicación web "Desafío chequeos 2026" (Apps Script de ceo@briosoma.com.ar). */
(function () {
  var ENDPOINT = 'https://script.google.com/macros/s/AKfycbzAJtqTAMPg7QLkT5n_BNFcwvn8LF7zbyNbC_OgzpOUzE5zo08hPIBjJ9g6oX2p8Ei3_A/exec';

  /* En toda la tienda: ocultar los links que Tiendanube agrega solo al menú y al pie */
  var oc = document.createElement('style');
  oc.id = 'bsd-oculta-menu';
  oc.textContent = 'li:has(> a[href*="/chequeo-1"],> a[href*="/chequeo-2"],> a[href*="/chequeo-3"],> a[href*="/chequeo-4"],> a[href*="/chequeo-5"],> a[href*="/bases-desafio"]):not(.bsd li){display:none!important}' +
    'a.nav-list-link[href*="/chequeo-1"],a.nav-list-link[href*="/chequeo-2"],a.nav-list-link[href*="/chequeo-3"],a.nav-list-link[href*="/chequeo-4"],a.nav-list-link[href*="/chequeo-5"],a.nav-list-link[href*="/bases-desafio"],' +
    'a.footer-menu-link[href*="/chequeo-1"],a.footer-menu-link[href*="/chequeo-2"],a.footer-menu-link[href*="/chequeo-3"],a.footer-menu-link[href*="/chequeo-4"],a.footer-menu-link[href*="/chequeo-5"],a.footer-menu-link[href*="/bases-desafio"]{display:none!important}';
  (document.head || document.documentElement).appendChild(oc);

  var m = location.pathname.match(/^\/chequeo-([1-5])\/?$/);
  if (!m) return;
  var N = Number(m[1]);

  var URL_FOCUS = 'https://www.briosoma.com.ar/productos/briosoma-focus-suplemento-concentracion/';
  var URL_NOCTIS = 'https://www.briosoma.com.ar/productos/briosoma-noctis/';
  var URL_PROTOCOLO = 'https://www.briosoma.com.ar/productos/protocolo-circadiano/';
  var URL_BASES = '/bases-desafio-5-chequeos/';
  var PROD = {
    focus: {nombre: 'FOCUS · para el día', url: URL_FOCUS, clase: '',
      img: 'https://acdn-us.mitiendanube.com/stores/006/489/242/products/1000267970-59f13e1c596650470517614329014064-640-0.webp',
      desc: 'Centella asiática, Ginseng, Ginkgo biloba y Melena de León, con vitaminas B6 y B12. Aporta sustratos y cofactores para las vías vinculadas a la función cognitiva.',
      tag: '1 porción (2 cápsulas) en la primera mitad del día · Libre de gluten', btn: 'Conocer FOCUS'},
    noctis: {nombre: 'NOCTIS · para la noche', url: URL_NOCTIS, clase: ' noc',
      img: 'https://acdn-us.mitiendanube.com/stores/006/489/242/products/3d-2500-de-altura-53c2c55b0a31dc960417771473940833-480-0.webp',
      desc: 'Magnesio, L-triptófano, L-teanina, melisa, zinc y B6: cofactores que el organismo utiliza para restaurar su propio ciclo de descanso.',
      tag: '1 porción (2 cápsulas) 45 a 60 minutos antes de dormir · Libre de gluten', btn: 'Conocer NOCTIS'},
    protocolo: {nombre: 'Protocolo Circadiano', url: URL_PROTOCOLO, clase: ' pro',
      img: 'https://acdn-us.mitiendanube.com/stores/006/489/242/products/coloca_el_titulo___protocolo_circadiano_202605032105-jpeg_2k_202608071759-c141697cfee3a806c617861364897252-640-0.webp',
      desc: 'FOCUS a la mañana y NOCTIS a la noche, pensados para los dos momentos del mismo ciclo. La forma más conveniente de llevarte los dos.',
      tag: 'FOCUS + NOCTIS · Envío a todo el país', btn: 'Ver el Protocolo'}
  };
  var URL_BLOG = 'https://www.briosoma.com.ar/blog/';

  var CH = {
    1: {
      abre: '2026-12-02T00:00:00-03:00', abreTxt: 'el miércoles 2 de diciembre',
      titulo: '¿Cuánto le estás depositando a tu cabeza?',
      bajada: 'Tu cerebro tiene una cuenta de ahorro que se llama reserva cognitiva. Marcá lo que te pasa seguido y fijate cómo viene tu saldo.',
      frases: ['Hace meses que no aprendo algo nuevo que me cueste.',
        'Mis días son casi siempre iguales: mismos recorridos, mismas rutinas.',
        'Paso días enteros sin una conversación larga, cara a cara.',
        'La mayoría de los días camino menos de media hora.',
        'Varias noches por semana duermo menos de 7 horas.'],
      res: [['Tu cuenta viene recibiendo depósitos', 'Lo que hacés suma. El paso siguiente es agregar algo nuevo y exigente: lo cómodo mantiene, lo nuevo deposita.'],
        ['Hay depósitos que se cortaron', 'No hace falta cambiar todo. Elegí uno de los que marcaste y sostenelo esta semana.'],
        ['Tu cuenta está pidiendo depósitos', 'Es buen momento para empezar, y alcanza con uno solo. La reserva se construye a cualquier edad.']],
      tips: ['Elegí algo que nunca hiciste y que te exija: un instrumento, un idioma, una receta difícil.',
        'Cambiá una cosa por semana: otro camino, otro barrio, otro horario.',
        'Proponé una charla larga sin celulares, con alguien que te haga pensar.',
        'Sumá 10 minutos de caminata después de una comida, y subí de a poco.',
        'Fijá una hora para acostarte y respetala cuatro noches de siete.'],
      blog: '', blogTxt: 'Leé el artículo de esta semana sobre reserva cognitiva',
      prod: 'FOCUS acompaña las vías vinculadas a la función cognitiva durante el día. Los depósitos los hacés vos.',
      prodKey: 'focus',
      proximo: 'El próximo se abre el miércoles 9/12.'
    },
    2: {
      abre: '2026-12-09T00:00:00-03:00', abreTxt: 'el miércoles 9 de diciembre',
      titulo: '¿Tu cabeza está tomando suficiente agua?',
      bajada: 'La sed avisa tarde, y la concentración se entera antes. Marcá lo que te pasa seguido en estos días de calor.',
      frases: ['Me doy cuenta de que tengo sed recién a la tarde.',
        'Tomo más café o mate que agua.',
        'A media tarde me cuesta sostener la concentración.',
        'Paso varias horas seguidas sin tomar nada.',
        'Como pocas frutas y verduras con mucha agua.'],
      res: [['Tu foco viene bien regado', 'Mantené el ritmo, sobre todo los días de más calor y de más brindis.'],
        ['Tu cabeza está tomando de menos', 'Sumá un hábito de los de abajo esta semana: un vaso a tiempo rinde más que un litro tarde.'],
        ['Tu cabeza llega tarde al agua', 'No esperes la sed. Con horarios fijos para tomar agua, la tarde cambia. Después de los 60, la sed avisa todavía más tarde.']],
      tips: ['Un vaso al despertar y otro a media mañana, antes de que aparezca la sed.',
        'Un vaso de agua por cada café o mate.',
        'Antes de buscar otra explicación, probá un vaso de agua y diez minutos.',
        'Dejá una botella a la vista: en el escritorio, la cartera o el auto.',
        'Sumá sandía, naranja, pepino o tomate a una comida por día.'],
      blog: '', blogTxt: 'Leé el artículo de esta semana sobre hidratación y cerebro',
      prod: 'La hidratación es la base del riego cerebral; FOCUS acompaña esa misma infraestructura con Ginkgo biloba y Centella asiática. Uno no reemplaza al otro.',
      prodKey: 'focus',
      proximo: 'El próximo se abre el miércoles 16/12.'
    },
    3: {
      abre: '2026-12-16T00:00:00-03:00', abreTxt: 'el miércoles 16 de diciembre',
      titulo: '¿Cuánto estás cuidando tu autonomía?',
      bajada: 'Movimiento, sueño, vínculos y desafío: los cuatro pilares que sostienen la vida a tu manera. Marcá lo que te pasa seguido.',
      frases: ['Hago poca actividad que me exija fuerza en las piernas.',
        'Varios días por semana me levanto sin sentirme descansado.',
        'Veo poco a amigos o familia fuera de lo obligatorio.',
        'Hace tiempo que no me animo a algo nuevo.',
        'Dejo que otros resuelvan cosas que podría hacer yo.'],
      res: [['Tus pilares están firmes', 'Lo que hacés hoy es lo que te deja seguir eligiendo mañana. Sostenelo.'],
        ['Hay pilares flojos', 'Elegí el que marcaste primero y dale una semana de atención.'],
        ['Tu autonomía pide atención', 'Se cuida con lo cotidiano, y se empieza por uno solo.']],
      tips: ['Dos veces por semana: sentarte y pararte de una silla 10 veces, o subir escaleras a propósito.',
        'Revisá la última hora antes de dormir: pantallas afuera y horario fijo.',
        'Fijá una cita semanal: una cena, una caminata, un llamado.',
        'Anotate en una clase o un taller este verano.',
        'Elegí una tarea que delegaste y volvé a hacerla vos.'],
      blog: '', blogTxt: 'Leé el artículo de esta semana sobre autonomía',
      prod: 'Si pensás regalar cuidado, el Protocolo Circadiano reúne FOCUS para el día y NOCTIS para la noche. Acompaña los cuatro pilares, sin reemplazar ninguno.',
      prodKey: 'protocolo',
      proximo: 'El próximo se abre el miércoles 23/12.'
    },
    4: {
      abre: '2026-12-23T00:00:00-03:00', abreTxt: 'el miércoles 23 de diciembre',
      titulo: '¿Tu descanso te está reponiendo?',
      bajada: 'Cuando no hacés nada, tu cerebro ordena y conecta. Pero necesita huecos libres. Marcá lo que te pasa seguido.',
      frases: ['En los ratos libres agarro el celular casi siempre.',
        'Me cuesta estar diez minutos sin hacer nada.',
        'Paso días enteros sin salir al aire libre.',
        'Reviso mensajes de trabajo en mis días libres.',
        'Los fines de semana me despierto mucho más tarde que en la semana.'],
      res: [['Tu descanso repone', 'Tu cabeza tiene recreos. Cuidalos en las fiestas, que es cuando más se llenan.'],
        ['Descansás a medias', 'El cuerpo para, pero la cabeza sigue. Recuperá un hueco libre por día.'],
        ['Tu cabeza no tiene recreo', 'Descansar no es cambiar de pantalla. Empezá con diez minutos sin estímulos.']],
      tips: ['Elegí un momento del día sin pantalla: la sobremesa, la fila, el viaje.',
        'Probá diez minutos mirando por la ventana o caminando sin auriculares.',
        'Media hora afuera por día: una plaza, un patio, una vereda arbolada.',
        'Silenciá las notificaciones del trabajo en tus días libres.',
        'Despertate como máximo una hora más tarde que en la semana.'],
      blog: '', blogTxt: 'Leé el artículo de esta semana sobre el cerebro en reposo',
      prod: 'El sueño completa lo que el descanso de día empieza. Si las fiestas corren tu horario, NOCTIS acompaña la vuelta al ritmo.',
      prodKey: 'noctis',
      proximo: 'El último se abre el miércoles 30/12 a las 10:00: los primeros cinco en completarlo se llevan un Protocolo Circadiano.'
    },
    5: {
      abre: '2026-12-30T10:00:00-03:00', abreTxt: 'el miércoles 30 de diciembre a las 10:00',
      titulo: '¿Tus hábitos de 2027 van a durar?',
      bajada: 'Los propósitos dependen de volver a decidir cada día. Los hábitos, no. Marcá lo que te pasa.',
      frases: ['Para enero tengo más de dos propósitos.',
        'Mis propósitos dependen de tener ganas.',
        'No sé en qué momento del día voy a hacer cada uno.',
        'Si fallo un día, suelo abandonar.',
        'Arranco con la versión más exigente: una hora de gimnasio, no diez minutos.'],
      res: [['Tus hábitos tienen con qué durar', 'Repetición, contexto fijo y paciencia: en promedio, un hábito tarda 66 días en volverse automático.'],
        ['Tus propósitos necesitan ajustes', 'Con un par de cambios, pasan de depender de las ganas a depender de la rutina.'],
        ['Tus propósitos van a pelear contra tu cerebro', 'Menos propósitos y más chicos. La fuerza de voluntad arranca; la repetición sostiene.']],
      tips: ['Elegí uno solo. Los demás esperan a marzo.',
        'Atalo a algo que ya hacés: después del café o de lavarte los dientes.',
        'Definí hora y lugar fijos.',
        'Un día perdido no rompe nada: retomá al siguiente sin compensar.',
        'Empezá con dos minutos. Primero la repetición, después la intensidad.'],
      blog: '', blogTxt: 'Leé el artículo de esta semana sobre cómo se forman los hábitos',
      prod: 'Un ciclo completo funciona como un hábito: FOCUS en ciclos de 90 días, NOCTIS en ciclos de 21.',
      prodKey: 'protocolo',
      proximo: ''
    }
  };
  var CIERRE = new Date('2027-01-02T23:59:59-03:00');
  var c = CH[N];

  var CSS = '.bsd{--bosque:#17382C;--salvia:#59725C;--salvia-cl:#8DA688;--terra:#A86344;--crema:#F8F7DE;--texto:#36454F;--boton:#8FA856;color:var(--texto);font-size:17px;line-height:1.6;max-width:640px;margin:0 auto;padding:0 0 40px}' +
    '.bsd *{box-sizing:border-box}' +
    '.bsd h1,.bsd h2,.bsd h3{font-family:Lora,Georgia,serif;color:var(--bosque);line-height:1.25;margin:0 0 .5em}' +
    '.bsd h1{font-size:30px}.bsd h3{font-size:22px}.bsd p{margin:0 0 1em}.bsd a{color:var(--salvia)}' +
    '.bsd-hero{background:var(--crema);text-align:center;padding:40px 20px 32px;border-radius:0 0 22px 22px}' +
    '.bsd-eyebrow{display:block;font-size:12px;letter-spacing:.14em;text-transform:uppercase;font-weight:700;color:var(--terra);margin:0 0 .6em}' +
    '.bsd-lead{font-size:18px;max-width:520px;margin:0 auto 1.4em}' +
    '.bsd-card{background:#fff;border:2px solid var(--salvia-cl);border-radius:16px;padding:20px;text-align:left;max-width:540px;margin:0 auto;box-shadow:0 6px 24px rgba(23,56,44,.10)}' +
    '.bsd-q{display:flex;gap:12px;align-items:flex-start;padding:12px 0;border-bottom:1px solid #EEF0E6;cursor:pointer;font-size:16px}' +
    '.bsd-q input,.bsd-acepta input{position:absolute;opacity:0;width:1px;height:1px}' +
    '.bsd-box{flex:0 0 24px;height:24px;border:2px solid var(--salvia-cl);border-radius:7px;margin-top:1px;position:relative;background:#fff}' +
    '.bsd input:checked+.bsd-box{background:var(--salvia);border-color:var(--salvia)}' +
    '.bsd input:checked+.bsd-box::after{content:"";position:absolute;left:7px;top:2px;width:6px;height:12px;border:solid #fff;border-width:0 3px 3px 0;transform:rotate(45deg)}' +
    '.bsd input:focus-visible+.bsd-box{outline:3px solid var(--terra);outline-offset:2px}' +
    '.bsd-email{width:100%;padding:13px 15px;border-radius:10px;border:2px solid var(--salvia-cl);font-size:17px;margin:16px 0 10px;color:var(--texto)}' +
    '.bsd-acepta{display:flex;gap:10px;align-items:flex-start;font-size:14px;cursor:pointer;margin:0 0 14px}' +
    '.bsd-btn{display:block;width:100%;text-align:center;background:var(--bosque);color:#fff!important;font-weight:700;border-radius:10px;padding:14px;border:0;font-size:17px;cursor:pointer;text-decoration:none}' +
    '.bsd-btn[disabled]{opacity:.6;cursor:default}' +
    '.bsd-btn-sm{display:inline-block;width:auto;background:var(--boton);padding:10px 16px;font-size:15px}' +
    '.bsd-err{color:#B3261E;font-size:14.5px;margin:8px 0 0;min-height:1em}' +
    '.bsd-hp{display:none!important}' +
    '.bsd-r{background:var(--crema);border-radius:14px;padding:18px;margin-top:4px}' +
    '.bsd-tag{display:block;font-size:12px;letter-spacing:.12em;text-transform:uppercase;font-weight:700;color:var(--terra);margin-bottom:6px}' +
    '.bsd-tips{list-style:none;padding:0;margin:0 0 14px}' +
    '.bsd-tips li{padding:6px 0 6px 26px;position:relative}' +
    '.bsd-tips li::before{content:"";position:absolute;left:4px;top:14px;width:11px;height:11px;border-radius:50%;background:var(--salvia-cl)}' +
    '.bsd-reco{margin-top:22px;padding:18px;border:1px solid #E4E6DA;border-radius:14px;background:#fff;font-size:15px}' +
    '.bsd-prod-intro{margin:0 0 10px}' +
    '.bsd-card-prod{display:flex;gap:14px;align-items:center;background:#fff;border:2px solid #5E5A8B;border-radius:16px;padding:14px;text-decoration:none!important;color:var(--texto)!important;box-shadow:0 2px 10px rgba(23,56,44,.08);transition:transform .15s}' +
    '.bsd-card-prod:hover{transform:translateY(-2px)}' +
    '.bsd-card-prod.noc{border-color:#8FB59D}.bsd-card-prod.pro{border-color:var(--terra)}' +
    '.bsd-card-prod img{width:104px;height:104px;flex:0 0 104px;object-fit:contain;border-radius:10px;background:var(--crema)}' +
    '.bsd-cp-txt{display:flex;flex-direction:column;gap:4px;min-width:0}' +
    '.bsd-cp-txt strong{font-family:Lora,Georgia,serif;font-size:18px;color:#5E5A8B}' +
    '.bsd-card-prod.noc .bsd-cp-txt strong{color:#37644D}.bsd-card-prod.pro .bsd-cp-txt strong{color:var(--bosque)}' +
    '.bsd-cp-desc{font-size:14.5px;line-height:1.45}' +
    '.bsd-cp-tag{font-size:12px;color:#6B7280}' +
    '.bsd-cp-txt .bsd-btn-sm{align-self:flex-start;margin-top:4px}' +
    '@media (max-width:420px){.bsd-card-prod{align-items:flex-start;gap:12px;padding:12px}.bsd-card-prod img{width:76px;height:76px;flex-basis:76px}}' +
    '.bsd-cont{background:var(--bosque);color:#fff;border-radius:12px;padding:14px 16px;margin-top:14px;font-size:15.5px}' +
    '.bsd-cont strong{color:#fff}' +
    '.bsd-espera{text-align:center;font-size:18px}' +
    '.bsd-legal{font-size:13px;opacity:.8;text-align:center;padding:18px 20px 0}' +
    '.bsd-titulo-tema{display:none!important}' +
    '@media (min-width:640px){.bsd h1{font-size:36px}}';

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (ch) {
      return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[ch];
    });
  }

  function guardado() { try { return localStorage.getItem('bsdEmail') || ''; } catch (e) { return ''; } }
  function guardar(v) { try { localStorage.setItem('bsdEmail', v); } catch (e) {} }

  function htmlQuiz() {
    var qs = c.frases.map(function (f, i) {
      return '<label class="bsd-q"><input type="checkbox" data-i="' + i + '"><span class="bsd-box"></span><span>' + esc(f) + '</span></label>';
    }).join('');
    return '<div class="bsd-card" id="bsd-form">' + qs +
      '<input class="bsd-email" type="email" placeholder="Tu email" aria-label="Tu email" autocomplete="email" value="' + esc(guardado()) + '">' +
      '<div class="bsd-hp"><label>No completar este campo<input type="text" class="bsd-hpi" tabindex="-1" autocomplete="off"></label></div>' +
      '<label class="bsd-acepta"><input type="checkbox" class="bsd-ok"><span class="bsd-box"></span><span>Acepto las <a href="' + URL_BASES + '" target="_blank" rel="noopener">bases y condiciones</a> del Desafío 5 chequeos y la suscripción al newsletter de BríoSoma, del que me puedo dar de baja cuando quiera.</span></label>' +
      '<button type="button" class="bsd-btn bsd-enviar">Ver mi resultado</button>' +
      '<p class="bsd-err" role="alert"></p></div>';
  }

  function htmlProd(p) {
    return '<a class="bsd-card-prod' + p.clase + '" href="' + esc(p.url) + '">' +
      '<img src="' + esc(p.img) + '" alt="' + esc(p.nombre) + '">' +
      '<span class="bsd-cp-txt"><strong>' + esc(p.nombre) + '</strong>' +
      '<span class="bsd-cp-desc">' + esc(p.desc) + '</span>' +
      '<span class="bsd-cp-tag">' + esc(p.tag) + '</span>' +
      '<span class="bsd-btn bsd-btn-sm">' + esc(p.btn) + ' →</span></span></a>';
  }

  function htmlResultado(marcadas, resp) {
    var k = marcadas.length;
    var r = c.res[k <= 1 ? 0 : (k <= 3 ? 1 : 2)];
    var tips = marcadas.slice(0, 2).map(function (i) { return '<li>' + esc(c.tips[i]) + '</li>'; }).join('');
    var blogUrl = c.blog || URL_BLOG;
    var cont;
    if (resp && resp.ok) {
      var n = Number(resp.completados) || 1;
      if (N === 5 && n >= 5) {
        cont = '<strong>Completaste los 5 chequeos.</strong> Si estás entre los primeros cinco, te escribimos por mail para coordinar el envío de tu Protocolo Circadiano.';
      } else if (N === 5) {
        cont = '<strong>Llevás ' + n + ' de 5 chequeos.</strong> Para participar por el Protocolo tenés que completar los cinco: los anteriores siguen abiertos hasta el 2 de enero.';
      } else {
        cont = '<strong>Llevás ' + n + ' de 5 chequeos.</strong> ' + esc(c.proximo);
      }
      if (resp.repetido) cont += ' <br><span style="opacity:.85">Este chequeo ya estaba registrado con tu mail: vale el primer envío.</span>';
    } else {
      cont = '<strong>No pudimos registrar tu participación.</strong> Tu resultado ya lo ves, pero para sumar al desafío volvé a intentarlo en unos minutos.' +
        ' <button type="button" class="bsd-btn bsd-btn-sm bsd-reintentar" style="margin-top:8px">Reintentar</button>';
    }
    return '<div id="bsd-resultado"><div class="bsd-r">' +
      '<span class="bsd-tag">Tu resultado · ' + k + ' de 5</span>' +
      '<h3>' + esc(r[0]) + '</h3><p>' + esc(r[1]) + '</p>' +
      (tips ? '<ul class="bsd-tips">' + tips + '</ul>' : '') +
      '<p><a href="' + esc(blogUrl) + '">' + esc(c.blogTxt) + ' →</a></p>' +
      '<div class="bsd-cont">' + cont + '</div></div>' +
      '<div class="bsd-reco"><span class="bsd-tag">Para acompañar tus hábitos</span>' +
      '<p class="bsd-prod-intro">' + esc(c.prod) + '</p>' + htmlProd(PROD[c.prodKey]) + '</div></div>';
  }

  function enviar(datos) {
    if (!ENDPOINT || ENDPOINT.indexOf('__') === 0) return Promise.resolve({ok: false, error: 'sin_endpoint'});
    return fetch(ENDPOINT, {
      method: 'POST',
      headers: {'Content-Type': 'text/plain;charset=utf-8'},
      body: JSON.stringify(datos)
    }).then(function (r) { return r.json(); })
      .catch(function () { return {ok: false, error: 'red'}; });
  }

  var MSG = {
    email: 'Revisá tu email: parece que tiene un error.',
    bases: 'Para participar tenés que aceptar las bases.',
    no_abierto: 'Este chequeo todavía no se abrió.',
    cerrado: 'El desafío ya cerró.'
  };

  function run() {
    var viejo = document.querySelector('.bsd');
    if (!viejo || document.getElementById('bsd-css')) return;
    var st = document.createElement('style'); st.id = 'bsd-css'; st.textContent = CSS; document.head.appendChild(st);
    var col = viejo.parentElement;
    if (col && /col-md-8/.test(col.className)) col.className = col.className.replace('col-md-8', 'col-12');
    var hs = document.querySelectorAll('h1');
    for (var i = 0; i < hs.length; i++) { if (!hs[i].closest('.bsd')) hs[i].classList.add('bsd-titulo-tema'); }

    var ahora = new Date();
    var cuerpo;
    if (ahora < new Date(c.abre)) {
      cuerpo = '<div class="bsd-card bsd-espera"><p>Este chequeo se abre <strong>' + esc(c.abreTxt) + '</strong>.</p><p>Mientras tanto, seguinos en Instagram para enterarte cuando salga.</p>' +
        '<a class="bsd-btn" href="https://www.instagram.com/briosoma/">Ir a Instagram</a></div>';
    } else if (ahora > CIERRE) {
      cuerpo = '<div class="bsd-card bsd-espera"><p>El Desafío 5 chequeos ya cerró. Gracias por participar.</p></div>';
    } else {
      cuerpo = htmlQuiz();
    }

    var nuevo = document.createElement('div');
    nuevo.className = 'bsd';
    nuevo.innerHTML = '<section class="bsd-hero">' +
      '<span class="bsd-eyebrow">Desafío 5 chequeos · Chequeo ' + N + ' de 5 · 30 segundos</span>' +
      '<h1>' + esc(c.titulo) + '</h1><p class="bsd-lead">' + esc(c.bajada) + '</p>' + cuerpo + '</section>' +
      '<p class="bsd-legal">Este chequeo es orientativo, recomienda hábitos y no reemplaza la consulta con un profesional de la salud. Los suplementos dietarios no sustituyen una alimentación variada y equilibrada. <a href="' + URL_BASES + '">Bases y condiciones</a>.</p>';
    viejo.parentNode.replaceChild(nuevo, viejo);

    var form = nuevo.querySelector('#bsd-form');
    if (!form) return;
    var btn = form.querySelector('.bsd-enviar');
    var err = form.querySelector('.bsd-err');

    function mandar(marcadas, datos) {
      btn.disabled = true; btn.textContent = 'Registrando…';
      return enviar(datos).then(function (resp) {
        if (resp && !resp.ok && MSG[resp.error]) {
          err.textContent = MSG[resp.error];
          btn.disabled = false; btn.textContent = 'Ver mi resultado';
          return;
        }
        guardar(datos.email);
        var cont = document.createElement('div');
        cont.innerHTML = htmlResultado(marcadas, resp);
        var res = cont.firstChild;
        form.parentNode.replaceChild(res, form);
        var re = res.querySelector('.bsd-reintentar');
        if (re) re.addEventListener('click', function () {
          re.disabled = true; re.textContent = 'Registrando…';
          enviar(datos).then(function (r2) {
            var c2 = document.createElement('div');
            c2.innerHTML = htmlResultado(marcadas, r2);
            res.parentNode.replaceChild(c2.firstChild, res);
          });
        });
        res.scrollIntoView && res.scrollIntoView({behavior: 'smooth', block: 'start'});
      });
    }

    btn.addEventListener('click', function () {
      err.textContent = '';
      var email = form.querySelector('.bsd-email').value.trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email)) { err.textContent = MSG.email; return; }
      if (!form.querySelector('.bsd-ok').checked) { err.textContent = MSG.bases; return; }
      var cajas = form.querySelectorAll('.bsd-q input');
      var respuestas = [], marcadas = [];
      for (var j = 0; j < cajas.length; j++) {
        respuestas.push(cajas[j].checked);
        if (cajas[j].checked) marcadas.push(j);
      }
      var p = new URLSearchParams(location.search);
      mandar(marcadas, {
        email: email, semana: N, respuestas: respuestas, acepta: true,
        hp: form.querySelector('.bsd-hpi').value,
        origen: (p.get('utm_source') || 'directo') + '/' + (p.get('utm_medium') || '')
      });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();

/* BríoSoma · Chequeo del ciclo (página /chequeo-ciclo/). Generado con build_chequeo.py desde pagina-bienvenida.html. Solo actúa en esa página. */
(function(){
  /* En toda la tienda: ocultar el link que Tiendanube agrega solo al menú y al pie (la página es oculta) */
  var oc=document.createElement('style'); oc.id='bsg-oculta-menu';
  oc.textContent='li:has(> a[href*="/chequeo-ciclo"]):not(.bsg li){display:none!important} a.nav-list-link[href*="/chequeo-ciclo"],a.footer-menu-link[href*="/chequeo-ciclo"]{display:none!important}';
  (document.head||document.documentElement).appendChild(oc);
  /* Newsletter: el alta solo se registra enviando a la home; desde ahí se vuelve al chequeo */
  try{ if(location.pathname==='/'&&/shc=1/.test(location.search)&&sessionStorage.getItem('bsgNews')){ sessionStorage.removeItem('bsgNews'); location.replace('/chequeo-ciclo/?news=ok#bsg-newsletter'); return; } }catch(e){}
  if(!/^\/chequeo-ciclo\/?$/.test(location.pathname)) return;
  var CSS=".bsg{--bosque:#17382C;--salvia:#59725C;--salvia-cl:#8DA688;--terra:#A86344;--crema:#F8F7DE;--texto:#36454F;--focus:#5E5A8B;--noctis:#37644D;--boton:#8FA856;\ncolor:var(--texto);font-size:17px;line-height:1.6;max-width:680px;margin:0 auto;padding:0 0 40px;-webkit-text-size-adjust:100%}\n.bsg *{box-sizing:border-box}\n.bsg h1,.bsg h2,.bsg h3{font-family:Lora,Georgia,serif;color:var(--bosque);line-height:1.25;margin:0 0 .5em}\n.bsg h1{font-size:30px}\n.bsg h2{font-size:25px}\n.bsg h3{font-size:19px}\n.bsg p{margin:0 0 1em}\n.bsg a{color:var(--salvia)}\n.bsg .bsg-eyebrow{font-size:12px;letter-spacing:.14em;text-transform:uppercase;font-weight:700;color:var(--terra);margin:0 0 .6em;display:block}\n.bsg .bsg-sec{padding:34px 20px;border-radius:0}\n.bsg .bsg-hero{background:var(--crema);text-align:center;padding:44px 20px 36px;border-radius:0 0 22px 22px}\n.bsg .bsg-lead{font-size:18px;max-width:520px;margin:0 auto 1.4em}\n.bsg .bsg-doors{display:flex;flex-direction:column;gap:12px;max-width:420px;margin:0 auto}\n.bsg .bsg-door{display:block;text-decoration:none;border-radius:14px;padding:16px 18px;font-weight:700;font-size:17px;text-align:left;color:#fff;box-shadow:0 2px 8px rgba(0,0,0,.08)}\n.bsg .bsg-door small{display:block;font-weight:400;font-size:14px;opacity:.9;margin-top:2px}\n.bsg .bsg-door-dia{background:var(--focus)}\n.bsg .bsg-door-noche{background:var(--noctis)}\n.bsg .bsg-skip{display:inline-block;margin-top:16px;font-size:15px}\n.bsg .bsg-hero .bsg-quiz{text-align:left;max-width:520px;margin:0 auto;box-shadow:0 6px 24px rgba(23,56,44,.10);border:2px solid var(--salvia-cl)}\n.bsg .bsg-hero h1{font-size:32px}\n.bsg .bsg-direct{font-size:14.5px;margin:18px 0 0}\n.bsg .bsg-ver-btn{font-size:17px}\n.bsg .bsg-card{background:#fff;border:1px solid #E4E6DA;border-radius:16px;padding:22px 20px;margin:0 0 16px}\n.bsg .bsg-quiz{counter-reset:marcadas}\n.bsg .bsg-quiz label{display:flex;gap:12px;align-items:flex-start;padding:12px 0;border-bottom:1px solid #EEF0E6;cursor:pointer;font-size:16px}\n.bsg .bsg-quiz input,.bsg .bsg-plan input{position:absolute;opacity:0;width:1px;height:1px}\n.bsg .bsg-box{flex:0 0 24px;height:24px;border:2px solid var(--salvia-cl);border-radius:7px;margin-top:1px;position:relative;background:#fff}\n.bsg input:checked+.bsg-box{background:var(--salvia);border-color:var(--salvia)}\n.bsg input:checked+.bsg-box::after{content:\"\";position:absolute;left:7px;top:2px;width:6px;height:12px;border:solid #fff;border-width:0 3px 3px 0;transform:rotate(45deg)}\n.bsg input:focus-visible+.bsg-box{outline:3px solid var(--terra);outline-offset:2px}\n.bsg .bsg-quiz .bsg-q:checked{counter-increment:marcadas}\n.bsg .bsg-count::before{content:counter(marcadas)}\n.bsg .bsg-r{display:none;margin-top:18px;background:var(--crema);border-radius:14px;padding:18px;font-size:16px}\n.bsg .bsg-r-fallback{display:block}\n.bsg .bsg-r .bsg-tagline{font-size:12px;letter-spacing:.12em;text-transform:uppercase;font-weight:700;color:var(--terra);display:block;margin-bottom:6px}\n.bsg .bsg-r h3{font-size:22px;margin-bottom:.4em}\n.bsg .bsg-r .bsg-btn{margin:4px 6px 4px 0}\n.bsg .bsg-r .bsg-link{display:inline-block;margin-top:6px;font-size:15px}\n.bsg .bsg-ver-btn{display:none}\n@supports selector(:has(a)){\n.bsg .bsg-r-fallback{display:none}\n.bsg .bsg-ver-btn{display:block;text-align:center;margin-top:18px;background:var(--bosque);color:#fff;font-weight:700;border-radius:10px;padding:14px;cursor:pointer;border:0;justify-content:center}\n.bsg .bsg-quiz:has(.bsg-ver:checked) .bsg-ver-btn{display:none}\n.bsg .bsg-quiz:has(.bsg-ver:checked):not(:has(.bsg-q:checked)) .bsg-r-ok{display:block}\n.bsg .bsg-quiz:has(.bsg-ver:checked):has(.bsg-q:checked):not(:is(:has(.d1:checked):has(.d2:checked),:has(.d1:checked):has(.d3:checked),:has(.d1:checked):has(.d4:checked),:has(.d1:checked):has(.n1:checked),:has(.d1:checked):has(.n2:checked),:has(.d1:checked):has(.n3:checked),:has(.d2:checked):has(.d3:checked),:has(.d2:checked):has(.d4:checked),:has(.d2:checked):has(.n1:checked),:has(.d2:checked):has(.n2:checked),:has(.d2:checked):has(.n3:checked),:has(.d3:checked):has(.d4:checked),:has(.d3:checked):has(.n1:checked),:has(.d3:checked):has(.n2:checked),:has(.d3:checked):has(.n3:checked),:has(.d4:checked):has(.n1:checked),:has(.d4:checked):has(.n2:checked),:has(.d4:checked):has(.n3:checked),:has(.n1:checked):has(.n2:checked),:has(.n1:checked):has(.n3:checked),:has(.n2:checked):has(.n3:checked))):has(.d1:checked,.d2:checked,.d3:checked,.d4:checked) .bsg-r-leve-dia{display:block}\n.bsg .bsg-quiz:has(.bsg-ver:checked):has(.bsg-q:checked):not(:is(:has(.d1:checked):has(.d2:checked),:has(.d1:checked):has(.d3:checked),:has(.d1:checked):has(.d4:checked),:has(.d1:checked):has(.n1:checked),:has(.d1:checked):has(.n2:checked),:has(.d1:checked):has(.n3:checked),:has(.d2:checked):has(.d3:checked),:has(.d2:checked):has(.d4:checked),:has(.d2:checked):has(.n1:checked),:has(.d2:checked):has(.n2:checked),:has(.d2:checked):has(.n3:checked),:has(.d3:checked):has(.d4:checked),:has(.d3:checked):has(.n1:checked),:has(.d3:checked):has(.n2:checked),:has(.d3:checked):has(.n3:checked),:has(.d4:checked):has(.n1:checked),:has(.d4:checked):has(.n2:checked),:has(.d4:checked):has(.n3:checked),:has(.n1:checked):has(.n2:checked),:has(.n1:checked):has(.n3:checked),:has(.n2:checked):has(.n3:checked))):has(.n1:checked,.n2:checked,.n3:checked) .bsg-r-leve-noche{display:block}\n.bsg .bsg-quiz:has(.bsg-ver:checked):is(:has(.d1:checked):has(.d2:checked),:has(.d1:checked):has(.d3:checked),:has(.d1:checked):has(.d4:checked),:has(.d1:checked):has(.n1:checked),:has(.d1:checked):has(.n2:checked),:has(.d1:checked):has(.n3:checked),:has(.d2:checked):has(.d3:checked),:has(.d2:checked):has(.d4:checked),:has(.d2:checked):has(.n1:checked),:has(.d2:checked):has(.n2:checked),:has(.d2:checked):has(.n3:checked),:has(.d3:checked):has(.d4:checked),:has(.d3:checked):has(.n1:checked),:has(.d3:checked):has(.n2:checked),:has(.d3:checked):has(.n3:checked),:has(.d4:checked):has(.n1:checked),:has(.d4:checked):has(.n2:checked),:has(.d4:checked):has(.n3:checked),:has(.n1:checked):has(.n2:checked),:has(.n1:checked):has(.n3:checked),:has(.n2:checked):has(.n3:checked)):has(.d1:checked,.d2:checked,.d3:checked,.d4:checked):not(:has(.n1:checked,.n2:checked,.n3:checked)) .bsg-r-dia{display:block}\n.bsg .bsg-quiz:has(.bsg-ver:checked):is(:has(.d1:checked):has(.d2:checked),:has(.d1:checked):has(.d3:checked),:has(.d1:checked):has(.d4:checked),:has(.d1:checked):has(.n1:checked),:has(.d1:checked):has(.n2:checked),:has(.d1:checked):has(.n3:checked),:has(.d2:checked):has(.d3:checked),:has(.d2:checked):has(.d4:checked),:has(.d2:checked):has(.n1:checked),:has(.d2:checked):has(.n2:checked),:has(.d2:checked):has(.n3:checked),:has(.d3:checked):has(.d4:checked),:has(.d3:checked):has(.n1:checked),:has(.d3:checked):has(.n2:checked),:has(.d3:checked):has(.n3:checked),:has(.d4:checked):has(.n1:checked),:has(.d4:checked):has(.n2:checked),:has(.d4:checked):has(.n3:checked),:has(.n1:checked):has(.n2:checked),:has(.n1:checked):has(.n3:checked),:has(.n2:checked):has(.n3:checked)):has(.n1:checked,.n2:checked,.n3:checked):not(:has(.d1:checked,.d2:checked,.d3:checked,.d4:checked)) .bsg-r-noche{display:block}\n.bsg .bsg-quiz:has(.bsg-ver:checked):is(:has(.d1:checked):has(.d2:checked),:has(.d1:checked):has(.d3:checked),:has(.d1:checked):has(.d4:checked),:has(.d1:checked):has(.n1:checked),:has(.d1:checked):has(.n2:checked),:has(.d1:checked):has(.n3:checked),:has(.d2:checked):has(.d3:checked),:has(.d2:checked):has(.d4:checked),:has(.d2:checked):has(.n1:checked),:has(.d2:checked):has(.n2:checked),:has(.d2:checked):has(.n3:checked),:has(.d3:checked):has(.d4:checked),:has(.d3:checked):has(.n1:checked),:has(.d3:checked):has(.n2:checked),:has(.d3:checked):has(.n3:checked),:has(.d4:checked):has(.n1:checked),:has(.d4:checked):has(.n2:checked),:has(.d4:checked):has(.n3:checked),:has(.n1:checked):has(.n2:checked),:has(.n1:checked):has(.n3:checked),:has(.n2:checked):has(.n3:checked)):has(.d1:checked,.d2:checked,.d3:checked,.d4:checked):has(.n1:checked,.n2:checked,.n3:checked) .bsg-r-ambos{display:block}\n}\n.bsg .bsg-manana{background:#FBFAEE}\n.bsg .bsg-tarde{background:#fff}\n.bsg .bsg-noche{background:var(--bosque);color:#E9EDE3;border-radius:22px}\n.bsg .bsg-noche h2,.bsg .bsg-noche h3{color:#fff}\n.bsg .bsg-noche a{color:#CFE0C9}\n.bsg .bsg-noche .bsg-eyebrow{color:#D9A27F}\n.bsg .bsg-clock{font-size:34px;line-height:1;display:block;margin-bottom:8px}\n.bsg .bsg-star{border-left:4px solid var(--terra);background:rgba(168,99,68,.07);border-radius:0 12px 12px 0;padding:14px 16px;margin:0 0 18px}\n.bsg .bsg-noche .bsg-star{background:rgba(255,255,255,.08);border-left-color:#D9A27F}\n.bsg .bsg-star strong{display:block;font-size:13px;letter-spacing:.1em;text-transform:uppercase;margin-bottom:4px;color:var(--terra)}\n.bsg .bsg-noche .bsg-star strong{color:#D9A27F}\n.bsg ul.bsg-habits{list-style:none;padding:0;margin:0 0 18px}\n.bsg ul.bsg-habits li{padding:8px 0 8px 30px;position:relative}\n.bsg ul.bsg-habits li::before{content:\"\";position:absolute;left:4px;top:15px;width:12px;height:12px;border-radius:50%;background:var(--salvia-cl)}\n.bsg details{border:1px solid #E4E6DA;border-radius:12px;margin:0 0 18px;background:#fff}\n.bsg .bsg-noche details{background:rgba(255,255,255,.05);border-color:rgba(255,255,255,.18)}\n.bsg summary{cursor:pointer;padding:14px 16px;font-weight:700;list-style:none;position:relative;padding-right:40px}\n.bsg summary::-webkit-details-marker{display:none}\n.bsg summary::after{content:\"+\";position:absolute;right:16px;top:10px;font-size:22px;font-weight:400}\n.bsg details[open] summary::after{content:\"–\"}\n.bsg details .bsg-dt{padding:0 16px 14px;font-size:15.5px}\n.bsg .bsg-read{font-size:15px;margin:0 0 18px}\n.bsg .bsg-read a{display:block;padding:4px 0}\n.bsg .bsg-prod{display:flex;gap:16px;align-items:center;border-radius:16px;padding:16px;background:#fff;border:2px solid var(--focus);color:var(--texto)}\n.bsg .bsg-prod.noc{border-color:#8FB59D}\n.bsg .bsg-prod img{width:104px;height:104px;object-fit:contain;flex:0 0 104px;border-radius:10px;background:var(--crema)}\n.bsg .bsg-prod h3{margin:0 0 4px;color:var(--focus)}\n.bsg .bsg-prod.noc h3{color:var(--noctis)}\n.bsg .bsg-prod p{font-size:14.5px;margin:0 0 6px}\n.bsg .bsg-prod .bsg-tag{font-size:12px;color:#6B7280;margin:0 0 8px}\n.bsg .bsg-btn{display:inline-block;background:var(--boton);color:#fff !important;text-decoration:none;font-weight:700;border-radius:10px;padding:12px 18px;font-size:16px;border:0;cursor:pointer}\n.bsg .bsg-btn-sm{padding:9px 14px;font-size:14.5px}\n.bsg .bsg-note{font-size:13.5px;opacity:.85;margin:10px 0 0}\n.bsg .bsg-plan label{display:flex;gap:12px;align-items:flex-start;padding:12px 0;border-bottom:1px solid #EEF0E6;cursor:pointer}\n.bsg .bsg-plan .bsg-day{font-weight:700;color:var(--bosque);display:block;font-size:14px}\n.bsg .bsg-plan input:checked~.bsg-txt{text-decoration:line-through;opacity:.55}\n.bsg .bsg-news{background:var(--terra);color:#fff;border-radius:22px;text-align:center}\n.bsg .bsg-news h2{color:#fff}\n.bsg .bsg-news form{display:flex;flex-direction:column;gap:10px;max-width:420px;margin:0 auto}\n.bsg .bsg-news input[type=email]{width:100%;padding:14px 16px;border-radius:10px;border:0;font-size:17px;color:var(--texto)}\n.bsg .bsg-news .bsg-btn{background:var(--bosque);width:100%;font-size:17px}\n.bsg .bsg-news .bsg-note{color:#fff}\n.bsg .bsg-hp{display:none !important}\n.bsg .bsg-offer{background:var(--crema);border-radius:22px;text-align:center}\n.bsg .bsg-offer img{width:100%;max-width:360px;border-radius:14px;margin:0 auto 14px;display:block}\n.bsg .bsg-price{font-family:Lora,Georgia,serif;font-size:34px;font-weight:700;color:var(--bosque);margin:0}\n.bsg .bsg-old{text-decoration:line-through;color:#8A8F94;font-size:18px;margin-right:8px;font-family:inherit;font-weight:400}\n.bsg .bsg-compare{background:#fff;border-radius:12px;padding:12px 14px;margin:14px auto 18px;max-width:420px;font-size:15px;text-align:left}\n.bsg .bsg-compare div{display:flex;justify-content:space-between;padding:4px 0}\n.bsg .bsg-compare .win{font-weight:700;color:var(--bosque);border-top:1px solid #E4E6DA;margin-top:4px;padding-top:8px}\n.bsg .bsg-refs{font-size:13.5px}\n.bsg .bsg-refs p{margin:0 0 .7em}\n.bsg .bsg-legal{font-size:13px;opacity:.8;padding:0 20px;text-align:center}\n@media (max-width:420px){\n.bsg .bsg-prod{gap:12px;padding:14px;align-items:flex-start}\n.bsg .bsg-prod img{width:76px;height:76px;flex-basis:76px}\n}\n@media (min-width:640px){\n.bsg h1{font-size:38px}\n.bsg .bsg-doors{flex-direction:row;max-width:none}\n.bsg .bsg-door{flex:1}\n.bsg .bsg-sec{padding:44px 36px}\n.bsg .bsg-news form{flex-direction:row}\n.bsg .bsg-news .bsg-btn{width:auto;white-space:nowrap}\n}";
  var HTML="<div class=\"bsg\">\n<section class=\"bsg-sec bsg-hero\" id=\"bsg-chequeo\">\n<span class=\"bsg-eyebrow\">Chequeo gratuito · 30 segundos</span>\n<h1>¿Qué le está pasando a tu ciclo?</h1>\n<p class=\"bsg-lead\">Cómo dormís se nota en tu cabeza a la tarde, y lo que hacés de día se nota en cómo dormís. Marcá lo que te pasa seguido y descubrí por dónde te conviene empezar.</p>\n<div class=\"bsg-card bsg-quiz\">\n<label><input type=\"checkbox\" class=\"bsg-q d1\"><span class=\"bsg-box\"></span><span>A media tarde me cuesta sostener la concentración.</span></label>\n<label><input type=\"checkbox\" class=\"bsg-q d4\"><span class=\"bsg-box\"></span><span>Se me escapan cosas: a qué entré a un ambiente o la palabra que quería decir.</span></label>\n<label><input type=\"checkbox\" class=\"bsg-q n3\"><span class=\"bsg-box\"></span><span>Tomo café después de las 17.</span></label>\n<label><input type=\"checkbox\" class=\"bsg-q n1\"><span class=\"bsg-box\"></span><span>Miro el celular en la cama antes de dormir.</span></label>\n<label><input type=\"checkbox\" class=\"bsg-q d3\"><span class=\"bsg-box\"></span><span>Paso muchas horas seguidas sin levantarme de la silla.</span></label>\n<label><input type=\"checkbox\" class=\"bsg-q n2\"><span class=\"bsg-box\"></span><span>Me despierto de noche o me levanto sin energía.</span></label>\n<label><input type=\"checkbox\" class=\"bsg-q d2\"><span class=\"bsg-box\"></span><span>Salto de tarea en tarea y termino el día con la cabeza agotada.</span></label>\n<label class=\"bsg-ver-btn\"><input type=\"checkbox\" class=\"bsg-ver\">Ver mi resultado →</label>\n<div class=\"bsg-r bsg-r-dia\">\n<span class=\"bsg-tagline\">Tu resultado · <span class=\"bsg-count\"></span> de 7</span>\n<h3>☀️ Tu batería se agota a la tarde</h3>\n<p>Tu noche parece acompañarte, pero el día te consume más de lo que te devuelve: la concentración se cae, se te escapan cosas o la cabeza se satura. Con dos señales o más conviene actuar esta semana: sumá los hábitos de día de esta guía y acompañalos con FOCUS, que aporta sustratos y cofactores para la función cognitiva durante el día.</p>\n<a class=\"bsg-btn bsg-btn-sm\" href=\"https://www.briosoma.com.ar/productos/briosoma-focus-suplemento-concentracion/\">Conocé FOCUS</a>\n<a class=\"bsg-link\" href=\"#bsg-dia\">Ver mis hábitos de día →</a>\n</div>\n<div class=\"bsg-r bsg-r-noche\">\n<span class=\"bsg-tagline\">Tu resultado · <span class=\"bsg-count\"></span> de 7</span>\n<h3>🌙 Tu noche no está recargando del todo</h3>\n<p>Durante el día te arreglás, pero lo que pasa en las horas previas a dormir le resta calidad al descanso, y eso se paga al día siguiente. Con dos señales o más conviene actuar esta semana: sumá los hábitos de noche de esta guía y acompañalos con NOCTIS, que reúne cofactores que el organismo utiliza para restaurar su propio ciclo de descanso.</p>\n<a class=\"bsg-btn bsg-btn-sm\" href=\"https://www.briosoma.com.ar/productos/briosoma-noctis/\">Conocé NOCTIS</a>\n<a class=\"bsg-link\" href=\"#bsg-noche\">Ver mis hábitos de noche →</a>\n</div>\n<div class=\"bsg-r bsg-r-ambos\">\n<span class=\"bsg-tagline\">Tu resultado · <span class=\"bsg-count\"></span> de 7</span>\n<h3>🔄 Tu día y tu noche se arrastran entre sí</h3>\n<p>Tus señales aparecen de día y de noche. Una noche que no recarga hace más pesado el día, y un día saturado complica la noche. Lo que más rinde es ajustar un hábito de cada momento a la vez y cubrir los dos momentos del ciclo: el Protocolo Circadiano reúne FOCUS para el día y NOCTIS para la noche, y es la opción más conveniente para llevarte ambos.</p>\n<a class=\"bsg-btn bsg-btn-sm\" href=\"#bsg-protocolo\">Ver el Protocolo Circadiano</a>\n<a class=\"bsg-link\" href=\"#bsg-plan\">Empezar el plan de 7 días →</a>\n</div>\n<div class=\"bsg-r bsg-r-leve-dia\">\n<span class=\"bsg-tagline\">Tu resultado · <span class=\"bsg-count\"></span> de 7</span>\n<h3>☀️ Una primera señal en tu día</h3>\n<p>Marcaste una sola, y es una buena noticia: estás a tiempo de corregirla con un hábito simple antes de que se sumen otras. Empezá por el ajuste de la tarde que te proponemos más abajo y sostenelo una semana.</p>\n<a class=\"bsg-btn bsg-btn-sm\" href=\"#bsg-dia\">Ver mi hábito de día</a>\n<a class=\"bsg-link\" href=\"#bsg-newsletter\">Recibí un hábito nuevo cada semana →</a>\n</div>\n<div class=\"bsg-r bsg-r-leve-noche\">\n<span class=\"bsg-tagline\">Tu resultado · <span class=\"bsg-count\"></span> de 7</span>\n<h3>🌙 Una primera señal en tu noche</h3>\n<p>Marcaste una sola, y es una buena noticia: estás a tiempo de corregirla con un hábito simple antes de que se sumen otras. Empezá por el ajuste de la noche que te proponemos más abajo y sostenelo una semana.</p>\n<a class=\"bsg-btn bsg-btn-sm\" href=\"#bsg-noche\">Ver mi hábito de noche</a>\n<a class=\"bsg-link\" href=\"#bsg-newsletter\">Recibí un hábito nuevo cada semana →</a>\n</div>\n<div class=\"bsg-r bsg-r-ok\">\n<span class=\"bsg-tagline\">Tu resultado · <span class=\"bsg-count\"></span> de 7</span>\n<h3>🌿 Tu ciclo está en orden</h3>\n<p>No marcaste ninguna señal. Para vos, lo más valioso es sostener lo que ya hacés bien y sumar un ajuste por semana para que no se desordene cuando aprieta la rutina.</p>\n<a class=\"bsg-btn bsg-btn-sm\" href=\"#bsg-plan\">Ver el plan de 7 días</a>\n<a class=\"bsg-link\" href=\"#bsg-newsletter\">Recibí un hábito nuevo cada semana →</a>\n</div>\n<div class=\"bsg-r bsg-r-fallback\">\nMarcaste <span class=\"bsg-count\"></span> de 7. Cada una tiene un ajuste chico más abajo. No hace falta cambiar todo: alcanza con <strong>un hábito por momento del día</strong>.\n</div>\n</div>\n<p class=\"bsg-direct\">¿Ya sabés qué te cuesta? Ir directo a <a href=\"#bsg-dia\">☀️ hábitos de día</a> · <a href=\"#bsg-noche\">🌙 hábitos de noche</a></p>\n</section>\n<section class=\"bsg-sec\">\n<span class=\"bsg-eyebrow\">Guía de bienvenida</span>\n<h2>Tu día y tu noche son un solo sistema</h2>\n<p>Tu organismo funciona en ciclos. La luz de la mañana, la primera comida, el movimiento de la tarde y la oscuridad de la noche le indican qué hacer en cada momento, y cada señal repercute en las demás. Por eso esta guía ordena los hábitos según la hora del día.</p>\n<details>\n<summary>¿Por qué día y noche juntos?</summary>\n<div class=\"bsg-dt\">\n<p>En 2015, el estudio FINGER (publicado en <em>The Lancet</em>) siguió durante dos años a 1.260 personas de 60 a 77 años. El grupo que combinó alimentación, ejercicio, entrenamiento cognitivo y control vascular obtuvo resultados algo mejores en pruebas cognitivas que el grupo que recibió consejos generales. La diferencia fue modesta, pero lo interesante es que no probó un hábito aislado, sino varios trabajando juntos.</p>\n<p>Esa es la lógica de esta guía: chico, sostenido y en los tres momentos del día.</p>\n</div>\n</details>\n</section>\n<section class=\"bsg-sec bsg-manana\" id=\"bsg-dia\">\n<span class=\"bsg-clock\">☀️</span>\n<span class=\"bsg-eyebrow\">Mañana · Encendé el reloj</span>\n<h2>La primera hora marca el resto del día</h2>\n<div class=\"bsg-star\">\n<strong>Si hacés una sola cosa</strong>\nAbrí las cortinas apenas te levantás y, si podés, caminá entre 10 y 30 minutos al aire libre. Sumás luz y movimiento, dos de las señales que más ordenan el reloj biológico.\n</div>\n<ul class=\"bsg-habits\">\n<li><strong>Levantate siempre a la misma hora</strong>, también el fin de semana.</li>\n<li><strong>Desayuno con fibra:</strong> pan integral, fruta, frutos secos. Cambiá de a una cosa por vez.</li>\n<li><strong>Equilibrio mientras te lavás los dientes:</strong> parate en un pie, con un apoyo cerca.</li>\n</ul>\n<details>\n<summary>Por qué funciona</summary>\n<div class=\"bsg-dt\">\n<p>En un ensayo de la Universidad de Pittsburgh (PNAS, 2011), 120 adultos mayores caminaron a paso ligero durante un año. En ese grupo, el hipocampo (una estructura clave para la memoria) aumentó alrededor de un 2% su volumen, mientras que en el grupo que solo hizo estiramiento siguió la disminución esperable con la edad.</p>\n<p>La OMS recomienda entre 150 y 300 minutos semanales de actividad moderada: 30 minutos, cinco días. Y aclara que algo siempre es mejor que nada.</p>\n</div>\n</details>\n<p class=\"bsg-read\"><strong>Para leer después:</strong>\n<a href=\"https://www.briosoma.com.ar/blog/posts/tecnicas-y-ejercicios-para-el-fortalecimiento-cognitivo-77e2394b7c88\">→ Arquitectura cerebral y rendimiento</a>\n<a href=\"https://www.briosoma.com.ar/blog/posts/fisiologia-intestino-claridad-mental-a3a907594fed\">→ Fisiología del intestino y claridad mental</a>\n</p>\n<div class=\"bsg-prod\">\n<img src=\"https://acdn-us.mitiendanube.com/stores/006/489/242/products/1000267970-59f13e1c596650470517614329014064-480-0.webp\" alt=\"BríoSoma FOCUS\" loading=\"lazy\">\n<div>\n<h3>FOCUS · para el día</h3>\n<p>Centella asiática, Ginseng, Ginkgo biloba y Melena de León, con vitaminas B6 y B12. Aporta sustratos y cofactores para las vías vinculadas a la función cognitiva.</p>\n<p class=\"bsg-tag\">1 porción (2 cápsulas) en la primera mitad del día · RNPA 21-142635 · Libre de gluten</p>\n<a class=\"bsg-btn bsg-btn-sm\" href=\"https://www.briosoma.com.ar/productos/briosoma-focus-suplemento-concentracion/\">Conocer FOCUS</a>\n</div>\n</div>\n<details style=\"margin-top:12px\">\n<summary>Composición por porción (2 cápsulas)</summary>\n<div class=\"bsg-dt\">Centella asiática 500 mg · Ginseng 200 mg · Ginkgo biloba 120 mg · Melena de León 100 mg · Vitamina B6 6 mg · Vitamina B12.</div>\n</details>\n</section>\n<section class=\"bsg-sec bsg-tarde\">\n<span class=\"bsg-clock\">🌤</span>\n<span class=\"bsg-eyebrow\">Tarde · Cuidá la batería</span>\n<h2>Lo que decidís a las 17 se nota a las 23</h2>\n<div class=\"bsg-star\">\n<strong>Si hacés una sola cosa</strong>\nDejá al menos seis horas entre el último café y la hora de acostarte. Si te dormís a las 23, el último café es a las 17.\n</div>\n<ul class=\"bsg-habits\">\n<li><strong>Trabajá en bloques de atención</strong> y evitá saltar de tarea en tarea.</li>\n<li><strong>Cada hora sentado, levantate un par de minutos.</strong></li>\n<li><strong>Fuerza dos veces por semana:</strong> sentarte y pararte de una silla alcanza para empezar.</li>\n</ul>\n<details>\n<summary>Por qué funciona</summary>\n<div class=\"bsg-dt\">\n<p>En el Hospital Henry Ford de Detroit se observó que una dosis alta de cafeína (400 mg, varias tazas) alteraba el sueño incluso tomada seis horas antes de acostarse.</p>\n<p>Y un metaanálisis de la Universidad de Boston, con 66 estudios, asoció el ejercicio regular con una mejor calidad de sueño percibida.</p>\n</div>\n</details>\n<p class=\"bsg-read\"><strong>Para leer después:</strong>\n<a href=\"https://www.briosoma.com.ar/blog/posts/multitarea-mito-atencion-82bd338dfe59\">→ La multitarea no existe: lo que hacés se llama cambio de tarea</a>\n<a href=\"https://www.briosoma.com.ar/blog/posts/estres-bueno-estres-malo-hormesis-recuperacion-d565a440a5aa\">→ Estrés bueno, estrés malo</a>\n</p>\n</section>\n<section class=\"bsg-sec bsg-noche\" id=\"bsg-noche\">\n<span class=\"bsg-clock\">🌙</span>\n<span class=\"bsg-eyebrow\">Noche · Dejá que el organismo trabaje</span>\n<h2>Mientras dormís, tu cerebro ordena el día</h2>\n<p>Mientras dormís, el cerebro estabiliza lo que aprendiste y viviste durante el día. Por eso, cuando se te escapan cosas o te cuesta encontrar la palabra justa, conviene mirar también cómo estás descansando.</p>\n<div class=\"bsg-star\">\n<strong>Si hacés una sola cosa</strong>\nPasá la última hora del día sin pantallas. Cambiá el celular por un libro de papel, la radio o una conversación, y bajá las luces de la casa.\n</div>\n<ul class=\"bsg-habits\">\n<li><strong>Cena temprana y liviana:</strong> verduras y una proteína magra.</li>\n<li><strong>Lo dulce, más temprano.</strong> El azúcar de la noche se asocia con un sueño más fragmentado.</li>\n<li><strong>Dormitorio fresco, oscuro y silencioso.</strong></li>\n<li><strong>Acostate siempre a la misma hora.</strong> Entre 7 y 9 horas de sueño (7 a 8 desde los 65).</li>\n</ul>\n<details>\n<summary>Por qué funciona</summary>\n<div class=\"bsg-dt\">\n<p>En el Brigham and Women's Hospital de Boston (PNAS, 2015), las mismas personas leyeron antes de dormir en una tableta y en un libro de papel. Con la tableta tardaron más en dormirse, produjeron menos melatonina y se sintieron menos alertas a la mañana siguiente.</p>\n<p>Investigadores de Harvard describieron que el sueño participa en la consolidación de la memoria: lo que aprendiste durante el día se estabiliza mientras dormís. Y en la Universidad de Columbia se observó que más fibra durante el día se asociaba con más sueño profundo.</p>\n</div>\n</details>\n<p class=\"bsg-read\"><strong>Para leer después:</strong>\n<a href=\"https://www.briosoma.com.ar/blog/posts/magnesio-ebc3d25519dc\">→ Magnesio: el cofactor que el organismo usa en todas partes</a>\n<a href=\"https://www.briosoma.com.ar/blog/posts/serotonina-luz-primavera-e2e3d26ce77d\">→ Serotonina, luz y la materia prima del ánimo</a>\n<a href=\"https://www.briosoma.com.ar/blog/posts/dormir-con-mas-luz-protocolo-primavera-sueno-5468f5be6420\">→ Primavera y sueño: el protocolo de 7 ajustes</a>\n</p>\n<div class=\"bsg-prod noc\">\n<img src=\"https://acdn-us.mitiendanube.com/stores/006/489/242/products/3d-2500-de-altura-53c2c55b0a31dc960417771473940833-480-0.webp\" alt=\"BríoSoma NOCTIS\" loading=\"lazy\">\n<div>\n<h3>NOCTIS · para la noche</h3>\n<p>Magnesio, L-triptófano, L-teanina, melisa, zinc y B6: cofactores que el organismo utiliza para restaurar su propio ciclo de descanso.</p>\n<p class=\"bsg-tag\">1 porción (2 cápsulas) 45 a 60 minutos antes de dormir · RNPA 21-144346 · Libre de gluten</p>\n<a class=\"bsg-btn bsg-btn-sm\" href=\"https://www.briosoma.com.ar/productos/briosoma-noctis/\">Conocer NOCTIS</a>\n</div>\n</div>\n<details style=\"margin-top:12px\">\n<summary>Composición por porción (2 cápsulas)</summary>\n<div class=\"bsg-dt\">Magnesio glicinato 260 mg (78 mg de magnesio elemental) · L-triptófano 250 mg · L-teanina 200 mg · Melisa 140 mg · Zinc glicinato 30 mg (8,6 mg de zinc elemental) · Vitamina B6 1,3 mg.</div>\n</details>\n</section>\n<section class=\"bsg-sec\" id=\"bsg-plan\">\n<span class=\"bsg-eyebrow\">Para empezar esta semana</span>\n<h2>Tu plan de 7 días</h2>\n<p>Un ajuste por día. Tildalo cuando lo hagas.</p>\n<div class=\"bsg-card bsg-plan\">\n<label><input type=\"checkbox\"><span class=\"bsg-box\"></span><span class=\"bsg-txt\"><span class=\"bsg-day\">Día 1 · Descanso</span>Elegí tu hora de levantarte y respetala toda la semana.</span></label>\n<label><input type=\"checkbox\"><span class=\"bsg-box\"></span><span class=\"bsg-txt\"><span class=\"bsg-day\">Día 2 · Alimentación</span>Sumá verduras o legumbres al almuerzo y a la cena.</span></label>\n<label><input type=\"checkbox\"><span class=\"bsg-box\"></span><span class=\"bsg-txt\"><span class=\"bsg-day\">Día 3 · Mañana</span>Caminá entre 20 y 30 minutos a paso ligero, mejor a la mañana.</span></label>\n<label><input type=\"checkbox\"><span class=\"bsg-box\"></span><span class=\"bsg-txt\"><span class=\"bsg-day\">Día 4 · Noche</span>Pasá la última hora del día sin pantallas.</span></label>\n<label><input type=\"checkbox\"><span class=\"bsg-box\"></span><span class=\"bsg-txt\"><span class=\"bsg-day\">Día 5 · Tarde</span>Cambiá un alimento refinado por su versión integral y fijá la hora de tu último café.</span></label>\n<label><input type=\"checkbox\"><span class=\"bsg-box\"></span><span class=\"bsg-txt\"><span class=\"bsg-day\">Día 6 · Tarde</span>Hacé 15 minutos de fuerza con una silla o una banda elástica.</span></label>\n<label><input type=\"checkbox\"><span class=\"bsg-box\"></span><span class=\"bsg-txt\"><span class=\"bsg-day\">Día 7 · Repaso</span>Anotá cómo dormiste y cómo te sentiste. Elegí los dos hábitos que vas a sostener.</span></label>\n</div>\n<p class=\"bsg-note\">Tip: guardá esta página en favoritos o mandátela por WhatsApp para tenerla a mano toda la semana.</p>\n</section>\n<section class=\"bsg-sec bsg-news\" id=\"bsg-newsletter\">\n<span class=\"bsg-eyebrow\" style=\"color:#FBE3D3\">La semana 2 te llega por mail</span>\n<h2>Seguí después del día 7</h2>\n<p>Cada semana te mando un hábito práctico y el artículo nuevo del blog, con la evidencia que lo respalda. Sin spam y te das de baja cuando quieras.</p>\n<form method=\"post\" action=\"/\" class=\"bsg-form\">\n<input type=\"email\" name=\"email\" placeholder=\"Tu email\" aria-label=\"Tu email\" required autocomplete=\"email\">\n<div class=\"bsg-hp\"><label>No completar este campo<input type=\"text\" name=\"winnie-pooh\" tabindex=\"-1\" autocomplete=\"off\"></label></div>\n<input type=\"hidden\" name=\"name\" value=\"Sin nombre\">\n<input type=\"hidden\" name=\"message\" value=\"Pedido de inscripción a newsletter (chequeo del ciclo)\">\n<input type=\"hidden\" name=\"type\" value=\"newsletter\">\n<input type=\"submit\" name=\"contact\" class=\"bsg-btn\" value=\"Quiero seguir\">\n</form>\n</section>\n<section class=\"bsg-sec bsg-offer\" id=\"bsg-protocolo\">\n<span class=\"bsg-eyebrow\">El día y la noche, juntos</span>\n<h2>Protocolo Circadiano</h2>\n<img src=\"https://acdn-us.mitiendanube.com/stores/006/489/242/products/coloca_el_titulo___protocolo_circadiano_202605032105-jpeg_2k_202608071759-c141697cfee3a806c617861364897252-640-0.webp\" alt=\"Protocolo Circadiano: FOCUS y NOCTIS\" loading=\"lazy\">\n<p>FOCUS a la mañana y NOCTIS a la noche. Los suplementos suman sobre una base de hábitos, nunca la reemplazan: por eso están pensados para los dos momentos del mismo ciclo.</p>\n<p class=\"bsg-price\"><span class=\"bsg-old\">ARS 90.000</span>ARS 81.000</p>\n<div class=\"bsg-compare\">\n<div><span>FOCUS + NOCTIS por separado (pack de 2)</span><span>ARS 85.500</span></div>\n<div class=\"win\"><span>Protocolo Circadiano</span><span>ARS 81.000</span></div>\n</div>\n<a class=\"bsg-btn\" href=\"https://www.briosoma.com.ar/productos/protocolo-circadiano/\">Ver el Protocolo Circadiano</a>\n<p class=\"bsg-note\">¿Ya sabés cuál necesitás? Llevando 3 unidades tenés 12% de descuento y hasta 6 cuotas sin interés.</p>\n</section>\n<section class=\"bsg-sec\">\n<details>\n<summary>Fuentes científicas de esta guía</summary>\n<div class=\"bsg-dt bsg-refs\">\n<p>Barnes et al. (2023). Trial of the MIND diet for prevention of cognitive decline in older persons. <em>NEJM</em>, 389(7). <a href=\"https://doi.org/10.1056/NEJMoa2302368\">doi</a></p>\n<p>Bull et al. (2020). WHO 2020 guidelines on physical activity and sedentary behaviour. <em>Br J Sports Med</em>, 54(24). <a href=\"https://doi.org/10.1136/bjsports-2020-102955\">doi</a></p>\n<p>Chang et al. (2015). Evening use of light-emitting eReaders negatively affects sleep. <em>PNAS</em>, 112(4). <a href=\"https://doi.org/10.1073/pnas.1418490112\">doi</a></p>\n<p>Drake et al. (2013). Caffeine effects on sleep taken 0, 3, or 6 hours before going to bed. <em>J Clin Sleep Med</em>, 9(11). <a href=\"https://doi.org/10.5664/jcsm.3170\">doi</a></p>\n<p>Erickson et al. (2011). Exercise training increases size of hippocampus and improves memory. <em>PNAS</em>, 108(7). <a href=\"https://doi.org/10.1073/pnas.1015950108\">doi</a></p>\n<p>Hirshkowitz et al. (2015). National Sleep Foundation's sleep time duration recommendations. <em>Sleep Health</em>, 1(1). <a href=\"https://doi.org/10.1016/j.sleh.2014.12.010\">doi</a></p>\n<p>Kredlow et al. (2015). The effects of physical activity on sleep: a meta-analytic review. <em>J Behav Med</em>, 38(3). <a href=\"https://doi.org/10.1007/s10865-015-9617-6\">doi</a></p>\n<p>Morris et al. (2015). MIND diet slows cognitive decline with aging. <em>Alzheimer's &amp; Dementia</em>, 11(9). <a href=\"https://doi.org/10.1016/j.jalz.2015.04.011\">doi</a></p>\n<p>Ngandu et al. (2015). A 2 year multidomain intervention (FINGER). <em>The Lancet</em>, 385(9984). <a href=\"https://doi.org/10.1016/S0140-6736(15)60461-5\">doi</a></p>\n<p>St-Onge et al. (2016). Fiber and saturated fat are associated with sleep arousals and slow wave sleep. <em>J Clin Sleep Med</em>, 12(1). <a href=\"https://doi.org/10.5664/jcsm.5384\">doi</a></p>\n<p>Walker &amp; Stickgold (2004). Sleep-dependent learning and memory consolidation. <em>Neuron</em>, 44(1). <a href=\"https://doi.org/10.1016/j.neuron.2004.08.031\">doi</a></p>\n<p>Xie et al. (2013). Sleep drives metabolite clearance from the adult brain. <em>Science</em>, 342(6156). <a href=\"https://doi.org/10.1126/science.1241224\">doi</a></p>\n</div>\n</details>\n</section>\n<p class=\"bsg-legal\">Esta guía es de carácter informativo y no reemplaza la consulta con un profesional de la salud. Si tenés alguna condición de salud o hace tiempo que no hacés actividad física, consultá con tu médico antes de empezar. Los suplementos dietarios no sustituyen una alimentación variada y equilibrada.</p>\n</div>";
  function run(){
    var viejo=document.querySelector('.bsg');
    if(!viejo||document.getElementById('bsg-css')) return;
    var st=document.createElement('style'); st.id='bsg-css'; st.textContent=CSS+' .bsg-titulo-tema{display:none!important}'; document.head.appendChild(st);
    var col=viejo.parentElement;
    if(col&&/col-md-8/.test(col.className)){col.className=col.className.replace('col-md-8','col-12');}
    var hs=document.querySelectorAll('h1');
    for(var i=0;i<hs.length;i++){ if(!hs[i].closest('.bsg')&&/Chequeo de tu ciclo/.test(hs[i].textContent)) hs[i].classList.add('bsg-titulo-tema'); }
    var tmp=document.createElement('div'); tmp.innerHTML=HTML; var nuevo=tmp.firstElementChild;
    viejo.parentNode.replaceChild(nuevo,viejo);
    var f=nuevo.querySelector('.bsg-form');
    if(f){
      /* Borrador: se suscribe sin salir de la página, con el token que pide Tiendanube (BS.subscribe); el Lead sale solo si el alta salió bien */
      f.addEventListener('submit',function(ev){
        if(!(window.BS&&BS.subscribe)) { try{sessionStorage.setItem('bsgNews','1');}catch(e){} return; }
        ev.preventDefault();
        var inp=f.querySelector('input[type=email]'), b=f.querySelector('[type=submit]'), hp=f.querySelector('[name="winnie-pooh"]');
        if(hp&&hp.value) return;
        if(b){b.value='Enviando…';b.disabled=true;}
        BS.subscribe(inp?inp.value:'', 'pie chequeo-ciclo').then(function(res){
          if(res&&res.ok){ f.outerHTML='<p class="bsg-ok" style="font-size:18px;font-weight:700;margin:0">¡Listo! Ya estás en la lista. El próximo mail te llega esta semana.</p>'; }
          else { if(b){b.value='Quiero seguir';b.disabled=false;} if(inp){inp.style.outline='3px solid #A86344';inp.focus();} }
        });
      });
      if(/news=ok/.test(location.search)) f.outerHTML='<p class="bsg-ok" style="font-size:18px;font-weight:700;margin:0">¡Listo! Ya estás en la lista. El próximo mail te llega esta semana.</p>';
    }
    if(location.hash){ var t=document.getElementById(location.hash.slice(1)); if(t) setTimeout(function(){t.scrollIntoView();},50); }
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',run); else run();
})();

/* BORRADOR 13/1 (22/12/2026): NO publicar. Fechas de 21 noches corridas al 13/1 y sin perfilado:
   sin pregunta de interés, sin registro de clics, sin mandar respuestas y sin mail en la dirección (?c=<código>). Ver comentarios 'BORRADOR 13/1'. */
/* BríoSoma · Programas de 21 días (ene a mar 2027). Versión web nueva (tema Ipanema).
   Solo actúa en /programa-<slug>/ y /programa-<slug>-cierre/ (noches, mananas, ritmo).
   Viene de briosoma-programas.js (7/12/2026). En la web nueva va dentro del paquete bs-page.js / bs-blog.js:
   la página oculta cae en el marco genérico (encabezado y pie nuevos) y este script dibuja el programa.
   ENDPOINT: aplicación web "Programas 21 días 2027" (Apps Script de la cuenta de BríoSoma).

   MODO PRUEBA: agregá ?bsp_prueba=1 a la URL (vale solo con el parámetro en el link; no se guarda). No manda nada al servidor,
   dibuja el programa aunque la página siga oculta y muestra un aviso arriba. ?bsp_ahora=2027-01-28T10:00
   simula otra fecha y hora (solo en modo prueba). Sin el parámetro, todo funciona normal. */
(function () {
  /* ===== FECHAS: cambiar solo acá (hora Argentina). Tienen que coincidir con PROGRAMAS en Code-programas.gs,
     porque el servidor es el que valida la inscripción y el cierre. ===== */
  var FECHAS = {
    noches: {
      cierreAbre: '2027-02-03T10:00:00-03:00',   /* abre el chequeo final (y cuenta para el premio) */
      cierreHasta: '2027-03-07T23:59:59-03:00',  /* cierra el chequeo final */
      siguiente: '2027-02-10'                    /* arranca el programa que sigue (21 mañanas) */
    }
  };
  var ENDPOINT = 'https://script.google.com/macros/s/AKfycbw7tFxyEnuH75ROahfP1KPt0Jeq2XixcNJKTdfrnXZiIZGM-tGFzYPjnGu1oa7i29ecuQ/exec';

  /* El estilo que oculta los links del menú y del pie ahora está en app.js (todas las páginas). */

  var mb = location.pathname.match(/^\/bases-21-(noches|mananas|ritmo)\/?$/);
  var m = location.pathname.match(/^\/programa-(noches|mananas|ritmo)(-cierre)?\/?$/);
  if (!m && !mb) return;

  /* Modo prueba (ver arriba) */
  var QS = new URLSearchParams(location.search);
  /* Depende solo del link: no se guarda en el navegador. Los links entre el programa, el chequeo final y las
     bases llevan el parámetro mientras dure la prueba. (Se borra lo que guardaba la versión anterior.) */
  var PRUEBA = QS.get('bsp_prueba') === '1';
  var AHORA_PRUEBA = PRUEBA ? (QS.get('bsp_ahora') || '') : '';
  try { sessionStorage.removeItem('bsp_prueba'); sessionStorage.removeItem('bsp_ahora'); } catch (e) {}
  function ahoraReal() {
    if (PRUEBA) { try { var a = AHORA_PRUEBA; if (a) { var d = new Date(/[zZ]|[+-]\d\d:?\d\d$/.test(a) ? a : a + '-03:00'); if (!isNaN(d)) return d; } } catch (e) {} }
    return new Date();
  }

  /* El código (?c=) o un mail viejo (?e=) que trae el botón de ManyChat se sacan de la URL lo antes posible. */
  /* La limpieza del código del link la hace tomarCodigoDelLink (archivo de Instagram), más abajo. */

  /* Bases: la página real (oculta hasta el lanzamiento) tiene el texto. Solo en modo prueba, si la página
     todavía no existe (404), se muestra esta copia para revisar el diseño. */
  if (mb) {
    if (!PRUEBA) return;
    var BASES = {noches: "<h2>Bases y condiciones · 21 noches de verano</h2>\n<ol>\n<li><strong>Organizador.</strong> Briosoma S.R.L., con domicilio en Nicaragua 4817, Ciudad Autónoma de Buenos Aires. Contacto: info@briosoma.com.ar.</li>\n<li><strong>Vigencia.</strong> El programa se puede pedir desde el 13 de enero de 2027 a las 9:00 hasta el 7 de febrero de 2027 a las 23:59, hora de Argentina.</li>\n<li><strong>Participación.</strong> Es gratuita y sin obligación de compra. Pueden participar personas mayores de 18 años con domicilio en la República Argentina.</li>\n<li><strong>Cómo participar.</strong> Hay que pedir el programa por mensaje en Instagram o en Facebook, dejar un mail válido y aceptar estas bases y la suscripción a los mails de BríoSoma (newsletter), de la que se puede dar de baja en cualquier momento. Sin esa aceptación no hay inscripción. Cada inscripción recibe un link personal al programa, que llega por mensaje y en los mails del programa.</li>\n<li><strong>Premio.</strong> Un frasco de NOCTIS para cada una de las tres primeras personas que completen el chequeo final desde el 3 de febrero de 2027 a las 10:00, entre quienes siguen suscriptas a nuestros mails, según el registro horario del servidor. Para competir hay que haber pedido el programa antes de esa hora aceptando los mails de BríoSoma, completar el chequeo final desde el link personal y seguir suscripto a los mails de BríoSoma en el momento de completarlo. Si una de las tres primeras personas no cumple alguna de estas condiciones, el premio pasa a la siguiente del registro que sí las cumpla. El chequeo final hecho sin el link personal muestra el resultado, pero no queda registrado ni participa. No hay sorteo. Un premio por persona y por mail.</li>\n<li><strong>Ganadores.</strong> Se notifican por mail hasta el 8 de febrero de 2027 y tienen 7 días para responder con sus datos de envío. El envío no tiene cargo. Si un ganador no responde en ese plazo, el premio pasa a la siguiente persona del registro que cumpla las condiciones del punto 5.</li>\n<li><strong>Datos personales.</strong> Para participar se registran el mail, el programa elegido, el origen de la inscripción (la red o la publicación desde la que se llegó), un código al azar que identifica la inscripción, la fecha y hora de la inscripción y, si se completa el chequeo final, la fecha y hora en que se completó y si en ese momento la persona seguía suscripta a los mails de BríoSoma. Las respuestas del chequeo final no se guardan: el resultado se calcula y se muestra solo en la pantalla de quien lo completa. Los datos se usan para enviar el programa y sus recordatorios, el newsletter de BríoSoma, que incluye un beneficio de primera compra, y para definir y contactar a los ganadores; a ellos se les piden además los datos de envío del premio. No se usan para armar perfiles ni para publicidad personalizada, y no se ceden a terceros, salvo a los proveedores que prestan el servicio (envío de mails, mensajería de Instagram y Facebook, alojamiento de la planilla de registro y medición de la web). Las herramientas de medición de la web (Meta y Google) pueden recibir la dirección de la página, que a veces incluye el código de inscripción. Plazos. El cierre del programa es el último día para hacer el chequeo final: el 7 de marzo de 2027 para 21 noches de verano. A los 90 días del cierre se borran la planilla de registro (mail, programa, origen, código y horas de inscripción y del chequeo), el mail, el código y la etiqueta del programa guardados en el contacto de la herramienta de mensajería, y el código del programa guardado en la herramienta de mails; el contacto en sí se conserva, porque puede haber escrito por otros temas, y los mensajes de la conversación quedan en Instagram o Facebook según sus propias reglas. El mail del newsletter, junto con el último programa elegido, se guarda mientras la persona siga suscripta; se puede dar de baja en cualquier momento desde el enlace de cada mail y, si pide que se borre, se elimina. Los datos de envío de los ganadores se guardan hasta 90 días después de la entrega del premio. Se puede pedir el acceso, la rectificación o la supresión de los datos escribiendo a info@briosoma.com.ar, según la Ley 25.326 de Protección de Datos Personales. La Agencia de Acceso a la Información Pública, órgano de control de esa ley, atiende las denuncias y reclamos por su incumplimiento.</li>\n<li><strong>Salud.</strong> El programa propone hábitos generales de descanso, es orientativo y no reemplaza la consulta con un profesional de la salud. Los suplementos dietarios no sustituyen una alimentación variada y equilibrada.</li>\n<li><strong>Aceptación.</strong> Participar implica aceptar estas bases. El organizador puede modificarlas por causas justificadas, informándolo en esta misma página.</li>\n</ol>"};
    var dibujarBases = function () {
      var slot = document.getElementById('bs-native-slot');
      if (!slot || slot.querySelector('ol') || !BASES[mb[1]]) return;
      slot.innerHTML = '<p style="background:#A86344;color:#fff;border-radius:10px;padding:8px 12px;font-size:14px">Modo prueba: copia de las bases para revisar. La página real se publica el día del lanzamiento.</p>' + BASES[mb[1]];
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', dibujarBases); else dibujarBases();
    return;
  }
  var KEY = m[1];
  var ES_CIERRE = !!m[2];

  /* BORRADOR 13/1 (22/12): el link personal trae el código como ?c=<código> o #c=<código>, en la página del
     programa o directo en la del chequeo final (otro celular, recordatorio). Se guarda en este navegador y se borra
     de la dirección apenas corre este archivo, conservando los utm. Un ?e= o ?i= viejo también se borra.
     OJO: este archivo carga después del píxel de Meta y de Analytics, así que por sí solo NO garantiza que no vean
     el código. Para eso está BORRADOR-13-1_fragmento-head.html, que va primero en el <head> del tema y hace lo mismo
     antes que cualquier medición. Si el fragmento ya lo hizo, acá no queda nada que borrar. */
  (function tomarCodigoDelLink() {
    var CLAVE_LS = 'bsp_' + KEY + '_codigo';
    var q = new URLSearchParams(location.search);
    var h = new URLSearchParams(location.hash.replace(/^#/, ''));
    var cod = (h.get('c') || q.get('c') || '').trim().toLowerCase();
    if (/^[a-f0-9]{40}$/.test(cod)) { try { localStorage.setItem(CLAVE_LS, cod); } catch (e) {} }
    var sucio = q.has('c') || q.has('e') || q.has('i') || h.has('c');
    if (sucio && history.replaceState) {
      q.delete('c'); q.delete('e'); q.delete('i');
      var resto = q.toString();
      history.replaceState(null, '', location.pathname + (resto ? '?' + resto : ''));
    }
  })();

  var URL_FOCUS = '/productos/briosoma-focus-suplemento-concentracion/';
  var URL_NOCTIS = '/productos/briosoma-noctis/';
  var URL_PROTOCOLO = '/productos/protocolo-circadiano/';
  var URL_BLOG = '/blog/';
  var PROD = {
    focus: {nombre: 'FOCUS · para el día', url: URL_FOCUS, clase: '',
      img: 'https://acdn-us.mitiendanube.com/stores/006/489/242/products/1000267970-59f13e1c596650470517614329014064-640-0.webp',
      desc: 'Centella asiática, Ginseng, Ginkgo biloba y Melena de León, con vitaminas B6 y B12. Aporta sustratos y cofactores para las vías vinculadas a la función cognitiva.',
      tag: '1 porción (2 cápsulas) en la primera mitad del día · Sin cafeína', btn: 'Conocer FOCUS'},
    noctis: {nombre: 'NOCTIS · para la noche', url: URL_NOCTIS, clase: ' noc',
      img: 'https://acdn-us.mitiendanube.com/stores/006/489/242/products/3d-2500-de-altura-53c2c55b0a31dc960417771473940833-480-0.webp',
      desc: 'Magnesio, L-triptófano, L-teanina, melisa, zinc y B6: nutrientes que el organismo utiliza para restaurar su propio ciclo de descanso.',
      tag: '1 porción (2 cápsulas) 45 a 60 minutos antes de dormir · Sin melatonina', btn: 'Conocer NOCTIS'},
    protocolo: {nombre: 'Protocolo Circadiano', url: URL_PROTOCOLO, clase: ' pro',
      img: 'https://acdn-us.mitiendanube.com/stores/006/489/242/products/coloca_el_titulo___protocolo_circadiano_202605032105-jpeg_2k_202608071759-c141697cfee3a806c617861364897252-640-0.webp',
      desc: 'FOCUS a la mañana y NOCTIS a la noche, pensados para los dos momentos del mismo ciclo. La forma más conveniente de llevarte los dos.',
      tag: 'FOCUS + NOCTIS · Envío a todo el país', btn: 'Ver el Protocolo'}
  };

  /* ---------- Programas ----------
     Las fechas tienen que coincidir con PROGRAMAS en Code-programas.gs: el servidor es el que manda. */
  /* Condición del premio (Diego, 22/12): va igual en los tres programas, en todo lugar donde se nombre el premio. */
  var COND_PREMIO = 'entre quienes siguen suscriptos a nuestros mails';
  var P = {
    noches: {
      nombre: '21 noches de verano',
      eyebrow: 'Programa gratis · 21 días',
      bajada: 'En vacaciones, sin alarma, el reloj interno se corre un poco cada día. Este programa lo vuelve a poner en hora con un hábito por día. Si un día se te pasa, retomá al siguiente: no se pierde nada.',
      premio: 'Los tres primeros en completar el chequeo final, ' + COND_PREMIO + ', se llevan un NOCTIS.',
      pdf: 'https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@b76def850a536e15356ae69fa14c66043a6e6951/a/21-noches-de-verano.pdf', blog: 'https://www.briosoma.com.ar/blog/posts/cronotipo-vacaciones-reloj-interno-41bc11dca7d9', blogTxt: 'Leé el artículo sobre cronotipo y vacaciones',
      prodTxt: 'Para tus noches de todos los días',
      prodKey: 'noctis',
      siguiente: 'El {siguiente} arranca 21 mañanas, para empezar el día sin depender del café.',
      semanas: [
        {titulo: 'Semana 1 · Luz y horario', sub: 'Poner el reloj en hora', h: [
          ['Elegí tu hora de despertar y respetala, con una hora de margen.', 'Es el ancla del reloj interno.'],
          ['Diez minutos de luz al aire libre antes del mediodía.', 'La luz de la mañana pone en hora el reloj central.'],
          ['Si dormís siesta, que sea de 20 a 30 minutos y antes de las 16.', 'Una siesta larga y tardía le resta sueño a la noche.'],
          ['Cená dos a tres horas antes de acostarte.', 'La digestión pesada sube la temperatura del cuerpo.'],
          ['Último café antes de las 14.', 'La cafeína sigue activa varias horas después.'],
          ['Desde una hora antes de dormir, luces cálidas y bajas.', 'La luz fuerte de noche retrasa la melatonina.'],
          ['Anotá a qué hora te despertaste cada día de la semana.', 'Ver el patrón ayuda a sostenerlo.']]},
        {titulo: 'Semana 2 · Temperatura y ambiente', sub: 'Preparar el cuerpo y el dormitorio', h: [
          ['Ducha tibia entre 60 y 90 minutos antes de acostarte.', 'Lleva la sangre a la piel y ayuda a bajar la temperatura central.'],
          ['Persiana baja al sol durante el día y ventilá al atardecer.', 'El dormitorio llega más fresco a la noche.'],
          ['Ventilador encendido un rato antes de acostarte.', 'Dormirse es más fácil cuando el cuarto ya está fresco.'],
          ['Sábanas de telas frescas, como algodón y lino.', 'Telas que dejan pasar el calor.'],
          ['Oscuridad total: cortinas y luces de los aparatos tapadas.', 'Hasta una luz chica llega a los ojos cerrados.'],
          ['Agua repartida durante el día, y poca en la última hora.', 'Menos despertares para ir al baño.'],
          ['Repasá qué cambió en tu dormitorio esta semana.', 'Lo que funcionó se queda.']]},
        {titulo: 'Semana 3 · Cabeza y pantallas', sub: 'Apagar la noche', h: [
          ['Celular cargando fuera del dormitorio.', 'Lo que no está a mano no se mira.'],
          ['Libro de papel en la última media hora.', 'Ocupa la cabeza sin luz de pantalla.'],
          ['Anotá en un papel lo pendiente de mañana.', 'Lo escrito deja de dar vueltas.'],
          ['Última copa al menos tres horas antes de dormir.', 'La segunda mitad de la noche no se fragmenta.'],
          ['Cinco minutos de respiración lenta, con la exhalación más larga que la inhalación.', 'Ayuda a bajar el ritmo antes de dormir.'],
          ['Si no te dormís en unos 20 minutos, levantate y hacé algo tranquilo con luz baja.', 'La cama queda asociada a dormir.'],
          ['Hacé el chequeo final.', 'Para ver qué hábitos te quedaron.']]}
      ],
      preguntas: [
        ['¿Cuántos de los 21 días hiciste el hábito del día?', ['Menos de 8', 'Entre 8 y 14', '15 o más']],
        ['¿Te estás despertando a una hora pareja?', ['Casi nunca', 'A veces', 'Casi siempre']],
        ['¿Cuánto tardás en dormirte, en general?', ['Más de 30 minutos', 'Entre 15 y 30', 'Menos de 15']],
        ['¿Cómo te despertás la mayoría de los días?', ['Cansado', 'Regular', 'Descansado']]
      ],
      /* Hábitos (índice 1 a 21) que se recomiendan cuando la pregunta 2, 3 y 4 da 0 o 1 punto */
      recoPorPregunta: {1: [1, 2], 2: [8, 15, 19], 3: [12, 17, 3]},
      res: [
        ['Tus noches piden más constancia', 'No hace falta hacer todo. Volvé a la semana 1 y sostené la hora de despertar: el resto se ordena desde ahí.'],
        ['Vas bien, con ajustes', 'Ya tenés una base. Elegí uno de los hábitos de abajo y dale una semana más.'],
        ['Tus noches tienen con qué sostenerse', 'Los hábitos que armaste son los que te van a acompañar cuando vuelva la rutina. Cuidalos en marzo.']]
    }
    /* mananas: {...} y ritmo: {...} (premio con COND_PREMIO, igual que noches) se completan en febrero y marzo con la misma estructura */
  };

  var c = P[KEY];
  if (!c || !FECHAS[KEY]) return;
  /* Textos de fecha armados desde FECHAS, para que nunca queden distintos */
  var DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  var MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  function partesAR(iso) { /* fecha y hora en Argentina (UTC-3, sin horario de verano) */
    var d = new Date(new Date(iso.length === 10 ? iso + 'T12:00:00-03:00' : iso).getTime() - 3 * 3600e3);
    return {dia: DIAS[d.getUTCDay()], n: d.getUTCDate(), mes: MESES[d.getUTCMonth()],
      hora: ('0' + d.getUTCHours()).slice(-2) + ':' + ('0' + d.getUTCMinutes()).slice(-2)};
  }
  var F = FECHAS[KEY], pa = partesAR(F.cierreAbre), ps = F.siguiente ? partesAR(F.siguiente) : null;
  c.cierreAbre = F.cierreAbre;
  c.cierreHasta = F.cierreHasta;
  c.cierreAbreTxt = 'el ' + pa.dia + ' ' + pa.n + ' de ' + pa.mes + ' a las ' + pa.hora;
  c.siguiente = ps ? c.siguiente.replace('{siguiente}', ps.dia + ' ' + ps.n + ' de ' + ps.mes) : '';
  var URL_BASES = '/bases-21-' + KEY + '/';
  var URL_PROG = '/programa-' + KEY + '/';
  var URL_CIERRE = '/programa-' + KEY + '-cierre/';
  if (PRUEBA) { /* modo prueba: los links de ida y vuelta lo conservan, con la fecha simulada si la hay */
    var SUF = '?bsp_prueba=1' + (AHORA_PRUEBA ? '&bsp_ahora=' + encodeURIComponent(AHORA_PRUEBA) : '');
    URL_BASES += SUF; URL_PROG += SUF; URL_CIERRE += SUF;
  }
  var LS = 'bsp_' + KEY + '_';

  var CSS = '.bsp{--bosque:#17382C;--salvia:#59725C;--salvia-cl:#8DA688;--terra:#A86344;--crema:#F8F7DE;--texto:#36454F;--indigo:#5E5A8B;--noche:#37644D;color:var(--texto);font-size:17px;line-height:1.6;max-width:680px;margin:0 auto;padding:0 0 40px}' +
    '.bsp *{box-sizing:border-box}' +
    '.bsp h1,.bsp h2,.bsp h3{font-family:Lora,Georgia,serif;color:var(--bosque);line-height:1.25;margin:0 0 .5em}' +
    '.bsp h1{font-size:30px}.bsp h2{font-size:24px}.bsp h3{font-size:21px}.bsp p{margin:0 0 1em}.bsp a{color:var(--salvia)}' +
    '.bsp-hero{background:linear-gradient(160deg,var(--indigo),var(--noche));color:var(--crema);text-align:center;padding:40px 22px 30px;border-radius:0 0 22px 22px}' +
    '.bsp-hero h1{color:var(--crema)}.bsp-hero a{color:var(--crema)}' +
    '.bsp-eyebrow{display:block;font-size:12px;letter-spacing:.14em;text-transform:uppercase;font-weight:700;color:#E9B79F;margin:0 0 .6em}' +
    '.bsp-lead{font-size:18px;max-width:540px;margin:0 auto 1.2em}' +
    '.bsp-barra{background:rgba(248,247,222,.25);border-radius:99px;height:12px;max-width:420px;margin:6px auto 6px;overflow:hidden}' +
    '.bsp-barra span{display:block;height:100%;background:var(--crema);border-radius:99px;transition:width .3s}' +
    '.bsp-cuenta{font-size:14px;opacity:.9}' +
    '.bsp-aviso{background:var(--terra);color:#fff;border-radius:12px;padding:12px 16px;margin:18px auto 0;max-width:540px;font-size:15.5px}' +
    '.bsp-aviso a{color:#fff;font-weight:700}' +
    '.bsp-sem{margin:28px 16px 0}' +
    '.bsp-sem-sub{font-size:14px;color:var(--terra);text-transform:uppercase;letter-spacing:.1em;font-weight:700;margin:-6px 0 12px}' +
    '.bsp-dia{display:flex;gap:12px;align-items:flex-start;background:#fff;border:2px solid #E4E6DA;border-radius:14px;padding:12px 14px;margin:0 0 10px;cursor:pointer}' +
    '.bsp-dia.ok{border-color:var(--salvia-cl);background:#F6F8EF}' +
    '.bsp-dia input,.bsp-acepta input,.bsp-op input{position:absolute;opacity:0;width:1px;height:1px}' +
    '.bsp-box{flex:0 0 26px;height:26px;border:2px solid var(--salvia-cl);border-radius:8px;margin-top:2px;position:relative;background:#fff}' +
    '.bsp input:checked+.bsp-box{background:var(--salvia);border-color:var(--salvia)}' +
    '.bsp input:checked+.bsp-box::after{content:"";position:absolute;left:8px;top:3px;width:6px;height:12px;border:solid #fff;border-width:0 3px 3px 0;transform:rotate(45deg)}' +
    '.bsp input:focus-visible+.bsp-box{outline:3px solid var(--terra);outline-offset:2px}' +
    '.bsp-dia-n{font-size:12px;font-weight:700;color:var(--terra);letter-spacing:.08em;text-transform:uppercase;display:block}' +
    '.bsp-dia-h{display:block;font-weight:600}' +
    '.bsp-dia-p{display:block;font-size:14.5px;opacity:.85}' +
    '.bsp-extra{margin:26px 16px 0;padding:18px;background:var(--crema);border-radius:14px;font-size:15.5px}' +
    '.bsp-card{background:#fff;border:2px solid var(--salvia-cl);border-radius:16px;padding:20px;text-align:left;max-width:560px;margin:0 auto;box-shadow:0 6px 24px rgba(23,56,44,.10);color:var(--texto)}' +
    '.bsp-card a{color:var(--salvia)}' +
    '.bsp-preg{margin:0 0 16px}.bsp-preg p{font-weight:700;margin:0 0 8px}' +
    '.bsp-op{display:flex;gap:10px;align-items:center;padding:6px 0;cursor:pointer;font-size:16px}' +
    '.bsp-op .bsp-box{border-radius:50%}' +
    '.bsp-op input:checked+.bsp-box::after{left:6px;top:6px;width:10px;height:10px;border:0;border-radius:50%;background:#fff;transform:none}' +
    '.bsp-email{width:100%;padding:13px 15px;border-radius:10px;border:2px solid var(--salvia-cl);font-size:17px;margin:6px 0 10px;color:var(--texto)}' +
    '.bsp-acepta{display:flex;gap:10px;align-items:flex-start;font-size:14px;cursor:pointer;margin:0 0 14px}' +
    '.bsp-btn{display:block;width:100%;text-align:center;background:var(--bosque);color:#fff!important;font-weight:700;border-radius:10px;padding:14px;border:0;font-size:17px;cursor:pointer;text-decoration:none}' +
    '.bsp-btn[disabled]{opacity:.6;cursor:default}' +
    '.bsp-btn-sm{display:inline-block;width:auto;background:#8FA856;padding:10px 16px;font-size:15px}' +
    '.bsp-err{color:#B3261E;font-size:14.5px;margin:8px 0 0;min-height:1em}' +
    '.bsp-reconoce{font-size:14.5px;margin:12px 0 4px}' +
    '.bsp-hp{display:none!important}' +
    '.bsp-r{background:var(--crema);border-radius:14px;padding:18px;margin-top:4px}' +
    '.bsp-tag{display:block;font-size:12px;letter-spacing:.12em;text-transform:uppercase;font-weight:700;color:var(--terra);margin-bottom:6px}' +
    '.bsp-tips{list-style:none;padding:0;margin:0 0 14px}' +
    '.bsp-tips li{padding:6px 0 6px 26px;position:relative}' +
    '.bsp-tips li::before{content:"";position:absolute;left:4px;top:14px;width:11px;height:11px;border-radius:50%;background:var(--salvia-cl)}' +
    '.bsp-cont{background:var(--bosque);color:#fff;border-radius:12px;padding:14px 16px;margin-top:14px;font-size:15.5px}' +
    '.bsp-reco{margin:26px 16px 0;padding:18px;border:1px solid #E4E6DA;border-radius:14px;background:#fff;font-size:15px}' +
    '.bsp-card-prod{display:flex;gap:14px;align-items:center;background:#fff;border:2px solid var(--indigo);border-radius:16px;padding:14px;text-decoration:none!important;color:var(--texto)!important;box-shadow:0 2px 10px rgba(23,56,44,.08)}' +
    '.bsp-card-prod.noc{border-color:#8FB59D}.bsp-card-prod.pro{border-color:var(--terra)}' +
    '.bsp-card-prod img{width:96px;height:96px;flex:0 0 96px;object-fit:contain;border-radius:10px;background:var(--crema)}' +
    '.bsp-cp-txt{display:flex;flex-direction:column;gap:4px;min-width:0}' +
    '.bsp-cp-txt strong{font-family:Lora,Georgia,serif;font-size:18px;color:var(--indigo)}' +
    '.bsp-card-prod.noc .bsp-cp-txt strong{color:var(--noche)}.bsp-card-prod.pro .bsp-cp-txt strong{color:var(--bosque)}' +
    '.bsp-cp-desc{font-size:14.5px;line-height:1.45}.bsp-cp-tag{font-size:12px;color:#6B7280}' +
    '.bsp-cp-txt .bsp-btn-sm{align-self:flex-start;margin-top:4px}' +
    '.bsp-espera{text-align:center;font-size:18px}' +
    '.bsp-legal{font-size:13px;opacity:.8;text-align:center;padding:18px 20px 0}' +
    '.bsp-titulo-tema{display:none!important}' +
    '@media (max-width:420px){.bsp-card-prod{align-items:flex-start;gap:12px;padding:12px}.bsp-card-prod img{width:72px;height:72px;flex-basis:72px}}' +
    '@media (min-width:640px){.bsp h1{font-size:36px}}' +
    '#bs-native-slot .bsp h1,#bs-native-slot .bsp h2,#bs-native-slot .bsp h3{color:#17382C!important;margin:0 0 .5em!important;line-height:1.25!important}' +
    '#bs-native-slot .bsp h1{font-size:30px!important}#bs-native-slot .bsp h2{font-size:24px!important}#bs-native-slot .bsp h3{font-size:21px!important}' +
    '#bs-native-slot .bsp .bsp-hero h1{color:#F8F7DE!important}' +
    '#bs-native-slot .bsp a{color:#59725C}#bs-native-slot .bsp .bsp-hero a{color:#F8F7DE}#bs-native-slot .bsp .bsp-aviso a{color:#fff}' +
    '#bs-native-slot .bsp a.bsp-card-prod,#bs-native-slot .bsp a.bsp-btn{text-decoration:none}' +
    '#bs-native-slot .bsp p,#bs-native-slot .bsp li{font-size:inherit}' +
    '#bs-native-slot .bsp .bsp-legal{font-size:13px}' +
    '#bs-native-slot .bsp-card-prod img{border-radius:10px}' +
    '#bs-native-slot{padding-top:0!important}' +
    '.bsp-r,.bsp-hero .bsp-reco{color:#36454F;text-align:left}.bsp-r h3{color:#17382C}' +
    '.bsp-prueba{background:#A86344;color:#fff;border-radius:10px;padding:8px 12px;font-size:14px;margin:0 0 10px}' +
    '@media (min-width:640px){#bs-native-slot .bsp h1{font-size:36px!important}}';

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (ch) {
      return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[ch];
    });
  }
  function lsGet(k) { try { return localStorage.getItem(LS + k) || ''; } catch (e) { return ''; } }
  function lsSet(k, v) { try { localStorage.setItem(LS + k, v); } catch (e) {} }
  var CODIGO_OK = /^[a-f0-9]{40}$/;

  function enviar(datos) {
    if (PRUEBA) {
      if (window.console) console.info('[BríoSoma programas] modo prueba, no se envía:', datos);
      return Promise.resolve({ok: true, prueba: true});
    }
    if (!ENDPOINT || ENDPOINT.indexOf('__') === 0) return Promise.resolve({ok: false, error: 'sin_endpoint'});
    return fetch(ENDPOINT, {method: 'POST', headers: {'Content-Type': 'text/plain;charset=utf-8'}, body: JSON.stringify(datos)})
      .then(function (r) { return r.json(); })
      .catch(function () { return {ok: false, error: 'red'}; });
  }

  function htmlProd(key) {
    var p = PROD[key];
    return '<a class="bsp-card-prod' + p.clase + '" data-prod="' + key + '" href="' + esc(p.url) + '">' +
      '<img src="' + esc(p.img) + '" alt="' + esc(p.nombre) + '">' +
      '<span class="bsp-cp-txt"><strong>' + esc(p.nombre) + '</strong>' +
      '<span class="bsp-cp-desc">' + esc(p.desc) + '</span>' +
      '<span class="bsp-cp-tag">' + esc(p.tag) + '</span>' +
      '<span class="bsp-btn bsp-btn-sm">' + esc(p.btn) + ' →</span></span></a>';
  }
  /* BORRADOR 13/1: sin registro de clics en la tarjeta de producto (no hay puntaje de potencial cliente). */

  var LEGAL = '<p class="bsp-legal">Este programa propone hábitos generales de descanso, es orientativo y no reemplaza la consulta con un profesional de la salud. Si dormís mal de forma sostenida, consultá. Los suplementos dietarios no sustituyen una alimentación variada y equilibrada. <a href="' + URL_BASES + '">Bases y condiciones</a>.</p>';

  /* ---------- Página del programa ---------- */
  function paginaPrograma(raiz) {
    /* BORRADOR 13/1: la inscripción la hace ManyChat directo con el Apps Script (pedido externo con clave).
       El botón del DM trae solo ?c=<código al azar>, sin mail. La página guarda el código en este navegador
       para reconocer a la persona en el chequeo final, y limpia la dirección. Un ?e= o ?i= viejo se ignora. */
    /* BORRADOR 13/1 (22/12): el código del link se toma y se borra de la dirección al principio del archivo
       (tomarCodigoDelLink), en esta página y en la del chequeo final. */

    var ahora = ahoraReal();
    var abierto = ahora >= new Date(c.cierreAbre) && ahora <= new Date(c.cierreHasta);
    var aviso = abierto
      ? '<div class="bsp-aviso">El chequeo final ya está abierto. <a href="' + URL_CIERRE + '">Hacelo acá →</a></div>'
      : '<div class="bsp-aviso">' + esc(c.premio) + ' Abre ' + esc(c.cierreAbreTxt) + '.</div>';

    var n = 0;
    var sems = c.semanas.map(function (s) {
      var dias = s.h.map(function (h) {
        n++;
        var hecho = lsGet('d' + n) === '1';
        var hab = n === 21
          ? '<a href="' + URL_CIERRE + '">' + esc(h[0]) + '</a>'
          : esc(h[0]);
        return '<label class="bsp-dia' + (hecho ? ' ok' : '') + '"><input type="checkbox" data-d="' + n + '"' + (hecho ? ' checked' : '') + '>' +
          '<span class="bsp-box"></span><span><span class="bsp-dia-n">Día ' + n + '</span>' +
          '<span class="bsp-dia-h">' + hab + '</span><span class="bsp-dia-p">' + esc(h[1]) + '</span></span></label>';
      }).join('');
      return '<div class="bsp-sem"><h2>' + esc(s.titulo) + '</h2><p class="bsp-sem-sub">' + esc(s.sub) + '</p>' + dias + '</div>';
    }).join('');

    var extras = [];
    if (c.pdf) extras.push('<a href="' + esc(c.pdf) + '" target="_blank" rel="noopener">Descargá el PDF para la heladera →</a>');
    extras.push('<a href="' + esc(c.blog || URL_BLOG) + '">' + esc(c.blogTxt) + ' →</a>');

    raiz.innerHTML = '<div class="bsp-hero"><span class="bsp-eyebrow">' + esc(c.eyebrow) + '</span>' +
      '<h1>' + esc(c.nombre) + '</h1><p class="bsp-lead">' + esc(c.bajada) + '</p>' +
      '<div class="bsp-barra"><span style="width:0"></span></div><div class="bsp-cuenta"></div>' + aviso + '</div>' +
      sems +
      '<div class="bsp-extra">' + extras.join('<br>') + '</div>' +
      '<div class="bsp-reco"><span class="bsp-tag">' + esc(c.prodTxt) + '</span>' + htmlProd(c.prodKey) + '</div>' + LEGAL;

    function contar() {
      var cajas = raiz.querySelectorAll('.bsp-dia input');
      var k = 0;
      for (var i = 0; i < cajas.length; i++) if (cajas[i].checked) k++;
      raiz.querySelector('.bsp-barra span').style.width = Math.round(k / 21 * 100) + '%';
      raiz.querySelector('.bsp-cuenta').textContent = k + ' de 21 días';
    }
    var cajas = raiz.querySelectorAll('.bsp-dia input');
    for (var i = 0; i < cajas.length; i++) {
      cajas[i].addEventListener('change', function () {
        lsSet('d' + this.getAttribute('data-d'), this.checked ? '1' : '');
        this.parentNode.className = 'bsp-dia' + (this.checked ? ' ok' : '');
        contar();
      });
    }
    contar();
  }

  /* ---------- Chequeo final ---------- */
  var MSG = {
    bases: 'Para participar tenés que aceptar las bases.',
    respuestas: 'Falta responder alguna pregunta.',
    no_abierto: 'El chequeo final todavía no se abrió.',
    cerrado: 'El chequeo final ya cerró.'
  };

  function htmlForm() {
    var pregs = c.preguntas.map(function (p, i) {
      return '<div class="bsp-preg"><p>' + (i + 1) + '. ' + esc(p[0]) + '</p>' + p[1].map(function (op, j) {
        return '<label class="bsp-op"><input type="radio" name="bsp-p' + i + '" value="' + j + '"><span class="bsp-box"></span><span>' + esc(op) + '</span></label>';
      }).join('') + '</div>';
    }).join('');
    /* BORRADOR 13/1: sin la pregunta 5 de interés (día, noche, ambos). */
    /* BORRADOR 13/1 (22/12): solo compite quien entra con el link de su programa (código). Sin código se puede
       hacer el chequeo y ver el resultado, pero no se manda nada al servidor. No hay campo de mail. */
    var conCodigo = CODIGO_OK.test(lsGet('codigo'));
    return '<div class="bsp-card" id="bsp-form">' + pregs +
      (conCodigo
        ? '<p class="bsp-reconoce">Entraste con el link de tu programa: tu chequeo participa por el premio.</p>' +
          '<div class="bsp-hp"><label>No completar este campo<input type="text" class="bsp-hpi" tabindex="-1" autocomplete="off"></label></div>' +
          '<label class="bsp-acepta"><input type="checkbox" class="bsp-ok"><span class="bsp-box"></span><span>Acepto las <a href="' + URL_BASES + '" target="_blank" rel="noopener">bases y condiciones</a> de ' + esc(c.nombre) + '. El premio es para los tres primeros, ' + COND_PREMIO + '.</span></label>'
        : '<p class="bsp-reconoce">Para participar por el premio, entrá con el link que te mandamos por mensaje de Instagram o por mail. Sin ese link podés hacer el chequeo y ver tu resultado, pero no queda registrado.</p>') +
      '<button type="button" class="bsp-btn bsp-enviar">Ver mi resultado</button>' +
      '<p class="bsp-err" role="alert"></p></div>';
  }

  function htmlResultado(resp, puntos) {
    var total = puntos[0] + puntos[1] + puntos[2] + puntos[3];
    var r = c.res[total <= 3 ? 0 : (total <= 6 ? 1 : 2)];
    var idx = [];
    [1, 2, 3].forEach(function (pi) {
      if (puntos[pi] <= 1) c.recoPorPregunta[pi].forEach(function (d) { if (idx.indexOf(d) < 0) idx.push(d); });
    });
    if (!idx.length) idx = [1, 15, 8];
    var todos = [];
    c.semanas.forEach(function (s) { s.h.forEach(function (h) { todos.push(h[0]); }); });
    var tips = idx.slice(0, 3).map(function (d) { return '<li>' + esc(todos[d - 1]) + '</li>'; }).join('');
    var cont = resp && resp.sinCodigo
      ? '<strong>Este chequeo no quedó registrado</strong> porque no entraste con el link de tu programa. Para participar por el premio, abrí el link que te mandamos por mensaje de Instagram o por mail y completalo de nuevo. ' + esc(c.siguiente)
      : resp && resp.prueba
      ? '<strong>Modo prueba: este chequeo no se registra.</strong> No se mandó ningún dato y no participa por el premio. ' + esc(c.siguiente)
      : resp && resp.ok
      ? '<strong>Listo, tu chequeo quedó registrado.</strong> El premio es para los tres primeros, ' + COND_PREMIO + ': si te toca, te escribimos por mail para coordinar el envío. ' + esc(c.siguiente)
      : '<strong>No pudimos registrar tu chequeo.</strong> Tu resultado ya lo ves, pero para participar volvé a intentarlo en unos minutos. ' +
        '<button type="button" class="bsp-btn bsp-btn-sm bsp-reintentar" style="margin-top:8px">Reintentar</button>';
    var prodKey = c.prodKey; /* BORRADOR 13/1: el mismo producto para todos (el del programa) */
    return '<div id="bsp-resultado"><div class="bsp-r"><span class="bsp-tag">Tu resultado</span>' +
      '<h3>' + esc(r[0]) + '</h3><p>' + esc(r[1]) + '</p>' +
      '<ul class="bsp-tips">' + tips + '</ul>' +
      '<div class="bsp-cont">' + cont + '</div></div>' +
      '<div class="bsp-reco" style="margin:22px 0 0"><span class="bsp-tag">Para acompañar tus hábitos</span>' + htmlProd(prodKey) + '</div></div>';
  }

  function paginaCierre(raiz) {
    var ahora = ahoraReal();
    var cuerpo;
    if (ahora < new Date(c.cierreAbre)) {
      cuerpo = '<div class="bsp-card bsp-espera"><p>El chequeo final se abre <strong>' + esc(c.cierreAbreTxt) + '</strong>.</p><p>' + esc(c.premio) + '</p>' +
        '<a class="bsp-btn" href="' + URL_PROG + '">Volver al programa</a></div>';
    } else if (ahora > new Date(c.cierreHasta)) {
      cuerpo = '<div class="bsp-card bsp-espera"><p>El chequeo final de ' + esc(c.nombre) + ' ya cerró. Gracias por participar.</p></div>';
    } else {
      cuerpo = htmlForm();
    }
    raiz.innerHTML = '<div class="bsp-hero"><span class="bsp-eyebrow">' + esc(c.nombre) + ' · Chequeo final · 1 minuto</span>' +
      '<h1>¿Qué te dejaron estas 21 noches?</h1><p class="bsp-lead">Cuatro preguntas para ver qué hábitos te quedaron y en cuál conviene seguir.</p>' + cuerpo + '</div>' + LEGAL;

    var form = raiz.querySelector('#bsp-form');
    if (!form) return;
    var btn = form.querySelector('.bsp-enviar');
    var err = form.querySelector('.bsp-err');

    function mostrar(resp, datos, puntos) {
      var box = document.createElement('div');
      box.innerHTML = htmlResultado(resp, puntos);
      var res = box.firstChild;
      var viejo = raiz.querySelector('#bsp-form') || raiz.querySelector('#bsp-resultado');
      viejo.parentNode.replaceChild(res, viejo);
      var re = res.querySelector('.bsp-reintentar');
      if (re) re.addEventListener('click', function () {
        re.disabled = true; re.textContent = 'Registrando…';
        enviar(datos).then(function (r2) { mostrar(r2, datos, puntos); });
      });
      res.scrollIntoView && res.scrollIntoView({behavior: 'smooth', block: 'start'});
    }

    btn.addEventListener('click', function () {
      err.textContent = '';
      var puntos = [];
      for (var i = 0; i < 4; i++) {
        var sel = form.querySelector('input[name="bsp-p' + i + '"]:checked');
        if (!sel) { err.textContent = MSG.respuestas; return; }
        puntos.push(Number(sel.value));
      }
      var codigo = lsGet('codigo');
      /* Sin el link del programa: resultado en pantalla, sin registrar nada. */
      if (!CODIGO_OK.test(codigo)) { mostrar({sinCodigo: true}, null, puntos); return; }
      if (!form.querySelector('.bsp-ok').checked) { err.textContent = MSG.bases; return; }
      /* BORRADOR 13/1: las respuestas no se mandan; el resultado se calcula y se muestra acá.
         Se identifica solo con el código guardado en este navegador. */
      var datos = {accion: 'cierre', programa: KEY, acepta: true, codigo: codigo, hp: form.querySelector('.bsp-hpi').value};
      btn.disabled = true; btn.textContent = 'Registrando…';
      enviar(datos).then(function (resp) {
        if (resp && resp.error === 'codigo') { lsSet('codigo', ''); mostrar({sinCodigo: true}, null, puntos); return; }
        if (resp && !resp.ok && MSG[resp.error]) {
          err.textContent = MSG[resp.error];
          btn.disabled = false; btn.textContent = 'Ver mi resultado';
          return;
        }
        mostrar(resp, datos, puntos);
      });
    });
  }

  function run() {
    var viejo = document.querySelector('.bsp');
    if (!viejo && PRUEBA) {
      var slot = document.getElementById('bs-native-slot');
      if (slot) { slot.innerHTML = ''; viejo = document.createElement('div'); viejo.className = 'bsp'; slot.appendChild(viejo); }
    }
    if (!viejo || document.getElementById('bsp-css')) return;
    var st = document.createElement('style'); st.id = 'bsp-css'; st.textContent = CSS; document.head.appendChild(st);
    var col = viejo.parentElement;
    if (col && /col-md-8/.test(col.className)) col.className = col.className.replace('col-md-8', 'col-12');
    var hs = document.querySelectorAll('h1');
    for (var i = 0; i < hs.length; i++) { if (!hs[i].closest('.bsp')) hs[i].classList.add('bsp-titulo-tema'); }
    var nuevo = document.createElement('div');
    nuevo.className = 'bsp';
    viejo.parentNode.replaceChild(nuevo, viejo);
    if (ES_CIERRE) paginaCierre(nuevo); else paginaPrograma(nuevo);
    if (PRUEBA) {
      var av = document.createElement('p'); av.className = 'bsp-prueba';
      av.textContent = 'Modo prueba: no se envía ningún dato. Fecha simulada: ' + ahoraReal().toLocaleString('es-AR', {timeZone: 'America/Argentina/Buenos_Aires'}) + '.';
      nuevo.insertBefore(av, nuevo.firstChild);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();

(function(){function go(){try{BS.clarity();BS.start();}catch(e){document.documentElement.classList.add("bs-native");if(window.console)console.error("[BríoSoma]",e);}}if(document.readyState!=="loading"||document.getElementById("bs-root"))go();else document.addEventListener("DOMContentLoaded",go);document.addEventListener("DOMContentLoaded",function(){try{BS.refresh();}catch(e){}});document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest('a[href*="wa.me"]');if(a)BS.track("contact",{origen:"whatsapp"});},true);})();

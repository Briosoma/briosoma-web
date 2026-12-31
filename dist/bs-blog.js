/*! BríoSoma web · blog */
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
    /* 31/12: también las notas de las páginas siguientes del blog nativo (?page=2, 3…), para el botón "Ver más artículos" */
    if (!BS._bxPg) {
      BS._bxPg = 1; BS._bxMore = [];
      var q = location.search.replace(/^\?/, '').split('&').filter(function (x) { return x && !/^page=/.test(x); }).join('&');
      var pg = function (n) {
        if (n > 12) return;
        fetch('/blog/?page=' + n + (q ? '&' + q : ''), { credentials: 'same-origin' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (html) {
          if (!html) return;
          var d = new DOMParser().parseFromString(html, 'text/html');
          var its = [].slice.call(d.querySelectorAll('.post-item')), nuevo = 0;
          its.forEach(function (el) {
            var a = el.querySelector('a[href*="/blog/posts/"]'); if (!a) return;
            var h = a.getAttribute('href').split('?')[0].replace(/^https?:\/\/[^\/]+/, '').replace(/\/+$/, '');
            if (BS._bxMore.some(function (x) { return x.h === h; })) return;
            nuevo++; BS._bxMore.push({ h: h, el: el });
          });
          if (nuevo) { redraw(); pg(n + 1); }
        }).catch(function () {});
      };
      setTimeout(function () { pg(2); }, 300);
    }
    var natives = [].slice.call(document.querySelectorAll('.post-item')).concat((BS._bxMore || []).map(function (x) { return x.el; }));
    natives.forEach(function (el) {
      if (el.closest && el.ownerDocument === document && el.closest('#bs-root')) return;
      var a = el.querySelector('a[href*="/blog/posts/"]'); if (!a) return;
      var h = a.getAttribute('href').split('?')[0].replace(/^https?:\/\/[^\/]+/, '').replace(/\/+$/, '');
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

BS.register("Ciencia.dc.html", { tpl: "<div class=\"bs-page bs-page-ciencia\" style=\"width: 100%; box-sizing: border-box; background: #FFFFFF; font-family: Montserrat, Arial, sans-serif; color: #36454F; font-size: 17px; line-height: 1.55\">\n\n<header style=\"display: flex; align-items: center; justify-content: space-between; padding: 14px 16px; border-bottom: 1px solid #E6E4CF; background: #FFFFFF\">\n<a href=\"/\" style=\"font-family: Lora, Georgia, serif; font-size: 22px; font-weight: 600; color: #17382C; text-decoration: none\">BríoSoma</a>\n<div style=\"display: flex; gap: 8px\">\n<a href=\"https://wa.me/5491121686310\" aria-label=\"Escribinos por WhatsApp\" style=\"width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; border-radius: 22px; background: #F8F7DE; color: #17382C\">\n<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.6-5.4A8.4 8.4 0 1 1 21 11.5z\"></path></svg>\n</a>\n<a href=\"/comprar/\" aria-label=\"Carrito\" onClick=\"{{ openCart }}\" style=\"width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; border-radius: 22px; background: #F8F7DE; color: #17382C; position: relative\">\n<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 4h2l2.4 11h11l2-8H6.2\"></path><circle cx=\"9\" cy=\"20\" r=\"1.3\"></circle><circle cx=\"18\" cy=\"20\" r=\"1.3\"></circle></svg>\n<sc-if value=\"{{ hasCart }}\" hint-placeholder-val=\"{{ false }}\">\n<span style=\"position: absolute; top: 2px; right: 2px; min-width: 18px; height: 18px; border-radius: 9px; background: #A86344; color: #FFFFFF; font-size: 11px; font-weight: 700; display: flex; align-items: center; justify-content: center\">{{ cartCount }}</span>\n</sc-if>\n</a>\n</div>\n</header>\n\n<section aria-label=\"La ciencia\" style=\"padding: 28px 16px 8px; display: flex; flex-direction: column; gap: 10px; background: #F8F7DE\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #A86344\">LA CIENCIA</p>\n<h1 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 31px; line-height: 1.15\">Lo que dice la investigación, en palabras simples</h1>\n<p style=\"margin: 0 0 14px\">Notas sobre descanso, energía y ritmo, con los estudios citados al final de cada una.</p>\n</section>\n\n<nav aria-label=\"Temas\" style=\"padding: 14px 16px; display: flex; gap: 8px; overflow-x: auto; border-bottom: 1px solid #E6E4CF; position: sticky; top: 0; background: #FFFFFF; z-index: 2\">\n<sc-for list=\"{{ chips }}\" as=\"c\" hint-placeholder-count=\"5\"><button type=\"button\" onClick=\"{{ c.pick }}\" style=\"{{ c.style }}\">{{ c.label }}</button></sc-for>\n</nav>\n\n<section aria-label=\"Notas\" style=\"padding: 20px 16px; display: flex; flex-direction: column; gap: 22px\">\n<sc-if value=\"{{ showFeatured }}\" hint-placeholder-val=\"{{ true }}\">\n<a href=\"/blog/posts/cansado-sin-dormir-teanina-melisa-2195f7fe036b/\" data-cat=\"Descanso\" style=\"display: flex; flex-direction: column; gap: 8px; text-decoration: none; color: #36454F\"><div style=\"height: 200px; border-radius: 14px; background: #F8F7DE; display: flex; align-items: center; justify-content: center; overflow: hidden\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/816520fefd.png\" alt=\"\" style=\"height: 86%; width: auto; object-fit: contain; display: block\"></div><span style=\"font-size: 12px; font-weight: 600; letter-spacing: 0.06em; color: #A86344\">DESCANSO · 9 MIN</span><span style=\"font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 22px; line-height: 1.25\">Cansado pero con la cabeza encendida: qué dice la ciencia sobre bajar la guardia antes de dormir</span><span style=\"font-size: 15px\">Por qué el cansancio y la alerta van por carriles separados, y qué muestran los estudios sobre L-teanina y melisa.</span></a>\n</sc-if>\n<div style=\"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px 12px\">\n<sc-for list=\"{{ list }}\" as=\"p\" hint-placeholder-count=\"6\"><a href=\"{{ p.href }}\" style=\"display: flex; flex-direction: column; gap: 6px; text-decoration: none; color: #36454F\"><div style=\"{{ p.coverStyle }}\"><sc-if value=\"{{ p.hasImg }}\"><img src=\"{{ p.img }}\" alt=\"\" style=\"height: 86%; width: auto; object-fit: contain; display: block\"></sc-if><sc-if value=\"{{ p.noImg }}\"><span style=\"{{ p.catStyle }}\">{{ p.cat }}</span></sc-if></div><span style=\"font-size: 11px; font-weight: 600; letter-spacing: 0.06em; color: #A86344\">{{ p.meta }}</span><span style=\"font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 16px; line-height: 1.25\">{{ p.t }}</span></a></sc-for>\n</div>\n<sc-for list=\"{{ moreBtn }}\" as=\"b\"><button type=\"button\" onClick=\"{{ b.pick }}\" style=\"align-self: center; min-height: 48px; padding: 0 28px; border-radius: 24px; background: #FFFFFF; color: #17382C; border: 1.5px solid #17382C; font-family: Montserrat, Arial, sans-serif; font-size: 15px; font-weight: 600; cursor: pointer\">{{ b.label }}</button></sc-for>\n</section>\n\n<section aria-label=\"Por ingrediente\" style=\"padding: 24px 16px; background: #F8F7DE; display: flex; flex-direction: column; gap: 12px\">\n<h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 24px\">Cada ingrediente, explicado</h2>\n<p style=\"margin: 0; font-size: 15px\">Qué es, qué dicen los estudios y en qué producto está.</p>\n<div style=\"display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px\">\n<a href=\"/productos/briosoma-focus-suplemento-concentracion/\" style=\"display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 10px 4px; border-radius: 12px; background: #FFFFFF; text-decoration: none; text-align: center\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/focus-centella.png\" alt=\"\" style=\"width: 56px; height: 56px; object-fit: contain\"><span style=\"font-size: 13px; font-weight: 600; color: #17382C; line-height: 1.2\">Centella asiática</span><span style=\"font-size: 11px; color: #5B6B63\">FOCUS</span></a><a href=\"/productos/briosoma-focus-suplemento-concentracion/\" style=\"display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 10px 4px; border-radius: 12px; background: #FFFFFF; text-decoration: none; text-align: center\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/focus-ginseng.png\" alt=\"\" style=\"width: 56px; height: 56px; object-fit: contain\"><span style=\"font-size: 13px; font-weight: 600; color: #17382C; line-height: 1.2\">Ginseng</span><span style=\"font-size: 11px; color: #5B6B63\">FOCUS</span></a><a href=\"/productos/briosoma-focus-suplemento-concentracion/\" style=\"display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 10px 4px; border-radius: 12px; background: #FFFFFF; text-decoration: none; text-align: center\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/focus-ginkgo.png\" alt=\"\" style=\"width: 56px; height: 56px; object-fit: contain\"><span style=\"font-size: 13px; font-weight: 600; color: #17382C; line-height: 1.2\">Ginkgo biloba</span><span style=\"font-size: 11px; color: #5B6B63\">FOCUS</span></a><a href=\"/productos/briosoma-focus-suplemento-concentracion/\" style=\"display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 10px 4px; border-radius: 12px; background: #FFFFFF; text-decoration: none; text-align: center\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/focus-melena-de-leon.png\" alt=\"\" style=\"width: 56px; height: 56px; object-fit: contain\"><span style=\"font-size: 13px; font-weight: 600; color: #17382C; line-height: 1.2\">Melena de León</span><span style=\"font-size: 11px; color: #5B6B63\">FOCUS</span></a><a href=\"/productos/briosoma-focus-suplemento-concentracion/\" style=\"display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 10px 4px; border-radius: 12px; background: #FFFFFF; text-decoration: none; text-align: center\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/b2b23fc2a0.png\" alt=\"\" style=\"width: 56px; height: 56px; object-fit: contain\"><span style=\"font-size: 13px; font-weight: 600; color: #17382C; line-height: 1.2\">Vitamina B12</span><span style=\"font-size: 11px; color: #5B6B63\">FOCUS</span></a><a href=\"/productos/briosoma-focus-suplemento-concentracion/\" style=\"display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 10px 4px; border-radius: 12px; background: #FFFFFF; text-decoration: none; text-align: center\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/17e3e65e5e.png\" alt=\"\" style=\"width: 56px; height: 56px; object-fit: contain\"><span style=\"font-size: 13px; font-weight: 600; color: #17382C; line-height: 1.2\">Vitamina B6</span><span style=\"font-size: 11px; color: #5B6B63\">FOCUS · NOCTIS</span></a><a href=\"/blog/posts/magnesio-ebc3d25519dc/\" style=\"display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 10px 4px; border-radius: 12px; background: #FFFFFF; text-decoration: none; text-align: center\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/f2baa2f393.png\" alt=\"\" style=\"width: 56px; height: 56px; object-fit: contain\"><span style=\"font-size: 13px; font-weight: 600; color: #17382C; line-height: 1.2\">Magnesio</span><span style=\"font-size: 11px; color: #5B6B63\">NOCTIS</span></a><a href=\"/productos/briosoma-noctis/\" style=\"display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 10px 4px; border-radius: 12px; background: #FFFFFF; text-decoration: none; text-align: center\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/ed4f347f65.png\" alt=\"\" style=\"width: 56px; height: 56px; object-fit: contain\"><span style=\"font-size: 13px; font-weight: 600; color: #17382C; line-height: 1.2\">L-triptófano</span><span style=\"font-size: 11px; color: #5B6B63\">NOCTIS</span></a><a href=\"/productos/briosoma-noctis/\" style=\"display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 10px 4px; border-radius: 12px; background: #FFFFFF; text-decoration: none; text-align: center\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/816520fefd.png\" alt=\"\" style=\"width: 56px; height: 56px; object-fit: contain\"><span style=\"font-size: 13px; font-weight: 600; color: #17382C; line-height: 1.2\">L-teanina</span><span style=\"font-size: 11px; color: #5B6B63\">NOCTIS</span></a><a href=\"/productos/briosoma-noctis/\" style=\"display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 10px 4px; border-radius: 12px; background: #FFFFFF; text-decoration: none; text-align: center\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/noctis-melisa.png\" alt=\"\" style=\"width: 56px; height: 56px; object-fit: contain\"><span style=\"font-size: 13px; font-weight: 600; color: #17382C; line-height: 1.2\">Melisa</span><span style=\"font-size: 11px; color: #5B6B63\">NOCTIS</span></a><a href=\"/productos/briosoma-noctis/\" style=\"display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 10px 4px; border-radius: 12px; background: #FFFFFF; text-decoration: none; text-align: center\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/33d5c8fc7c.png\" alt=\"\" style=\"width: 56px; height: 56px; object-fit: contain\"><span style=\"font-size: 13px; font-weight: 600; color: #17382C; line-height: 1.2\">Zinc</span><span style=\"font-size: 11px; color: #5B6B63\">NOCTIS</span></a>\n</div>\n</section>\n\n<section aria-label=\"Autochequeo\" style=\"padding: 24px 16px 28px; display: flex; flex-direction: column; gap: 10px\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #A86344\">AUTOCHEQUEO GRATIS · 2 MINUTOS</p>\n<h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 24px\">¿Querés saber cómo está tu ritmo?</h2>\n<p style=\"margin: 0; font-size: 15px\">Respondé 8 preguntas y recibí hábitos para tu caso.</p>\n<a href=\"/chequeo-descanso/\" style=\"display: flex; align-items: center; justify-content: space-between; min-height: 54px; padding: 0 18px; border-radius: 27px; background: #17382C; color: #FFFFFF; text-decoration: none; font-weight: 600\"><span>¿Cómo está tu descanso?</span><span aria-hidden=\"true\">→</span></a>\n<a href=\"/chequeo-energia/\" style=\"display: flex; align-items: center; justify-content: space-between; min-height: 54px; padding: 0 18px; border-radius: 27px; border: 2px solid #17382C; color: #17382C; text-decoration: none; font-weight: 600\"><span>¿Cómo está tu energía mental?</span><span aria-hidden=\"true\">→</span></a>\n</section>\n\n<footer style=\"padding: 24px 16px 40px; background: #17382C; color: #F8F7DE; display: flex; flex-direction: column; gap: 10px\">\n<p style=\"margin: 0; font-family: Lora, Georgia, serif; font-size: 21px\">Un hábito por semana, en tu mail</p>\n<p style=\"margin: 0; font-size: 15px\">Te mandamos el autochequeo que elijas y, cada semana, un hábito simple para tu día y tu noche.</p>\n<label for=\"mail-h\" style=\"font-size: 14px\">Tu mail</label>\n<input id=\"mail-h\" type=\"email\" placeholder=\"nombre@mail.com\" style=\"height: 48px; border-radius: 10px; border: none; padding: 0 12px; font-size: 16px; font-family: Montserrat, Arial, sans-serif\">\n<a href=\"#\" onClick=\"{{ subscribe }}\" style=\"display: flex; align-items: center; justify-content: center; height: 52px; border-radius: 26px; background: #A86344; color: #FFFFFF; font-weight: 600; text-decoration: none\">Quiero recibirlo</a>\n<div style=\"height: 1px; background: #37644D; margin: 14px 0 6px\"></div>\n<div style=\"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; font-size: 15px\">\n<a href=\"/productos/briosoma-focus-suplemento-concentracion/\" style=\"color: #F8F7DE\">FOCUS</a>\n<a href=\"/blog/\" style=\"color: #F8F7DE\">La ciencia</a>\n<a href=\"/productos/briosoma-noctis/\" style=\"color: #F8F7DE\">NOCTIS</a>\n<a href=\"/politica-de-devolucion/\" style=\"color: #F8F7DE\">Envíos y cambios</a>\n<a href=\"/productos/protocolo-circadiano/\" style=\"color: #F8F7DE\">Protocolo Circadiano</a>\n<a href=\"https://wa.me/5491121686310\" style=\"color: #F8F7DE\">Ayuda por WhatsApp</a>\n</div>\n<div style=\"grid-column: 1 / -1; margin-top: 18px; padding-top: 18px; border-top: 1px solid #37644D; display: flex; flex-direction: column; gap: 12px; font-size: 13px; line-height: 1.5; color: #C9D6CC\">\n<div style=\"display: flex; flex-direction: column; gap: 8px\"><span style=\"font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: #F8F7DE\">MEDIOS DE PAGO</span><div style=\"display: flex; flex-wrap: wrap; gap: 6px\" aria-label=\"Medios de pago\"><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/b937c93e17.png\" alt=\"Mercado Pago\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/87b57bba3d.png\" alt=\"Visa\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/edc90be409.png\" alt=\"Mastercard\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/ca19bde2c0.png\" alt=\"American Express\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/80c0ff649b.png\" alt=\"Diners Club\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/af7006e633.png\" alt=\"Banelco\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/5828757099.png\" alt=\"Cabal\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/99f1091980.png\" alt=\"Link\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/b8960ea4d0.png\" alt=\"Naranja X\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/bc11b1d0be.png\" alt=\"Nativa\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/02419fec81.png\" alt=\"Cencosud\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/ecfe785188.png\" alt=\"Argencard\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/1aaf53f009.png\" alt=\"Cabal Débito\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/1279c76687.png\" alt=\"Provincia NET\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/a34223ab1a.png\" alt=\"Maestro\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/dc8fa6c066.png\" alt=\"Visa Débito\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/74dd55fb50.png\" alt=\"Pago Fácil\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/be977954be.png\" alt=\"Rapipago\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span></div><span style=\"font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: #F8F7DE\">ENVÍOS</span><div style=\"display: flex; flex-wrap: wrap; gap: 6px\" aria-label=\"Envíos\"><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 80px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/e890c634ca.png\" alt=\"Bluemail\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span></div></div>\n<div style=\"display: flex; flex-wrap: wrap; gap: 10px 18px; align-items: center\">\n<a href=\"/contacto/?order_cancellation_without_id=true\" style=\"display: inline-flex; align-items: center; min-height: 44px; padding: 0 16px; border-radius: 22px; border: 1.5px solid #F8F7DE; color: #F8F7DE; font-weight: 600; font-size: 14px; text-decoration: none\">Botón de arrepentimiento</a>\n<a href=\"/terminos-y-condiciones/\" style=\"color: #F8F7DE\">Términos y condiciones</a>\n<a href=\"/politica-de-privacidad/\" style=\"color: #F8F7DE\">Política de privacidad</a>\n<a href=\"/politica-de-devolucion/\" style=\"color: #F8F7DE\">Cambios y devoluciones</a>\n<a href=\"/nuestra-filosofia/\" style=\"color: #F8F7DE\">Quiénes somos</a>\n<a href=\"/compra-mayorista/\" style=\"color: #F8F7DE\">Compra mayorista</a>\n</div>\n<div style=\"display: flex; gap: 14px; align-items: flex-start\">\n<a href=\"http://qr.afip.gob.ar/?qr=2ixuvOLV6cM0JWPS6Zj6Yw,,\" target=\"_F960AFIPInfo\" rel=\"noopener\" style=\"flex-shrink: 0; display: block; width: 64px; background: #FFFFFF; border-radius: 6px; overflow: hidden\"><img src=\"https://www.afip.gob.ar/images/f960/DATAWEB.jpg\" alt=\"Data Fiscal\" border=\"0\" style=\"width: 64px; height: auto; display: block\"></a>\n<p style=\"margin: 0\">BRIOSOMA S.R.L. · CUIT 30-71906101-6 · IVA Responsable Inscripto · Nicaragua 4817, Ciudad Autónoma de Buenos Aires · <a href=\"mailto:info@briosoma.com.ar\" style=\"color: #F8F7DE\">info@briosoma.com.ar</a> · Tel. y WhatsApp <a href=\"https://wa.me/5491121686310\" style=\"color: #F8F7DE\">11 2168-6310</a></p>\n</div>\n<p style=\"margin: 0\">Defensa de las y los consumidores: para reclamos ingresá <a href=\"https://www.argentina.gob.ar/produccion/defensadelconsumidor/formulario\" style=\"color: #F8F7DE\">aquí</a>. En la Ciudad de Buenos Aires, línea gratuita 147.</p>\n<p style=\"margin: 0\">© 2026 BríoSoma. Precios en pesos argentinos con IVA incluido.</p>\n</div>\n</footer>\n</div>", logic: function (DCLogic, BS) {
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { cat: 'Todo' }; }
  renderVals() {
    const posts = (window.BS && BS.blogExtra) ? BS.blogExtra([{"cat": "Energía y foco", "t": "Cansancio de fin de año: por qué noviembre pesa tanto y qué dice la ciencia sobre el Panax ginseng", "m": 10, "img": "https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/focus-ginseng.png", "href": "/blog/posts/cansancio-fin-de-ano-panax-ginseng-097a918b583c/"}, {"cat": "Descanso", "t": "Dormir con calor: qué le pasa a tu sueño cuando suben las temperaturas", "m": 9, "img": "https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/6911594e86.jpg", "href": "/blog/posts/dormir-con-calor-sueno-2407c3e072a9/"}, {"cat": "Energía y foco", "t": "Calor y cabeza: por qué la concentración se resiente antes de que aparezca la sed", "m": 9, "img": "https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/0210641c13.jpg", "href": "/blog/posts/hidratacion-concentracion-calor-sed-5666ed453899/"}, {"cat": "Ritmo", "t": "Tu día tiene un horario interno: cómo acompañar las 24 horas de tu sistema nervioso", "m": 9, "img": "https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/3f2dda3476.jpg", "href": "/blog/posts/ritmo-circadiano-24-horas-8fe872e75a60/"}, {"cat": "Energía y foco", "t": "Reserva cognitiva: por qué la cabeza se cuida cuando todavía responde bien", "m": 9, "img": "https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/focus-centella.png", "href": "/blog/posts/reserva-cognitiva-como-construirla-fe7588d98810/"}, {"cat": "Energía y foco", "t": "La multitarea no existe: lo que hacés se llama cambio de tarea (y cuesta caro)", "m": 7, "img": "https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/065c987677.jpg", "href": "/blog/posts/multitarea-mito-atencion-82bd338dfe59/"}, {"cat": "Ingredientes", "t": "Sinergia: qué significa de verdad cuando los ingredientes trabajan en equipo", "m": 9, "img": "https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/focus-ginkgo.png", "href": "/blog/posts/sinergia-ingredientes-formula-fa87b467a7a4/"}, {"cat": "Energía y foco", "t": "El segundo cerebro vive en tu intestino y le habla a tu cabeza todos los días", "m": 8, "img": "https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/blog-segundo-cerebro.jpg", "href": "/blog/posts/segundo-cerebro-sistema-nervioso-enterico-a34b49f2d5d5/"}, {"cat": "Ritmo", "t": "Estrés bueno, estrés malo: por qué la misma semana te puede construir o desarmar", "m": 10, "img": "https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/blog-estres.jpg", "href": "/blog/posts/estres-bueno-estres-malo-hormesis-recuperacion-d565a440a5aa/"}, {"cat": "Descanso", "t": "Primavera y sueño: el protocolo de 7 ajustes", "m": 10, "img": "https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/blog-primavera-sueno.jpg", "href": "/blog/posts/dormir-con-mas-luz-protocolo-primavera-sueno-5468f5be6420/"}, {"cat": "Ingredientes", "t": "Magnesio: el cofactor que el organismo usa en todas partes (y por qué la forma importa)", "m": 8, "img": "https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/blog-magnesio.jpg", "href": "/blog/posts/magnesio-ebc3d25519dc/"}, {"cat": "Ritmo", "t": "Por qué la primavera te cambia el ánimo (y por qué no es sugestión)", "m": 11, "img": "https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/blog-serotonina-primavera.jpg", "href": "/blog/posts/serotonina-luz-primavera-e2e3d26ce77d/"}, {"cat": "Ritmo", "t": "Cómo pensamos el ciclo de 24 horas", "m": 4, "img": "https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/blog-ciclo-24-horas.jpg", "href": "/blog/posts/ciclo-24-horas-348dbdce0776/"}], () => this.setState({ bx: Date.now() })) : [{"cat": "Energía y foco", "t": "Cansancio de fin de año: por qué noviembre pesa tanto y qué dice la ciencia sobre el Panax ginseng", "m": 10, "img": "https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/focus-ginseng.png", "href": "/blog/posts/cansancio-fin-de-ano-panax-ginseng-097a918b583c/"}, {"cat": "Descanso", "t": "Dormir con calor: qué le pasa a tu sueño cuando suben las temperaturas", "m": 9, "img": "https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/6911594e86.jpg", "href": "/blog/posts/dormir-con-calor-sueno-2407c3e072a9/"}, {"cat": "Energía y foco", "t": "Calor y cabeza: por qué la concentración se resiente antes de que aparezca la sed", "m": 9, "img": "https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/0210641c13.jpg", "href": "/blog/posts/hidratacion-concentracion-calor-sed-5666ed453899/"}, {"cat": "Ritmo", "t": "Tu día tiene un horario interno: cómo acompañar las 24 horas de tu sistema nervioso", "m": 9, "img": "https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/3f2dda3476.jpg", "href": "/blog/posts/ritmo-circadiano-24-horas-8fe872e75a60/"}, {"cat": "Energía y foco", "t": "Reserva cognitiva: por qué la cabeza se cuida cuando todavía responde bien", "m": 9, "img": "https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/focus-centella.png", "href": "/blog/posts/reserva-cognitiva-como-construirla-fe7588d98810/"}, {"cat": "Energía y foco", "t": "La multitarea no existe: lo que hacés se llama cambio de tarea (y cuesta caro)", "m": 7, "img": "https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/065c987677.jpg", "href": "/blog/posts/multitarea-mito-atencion-82bd338dfe59/"}, {"cat": "Ingredientes", "t": "Sinergia: qué significa de verdad cuando los ingredientes trabajan en equipo", "m": 9, "img": "https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/focus-ginkgo.png", "href": "/blog/posts/sinergia-ingredientes-formula-fa87b467a7a4/"}, {"cat": "Energía y foco", "t": "El segundo cerebro vive en tu intestino y le habla a tu cabeza todos los días", "m": 8, "img": "https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/blog-segundo-cerebro.jpg", "href": "/blog/posts/segundo-cerebro-sistema-nervioso-enterico-a34b49f2d5d5/"}, {"cat": "Ritmo", "t": "Estrés bueno, estrés malo: por qué la misma semana te puede construir o desarmar", "m": 10, "img": "https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/blog-estres.jpg", "href": "/blog/posts/estres-bueno-estres-malo-hormesis-recuperacion-d565a440a5aa/"}, {"cat": "Descanso", "t": "Primavera y sueño: el protocolo de 7 ajustes", "m": 10, "img": "https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/blog-primavera-sueno.jpg", "href": "/blog/posts/dormir-con-mas-luz-protocolo-primavera-sueno-5468f5be6420/"}, {"cat": "Ingredientes", "t": "Magnesio: el cofactor que el organismo usa en todas partes (y por qué la forma importa)", "m": 8, "img": "https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/blog-magnesio.jpg", "href": "/blog/posts/magnesio-ebc3d25519dc/"}, {"cat": "Ritmo", "t": "Por qué la primavera te cambia el ánimo (y por qué no es sugestión)", "m": 11, "img": "https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/blog-serotonina-primavera.jpg", "href": "/blog/posts/serotonina-luz-primavera-e2e3d26ce77d/"}, {"cat": "Ritmo", "t": "Cómo pensamos el ciclo de 24 horas", "m": 4, "img": "https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/blog-ciclo-24-horas.jpg", "href": "/blog/posts/ciclo-24-horas-348dbdce0776/"}];
    const CAT = {"Descanso": ["#1F3A2E", "#F8F7DE"], "Energía y foco": ["#E9E8F2", "#4A4772"], "Ritmo": ["#F3E6DC", "#A86344"], "Ingredientes": ["#E4ECE6", "#37644D"]};
    const cats = ['Todo', 'Descanso', 'Energía y foco', 'Ritmo', 'Ingredientes'];
    const cur = this.state.cat;
    const chips = cats.map((c) => ({ label: c, pick: () => this.setState({ cat: c, lim: 12 }), style: 'flex-shrink: 0; min-height: 40px; padding: 0 14px; border-radius: 20px; font-size: 14px; font-weight: 600; cursor: pointer; font-family: Montserrat, Arial, sans-serif; ' + (cur === c ? 'background: #17382C; color: #FFFFFF; border: 1.5px solid #17382C;' : 'background: #FFFFFF; color: #17382C; border: 1.5px solid #C9D6CC;') }));
    const lim = this.state.lim || 12;
    const all = posts.filter((p) => cur === 'Todo' || p.cat === cur);
    const moreBtn = all.length > lim ? [{ label: 'Ver más artículos', pick: () => this.setState({ lim: lim + 12 }) }] : [];
    const list = all.slice(0, lim).map((p) => ({ ...p, meta: p.cat.toUpperCase() + ' · ' + p.m + ' MIN', hasImg: !!p.img, noImg: !p.img, coverStyle: 'height: 120px; border-radius: 12px; display: flex; align-items: ' + (p.img ? 'center' : 'flex-end') + '; justify-content: ' + (p.img ? 'center' : 'flex-start') + '; padding: 12px; box-sizing: border-box; overflow: hidden; background: ' + (p.img ? '#F8F7DE' : CAT[p.cat][0]), catStyle: 'font-family: Lora, Georgia, serif; font-size: 17px; font-weight: 600; line-height: 1.1; color: ' + CAT[p.cat][1] }));
    return { chips, list, moreBtn, showFeatured: cur === 'Todo' || cur === 'Descanso', hasCart: false, cartCount: 0 };
  }
}
var __r = Component.prototype.renderVals;
Component.prototype.renderVals = function () { return BS.enhance("Ciencia.dc.html", this, __r.call(this)); };
return Component; } });
BS.register("Nota.dc.html", { tpl: "<div class=\"bs-page bs-page-nota\" style=\"width: 100%; box-sizing: border-box; background: #FFFFFF; font-family: Montserrat, Arial, sans-serif; color: #36454F; font-size: 17px; line-height: 1.6\">\n\n<header style=\"display: flex; align-items: center; justify-content: space-between; padding: 14px 16px; border-bottom: 1px solid #E6E4CF; background: #FFFFFF\">\n<a href=\"/\" style=\"font-family: Lora, Georgia, serif; font-size: 22px; font-weight: 600; color: #17382C; text-decoration: none\">BríoSoma</a>\n<div style=\"display: flex; gap: 8px\">\n<a href=\"https://wa.me/5491121686310\" aria-label=\"Escribinos por WhatsApp\" style=\"width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; border-radius: 22px; background: #F8F7DE; color: #17382C\">\n<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.6-5.4A8.4 8.4 0 1 1 21 11.5z\"></path></svg>\n</a>\n<a href=\"/comprar/\" aria-label=\"Carrito\" onClick=\"{{ openCart }}\" style=\"width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; border-radius: 22px; background: #F8F7DE; color: #17382C; position: relative\">\n<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 4h2l2.4 11h11l2-8H6.2\"></path><circle cx=\"9\" cy=\"20\" r=\"1.3\"></circle><circle cx=\"18\" cy=\"20\" r=\"1.3\"></circle></svg>\n<sc-if value=\"{{ hasCart }}\" hint-placeholder-val=\"{{ false }}\">\n<span style=\"position: absolute; top: 2px; right: 2px; min-width: 18px; height: 18px; border-radius: 9px; background: #A86344; color: #FFFFFF; font-size: 11px; font-weight: 700; display: flex; align-items: center; justify-content: center\">{{ cartCount }}</span>\n</sc-if>\n</a>\n</div>\n</header>\n\n<article style=\"display: flex; flex-direction: column\">\n<div style=\"padding: 18px 16px 0; display: flex; flex-direction: column; gap: 10px\">\n<p style=\"margin: 0; font-size: 13px\"><a href=\"/blog/\">La ciencia</a> › Descanso</p>\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #A86344\">DESCANSO · 9 MIN DE LECTURA</p>\n<h1 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 29px; line-height: 1.18\">Cansado pero con la cabeza encendida: qué dice la ciencia sobre bajar la guardia antes de dormir</h1>\n<p style=\"margin: 0; font-size: 14px; color: #5B6B63\">Equipo BríoSoma · Actualizado en noviembre de 2026 · 14 estudios citados</p>\n</div>\n<div style=\"margin: 16px; height: 210px; border-radius: 16px; background: #F8F7DE; display: grid; grid-template-columns: 1fr 1fr; align-items: center; justify-items: center; overflow: hidden\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/816520fefd.png\" alt=\"Estructura química de la L-teanina\" style=\"height: 70%; width: auto\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/noctis-melisa.png\" alt=\"Dibujo de una rama de melisa\" style=\"height: 88%; width: auto\"></div>\n\n<div style=\"margin: 0 16px; padding: 16px 18px; border-radius: 14px; border-left: 4px solid #A86344; background: #FBF8EF; display: flex; flex-direction: column; gap: 6px\">\n<p style=\"margin: 0; font-weight: 700; color: #17382C; font-size: 15px\">En 30 segundos</p>\n<ul style=\"margin: 0; padding-left: 18px; font-size: 15px; display: flex; flex-direction: column; gap: 4px\"><li>El cansancio y la alerta van por carriles separados: podés estar agotado y con la guardia alta.</li><li>Mirar el reloj y repasar pendientes en la cama mantienen la alerta encendida.</li><li>L-teanina y melisa se estudian por su relación con la calma despierta.</li><li>Cinco hábitos de la última hora ayudan a que la guardia baje sola.</li></ul>\n</div>\n\n<nav aria-label=\"En esta nota\" style=\"margin: 16px; padding: 14px 16px; border-radius: 14px; border: 1px solid #E6E4CF; font-size: 15px; display: flex; flex-direction: column; gap: 6px\">\n<p style=\"margin: 0; font-weight: 700; color: #17382C\">En esta nota</p>\n<a href=\"#cuando-el-cansancio-y-la-alerta-conviven\">Cuando el cansancio y la alerta conviven</a><a href=\"#el-reloj-de-la-mesa-de-luz-y-la-lista-de-pendientes\">El reloj de la mesa de luz y la lista de pendientes</a><a href=\"#l-teanina-y-las-ondas-de-la-calma-despierta\">L-teanina y las ondas de la calma despierta</a><a href=\"#melisa-de-la-infusion-al-laboratorio\">Melisa, de la infusión al laboratorio</a><a href=\"#cinco-habitos-para-la-ultima-hora-del-dia\">Cinco hábitos para la última hora del día</a>\n</nav>\n\n<div style=\"padding: 0 16px; display: flex; flex-direction: column; gap: 14px\">\n<p style=\"margin: 0\">Son las doce y media, el cuerpo pide cama desde hace horas y, apenas apagás la luz, la cabeza arranca con la lista de pendientes, la conversación de la tarde y lo que hay que pagar el lunes. ¿Cómo puede ser que estés tan cansado y que igual no te puedas dormir?</p>\n<p style=\"margin: 0\">La respuesta corta es que el cansancio y la alerta funcionan por carriles separados. El cansancio es la presión de sueño que se acumula a lo largo del día. La alerta es el nivel de vigilancia del sistema nervioso, y puede seguir alta aunque la presión de sueño esté al máximo. Para dormirse hacen falta las dos cosas a la vez, que el sueño apriete y que la guardia baje.</p>\n<h2 id=\"cuando-el-cansancio-y-la-alerta-conviven\" style=\"margin: 10px 0 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 23px; line-height: 1.25\">Cuando el cansancio y la alerta conviven</h2>\n<p style=\"margin: 0\">El equipo de Dieter Riemann, en la Universidad de Friburgo, revisó en 2010 la evidencia acumulada sobre personas que tienen dificultades persistentes para dormir. Lo que encontraron se repite en estudios muy distintos entre sí… <span style=\"color:#8A958F\">[sigue el texto actual de la nota]</span></p>\n<h2 id=\"el-reloj-de-la-mesa-de-luz-y-la-lista-de-pendientes\" style=\"margin: 10px 0 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 23px; line-height: 1.25\">El reloj de la mesa de luz y la lista de pendientes</h2>\n<p style=\"margin: 0\">Nicole Tang y Allison Harvey, en el King's College de Londres, hicieron un experimento sencillo con 60 personas, la mitad con buen dormir y la mitad con dificultades. A un grupo le pidieron que mirara un reloj mientras intentaba dormirse y al otro que no lo hiciera… <span style=\"color:#8A958F\">[sigue]</span></p>\n<h2 id=\"l-teanina-y-las-ondas-de-la-calma-despierta\" style=\"margin: 10px 0 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 23px; line-height: 1.25\">L-teanina y las ondas de la calma despierta</h2>\n<p style=\"margin: 0\">Antes de dormirse, el cerebro pasa por un estado intermedio que se ve en el electroencefalograma como actividad alfa. Es el ritmo de la calma despierta, con los ojos cerrados y la mente que deja de perseguir cosas… <span style=\"color:#8A958F\">[sigue]</span></p>\n<a href=\"/productos/briosoma-noctis/\" style=\"display: flex; gap: 12px; align-items: center; padding: 12px; border-radius: 14px; background: #E4ECE6; text-decoration: none\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/816520fefd.png\" alt=\"\" style=\"width: 64px; height: 64px; object-fit: contain; background: #FFFFFF; border-radius: 10px; padding: 4px\"><span style=\"display: flex; flex-direction: column\"><span style=\"font-weight: 700; color: #17382C; font-size: 15px\">L-teanina · 200 mg en NOCTIS</span><span style=\"font-size: 14px\">Aminoácido del té. Ver la ficha del ingrediente →</span></span></a>\n<h2 id=\"melisa-de-la-infusion-al-laboratorio\" style=\"margin: 10px 0 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 23px; line-height: 1.25\">Melisa, de la infusión al laboratorio</h2>\n<p style=\"margin: 0\">La melisa, o toronjil, es una planta de jardín pariente de la menta, con un aroma a limón muy reconocible y una larga historia en infusiones de la noche… <span style=\"color:#8A958F\">[sigue]</span></p>\n<a href=\"/productos/briosoma-noctis/\" style=\"display: flex; gap: 12px; align-items: center; padding: 12px; border-radius: 14px; background: #E4ECE6; text-decoration: none\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/noctis-melisa.png\" alt=\"\" style=\"width: 64px; height: 64px; object-fit: contain; background: #FFFFFF; border-radius: 10px; padding: 4px\"><span style=\"display: flex; flex-direction: column\"><span style=\"font-weight: 700; color: #17382C; font-size: 15px\">Melisa · 140 mg en NOCTIS</span><span style=\"font-size: 14px\">Extracto seco. Ver la ficha del ingrediente →</span></span></a>\n<h2 id=\"cinco-habitos-para-la-ultima-hora-del-dia\" style=\"margin: 10px 0 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 23px; line-height: 1.25\">Cinco hábitos para la última hora del día</h2>\n<p style=\"margin: 0\">Ningún ingrediente reemplaza lo que pasa en la última hora antes de acostarte. Estos son los cambios con mejor respaldo para que la guardia baje sola.</p>\n<ol style=\"margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 8px\"><li style=\"display: flex; gap: 12px; align-items: center; padding: 12px 14px; border-radius: 12px; background: #F8F7DE\"><span style=\"flex-shrink: 0; width: 32px; height: 32px; border-radius: 16px; background: #17382C; color: #FFFFFF; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 15px\">1</span><span style=\"font-weight: 600; color: #17382C\">Pendientes por escrito</span></li><li style=\"display: flex; gap: 12px; align-items: center; padding: 12px 14px; border-radius: 12px; background: #F8F7DE\"><span style=\"flex-shrink: 0; width: 32px; height: 32px; border-radius: 16px; background: #17382C; color: #FFFFFF; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 15px\">2</span><span style=\"font-weight: 600; color: #17382C\">Reloj fuera de la vista</span></li><li style=\"display: flex; gap: 12px; align-items: center; padding: 12px 14px; border-radius: 12px; background: #F8F7DE\"><span style=\"flex-shrink: 0; width: 32px; height: 32px; border-radius: 16px; background: #17382C; color: #FFFFFF; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 15px\">3</span><span style=\"font-weight: 600; color: #17382C\">La cama no es una oficina</span></li><li style=\"display: flex; gap: 12px; align-items: center; padding: 12px 14px; border-radius: 12px; background: #F8F7DE\"><span style=\"flex-shrink: 0; width: 32px; height: 32px; border-radius: 16px; background: #17382C; color: #FFFFFF; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 15px\">4</span><span style=\"font-weight: 600; color: #17382C\">Levantarse si el sueño no llega</span></li><li style=\"display: flex; gap: 12px; align-items: center; padding: 12px 14px; border-radius: 12px; background: #F8F7DE\"><span style=\"flex-shrink: 0; width: 32px; height: 32px; border-radius: 16px; background: #17382C; color: #FFFFFF; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 15px\">5</span><span style=\"font-weight: 600; color: #17382C\">Actividades sin decisiones</span></li></ol>\n<h2 id=\"en-resumen\" style=\"margin: 10px 0 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 23px; line-height: 1.25\">En resumen</h2>\n<p style=\"margin: 0\">Estar cansado no garantiza dormirse, porque el cansancio y la alerta van por carriles separados y la guardia puede seguir alta con el cuerpo agotado… <span style=\"color:#8A958F\">[sigue]</span></p>\n</div>\n\n<aside style=\"margin: 24px 16px 0; padding: 18px; border-radius: 16px; background: #1F3A2E; color: #F8F7DE; display: flex; flex-direction: column; gap: 10px\">\n<p style=\"margin: 0; font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: #C9D6CC\">PARA TU RUTINA DE LA NOCHE</p>\n<p style=\"margin: 0; font-family: Lora, Georgia, serif; font-size: 21px; font-weight: 600\">NOCTIS</p>\n<p style=\"margin: 0; font-size: 15px\">Magnesio, L-triptófano, L-teanina, melisa, zinc y vitamina B6: cofactores que el organismo usa en su propio ciclo de descanso.</p>\n<a href=\"/productos/briosoma-noctis/\" style=\"display: flex; align-items: center; justify-content: center; height: 50px; border-radius: 25px; background: #F8F7DE; color: #17382C; font-weight: 600; text-decoration: none\">Conocé NOCTIS</a>\n</aside>\n\n<details style=\"margin: 20px 16px 0; border: 1px solid #D9D7C2; border-radius: 14px\">\n<summary style=\"min-height: 52px; display: flex; align-items: center; padding: 0 18px; cursor: pointer; font-weight: 600; color: #17382C; font-size: 15px\">Referencias (14 estudios)</summary>\n<div style=\"padding: 0 18px 16px; font-size: 13px; color: #5B6B63\">La lista completa de estudios de la nota actual, con autor, año y revista.</div>\n</details>\n\n<section aria-label=\"Seguí leyendo\" style=\"padding: 28px 16px; display: flex; flex-direction: column; gap: 14px\">\n<h2 id=\"segui-leyendo\" style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 22px\">Seguí leyendo</h2>\n<div style=\"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px\"><a href=\"/blog/posts/dormir-con-calor-sueno-2407c3e072a9/\" data-cat=\"Descanso\" style=\"display: flex; flex-direction: column; gap: 8px; text-decoration: none; color: #36454F\"><div style=\"height: 120px; border-radius: 14px; background: #F8F7DE; display: flex; align-items: center; justify-content: center; overflow: hidden\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/6911594e86.jpg\" alt=\"\" style=\"height: 86%; width: auto; object-fit: contain; display: block\"></div><span style=\"font-size: 12px; font-weight: 600; letter-spacing: 0.06em; color: #A86344\">DESCANSO · 9 MIN</span><span style=\"font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 17px; line-height: 1.25\">Dormir con calor: qué le pasa a tu sueño cuando suben las temperaturas</span></a><a href=\"/blog/posts/ritmo-circadiano-24-horas-8fe872e75a60/\" data-cat=\"Ritmo\" style=\"display: flex; flex-direction: column; gap: 8px; text-decoration: none; color: #36454F\"><div style=\"height: 120px; border-radius: 14px; background: #F8F7DE; display: flex; align-items: center; justify-content: center; overflow: hidden\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/3f2dda3476.jpg\" alt=\"\" style=\"height: 86%; width: auto; object-fit: contain; display: block\"></div><span style=\"font-size: 12px; font-weight: 600; letter-spacing: 0.06em; color: #A86344\">RITMO · 9 MIN</span><span style=\"font-family: Lora, Georgia, serif; font-weight: 600; color: #17382C; font-size: 17px; line-height: 1.25\">Tu día tiene un horario interno: cómo acompañar las 24 horas de tu sistema nervioso</span></a></div>\n<a href=\"/chequeo-descanso/\" style=\"display: flex; align-items: center; justify-content: space-between; min-height: 54px; padding: 0 18px; border-radius: 27px; background: #17382C; color: #FFFFFF; text-decoration: none; font-weight: 600; margin-top: 8px\"><span>¿Cómo está tu descanso? Autochequeo</span><span aria-hidden=\"true\">→</span></a>\n</section>\n</article>\n\n<footer style=\"padding: 24px 16px 40px; background: #17382C; color: #F8F7DE; display: flex; flex-direction: column; gap: 10px\">\n<p style=\"margin: 0; font-family: Lora, Georgia, serif; font-size: 21px\">Un hábito por semana, en tu mail</p>\n<p style=\"margin: 0; font-size: 15px\">Te mandamos el autochequeo que elijas y, cada semana, un hábito simple para tu día y tu noche.</p>\n<label for=\"mail-h\" style=\"font-size: 14px\">Tu mail</label>\n<input id=\"mail-h\" type=\"email\" placeholder=\"nombre@mail.com\" style=\"height: 48px; border-radius: 10px; border: none; padding: 0 12px; font-size: 16px; font-family: Montserrat, Arial, sans-serif\">\n<a href=\"#\" onClick=\"{{ subscribe }}\" style=\"display: flex; align-items: center; justify-content: center; height: 52px; border-radius: 26px; background: #A86344; color: #FFFFFF; font-weight: 600; text-decoration: none\">Quiero recibirlo</a>\n<div style=\"height: 1px; background: #37644D; margin: 14px 0 6px\"></div>\n<div style=\"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; font-size: 15px\">\n<a href=\"/productos/briosoma-focus-suplemento-concentracion/\" style=\"color: #F8F7DE\">FOCUS</a>\n<a href=\"/blog/\" style=\"color: #F8F7DE\">La ciencia</a>\n<a href=\"/productos/briosoma-noctis/\" style=\"color: #F8F7DE\">NOCTIS</a>\n<a href=\"/politica-de-devolucion/\" style=\"color: #F8F7DE\">Envíos y cambios</a>\n<a href=\"/productos/protocolo-circadiano/\" style=\"color: #F8F7DE\">Protocolo Circadiano</a>\n<a href=\"https://wa.me/5491121686310\" style=\"color: #F8F7DE\">Ayuda por WhatsApp</a>\n</div>\n<div style=\"grid-column: 1 / -1; margin-top: 18px; padding-top: 18px; border-top: 1px solid #37644D; display: flex; flex-direction: column; gap: 12px; font-size: 13px; line-height: 1.5; color: #C9D6CC\">\n<div style=\"display: flex; flex-direction: column; gap: 8px\"><span style=\"font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: #F8F7DE\">MEDIOS DE PAGO</span><div style=\"display: flex; flex-wrap: wrap; gap: 6px\" aria-label=\"Medios de pago\"><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/b937c93e17.png\" alt=\"Mercado Pago\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/87b57bba3d.png\" alt=\"Visa\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/edc90be409.png\" alt=\"Mastercard\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/ca19bde2c0.png\" alt=\"American Express\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/80c0ff649b.png\" alt=\"Diners Club\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/af7006e633.png\" alt=\"Banelco\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/5828757099.png\" alt=\"Cabal\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/99f1091980.png\" alt=\"Link\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/b8960ea4d0.png\" alt=\"Naranja X\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/bc11b1d0be.png\" alt=\"Nativa\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/02419fec81.png\" alt=\"Cencosud\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/ecfe785188.png\" alt=\"Argencard\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/1aaf53f009.png\" alt=\"Cabal Débito\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/1279c76687.png\" alt=\"Provincia NET\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/a34223ab1a.png\" alt=\"Maestro\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/dc8fa6c066.png\" alt=\"Visa Débito\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/74dd55fb50.png\" alt=\"Pago Fácil\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/be977954be.png\" alt=\"Rapipago\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span></div><span style=\"font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: #F8F7DE\">ENVÍOS</span><div style=\"display: flex; flex-wrap: wrap; gap: 6px\" aria-label=\"Envíos\"><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 80px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/e890c634ca.png\" alt=\"Bluemail\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span></div></div>\n<div style=\"display: flex; flex-wrap: wrap; gap: 10px 18px; align-items: center\">\n<a href=\"/contacto/?order_cancellation_without_id=true\" style=\"display: inline-flex; align-items: center; min-height: 44px; padding: 0 16px; border-radius: 22px; border: 1.5px solid #F8F7DE; color: #F8F7DE; font-weight: 600; font-size: 14px; text-decoration: none\">Botón de arrepentimiento</a>\n<a href=\"/terminos-y-condiciones/\" style=\"color: #F8F7DE\">Términos y condiciones</a>\n<a href=\"/politica-de-privacidad/\" style=\"color: #F8F7DE\">Política de privacidad</a>\n<a href=\"/politica-de-devolucion/\" style=\"color: #F8F7DE\">Cambios y devoluciones</a>\n<a href=\"/nuestra-filosofia/\" style=\"color: #F8F7DE\">Quiénes somos</a>\n<a href=\"/compra-mayorista/\" style=\"color: #F8F7DE\">Compra mayorista</a>\n</div>\n<div style=\"display: flex; gap: 14px; align-items: flex-start\">\n<a href=\"http://qr.afip.gob.ar/?qr=2ixuvOLV6cM0JWPS6Zj6Yw,,\" target=\"_F960AFIPInfo\" rel=\"noopener\" style=\"flex-shrink: 0; display: block; width: 64px; background: #FFFFFF; border-radius: 6px; overflow: hidden\"><img src=\"https://www.afip.gob.ar/images/f960/DATAWEB.jpg\" alt=\"Data Fiscal\" border=\"0\" style=\"width: 64px; height: auto; display: block\"></a>\n<p style=\"margin: 0\">BRIOSOMA S.R.L. · CUIT 30-71906101-6 · IVA Responsable Inscripto · Nicaragua 4817, Ciudad Autónoma de Buenos Aires · <a href=\"mailto:info@briosoma.com.ar\" style=\"color: #F8F7DE\">info@briosoma.com.ar</a> · Tel. y WhatsApp <a href=\"https://wa.me/5491121686310\" style=\"color: #F8F7DE\">11 2168-6310</a></p>\n</div>\n<p style=\"margin: 0\">Defensa de las y los consumidores: para reclamos ingresá <a href=\"https://www.argentina.gob.ar/produccion/defensadelconsumidor/formulario\" style=\"color: #F8F7DE\">aquí</a>. En la Ciudad de Buenos Aires, línea gratuita 147.</p>\n<p style=\"margin: 0\">© 2026 BríoSoma. Precios en pesos argentinos con IVA incluido.</p>\n</div>\n</footer>\n</div>", logic: function (DCLogic, BS) {
class Component extends DCLogic {
  renderVals() { return { hasCart: false, cartCount: 0 }; }
}
var __r = Component.prototype.renderVals;
Component.prototype.renderVals = function () { return BS.enhance("Nota.dc.html", this, __r.call(this)); };
return Component; } });
BS.register("Generico.dc.html", { tpl: "<div class=\"bs-page bs-page-generico\" style=\"width: 100%; box-sizing: border-box; background: #FFFFFF; font-family: Montserrat, Arial, sans-serif; color: #36454F; font-size: 17px; line-height: 1.55\">\n\n<header style=\"display: flex; align-items: center; justify-content: space-between; padding: 14px 16px; border-bottom: 1px solid #E6E4CF; background: #FFFFFF\">\n<a href=\"/\" style=\"font-family: Lora, Georgia, serif; font-size: 22px; font-weight: 600; color: #17382C; text-decoration: none\">BríoSoma</a>\n<div style=\"display: flex; gap: 8px\">\n<a href=\"https://wa.me/5491121686310\" aria-label=\"Escribinos por WhatsApp\" style=\"width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; border-radius: 22px; background: #F8F7DE; color: #17382C\">\n<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.6-5.4A8.4 8.4 0 1 1 21 11.5z\"></path></svg>\n</a>\n<a href=\"/comprar/\" aria-label=\"Carrito\" onClick=\"{{ openCart }}\" style=\"width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; border-radius: 22px; background: #F8F7DE; color: #17382C; position: relative\">\n<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 4h2l2.4 11h11l2-8H6.2\"></path><circle cx=\"9\" cy=\"20\" r=\"1.3\"></circle><circle cx=\"18\" cy=\"20\" r=\"1.3\"></circle></svg>\n<sc-if value=\"{{ hasCart }}\" hint-placeholder-val=\"{{ false }}\">\n<span style=\"position: absolute; top: 2px; right: 2px; min-width: 18px; height: 18px; border-radius: 9px; background: #A86344; color: #FFFFFF; font-size: 11px; font-weight: 700; display: flex; align-items: center; justify-content: center\">{{ cartCount }}</span>\n</sc-if>\n</a>\n</div>\n</header>\n\n<main id=\"bs-native-slot\" data-bs-keep=\"1\" aria-label=\"Contenido\" style=\"padding: 8px 16px 40px; min-height: 360px\"></main>\n\n\n<footer style=\"padding: 24px 16px 40px; background: #17382C; color: #F8F7DE; display: flex; flex-direction: column; gap: 10px\">\n<p style=\"margin: 0; font-family: Lora, Georgia, serif; font-size: 21px\">Un hábito por semana, en tu mail</p>\n<p style=\"margin: 0; font-size: 15px\">Te mandamos el autochequeo que elijas y, cada semana, un hábito simple para tu día y tu noche.</p>\n<label for=\"mail-h\" style=\"font-size: 14px\">Tu mail</label>\n<input id=\"mail-h\" type=\"email\" placeholder=\"nombre@mail.com\" style=\"height: 48px; border-radius: 10px; border: none; padding: 0 12px; font-size: 16px; font-family: Montserrat, Arial, sans-serif\">\n<a href=\"#\" onClick=\"{{ subscribe }}\" style=\"display: flex; align-items: center; justify-content: center; height: 52px; border-radius: 26px; background: #A86344; color: #FFFFFF; font-weight: 600; text-decoration: none\">Quiero recibirlo</a>\n<div style=\"height: 1px; background: #37644D; margin: 14px 0 6px\"></div>\n<div style=\"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; font-size: 15px\">\n<a href=\"/productos/briosoma-focus-suplemento-concentracion/\" style=\"color: #F8F7DE\">FOCUS</a>\n<a href=\"/blog/\" style=\"color: #F8F7DE\">La ciencia</a>\n<a href=\"/productos/briosoma-noctis/\" style=\"color: #F8F7DE\">NOCTIS</a>\n<a href=\"/politica-de-devolucion/\" style=\"color: #F8F7DE\">Envíos y cambios</a>\n<a href=\"/productos/protocolo-circadiano/\" style=\"color: #F8F7DE\">Protocolo Circadiano</a>\n<a href=\"https://wa.me/5491121686310\" style=\"color: #F8F7DE\">Ayuda por WhatsApp</a>\n</div>\n<div style=\"grid-column: 1 / -1; margin-top: 18px; padding-top: 18px; border-top: 1px solid #37644D; display: flex; flex-direction: column; gap: 12px; font-size: 13px; line-height: 1.5; color: #C9D6CC\">\n<div style=\"display: flex; flex-direction: column; gap: 8px\"><span style=\"font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: #F8F7DE\">MEDIOS DE PAGO</span><div style=\"display: flex; flex-wrap: wrap; gap: 6px\" aria-label=\"Medios de pago\"><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/b937c93e17.png\" alt=\"Mercado Pago\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/87b57bba3d.png\" alt=\"Visa\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/edc90be409.png\" alt=\"Mastercard\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/ca19bde2c0.png\" alt=\"American Express\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/80c0ff649b.png\" alt=\"Diners Club\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/af7006e633.png\" alt=\"Banelco\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/5828757099.png\" alt=\"Cabal\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/99f1091980.png\" alt=\"Link\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/b8960ea4d0.png\" alt=\"Naranja X\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/bc11b1d0be.png\" alt=\"Nativa\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/02419fec81.png\" alt=\"Cencosud\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/ecfe785188.png\" alt=\"Argencard\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/1aaf53f009.png\" alt=\"Cabal Débito\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/1279c76687.png\" alt=\"Provincia NET\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/a34223ab1a.png\" alt=\"Maestro\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/dc8fa6c066.png\" alt=\"Visa Débito\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/74dd55fb50.png\" alt=\"Pago Fácil\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/be977954be.png\" alt=\"Rapipago\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span></div><span style=\"font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: #F8F7DE\">ENVÍOS</span><div style=\"display: flex; flex-wrap: wrap; gap: 6px\" aria-label=\"Envíos\"><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 80px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/e890c634ca.png\" alt=\"Bluemail\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span></div></div>\n<div style=\"display: flex; flex-wrap: wrap; gap: 10px 18px; align-items: center\">\n<a href=\"/contacto/?order_cancellation_without_id=true\" style=\"display: inline-flex; align-items: center; min-height: 44px; padding: 0 16px; border-radius: 22px; border: 1.5px solid #F8F7DE; color: #F8F7DE; font-weight: 600; font-size: 14px; text-decoration: none\">Botón de arrepentimiento</a>\n<a href=\"/terminos-y-condiciones/\" style=\"color: #F8F7DE\">Términos y condiciones</a>\n<a href=\"/politica-de-privacidad/\" style=\"color: #F8F7DE\">Política de privacidad</a>\n<a href=\"/politica-de-devolucion/\" style=\"color: #F8F7DE\">Cambios y devoluciones</a>\n<a href=\"/nuestra-filosofia/\" style=\"color: #F8F7DE\">Quiénes somos</a>\n<a href=\"/compra-mayorista/\" style=\"color: #F8F7DE\">Compra mayorista</a>\n</div>\n<div style=\"display: flex; gap: 14px; align-items: flex-start\">\n<a href=\"http://qr.afip.gob.ar/?qr=2ixuvOLV6cM0JWPS6Zj6Yw,,\" target=\"_F960AFIPInfo\" rel=\"noopener\" style=\"flex-shrink: 0; display: block; width: 64px; background: #FFFFFF; border-radius: 6px; overflow: hidden\"><img src=\"https://www.afip.gob.ar/images/f960/DATAWEB.jpg\" alt=\"Data Fiscal\" border=\"0\" style=\"width: 64px; height: auto; display: block\"></a>\n<p style=\"margin: 0\">BRIOSOMA S.R.L. · CUIT 30-71906101-6 · IVA Responsable Inscripto · Nicaragua 4817, Ciudad Autónoma de Buenos Aires · <a href=\"mailto:info@briosoma.com.ar\" style=\"color: #F8F7DE\">info@briosoma.com.ar</a> · Tel. y WhatsApp <a href=\"https://wa.me/5491121686310\" style=\"color: #F8F7DE\">11 2168-6310</a></p>\n</div>\n<p style=\"margin: 0\">Defensa de las y los consumidores: para reclamos ingresá <a href=\"https://www.argentina.gob.ar/produccion/defensadelconsumidor/formulario\" style=\"color: #F8F7DE\">aquí</a>. En la Ciudad de Buenos Aires, línea gratuita 147.</p>\n<p style=\"margin: 0\">© 2026 BríoSoma. Precios en pesos argentinos con IVA incluido.</p>\n</div>\n</footer>\n</div>", logic: function (DCLogic, BS) {
class Component extends DCLogic {
  renderVals() { return { hasCart: false, cartCount: 0 }; }
}
var __r = Component.prototype.renderVals;
Component.prototype.renderVals = function () { return BS.enhance("Generico.dc.html", this, __r.call(this)); };
return Component; } });

(function(){function go(){try{BS.clarity();BS.start();}catch(e){document.documentElement.classList.add("bs-native");if(window.console)console.error("[BríoSoma]",e);}}if(document.readyState!=="loading"||document.getElementById("bs-root"))go();else document.addEventListener("DOMContentLoaded",go);document.addEventListener("DOMContentLoaded",function(){try{BS.refresh();}catch(e){}});document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest('a[href*="wa.me"]');if(a)BS.track("contact",{origen:"whatsapp"});},true);})();

/*! BríoSoma web · home */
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

BS.register("Home.dc.html", { tpl: "<div class=\"bs-page bs-page-home\" style=\"width: 100%; box-sizing: border-box; background: #FFFFFF; font-family: Montserrat, Arial, sans-serif; color: #36454F; font-size: 17px; line-height: 1.55\">\n\n<header style=\"display: flex; align-items: center; justify-content: space-between; padding: 14px 16px; border-bottom: 1px solid #E6E4CF; background: #FFFFFF\">\n<a href=\"/\" style=\"font-family: Lora, Georgia, serif; font-size: 22px; font-weight: 600; color: #17382C; text-decoration: none\">BríoSoma</a>\n<div style=\"display: flex; gap: 8px\">\n<a href=\"https://wa.me/5491121686310\" aria-label=\"Escribinos por WhatsApp\" style=\"width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; border-radius: 22px; background: #F8F7DE; color: #17382C\">\n<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.6-5.4A8.4 8.4 0 1 1 21 11.5z\"></path></svg>\n</a>\n<a href=\"/comprar/\" aria-label=\"Carrito\" onClick=\"{{ openCart }}\" style=\"width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; border-radius: 22px; background: #F8F7DE; color: #17382C; position: relative\">\n<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 4h2l2.4 11h11l2-8H6.2\"></path><circle cx=\"9\" cy=\"20\" r=\"1.3\"></circle><circle cx=\"18\" cy=\"20\" r=\"1.3\"></circle></svg>\n<sc-if value=\"{{ hasCart }}\" hint-placeholder-val=\"{{ false }}\">\n<span style=\"position: absolute; top: 2px; right: 2px; min-width: 18px; height: 18px; border-radius: 9px; background: #A86344; color: #FFFFFF; font-size: 11px; font-weight: 700; display: flex; align-items: center; justify-content: center\">{{ cartCount }}</span>\n</sc-if>\n</a>\n</div>\n</header>\n\n<section aria-label=\"Portada\" style=\"position: relative; height: 520px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr))\">\n<div style=\"background: #E9E8F2; overflow: hidden\"><video src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/laura-estudio-dia-movil.mp4\" poster=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/laura-estudio-dia-movil-poster.jpg\" autoplay muted loop playsinline aria-label=\"Laura, arquitecta, trabaja en su estudio con luz de tarde\" style=\"width: 100%; height: 100%; object-fit: cover; object-position: 50% center; display: block; background: #E9E8F2\"></video></div>\n<div style=\"background: #1F3A2E; overflow: hidden\"><video src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/laura-noche-movil.mp4\" poster=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/laura-noche-movil-poster.jpg\" autoplay muted loop playsinline aria-label=\"Laura lee de noche con luz de lámpara y se va a acostar tranquila\" style=\"width: 100%; height: 100%; object-fit: cover; object-position: 50% center; display: block; background: #1F3A2E\"></video></div>\n<div style=\"position: absolute; left: 16px; right: 16px; bottom: 24px; padding: 20px 18px; border-radius: 18px; background: rgba(255,255,255,0.94); display: flex; flex-direction: column; gap: 12px\">\n<h1 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 31px; line-height: 1.15; color: #17382C\">Claridad de día.<br>Descanso de noche.</h1>\n<p style=\"margin: 0; font-size: 16px\">Suplementos que acompañan el ritmo natural de tu cuerpo, las 24 horas.</p>\n<div style=\"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px\">\n<a href=\"/productos/briosoma-focus-suplemento-concentracion/\" style=\"display: flex; align-items: center; justify-content: center; height: 54px; border-radius: 27px; background: #17382C; color: #FFFFFF; font-weight: 600; text-decoration: none\">Mi día</a>\n<a href=\"/productos/briosoma-noctis/\" style=\"display: flex; align-items: center; justify-content: center; height: 54px; border-radius: 27px; background: #FFFFFF; border: 2px solid #17382C; color: #17382C; font-weight: 600; text-decoration: none\">Mi noche</a>\n</div>\n</div>\n</section>\n\n<section aria-label=\"Productos\" style=\"padding: 28px 0 12px; display: flex; flex-direction: column; gap: 12px\">\n<h2 style=\"margin: 0 16px; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 24px; color: #17382C\">Elegí tu momento del día</h2>\n<div style=\"display: flex; gap: 12px; overflow-x: auto; padding: 0 16px 8px\">\n<sc-for list=\"{{ products }}\" as=\"p\" hint-placeholder-count=\"3\">\n<div style=\"flex: 0 0 236px; border-radius: 16px; border: 1px solid #E6E4CF; overflow: hidden; display: flex; flex-direction: column\">\n<a href=\"{{ p.href }}\" style=\"{{ p.imgStyle }}; padding: 0; overflow: hidden\"><video src=\"{{ p.vsrc }}\" autoplay muted loop playsinline aria-label=\"{{ p.valt }}\" style=\"width: 100%; height: 100%; object-fit: cover; display: block; background: {{ p.vbg }}\"></video></a>\n<div style=\"padding: 12px 14px 14px; display: flex; flex-direction: column; gap: 4px\">\n<span style=\"{{ p.tagStyle }}\">{{ p.tag }}</span>\n<a href=\"{{ p.href }}\" style=\"font-weight: 600; font-size: 18px; color: #17382C; text-decoration: none\">{{ p.name }}</a>\n<span style=\"font-size: 14px\">{{ p.line }}</span>\n<span style=\"display: flex; justify-content: space-between; align-items: center; margin-top: 6px\">\n<span style=\"font-size: 14px\"><strong style=\"color: #A86344; font-size: 16px\">{{ p.perDay }}</strong> por día</span>\n<button type=\"button\" onClick=\"{{ p.add }}\" aria-label=\"{{ p.addLabel }}\" style=\"{{ p.btnStyle }}\">{{ p.btn }}</button>\n</span>\n<span style=\"font-size: 12px; color: #36454F\">{{ p.note }}</span>\n</div>\n</div>\n</sc-for>\n</div>\n</section>\n\n<section aria-label=\"Biorregulación Sistémica\" style=\"padding: 0 16px 8px\">\n<div style=\"border-radius: 20px; overflow: hidden; background: #17382C; color: #F8F7DE\">\n<div style=\"height: 300px; position: relative; background: #1F3A2E; overflow: hidden\"><sc-for list=\"{{ bioVids }}\" as=\"bv\" hint-placeholder-count=\"3\"><video src=\"{{ bv.src }}\" autoplay muted loop playsinline aria-label=\"{{ bv.label }}\" style=\"{{ bv.style }}\"></video></sc-for></div>\n<div style=\"padding: 20px 18px 22px; display: flex; flex-direction: column; gap: 10px; min-height: 210px\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #C9D6CC\">BIORREGULACIÓN SISTÉMICA · {{ bioNow.n }} DE 3</p>\n<p style=\"margin: 0; font-family: Lora, Georgia, serif; font-size: 27px; line-height: 1.2\">{{ bioNow.title }}</p>\n<p style=\"margin: 0; font-size: 16px\">{{ bioNow.text }}</p>\n<div style=\"display: flex; gap: 8px; margin-top: 6px\">\n<sc-for list=\"{{ bioDots }}\" as=\"d\" hint-placeholder-count=\"3\">\n<button type=\"button\" onClick=\"{{ d.pick }}\" aria-label=\"{{ d.label }}\" style=\"{{ d.style }}\"></button>\n</sc-for>\n</div>\n</div>\n</div>\n</section>\n\n<section id=\"autochequeo\" aria-label=\"Autochequeos e Índice de Autonomía\" style=\"padding: 28px 16px 20px; display: flex; flex-direction: column; gap: 14px\">\n<p style=\"margin: 0; font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: #A86344\">AUTOCHEQUEOS GRATIS · 2 MINUTOS</p>\n<h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 24px; color: #17382C\">¿Sabés cuál es tu Índice de Autonomía?</h2>\n<p style=\"margin: 0\">Es un número de 0 a 100 que muestra cuánto ayudan tus hábitos de hoy a que tu cuerpo sostenga su ritmo por sí mismo. Se arma con 8 autochequeos cortos, uno por cada pilar de tu día.</p>\n<div role=\"img\" aria-label=\"Ejemplo de Índice de Autonomía: 64 de 100. Descanso 58, energía mental 71 y ritmo 63. Faltan 5 pilares, que se suman de a uno cada 21 días.\" style=\"border-radius: 16px; background: #17382C; color: #F8F7DE; padding: 20px; display: flex; flex-direction: column; gap: 14px\">\n<div style=\"display: flex; flex-direction: column; gap: 4px\"><span style=\"font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: #E2B8A0\">EJEMPLO</span><span style=\"font-size: 15px; font-weight: 600\">Índice de Autonomía</span><span style=\"display: flex; align-items: baseline; gap: 6px\"><span style=\"font-family: Lora, Georgia, serif; font-size: 52px; font-weight: 600; line-height: 1\">64</span><span style=\"font-size: 15px\">de 100</span></span></div>\n<div style=\"display: flex; flex-direction: column; gap: 10px\">\n<div style=\"display: flex; flex-direction: column; gap: 5px\"><div style=\"display: flex; justify-content: space-between; font-size: 14px\"><span>Descanso</span><span style=\"font-weight: 600\">58</span></div><div style=\"height: 6px; border-radius: 3px; background: #37644D\"><div style=\"height: 6px; border-radius: 3px; background: #F8F7DE; width: 58%\"></div></div></div>\n<div style=\"display: flex; flex-direction: column; gap: 5px\"><div style=\"display: flex; justify-content: space-between; font-size: 14px\"><span>Energía mental</span><span style=\"font-weight: 600\">71</span></div><div style=\"height: 6px; border-radius: 3px; background: #37644D\"><div style=\"height: 6px; border-radius: 3px; background: #F8F7DE; width: 71%\"></div></div></div>\n<div style=\"display: flex; flex-direction: column; gap: 5px\"><div style=\"display: flex; justify-content: space-between; font-size: 14px\"><span>Ritmo</span><span style=\"font-weight: 600\">63</span></div><div style=\"height: 6px; border-radius: 3px; background: #37644D\"><div style=\"height: 6px; border-radius: 3px; background: #F8F7DE; width: 63%\"></div></div></div>\n<p style=\"margin: 2px 0 0; font-size: 13px; color: #D9D7C2\">+ 5 pilares que se suman de a uno, cada 21 días</p></div>\n</div>\n<p style=\"margin: 8px 0 0; font-weight: 600; font-size: 17px; color: #17382C\">Cómo funciona</p>\n<div style=\"display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px\">\n<sc-for list=\"{{ checkSteps }}\" as=\"s\" hint-placeholder-count=\"4\">\n<button type=\"button\" onClick=\"{{ s.pick }}\" style=\"{{ s.tabStyle }}\">{{ s.label }}</button>\n</sc-for>\n</div>\n<div style=\"height: 6px; border-radius: 3px; background: #E6E4CF\"><div style=\"{{ checkBar }}\"></div></div>\n<div style=\"height: 190px; border-radius: 14px; background: #F8F7DE; overflow: hidden\"><sc-if value=\"{{ checkNow.hasImg }}\"><img src=\"{{ checkNow.src }}\" alt=\"{{ checkNow.alt }}\" style=\"width: 100%; height: 100%; object-fit: cover; display: block\"></sc-if></div>\n<p style=\"margin: 0; font-weight: 600; color: #17382C\">{{ checkNow.title }}</p>\n<p style=\"margin: 0\">{{ checkNow.text }}</p>\n<p style=\"margin: 10px 0 0; font-weight: 600; font-size: 17px; color: #17382C\">Empezá por uno de estos</p>\n<div style=\"display: flex; flex-direction: column; gap: 8px\">\n<a href=\"/chequeo-descanso/\" style=\"display: flex; align-items: center; justify-content: space-between; min-height: 54px; padding: 0 18px; border-radius: 27px; background: #17382C; color: #FFFFFF; text-decoration: none; font-weight: 600\"><span>¿Cómo está tu descanso?</span><span aria-hidden=\"true\">→</span></a>\n<a href=\"/chequeo-energia/\" style=\"display: flex; align-items: center; justify-content: space-between; min-height: 54px; padding: 0 18px; border-radius: 27px; border: 2px solid #17382C; background: #FFFFFF; color: #17382C; text-decoration: none; font-weight: 600\"><span>¿Cómo está tu energía mental?</span><span aria-hidden=\"true\">→</span></a>\n<a href=\"/chequeo-ritmo/\" style=\"display: flex; align-items: center; justify-content: space-between; min-height: 54px; padding: 0 18px; border-radius: 27px; border: 2px solid #17382C; background: #FFFFFF; color: #17382C; text-decoration: none; font-weight: 600\"><span>¿Cómo está tu ritmo de día y de noche?</span><span aria-hidden=\"true\">→</span></a>\n</div>\n<p style=\"margin: 6px 0 0; font-weight: 600; color: #17382C\">Después, se abre uno nuevo cada 21 días</p>\n<ul style=\"list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px\"><li style=\"display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 44px; padding: 0 14px; border-radius: 12px; border: 1.5px dashed #C9C6AE; background: transparent; color: #4F5B55; font-size: 14px\"><span style=\"display: flex; align-items: center; gap: 8px\"><svg width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" aria-hidden=\"true\"><rect x=\"5\" y=\"11\" width=\"14\" height=\"10\" rx=\"2\"></rect><path d=\"M8 11V7a4 4 0 0 1 8 0v4\"></path></svg><span style=\"font-weight: 600; color: #17382C\">Movimiento</span></span><span>día 21</span></li><li style=\"display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 44px; padding: 0 14px; border-radius: 12px; border: 1.5px dashed #C9C6AE; background: transparent; color: #4F5B55; font-size: 14px\"><span style=\"display: flex; align-items: center; gap: 8px\"><svg width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" aria-hidden=\"true\"><rect x=\"5\" y=\"11\" width=\"14\" height=\"10\" rx=\"2\"></rect><path d=\"M8 11V7a4 4 0 0 1 8 0v4\"></path></svg><span style=\"font-weight: 600; color: #17382C\">Alimentación</span></span><span>día 42</span></li><li style=\"display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 44px; padding: 0 14px; border-radius: 12px; border: 1.5px dashed #C9C6AE; background: transparent; color: #4F5B55; font-size: 14px\"><span style=\"display: flex; align-items: center; gap: 8px\"><svg width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" aria-hidden=\"true\"><rect x=\"5\" y=\"11\" width=\"14\" height=\"10\" rx=\"2\"></rect><path d=\"M8 11V7a4 4 0 0 1 8 0v4\"></path></svg><span style=\"font-weight: 600; color: #17382C\">Estrés</span></span><span>día 63</span></li><li style=\"display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 44px; padding: 0 14px; border-radius: 12px; border: 1.5px dashed #C9C6AE; background: transparent; color: #4F5B55; font-size: 14px\"><span style=\"display: flex; align-items: center; gap: 8px\"><svg width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" aria-hidden=\"true\"><rect x=\"5\" y=\"11\" width=\"14\" height=\"10\" rx=\"2\"></rect><path d=\"M8 11V7a4 4 0 0 1 8 0v4\"></path></svg><span style=\"font-weight: 600; color: #17382C\">Vínculos</span></span><span>día 84</span></li><li style=\"display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 44px; padding: 0 14px; border-radius: 12px; border: 1.5px dashed #C9C6AE; background: transparent; color: #4F5B55; font-size: 14px\"><span style=\"display: flex; align-items: center; gap: 8px\"><svg width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" aria-hidden=\"true\"><rect x=\"5\" y=\"11\" width=\"14\" height=\"10\" rx=\"2\"></rect><path d=\"M8 11V7a4 4 0 0 1 8 0v4\"></path></svg><span style=\"font-weight: 600; color: #17382C\">Alcohol y tabaco</span></span><span>día 105</span></li></ul>\n<p style=\"margin: 0; font-size: 13px\">Los días se cuentan desde tu primer chequeo. Así trabajás un tema por vez.</p>\n<a href=\"/mis-chequeos/\" style=\"align-self: flex-start; font-size: 15px; color: #17382C; font-weight: 600; text-decoration: underline\">¿Ya hiciste alguno? Mirá tu índice en Mis chequeos →</a>\n<p style=\"margin: 0; font-size: 13px\">Es orientativo, no un diagnóstico. Cada resultado te da hábitos concretos para empezar.</p>\n</section>\n\n<section aria-label=\"La ciencia\" style=\"padding: 24px 16px; background: #F8F7DE; display: flex; flex-direction: column; gap: 14px\">\n<h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 24px; color: #17382C\">Lo que hay dentro de cada cápsula</h2>\n<div style=\"border-radius: 16px; overflow: hidden; background: #17382C\"><video src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/protocolo-capsulas-ingredientes-mobile.mp4\" autoplay muted loop playsinline aria-label=\"Las cápsulas de FOCUS y NOCTIS se abren y muestran sus ingredientes con su dosis\" style=\"width: 100%; aspect-ratio: 4 / 5; object-fit: cover; display: block; background: #17382C\"></video></div>\n<div style=\"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; padding: 4px; border-radius: 24px; background: #FFFFFF\">\n<sc-for list=\"{{ sciTabs }}\" as=\"t\" hint-placeholder-count=\"2\">\n<button type=\"button\" onClick=\"{{ t.pick }}\" style=\"{{ t.style }}\">{{ t.label }}</button>\n</sc-for>\n</div>\n<div style=\"display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px\">\n<sc-for list=\"{{ sciCards }}\" as=\"c\" hint-placeholder-count=\"6\">\n<div style=\"padding: 10px 8px; border-radius: 12px; background: #FFFFFF; display: flex; flex-direction: column; align-items: center; gap: 6px; text-align: center\">\n<div style=\"width: 56px; height: 56px; border-radius: 10px; background: #FFFFFF; display: flex; align-items: center; justify-content: center; font-size: 9px; color: #37644D; padding: 4px\"><img src=\"{{ c.src }}\" alt=\"{{ c.alt }}\" style=\"width: 100%; height: 100%; object-fit: contain; display: block\"></div>\n<span style=\"font-size: 13px; font-weight: 600; color: #17382C; line-height: 1.25\">{{ c.name }}</span>\n<span style=\"font-size: 12px\">{{ c.dose }}</span>\n</div>\n</sc-for>\n</div>\n<a href=\"/blog/\" style=\"font-weight: 600\">Ver cómo funciona cada ingrediente</a>\n</section>\n\n<section aria-label=\"Garantías\" style=\"padding: 20px 16px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px\">\n<div style=\"padding: 12px; border-radius: 12px; border: 1px solid #E6E4CF; font-size: 14px\"><strong style=\"color: #17382C\">RNPA en cada producto</strong><br>Suplementos dietarios registrados</div>\n<div style=\"padding: 12px; border-radius: 12px; border: 1px solid #E6E4CF; font-size: 14px\"><strong style=\"color: #17382C\">Laboratorio con RNE</strong><br>Buenas prácticas de manufactura</div>\n<div style=\"padding: 12px; border-radius: 12px; border: 1px solid #E6E4CF; font-size: 14px\"><strong style=\"color: #17382C\">Libre de gluten</strong><br>Cápsulas vegetales</div>\n<div style=\"padding: 12px; border-radius: 12px; border: 1px solid #E6E4CF; font-size: 14px\"><strong style=\"color: #17382C\">Garantía de 30 días</strong><br>En tu primera compra, sin devolver el frasco</div>\n</section>\n\n<section id=\"resenas\" style=\"padding: 16px; display: flex; flex-direction: column; gap: 10px\">\n<h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 24px; color: #17382C\">Lo que cuentan quienes ya lo probaron</h2><div data-bs-keep data-bs-rv=\"carrusel\" data-max=\"10\">\n<div style=\"display:flex;align-items:center;gap:14px\"><span style=\"font-family:Lora,Georgia,serif;font-size:44px;font-weight:600;color:#17382C;line-height:1\">4,7</span><div style=\"display:flex;flex-direction:column;gap:2px\"><span aria-hidden=\"true\" style=\"color:#C8963E;letter-spacing:1px;font-size:18px\">★★★★★<span style=\"color:#D9D7C2\"></span></span><span style=\"font-size:13px;color:#5B6B63\">40 reseñas de compradores, pedidas por WhatsApp después de cada envío</span></div></div><div style=\"display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:6px;-webkit-overflow-scrolling:touch\"><article style=\"flex:0 0 78%;scroll-snap-align:start;background:#FAF7F0;border:1px solid #E4E9E2;border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:8px\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/bbd5965de2.jpg\" alt=\"Foto de M. L. con su frasco\" style=\"width:calc(100% + 32px);margin:-16px -16px 0;height:170px;object-fit:cover;display:block;border-radius:14px 14px 0 0\"><span style=\"font-size:12px;font-weight:600;color:#17382C;background:#EEF1EA;border-radius:999px;padding:2px 8px;align-self:flex-start\">NOCTIS</span><span aria-hidden=\"true\" style=\"color:#C8963E;letter-spacing:1px;font-size:15px\">★★★★★<span style=\"color:#D9D7C2\"></span></span><p style=\"margin:0;font-size:15px;line-height:1.5;color:#36454F;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden\">100% RECOMENDABLE!!!!</p><p style=\"margin:auto 0 0;font-size:12px;color:#5B6B63\">M. L. · Compra verificada · oct 2026</p></article><article style=\"flex:0 0 78%;scroll-snap-align:start;background:#FAF7F0;border:1px solid #E4E9E2;border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:8px\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/90d9e3bd53.jpg\" alt=\"Foto de Diego A. con su frasco\" style=\"width:calc(100% + 32px);margin:-16px -16px 0;height:170px;object-fit:cover;display:block;border-radius:14px 14px 0 0\"><span style=\"font-size:12px;font-weight:600;color:#17382C;background:#EEF1EA;border-radius:999px;padding:2px 8px;align-self:flex-start\">FOCUS</span><span aria-hidden=\"true\" style=\"color:#C8963E;letter-spacing:1px;font-size:15px\">★★★★★<span style=\"color:#D9D7C2\"></span></span><p style=\"margin:0;font-size:15px;line-height:1.5;color:#36454F;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden\">Noto que llego a la tarde con la cabeza despejada y también mejoró mi concentración y memoria de corto plazo. Excelente producto.</p><p style=\"margin:auto 0 0;font-size:12px;color:#5B6B63\">Diego A. · Compra verificada · jul 2026</p></article><article style=\"flex:0 0 78%;scroll-snap-align:start;background:#FAF7F0;border:1px solid #E4E9E2;border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:8px\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/adc85655de.jpg\" alt=\"Foto de Diego A. con su frasco\" style=\"width:calc(100% + 32px);margin:-16px -16px 0;height:170px;object-fit:cover;display:block;border-radius:14px 14px 0 0\"><span style=\"font-size:12px;font-weight:600;color:#17382C;background:#EEF1EA;border-radius:999px;padding:2px 8px;align-self:flex-start\">NOCTIS</span><span aria-hidden=\"true\" style=\"color:#C8963E;letter-spacing:1px;font-size:15px\">★★★★★<span style=\"color:#D9D7C2\"></span></span><p style=\"margin:0;font-size:15px;line-height:1.5;color:#36454F;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden\">Excelente producto. Noto que me ha facilitado volver a conciliar el sueño si me despierto a la noche, ya no me desvelo. Y también me despierto a la mañana con la sensación de haber descansado profundamente.</p><p style=\"margin:auto 0 0;font-size:12px;color:#5B6B63\">Diego A. · Compra verificada · jul 2026</p></article><article style=\"flex:0 0 78%;scroll-snap-align:start;background:#FAF7F0;border:1px solid #E4E9E2;border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:8px\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/8470348c59.jpg\" alt=\"Foto de Natalia F. con su frasco\" style=\"width:calc(100% + 32px);margin:-16px -16px 0;height:170px;object-fit:cover;display:block;border-radius:14px 14px 0 0\"><span style=\"font-size:12px;font-weight:600;color:#17382C;background:#EEF1EA;border-radius:999px;padding:2px 8px;align-self:flex-start\">NOCTIS</span><span aria-hidden=\"true\" style=\"color:#C8963E;letter-spacing:1px;font-size:15px\">★★★★★<span style=\"color:#D9D7C2\"></span></span><p style=\"margin:0;font-size:15px;line-height:1.5;color:#36454F;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden\">Excelente producto, a los pocos días de empezar a tomarlo sentí que el cuerpo se relajaba por completo al dormir y me levantaba más descansada. Lo recomiendo</p><p style=\"margin:auto 0 0;font-size:12px;color:#5B6B63\">Natalia F. · Compra verificada · jun 2026</p></article><article style=\"flex:0 0 78%;scroll-snap-align:start;background:#FAF7F0;border:1px solid #E4E9E2;border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:8px\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/5df50fe673.jpg\" alt=\"Foto de Rodolfo R. con su frasco\" style=\"width:calc(100% + 32px);margin:-16px -16px 0;height:170px;object-fit:cover;display:block;border-radius:14px 14px 0 0\"><span style=\"font-size:12px;font-weight:600;color:#17382C;background:#EEF1EA;border-radius:999px;padding:2px 8px;align-self:flex-start\">FOCUS</span><span aria-hidden=\"true\" style=\"color:#C8963E;letter-spacing:1px;font-size:15px\">★★★<span style=\"color:#D9D7C2\">★★</span></span><p style=\"margin:0;font-size:15px;line-height:1.5;color:#36454F;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden\">Buen producto, le falta un poco de energía. Lo voy a repetir.</p><p style=\"margin:auto 0 0;font-size:12px;color:#5B6B63\">Rodolfo R. · Compra verificada · mar 2026</p></article><article style=\"flex:0 0 78%;scroll-snap-align:start;background:#FAF7F0;border:1px solid #E4E9E2;border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:8px\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/435c0dc064.jpg\" alt=\"Foto de Clara R. con su frasco\" style=\"width:calc(100% + 32px);margin:-16px -16px 0;height:170px;object-fit:cover;display:block;border-radius:14px 14px 0 0\"><span style=\"font-size:12px;font-weight:600;color:#17382C;background:#EEF1EA;border-radius:999px;padding:2px 8px;align-self:flex-start\">FOCUS</span><span aria-hidden=\"true\" style=\"color:#C8963E;letter-spacing:1px;font-size:15px\">★★★★★<span style=\"color:#D9D7C2\"></span></span><p style=\"margin:0;font-size:15px;line-height:1.5;color:#36454F;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden\">Excelente producto! Me ayuda a mantenerme activa en el trabajo y con claridad mental.</p><p style=\"margin:auto 0 0;font-size:12px;color:#5B6B63\">Clara R. · Compra verificada · mar 2026</p></article><article style=\"flex:0 0 78%;scroll-snap-align:start;background:#FAF7F0;border:1px solid #E4E9E2;border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:8px\"><span style=\"font-size:12px;font-weight:600;color:#17382C;background:#EEF1EA;border-radius:999px;padding:2px 8px;align-self:flex-start\">NOCTIS</span><span aria-hidden=\"true\" style=\"color:#C8963E;letter-spacing:1px;font-size:15px\">★★★★★<span style=\"color:#D9D7C2\"></span></span><p style=\"margin:0;font-size:15px;line-height:1.5;color:#36454F;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden\">Muy buena atención y llegó rápido</p><p style=\"margin:auto 0 0;font-size:12px;color:#5B6B63\">Lourdes Y. · Compra verificada · sep 2026</p></article><article style=\"flex:0 0 78%;scroll-snap-align:start;background:#FAF7F0;border:1px solid #E4E9E2;border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:8px\"><span style=\"font-size:12px;font-weight:600;color:#17382C;background:#EEF1EA;border-radius:999px;padding:2px 8px;align-self:flex-start\">NOCTIS</span><span aria-hidden=\"true\" style=\"color:#C8963E;letter-spacing:1px;font-size:15px\">★★★<span style=\"color:#D9D7C2\">★★</span></span><p style=\"margin:0;font-size:15px;line-height:1.5;color:#36454F;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden\">Lo estuve tomando dos semanas dos cápsulas y me mejoró los despertares pero la calidad del sueño no fue buena y me daba una resaca en el día, difícil de explicar, como si estuviera despierto y dormido a la vez. Ahora pasé a una cápsula y le agrego otra de glicinato de magnesio solo, de esta forma va mejor</p><p style=\"margin:auto 0 0;font-size:12px;color:#5B6B63\">Gustavo M. · Compra verificada · ago 2026</p></article></div>\n</div></section>\n\n<section aria-label=\"Preguntas\" style=\"padding: 16px 16px 28px; display: flex; flex-direction: column; gap: 10px\">\n<h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 24px; color: #17382C\">¿Tenés una pregunta?</h2>\n<p style=\"margin: 0; font-size: 15px\">Tocá una y te respondemos al instante, o <a href=\"https://wa.me/5491121686310\" data-bs-chat=\"1\" style=\"color: #17382C; font-weight: 600; text-decoration: underline\">escribí la tuya en el chat</a> (el globo de abajo a la derecha).</p>\n<sc-for list=\"{{ faqs }}\" as=\"f\" hint-placeholder-count=\"4\">\n<a href=\"{{ f.href }}\" style=\"display: flex; align-items: center; justify-content: space-between; min-height: 52px; padding: 10px 16px; border-radius: 26px; border: 1.5px solid #17382C; color: #17382C; text-decoration: none; font-weight: 500\">\n<span>{{ f.q }}</span>\n<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" aria-hidden=\"true\"><path d=\"M9 6l6 6-6 6\"></path></svg>\n</a>\n</sc-for>\n</section>\n\n<footer style=\"padding: 24px 16px 40px; background: #17382C; color: #F8F7DE; display: flex; flex-direction: column; gap: 10px\">\n<p style=\"margin: 0; font-family: Lora, Georgia, serif; font-size: 21px\">Un hábito por semana, en tu mail</p>\n<p style=\"margin: 0; font-size: 15px\">Te mandamos el autochequeo que elijas y, cada semana, un hábito simple para tu día y tu noche.</p>\n<label for=\"mail-h\" style=\"font-size: 14px\">Tu mail</label>\n<input id=\"mail-h\" type=\"email\" placeholder=\"nombre@mail.com\" style=\"height: 48px; border-radius: 10px; border: none; padding: 0 12px; font-size: 16px; font-family: Montserrat, Arial, sans-serif\">\n<a href=\"#\" onClick=\"{{ subscribe }}\" style=\"display: flex; align-items: center; justify-content: center; height: 52px; border-radius: 26px; background: #A86344; color: #FFFFFF; font-weight: 600; text-decoration: none\">Quiero recibirlo</a>\n<div style=\"height: 1px; background: #37644D; margin: 14px 0 6px\"></div>\n<div style=\"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; font-size: 15px\">\n<a href=\"/productos/briosoma-focus-suplemento-concentracion/\" style=\"color: #F8F7DE\">FOCUS</a>\n<a href=\"/blog/\" style=\"color: #F8F7DE\">La ciencia</a>\n<a href=\"/productos/briosoma-noctis/\" style=\"color: #F8F7DE\">NOCTIS</a>\n<a href=\"/politica-de-devolucion/\" style=\"color: #F8F7DE\">Envíos y cambios</a>\n<a href=\"/productos/protocolo-circadiano/\" style=\"color: #F8F7DE\">Protocolo Circadiano</a>\n<a href=\"https://wa.me/5491121686310\" style=\"color: #F8F7DE\">Ayuda por WhatsApp</a>\n</div>\n<div style=\"grid-column: 1 / -1; margin-top: 18px; padding-top: 18px; border-top: 1px solid #37644D; display: flex; flex-direction: column; gap: 12px; font-size: 13px; line-height: 1.5; color: #C9D6CC\">\n<div style=\"display: flex; flex-direction: column; gap: 8px\"><span style=\"font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: #F8F7DE\">MEDIOS DE PAGO</span><div style=\"display: flex; flex-wrap: wrap; gap: 6px\" aria-label=\"Medios de pago\"><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/b937c93e17.png\" alt=\"Mercado Pago\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/87b57bba3d.png\" alt=\"Visa\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/edc90be409.png\" alt=\"Mastercard\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/ca19bde2c0.png\" alt=\"American Express\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/80c0ff649b.png\" alt=\"Diners Club\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/af7006e633.png\" alt=\"Banelco\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/5828757099.png\" alt=\"Cabal\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/99f1091980.png\" alt=\"Link\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/b8960ea4d0.png\" alt=\"Naranja X\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/bc11b1d0be.png\" alt=\"Nativa\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/02419fec81.png\" alt=\"Cencosud\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/ecfe785188.png\" alt=\"Argencard\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/1aaf53f009.png\" alt=\"Cabal Débito\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/1279c76687.png\" alt=\"Provincia NET\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/a34223ab1a.png\" alt=\"Maestro\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/dc8fa6c066.png\" alt=\"Visa Débito\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/74dd55fb50.png\" alt=\"Pago Fácil\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/be977954be.png\" alt=\"Rapipago\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span></div><span style=\"font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: #F8F7DE\">ENVÍOS</span><div style=\"display: flex; flex-wrap: wrap; gap: 6px\" aria-label=\"Envíos\"><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 80px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/e890c634ca.png\" alt=\"Bluemail\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span></div></div>\n<div style=\"display: flex; flex-wrap: wrap; gap: 10px 18px; align-items: center\">\n<a href=\"/contacto/?order_cancellation_without_id=true\" style=\"display: inline-flex; align-items: center; min-height: 44px; padding: 0 16px; border-radius: 22px; border: 1.5px solid #F8F7DE; color: #F8F7DE; font-weight: 600; font-size: 14px; text-decoration: none\">Botón de arrepentimiento</a>\n<a href=\"/terminos-y-condiciones/\" style=\"color: #F8F7DE\">Términos y condiciones</a>\n<a href=\"/politica-de-privacidad/\" style=\"color: #F8F7DE\">Política de privacidad</a>\n<a href=\"/politica-de-devolucion/\" style=\"color: #F8F7DE\">Cambios y devoluciones</a>\n<a href=\"/nuestra-filosofia/\" style=\"color: #F8F7DE\">Quiénes somos</a>\n<a href=\"/compra-mayorista/\" style=\"color: #F8F7DE\">Compra mayorista</a>\n</div>\n<div style=\"display: flex; gap: 14px; align-items: flex-start\">\n<a href=\"http://qr.afip.gob.ar/?qr=2ixuvOLV6cM0JWPS6Zj6Yw,,\" target=\"_F960AFIPInfo\" rel=\"noopener\" style=\"flex-shrink: 0; display: block; width: 64px; background: #FFFFFF; border-radius: 6px; overflow: hidden\"><img src=\"https://www.afip.gob.ar/images/f960/DATAWEB.jpg\" alt=\"Data Fiscal\" border=\"0\" style=\"width: 64px; height: auto; display: block\"></a>\n<p style=\"margin: 0\">BRIOSOMA S.R.L. · CUIT 30-71906101-6 · IVA Responsable Inscripto · Nicaragua 4817, Ciudad Autónoma de Buenos Aires · <a href=\"mailto:info@briosoma.com.ar\" style=\"color: #F8F7DE\">info@briosoma.com.ar</a> · Tel. y WhatsApp <a href=\"https://wa.me/5491121686310\" style=\"color: #F8F7DE\">11 2168-6310</a></p>\n</div>\n<p style=\"margin: 0\">Defensa de las y los consumidores: para reclamos ingresá <a href=\"https://www.argentina.gob.ar/produccion/defensadelconsumidor/formulario\" style=\"color: #F8F7DE\">aquí</a>. En la Ciudad de Buenos Aires, línea gratuita 147.</p>\n<p style=\"margin: 0\">© 2026 BríoSoma. Precios en pesos argentinos con IVA incluido.</p>\n</div>\n</footer>\n</div>", logic: function (DCLogic, BS) {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { bio: 0, bioManual: false, check: 0, checkManual: false, sci: 'focus', added: {} };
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
          new IntersectionObserver((es) => es.forEach((e) => {
            if (e.isIntersecting) { go(); } else { v.pause(); }
          }), { threshold: 0.2 }).observe(v);
        }
        go();
      });
    };
    this.startVideos();
    this.videoTimer = setInterval(this.startVideos, 1000);
    this.timer = setInterval(() => {
      const next = {};
      if (!this.state.bioManual) next.bio = (this.state.bio + 1) % 3;
      if (!this.state.checkManual) next.check = (this.state.check + 1) % 4;
      if (Object.keys(next).length) this.setState(next);
    }, 4000);
  }
  componentWillUnmount() { clearInterval(this.timer); clearInterval(this.videoTimer); }
  renderVals() {
    const raw = [
      { id: 'focus', tag: 'TU DÍA', name: 'FOCUS', line: 'Claridad y energía sostenida', perDay: 'ARS 1.320', href: '/productos/briosoma-focus-suplemento-concentracion/', img: 'Frasco FOCUS girando', vsrc: 'https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/980351cb0a.mp4', valt: 'Frasco de FOCUS girando despacio', vbg: '#EBE5E0', bg: '#E9E8F2', fg: '#36454F', tagColor: '#5E5A8B', note: 'El + agrega el trimestral' },
      { id: 'noctis', tag: 'TU NOCHE', name: 'NOCTIS', line: 'Un descanso profundo', perDay: 'ARS 1.320', href: '/productos/briosoma-noctis/', img: 'Frasco NOCTIS girando', vsrc: 'https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/noctis-frasco-loop.mp4', valt: 'Frasco de NOCTIS girando despacio', vbg: '#1F3A2E', bg: '#1F3A2E', fg: '#F8F7DE', tagColor: '#37644D', note: 'El + agrega el trimestral' },
      { id: 'proto', tag: 'DÍA Y NOCHE', name: 'Protocolo Circadiano', line: 'FOCUS + NOCTIS juntos', perDay: 'ARS 2.376', href: '/productos/protocolo-circadiano/', img: 'Los dos frascos juntos', vsrc: 'https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/bc8768c970.mp4', valt: 'Los frascos de FOCUS y NOCTIS juntos', vbg: '#F8F7DE', bg: '#F8F7DE', fg: '#36454F', tagColor: '#A86344', note: 'El + agrega el trimestral' }
    ];
    const products = raw.map((p) => {
      const on = !!this.state.added[p.id];
      return {
        ...p,
        imgStyle: 'height: 170px; background: ' + p.bg + '; color: ' + p.fg + '; display: flex; align-items: center; justify-content: center; text-align: center; font-size: 12px; padding: 8px; text-decoration: none;',
        tagStyle: 'font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: ' + p.tagColor + ';',
        btn: on ? '✓' : '+',
        addLabel: on ? p.name + ' agregado al carrito' : 'Agregar ' + p.name + ' al carrito',
        btnStyle: 'width: 44px; height: 44px; border-radius: 22px; border: none; cursor: pointer; font-size: 22px; font-family: Montserrat, Arial, sans-serif; color: #FFFFFF; background: ' + (on ? '#37644D' : '#17382C') + ';',
        add: () => this.setState({ added: { ...this.state.added, [p.id]: true } })
      };
    });
    const cartCount = Object.keys(this.state.added).length;
    const bio = [
      { title: 'No forzamos al cuerpo. Le damos con qué.', text: 'Tu organismo ya sabe regular su energía y su descanso. Nosotros le aportamos los nutrientes y cofactores que usa para hacerlo.', video: 'Loop: hojas que crecen solas', src: 'https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/bio-brotes-loop-16x9.mp4' },
      { title: 'Varias vías a la vez, en armonía.', text: 'Cada fórmula combina ingredientes que actúan en distintos procesos del organismo, en lugar de uno solo a la fuerza.', video: 'Loop: ondas que se acompasan', src: 'https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/bio-ondas-loop-16x9.mp4' },
      { title: 'Tu autonomía, el objetivo.', text: 'Acompañamos al cuerpo durante un ciclo de 90 días, junto con hábitos que lo sostienen después.', video: 'Loop: un camino que se abre', src: 'https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/bio-sendero-loop-16x9.mp4' }
    ];
    const bioDots = bio.map((b, i) => ({
      label: 'Ver idea ' + (i + 1) + ' de 3',
      style: 'height: 10px; border-radius: 5px; border: none; cursor: pointer; padding: 0; ' + (this.state.bio === i ? 'width: 28px; background: #F8F7DE;' : 'width: 10px; background: #37644D;'),
      pick: () => this.setState({ bio: i, bioManual: true })
    }));
    const checks = [
      { label: 'Empezás', title: 'Elegí descanso, energía o ritmo', text: '8 preguntas, una por pantalla. Te lleva 2 minutos y no pide ningún dato para empezar.', src: 'https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/071d648f25.jpg', alt: 'Una mano responde en el celular', hasImg: true, noImg: false },
      { label: 'Tu índice', title: 'Tu resultado, al instante', text: 'Ves el índice de ese pilar, de 0 a 100, y los hábitos que más te pueden ayudar, ordenados para tu caso.', src: 'https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/2f01964604.jpg', alt: 'Pantalla del resultado del autochequeo: índice de descanso 67 de 100', hasImg: true, noImg: false },
      { label: '21 días', title: 'Repetís y sumás un pilar', text: 'Si guardás tu resultado con tu mail, a los 21 días te avisamos para repetirlo y ver cómo cambió. En cada vuelta se abre un pilar nuevo.', src: 'https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/3e8252e9db.jpg', alt: 'Una lista de hábitos tildados', hasImg: true, noImg: false },
      { label: 'Tu panel', title: 'Tu Índice de Autonomía', text: 'En Mis chequeos ves todos tus pilares juntos. El índice es el promedio de los que ya hiciste: se completa con cada pilar nuevo y sube cuando mejoran tus hábitos.', src: 'https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/6b92eaa629.jpg', alt: 'La misma persona, plena, tres meses después', hasImg: true, noImg: false }
    ];
    const checkSteps = checks.map((s, i) => ({
      ...s,
      tabStyle: 'min-height: 44px; border-radius: 22px; font-size: 12px; font-weight: 600; cursor: pointer; padding: 0 2px; font-family: Montserrat, Arial, sans-serif; ' + (this.state.check === i ? 'background: #17382C; color: #FFFFFF; border: 1.5px solid #17382C;' : 'background: #FFFFFF; color: #17382C; border: 1.5px solid #D9D7C2;'),
      pick: () => this.setState({ check: i, checkManual: true })
    }));
    const sciData = {
      focus: [
        { name: 'Centella asiática', dose: '500 mg', art: 'Planta', src: 'https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/focus-centella.png', alt: 'Dibujo de la planta de centella' },
        { name: 'Ginseng', dose: '200 mg', art: 'Raíz', src: 'https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/focus-ginseng.png', alt: 'Dibujo de la raíz de ginseng' },
        { name: 'Ginkgo biloba', dose: '120 mg', art: 'Hoja', src: 'https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/focus-ginkgo.png', alt: 'Dibujo de hojas de ginkgo' },
        { name: 'Melena de León', dose: '100 mg', art: 'Hongo', src: 'https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/focus-melena-de-leon.png', alt: 'Dibujo del hongo melena de león' },
        { name: 'Vitamina B6', dose: '6 mg', art: 'Molécula', src: 'https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/17e3e65e5e.png', alt: 'Estructura química de la vitamina B6' },
        { name: 'Vitamina B12', dose: '10 µg', art: 'Molécula', src: 'https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/b2b23fc2a0.png', alt: 'Estructura química de la vitamina B12 (metilcobalamina)' }
      ],
      noctis: [
        { name: 'Magnesio glicinato', dose: '260 mg', art: 'Molécula', src: 'https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/f2baa2f393.png', alt: 'Estructura química del glicinato de magnesio' },
        { name: 'L-triptófano', dose: '250 mg', art: 'Molécula', src: 'https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/ed4f347f65.png', alt: 'Estructura química del L-triptófano' },
        { name: 'L-teanina', dose: '200 mg', art: 'Molécula', src: 'https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/816520fefd.png', alt: 'Estructura química de la L-teanina' },
        { name: 'Melisa', dose: '140 mg', art: 'Planta', src: 'https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/noctis-melisa.png', alt: 'Dibujo de una rama de melisa' },
        { name: 'Zinc glicinato', dose: '30 mg', art: 'Molécula', src: 'https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/33d5c8fc7c.png', alt: 'Estructura química del glicinato de zinc' },
        { name: 'Vitamina B6', dose: '1,3 mg', art: 'Molécula', src: 'https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/e1d079aab0.png', alt: 'Estructura química de la vitamina B6' }
      ]
    };
    const sciTabs = [{ id: 'focus', label: 'FOCUS' }, { id: 'noctis', label: 'NOCTIS' }].map((t) => ({
      ...t,
      style: 'min-height: 44px; border-radius: 22px; border: none; cursor: pointer; font-weight: 600; font-size: 15px; font-family: Montserrat, Arial, sans-serif; ' + (this.state.sci === t.id ? 'background: #17382C; color: #FFFFFF;' : 'background: transparent; color: #17382C;'),
      pick: () => this.setState({ sci: t.id })
    }));
    const qs = ['¿Cuál me conviene, FOCUS o NOCTIS?', '¿Puedo tomar los dos juntos?', '¿Lo puedo tomar con mi medicación?', '¿Cuánto tarda el envío a mi ciudad?'];
    const faqs = qs.map((q) => ({ q, href: 'https://wa.me/5491121686310?text=' + encodeURIComponent('Hola, tengo una pregunta: ' + q) }));
    const n = this.state.bio;
    return {
      products,
      cartCount,
      hasCart: cartCount > 0,
      bioNow: { ...bio[n], n: n + 1 }, bioVids: bio.map((b, i) => ({ src: b.src, label: b.video.replace('Loop: ', 'Video: '), style: 'position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; transition: opacity 0.8s ease; opacity: ' + (i === n ? 1 : 0) })),
      bioDots,
      checkSteps,
      checkNow: checks[this.state.check],
      checkBar: 'height: 6px; border-radius: 3px; background: #A86344; width: ' + ((this.state.check + 1) * 25) + '%;',
      sciTabs,
      sciCards: sciData[this.state.sci],
      faqs
    };
  }
}
var __r = Component.prototype.renderVals;
Component.prototype.renderVals = function () { return BS.enhance("Home.dc.html", this, __r.call(this)); };
return Component; } });
BS.register("HomePC.dc.html", { tpl: "<div class=\"bs-page bs-page-homepc\" style=\"width: 100%; max-width: 1440px; margin: 0 auto; box-sizing: border-box; background: #FFFFFF; font-family: Montserrat, Arial, sans-serif; color: #36454F; font-size: 18px; line-height: 1.55\">\n\n<header style=\"display: flex; align-items: center; justify-content: space-between; padding: 18px 64px; border-bottom: 1px solid #E6E4CF\">\n<a href=\"/\" style=\"font-family: Lora, Georgia, serif; font-size: 26px; font-weight: 600; color: #17382C; text-decoration: none\">BríoSoma</a>\n<nav style=\"display: flex; gap: 32px; font-size: 16px; font-weight: 500\">\n<a href=\"/productos/briosoma-focus-suplemento-concentracion/\" style=\"text-decoration: none\">FOCUS</a>\n<a href=\"/productos/briosoma-noctis/\" style=\"text-decoration: none\">NOCTIS</a>\n<a href=\"/productos/protocolo-circadiano/\" style=\"text-decoration: none\">Protocolo Circadiano</a>\n<a href=\"#autochequeo\" style=\"text-decoration: none\">Autochequeos</a>\n<a href=\"#ciencia\" style=\"text-decoration: none\">La ciencia</a>\n</nav>\n<div style=\"display: flex; gap: 10px\">\n<a href=\"https://wa.me/5491121686310\" aria-label=\"Escribinos por WhatsApp\" style=\"width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; border-radius: 22px; background: #F8F7DE; color: #17382C\"><svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.6-5.4A8.4 8.4 0 1 1 21 11.5z\"></path></svg></a>\n<a href=\"/comprar/\" aria-label=\"Carrito\" onClick=\"{{ openCart }}\" style=\"width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; border-radius: 22px; background: #F8F7DE; color: #17382C; position: relative\"><svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 4h2l2.4 11h11l2-8H6.2\"></path><circle cx=\"9\" cy=\"20\" r=\"1.3\"></circle><circle cx=\"18\" cy=\"20\" r=\"1.3\"></circle></svg>\n<sc-if value=\"{{ hasCart }}\" hint-placeholder-val=\"{{ false }}\"><span style=\"position: absolute; top: 2px; right: 2px; min-width: 18px; height: 18px; border-radius: 9px; background: #A86344; color: #FFFFFF; font-size: 11px; font-weight: 700; display: flex; align-items: center; justify-content: center\">{{ cartCount }}</span></sc-if>\n</a>\n</div>\n</header>\n\n<section aria-label=\"Portada\" style=\"position: relative; height: 640px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr))\">\n<div style=\"background: #E9E8F2; overflow: hidden\"><video src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/laura-estudio-dia-loop.mp4\" poster=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/laura-estudio-dia-poster.jpg\" autoplay muted loop playsinline aria-label=\"Laura, arquitecta, trabaja en su estudio con luz de tarde\" style=\"width: 100%; height: 100%; object-fit: cover; object-position: 40% center; display: block; background: #E9E8F2\"></video></div>\n<div style=\"background: #1F3A2E; overflow: hidden\"><video src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/laura-noche-loop.mp4\" poster=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/laura-noche-poster.jpg\" autoplay muted loop playsinline aria-label=\"Laura lee de noche con luz de lámpara y se va a acostar tranquila\" style=\"width: 100%; height: 100%; object-fit: cover; object-position: 35% center; display: block; background: #1F3A2E\"></video></div>\n<div style=\"position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); width: 560px; padding: 40px 44px; border-radius: 24px; background: rgba(255,255,255,0.95); display: flex; flex-direction: column; gap: 16px; text-align: center\">\n<h1 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 52px; line-height: 1.1; color: #17382C\">Claridad de día.<br>Descanso de noche.</h1>\n<p style=\"margin: 0; font-size: 19px\">Suplementos que acompañan el ritmo natural de tu cuerpo, las 24 horas.</p>\n<div style=\"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; margin-top: 6px\">\n<a href=\"/productos/briosoma-focus-suplemento-concentracion/\" style=\"display: flex; align-items: center; justify-content: center; height: 58px; border-radius: 29px; background: #17382C; color: #FFFFFF; font-weight: 600; text-decoration: none\">Mi día</a>\n<a href=\"/productos/briosoma-noctis/\" style=\"display: flex; align-items: center; justify-content: center; height: 58px; border-radius: 29px; background: #FFFFFF; border: 2px solid #17382C; color: #17382C; font-weight: 600; text-decoration: none\">Mi noche</a>\n</div>\n</div>\n</section>\n\n<section aria-label=\"Productos\" style=\"padding: 72px 64px 40px; display: flex; flex-direction: column; gap: 24px\">\n<h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 36px; color: #17382C\">Elegí tu momento del día</h2>\n<div style=\"display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px\">\n<sc-for list=\"{{ products }}\" as=\"p\" hint-placeholder-count=\"3\">\n<div style=\"border-radius: 20px; border: 1px solid #E6E4CF; overflow: hidden; display: flex; flex-direction: column\">\n<a href=\"{{ p.href }}\" style=\"{{ p.imgStyle }}; padding: 0; overflow: hidden\"><video src=\"{{ p.vsrc }}\" autoplay muted loop playsinline aria-label=\"{{ p.valt }}\" style=\"width: 100%; height: 100%; object-fit: cover; display: block; background: {{ p.vbg }}\"></video></a>\n<div style=\"padding: 18px 22px 22px; display: flex; flex-direction: column; gap: 6px\">\n<span style=\"{{ p.tagStyle }}\">{{ p.tag }}</span>\n<a href=\"{{ p.href }}\" style=\"font-weight: 600; font-size: 22px; color: #17382C; text-decoration: none\">{{ p.name }}</a>\n<span style=\"font-size: 16px\">{{ p.line }}</span>\n<span style=\"display: flex; justify-content: space-between; align-items: center; margin-top: 8px\">\n<span style=\"font-size: 15px\"><strong style=\"color: #A86344; font-size: 19px\">{{ p.perDay }}</strong> por día</span>\n<button type=\"button\" onClick=\"{{ p.add }}\" aria-label=\"{{ p.addLabel }}\" style=\"{{ p.btnStyle }}\">{{ p.btn }}</button>\n</span>\n<span style=\"font-size: 13px\">{{ p.note }}</span>\n</div>\n</div>\n</sc-for>\n</div>\n</section>\n\n<section aria-label=\"Biorregulación Sistémica\" style=\"padding: 40px 64px\">\n<div style=\"border-radius: 28px; overflow: hidden; background: #17382C; color: #F8F7DE; display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); min-height: 520px\">\n<div style=\"min-height: 520px; position: relative; background: #1F3A2E; overflow: hidden\"><sc-for list=\"{{ bioVids }}\" as=\"bv\" hint-placeholder-count=\"3\"><video src=\"{{ bv.src }}\" autoplay muted loop playsinline aria-label=\"{{ bv.label }}\" style=\"{{ bv.style }}\"></video></sc-for></div>\n<div style=\"padding: 56px 56px; display: flex; flex-direction: column; justify-content: center; gap: 18px\">\n<p style=\"margin: 0; font-size: 14px; font-weight: 600; letter-spacing: 0.08em; color: #C9D6CC\">BIORREGULACIÓN SISTÉMICA · {{ bioNow.n }} DE 3</p>\n<p style=\"margin: 0; font-family: Lora, Georgia, serif; font-size: 40px; line-height: 1.15\">{{ bioNow.title }}</p>\n<p style=\"margin: 0; font-size: 19px\">{{ bioNow.text }}</p>\n<div style=\"display: flex; gap: 10px; margin-top: 8px\">\n<sc-for list=\"{{ bioDots }}\" as=\"d\" hint-placeholder-count=\"3\">\n<button type=\"button\" onClick=\"{{ d.pick }}\" aria-label=\"{{ d.label }}\" style=\"{{ d.style }}\"></button>\n</sc-for>\n</div>\n</div>\n</div>\n</section>\n\n<section id=\"autochequeo\" aria-label=\"Autochequeos e Índice de Autonomía\" style=\"padding: 72px 64px; display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); gap: 56px; align-items: start\">\n<div style=\"display: flex; flex-direction: column; gap: 16px\">\n<p style=\"margin: 0; font-size: 14px; font-weight: 600; letter-spacing: 0.08em; color: #A86344\">AUTOCHEQUEOS GRATIS · 2 MINUTOS</p>\n<h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 36px; color: #17382C\">¿Sabés cuál es tu Índice de Autonomía?</h2>\n<p style=\"margin: 0; font-size: 17px; max-width: 60ch\">Es un número de 0 a 100 que muestra cuánto ayudan tus hábitos de hoy a que tu cuerpo sostenga su ritmo por sí mismo. Se arma con 8 autochequeos cortos, uno por cada pilar de tu día.</p>\n<div role=\"img\" aria-label=\"Ejemplo de Índice de Autonomía: 64 de 100. Descanso 58, energía mental 71 y ritmo 63. Faltan 5 pilares, que se suman de a uno cada 21 días.\" style=\"border-radius: 20px; background: #17382C; color: #F8F7DE; padding: 28px 32px; display: grid; grid-template-columns: 170px minmax(0, 1fr); gap: 28px; align-items: center\">\n<div style=\"display: flex; flex-direction: column; gap: 4px\"><span style=\"font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: #E2B8A0\">EJEMPLO</span><span style=\"font-size: 16px; font-weight: 600\">Índice de Autonomía</span><span style=\"display: flex; align-items: baseline; gap: 6px\"><span style=\"font-family: Lora, Georgia, serif; font-size: 64px; font-weight: 600; line-height: 1\">64</span><span style=\"font-size: 15px\">de 100</span></span></div>\n<div style=\"display: flex; flex-direction: column; gap: 10px\">\n<div style=\"display: flex; flex-direction: column; gap: 5px\"><div style=\"display: flex; justify-content: space-between; font-size: 15px\"><span>Descanso</span><span style=\"font-weight: 600\">58</span></div><div style=\"height: 6px; border-radius: 3px; background: #37644D\"><div style=\"height: 6px; border-radius: 3px; background: #F8F7DE; width: 58%\"></div></div></div>\n<div style=\"display: flex; flex-direction: column; gap: 5px\"><div style=\"display: flex; justify-content: space-between; font-size: 15px\"><span>Energía mental</span><span style=\"font-weight: 600\">71</span></div><div style=\"height: 6px; border-radius: 3px; background: #37644D\"><div style=\"height: 6px; border-radius: 3px; background: #F8F7DE; width: 71%\"></div></div></div>\n<div style=\"display: flex; flex-direction: column; gap: 5px\"><div style=\"display: flex; justify-content: space-between; font-size: 15px\"><span>Ritmo</span><span style=\"font-weight: 600\">63</span></div><div style=\"height: 6px; border-radius: 3px; background: #37644D\"><div style=\"height: 6px; border-radius: 3px; background: #F8F7DE; width: 63%\"></div></div></div>\n<p style=\"margin: 2px 0 0; font-size: 13px; color: #D9D7C2\">+ 5 pilares que se suman de a uno, cada 21 días</p></div>\n</div>\n<p style=\"margin: 8px 0 0; font-weight: 600; font-size: 20px; color: #17382C\">Cómo funciona</p>\n<div style=\"display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px\">\n<sc-for list=\"{{ checkSteps }}\" as=\"s\" hint-placeholder-count=\"4\">\n<button type=\"button\" onClick=\"{{ s.pick }}\" style=\"{{ s.tabStyle }}\">{{ s.label }}</button>\n</sc-for>\n</div>\n<div style=\"height: 6px; border-radius: 3px; background: #E6E4CF\"><div style=\"{{ checkBar }}\"></div></div>\n<div style=\"display: grid; grid-template-columns: 260px minmax(0, 1fr); gap: 24px; align-items: center\">\n<div style=\"height: 220px; border-radius: 16px; background: #F8F7DE; overflow: hidden\"><sc-if value=\"{{ checkNow.hasImg }}\"><img src=\"{{ checkNow.src }}\" alt=\"{{ checkNow.alt }}\" style=\"width: 100%; height: 100%; object-fit: cover; display: block\"></sc-if></div>\n<div style=\"display: flex; flex-direction: column; gap: 8px\"><p style=\"margin: 0; font-weight: 600; font-size: 20px; color: #17382C\">{{ checkNow.title }}</p><p style=\"margin: 0\">{{ checkNow.text }}</p></div>\n</div>\n</div>\n<div style=\"padding: 32px; border-radius: 24px; background: #F8F7DE; display: flex; flex-direction: column; gap: 12px\">\n<p style=\"margin: 0; font-weight: 600; font-size: 20px; color: #17382C\">Empezá por uno de estos</p>\n<a href=\"/chequeo-descanso/\" style=\"display: flex; align-items: center; justify-content: space-between; min-height: 60px; padding: 0 22px; border-radius: 30px; background: #17382C; color: #FFFFFF; text-decoration: none; font-weight: 600\"><span>¿Cómo está tu descanso?</span><span aria-hidden=\"true\">→</span></a>\n<a href=\"/chequeo-energia/\" style=\"display: flex; align-items: center; justify-content: space-between; min-height: 60px; padding: 0 22px; border-radius: 30px; border: 2px solid #17382C; background: #FFFFFF; color: #17382C; text-decoration: none; font-weight: 600\"><span>¿Cómo está tu energía mental?</span><span aria-hidden=\"true\">→</span></a>\n<a href=\"/chequeo-ritmo/\" style=\"display: flex; align-items: center; justify-content: space-between; min-height: 60px; padding: 0 22px; border-radius: 30px; border: 2px solid #17382C; background: #FFFFFF; color: #17382C; text-decoration: none; font-weight: 600\"><span>¿Cómo está tu ritmo de día y de noche?</span><span aria-hidden=\"true\">→</span></a>\n<p style=\"margin: 6px 0 0; font-weight: 600; color: #17382C\">Después, se abre uno nuevo cada 21 días</p>\n<ul style=\"list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px\"><li style=\"display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 44px; padding: 0 14px; border-radius: 12px; border: 1.5px dashed #C9C6AE; background: #FFFFFF; color: #4F5B55; font-size: 14px\"><span style=\"display: flex; align-items: center; gap: 8px\"><svg width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" aria-hidden=\"true\"><rect x=\"5\" y=\"11\" width=\"14\" height=\"10\" rx=\"2\"></rect><path d=\"M8 11V7a4 4 0 0 1 8 0v4\"></path></svg><span style=\"font-weight: 600; color: #17382C\">Movimiento</span></span><span>día 21</span></li><li style=\"display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 44px; padding: 0 14px; border-radius: 12px; border: 1.5px dashed #C9C6AE; background: #FFFFFF; color: #4F5B55; font-size: 14px\"><span style=\"display: flex; align-items: center; gap: 8px\"><svg width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" aria-hidden=\"true\"><rect x=\"5\" y=\"11\" width=\"14\" height=\"10\" rx=\"2\"></rect><path d=\"M8 11V7a4 4 0 0 1 8 0v4\"></path></svg><span style=\"font-weight: 600; color: #17382C\">Alimentación</span></span><span>día 42</span></li><li style=\"display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 44px; padding: 0 14px; border-radius: 12px; border: 1.5px dashed #C9C6AE; background: #FFFFFF; color: #4F5B55; font-size: 14px\"><span style=\"display: flex; align-items: center; gap: 8px\"><svg width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" aria-hidden=\"true\"><rect x=\"5\" y=\"11\" width=\"14\" height=\"10\" rx=\"2\"></rect><path d=\"M8 11V7a4 4 0 0 1 8 0v4\"></path></svg><span style=\"font-weight: 600; color: #17382C\">Estrés</span></span><span>día 63</span></li><li style=\"display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 44px; padding: 0 14px; border-radius: 12px; border: 1.5px dashed #C9C6AE; background: #FFFFFF; color: #4F5B55; font-size: 14px\"><span style=\"display: flex; align-items: center; gap: 8px\"><svg width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" aria-hidden=\"true\"><rect x=\"5\" y=\"11\" width=\"14\" height=\"10\" rx=\"2\"></rect><path d=\"M8 11V7a4 4 0 0 1 8 0v4\"></path></svg><span style=\"font-weight: 600; color: #17382C\">Vínculos</span></span><span>día 84</span></li><li style=\"display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 44px; padding: 0 14px; border-radius: 12px; border: 1.5px dashed #C9C6AE; background: #FFFFFF; color: #4F5B55; font-size: 14px\"><span style=\"display: flex; align-items: center; gap: 8px\"><svg width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" aria-hidden=\"true\"><rect x=\"5\" y=\"11\" width=\"14\" height=\"10\" rx=\"2\"></rect><path d=\"M8 11V7a4 4 0 0 1 8 0v4\"></path></svg><span style=\"font-weight: 600; color: #17382C\">Alcohol y tabaco</span></span><span>día 105</span></li></ul>\n<p style=\"margin: 0; font-size: 13px\">Los días se cuentan desde tu primer chequeo. Así trabajás un tema por vez.</p>\n<a href=\"/mis-chequeos/\" style=\"align-self: flex-start; font-size: 15px; color: #17382C; font-weight: 600; text-decoration: underline\">¿Ya hiciste alguno? Mirá tu índice en Mis chequeos →</a>\n<p style=\"margin: 4px 0 0; font-size: 14px\">Es orientativo, no un diagnóstico. Cada resultado te da hábitos concretos para empezar.</p>\n</div>\n</section>\n\n<section id=\"ciencia\" aria-label=\"La ciencia\" style=\"padding: 72px 64px; background: #F8F7DE; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 48px; align-items: center\">\n<div style=\"border-radius: 24px; overflow: hidden; background: #17382C\"><video src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/protocolo-capsulas-ingredientes-1080p.mp4\" autoplay muted loop playsinline aria-label=\"Las cápsulas de FOCUS y NOCTIS se abren y muestran sus ingredientes con su dosis\" style=\"width: 100%; aspect-ratio: 16 / 9; object-fit: cover; display: block; background: #17382C\"></video></div>\n<div style=\"display: flex; flex-direction: column; gap: 18px\">\n<h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 36px; color: #17382C\">Lo que hay dentro de cada cápsula</h2>\n<div style=\"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; padding: 4px; border-radius: 26px; background: #FFFFFF; width: 320px\">\n<sc-for list=\"{{ sciTabs }}\" as=\"t\" hint-placeholder-count=\"2\">\n<button type=\"button\" onClick=\"{{ t.pick }}\" style=\"{{ t.style }}\">{{ t.label }}</button>\n</sc-for>\n</div>\n<div style=\"display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px\">\n<sc-for list=\"{{ sciCards }}\" as=\"c\" hint-placeholder-count=\"6\">\n<div style=\"padding: 16px 10px; border-radius: 14px; background: #FFFFFF; display: flex; flex-direction: column; align-items: center; gap: 8px; text-align: center\">\n<div style=\"width: 64px; height: 64px; border-radius: 12px; background: #FFFFFF; display: flex; align-items: center; justify-content: center; font-size: 10px; color: #37644D; padding: 4px\"><img src=\"{{ c.src }}\" alt=\"{{ c.alt }}\" style=\"width: 100%; height: 100%; object-fit: contain; display: block\"></div>\n<span style=\"font-size: 15px; font-weight: 600; color: #17382C; line-height: 1.25\">{{ c.name }}</span>\n<span style=\"font-size: 14px\">{{ c.dose }}</span>\n</div>\n</sc-for>\n</div>\n<a href=\"/blog/\" style=\"font-weight: 600\">Ver cómo funciona cada ingrediente</a>\n</div>\n</section>\n\n<section aria-label=\"Garantías\" style=\"padding: 48px 64px 24px; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px\">\n<div style=\"padding: 20px; border-radius: 16px; border: 1px solid #E6E4CF; font-size: 16px\"><strong style=\"color: #17382C\">RNPA en cada producto</strong><br>Suplementos dietarios registrados</div>\n<div style=\"padding: 20px; border-radius: 16px; border: 1px solid #E6E4CF; font-size: 16px\"><strong style=\"color: #17382C\">Laboratorio con RNE</strong><br>Buenas prácticas de manufactura</div>\n<div style=\"padding: 20px; border-radius: 16px; border: 1px solid #E6E4CF; font-size: 16px\"><strong style=\"color: #17382C\">Libre de gluten</strong><br>Cápsulas vegetales</div>\n<div style=\"padding: 20px; border-radius: 16px; border: 1px solid #E6E4CF; font-size: 16px\"><strong style=\"color: #17382C\">Garantía de 30 días</strong><br>En tu primera compra, sin devolver el frasco</div>\n</section>\n\n<section style=\"padding: 48px 64px; display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); gap: 48px\">\n<div style=\"display: flex; flex-direction: column; gap: 12px\">\n<h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 32px; color: #17382C\">Lo que cuentan quienes ya lo probaron</h2>\n<div style=\"display:flex;align-items:center;gap:14px\"><span style=\"font-family:Lora,Georgia,serif;font-size:44px;font-weight:600;color:#17382C;line-height:1\">4,7</span><div style=\"display:flex;flex-direction:column;gap:2px\"><span aria-hidden=\"true\" style=\"color:#C8963E;letter-spacing:1px;font-size:18px\">★★★★★<span style=\"color:#D9D7C2\"></span></span><span style=\"font-size:13px;color:#5B6B63\">40 reseñas de compradores, pedidas por WhatsApp después de cada envío</span></div></div><div style=\"display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:6px;-webkit-overflow-scrolling:touch\"><article style=\"flex:0 0 calc((100% - 12px) / 2.2);scroll-snap-align:start;background:#FAF7F0;border:1px solid #E4E9E2;border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:8px\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/bbd5965de2.jpg\" alt=\"Foto de M. L. con su frasco\" style=\"width:calc(100% + 32px);margin:-16px -16px 0;height:170px;object-fit:cover;display:block;border-radius:14px 14px 0 0\"><span style=\"font-size:12px;font-weight:600;color:#17382C;background:#EEF1EA;border-radius:999px;padding:2px 8px;align-self:flex-start\">NOCTIS</span><span aria-hidden=\"true\" style=\"color:#C8963E;letter-spacing:1px;font-size:15px\">★★★★★<span style=\"color:#D9D7C2\"></span></span><p style=\"margin:0;font-size:15px;line-height:1.5;color:#36454F;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden\">100% RECOMENDABLE!!!!</p><p style=\"margin:auto 0 0;font-size:12px;color:#5B6B63\">M. L. · Compra verificada · oct 2026</p></article><article style=\"flex:0 0 calc((100% - 12px) / 2.2);scroll-snap-align:start;background:#FAF7F0;border:1px solid #E4E9E2;border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:8px\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/90d9e3bd53.jpg\" alt=\"Foto de Diego A. con su frasco\" style=\"width:calc(100% + 32px);margin:-16px -16px 0;height:170px;object-fit:cover;display:block;border-radius:14px 14px 0 0\"><span style=\"font-size:12px;font-weight:600;color:#17382C;background:#EEF1EA;border-radius:999px;padding:2px 8px;align-self:flex-start\">FOCUS</span><span aria-hidden=\"true\" style=\"color:#C8963E;letter-spacing:1px;font-size:15px\">★★★★★<span style=\"color:#D9D7C2\"></span></span><p style=\"margin:0;font-size:15px;line-height:1.5;color:#36454F;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden\">Noto que llego a la tarde con la cabeza despejada y también mejoró mi concentración y memoria de corto plazo. Excelente producto.</p><p style=\"margin:auto 0 0;font-size:12px;color:#5B6B63\">Diego A. · Compra verificada · jul 2026</p></article><article style=\"flex:0 0 calc((100% - 12px) / 2.2);scroll-snap-align:start;background:#FAF7F0;border:1px solid #E4E9E2;border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:8px\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/adc85655de.jpg\" alt=\"Foto de Diego A. con su frasco\" style=\"width:calc(100% + 32px);margin:-16px -16px 0;height:170px;object-fit:cover;display:block;border-radius:14px 14px 0 0\"><span style=\"font-size:12px;font-weight:600;color:#17382C;background:#EEF1EA;border-radius:999px;padding:2px 8px;align-self:flex-start\">NOCTIS</span><span aria-hidden=\"true\" style=\"color:#C8963E;letter-spacing:1px;font-size:15px\">★★★★★<span style=\"color:#D9D7C2\"></span></span><p style=\"margin:0;font-size:15px;line-height:1.5;color:#36454F;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden\">Excelente producto. Noto que me ha facilitado volver a conciliar el sueño si me despierto a la noche, ya no me desvelo. Y también me despierto a la mañana con la sensación de haber descansado profundamente.</p><p style=\"margin:auto 0 0;font-size:12px;color:#5B6B63\">Diego A. · Compra verificada · jul 2026</p></article><article style=\"flex:0 0 calc((100% - 12px) / 2.2);scroll-snap-align:start;background:#FAF7F0;border:1px solid #E4E9E2;border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:8px\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/8470348c59.jpg\" alt=\"Foto de Natalia F. con su frasco\" style=\"width:calc(100% + 32px);margin:-16px -16px 0;height:170px;object-fit:cover;display:block;border-radius:14px 14px 0 0\"><span style=\"font-size:12px;font-weight:600;color:#17382C;background:#EEF1EA;border-radius:999px;padding:2px 8px;align-self:flex-start\">NOCTIS</span><span aria-hidden=\"true\" style=\"color:#C8963E;letter-spacing:1px;font-size:15px\">★★★★★<span style=\"color:#D9D7C2\"></span></span><p style=\"margin:0;font-size:15px;line-height:1.5;color:#36454F;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden\">Excelente producto, a los pocos días de empezar a tomarlo sentí que el cuerpo se relajaba por completo al dormir y me levantaba más descansada. Lo recomiendo</p><p style=\"margin:auto 0 0;font-size:12px;color:#5B6B63\">Natalia F. · Compra verificada · jun 2026</p></article><article style=\"flex:0 0 calc((100% - 12px) / 2.2);scroll-snap-align:start;background:#FAF7F0;border:1px solid #E4E9E2;border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:8px\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/5df50fe673.jpg\" alt=\"Foto de Rodolfo R. con su frasco\" style=\"width:calc(100% + 32px);margin:-16px -16px 0;height:170px;object-fit:cover;display:block;border-radius:14px 14px 0 0\"><span style=\"font-size:12px;font-weight:600;color:#17382C;background:#EEF1EA;border-radius:999px;padding:2px 8px;align-self:flex-start\">FOCUS</span><span aria-hidden=\"true\" style=\"color:#C8963E;letter-spacing:1px;font-size:15px\">★★★<span style=\"color:#D9D7C2\">★★</span></span><p style=\"margin:0;font-size:15px;line-height:1.5;color:#36454F;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden\">Buen producto, le falta un poco de energía. Lo voy a repetir.</p><p style=\"margin:auto 0 0;font-size:12px;color:#5B6B63\">Rodolfo R. · Compra verificada · mar 2026</p></article><article style=\"flex:0 0 calc((100% - 12px) / 2.2);scroll-snap-align:start;background:#FAF7F0;border:1px solid #E4E9E2;border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:8px\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/435c0dc064.jpg\" alt=\"Foto de Clara R. con su frasco\" style=\"width:calc(100% + 32px);margin:-16px -16px 0;height:170px;object-fit:cover;display:block;border-radius:14px 14px 0 0\"><span style=\"font-size:12px;font-weight:600;color:#17382C;background:#EEF1EA;border-radius:999px;padding:2px 8px;align-self:flex-start\">FOCUS</span><span aria-hidden=\"true\" style=\"color:#C8963E;letter-spacing:1px;font-size:15px\">★★★★★<span style=\"color:#D9D7C2\"></span></span><p style=\"margin:0;font-size:15px;line-height:1.5;color:#36454F;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden\">Excelente producto! Me ayuda a mantenerme activa en el trabajo y con claridad mental.</p><p style=\"margin:auto 0 0;font-size:12px;color:#5B6B63\">Clara R. · Compra verificada · mar 2026</p></article><article style=\"flex:0 0 calc((100% - 12px) / 2.2);scroll-snap-align:start;background:#FAF7F0;border:1px solid #E4E9E2;border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:8px\"><span style=\"font-size:12px;font-weight:600;color:#17382C;background:#EEF1EA;border-radius:999px;padding:2px 8px;align-self:flex-start\">NOCTIS</span><span aria-hidden=\"true\" style=\"color:#C8963E;letter-spacing:1px;font-size:15px\">★★★★★<span style=\"color:#D9D7C2\"></span></span><p style=\"margin:0;font-size:15px;line-height:1.5;color:#36454F;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden\">Muy buena atención y llegó rápido</p><p style=\"margin:auto 0 0;font-size:12px;color:#5B6B63\">Lourdes Y. · Compra verificada · sep 2026</p></article><article style=\"flex:0 0 calc((100% - 12px) / 2.2);scroll-snap-align:start;background:#FAF7F0;border:1px solid #E4E9E2;border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:8px\"><span style=\"font-size:12px;font-weight:600;color:#17382C;background:#EEF1EA;border-radius:999px;padding:2px 8px;align-self:flex-start\">NOCTIS</span><span aria-hidden=\"true\" style=\"color:#C8963E;letter-spacing:1px;font-size:15px\">★★★<span style=\"color:#D9D7C2\">★★</span></span><p style=\"margin:0;font-size:15px;line-height:1.5;color:#36454F;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden\">Lo estuve tomando dos semanas dos cápsulas y me mejoró los despertares pero la calidad del sueño no fue buena y me daba una resaca en el día, difícil de explicar, como si estuviera despierto y dormido a la vez. Ahora pasé a una cápsula y le agrego otra de glicinato de magnesio solo, de esta forma va mejor</p><p style=\"margin:auto 0 0;font-size:12px;color:#5B6B63\">Gustavo M. · Compra verificada · ago 2026</p></article></div>\n</div>\n<div style=\"display: flex; flex-direction: column; gap: 12px\">\n<h2 style=\"margin: 0; font-family: Lora, Georgia, serif; font-weight: 600; font-size: 32px; color: #17382C\">¿Tenés una pregunta?</h2>\n<p style=\"margin: 0; font-size: 16px\">Tocá una y te respondemos al instante, o <a href=\"https://wa.me/5491121686310\" data-bs-chat=\"1\" style=\"color: #17382C; font-weight: 600; text-decoration: underline\">escribí la tuya en el chat</a> (el globo de abajo a la derecha).</p>\n<sc-for list=\"{{ faqs }}\" as=\"f\" hint-placeholder-count=\"4\">\n<a href=\"{{ f.href }}\" style=\"display: flex; align-items: center; justify-content: space-between; min-height: 52px; padding: 10px 20px; border-radius: 26px; border: 1.5px solid #17382C; color: #17382C; text-decoration: none; font-weight: 500; font-size: 16px\"><span>{{ f.q }}</span><span aria-hidden=\"true\">›</span></a>\n</sc-for>\n</div>\n</section>\n\n<footer style=\"padding: 56px 64px; background: #17382C; color: #F8F7DE; display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); gap: 64px\">\n<div style=\"display: flex; flex-direction: column; gap: 12px\">\n<p style=\"margin: 0; font-family: Lora, Georgia, serif; font-size: 28px\">Un hábito por semana, en tu mail</p>\n<p style=\"margin: 0; font-size: 16px\">Te mandamos el autochequeo que elijas y, cada semana, un hábito simple para tu día y tu noche.</p>\n<div style=\"display: flex; gap: 12px; margin-top: 6px\">\n<label for=\"mail-hpc\" style=\"position: absolute; left: -9999px\">Tu mail</label>\n<input id=\"mail-hpc\" type=\"email\" placeholder=\"Tu mail\" style=\"flex: 1; height: 54px; border-radius: 12px; border: none; padding: 0 16px; font-size: 17px; font-family: Montserrat, Arial, sans-serif\">\n<a href=\"#\" onClick=\"{{ subscribe }}\" style=\"display: flex; align-items: center; justify-content: center; height: 54px; padding: 0 28px; border-radius: 27px; background: #A86344; color: #FFFFFF; font-weight: 600; text-decoration: none\">Quiero recibirlo</a>\n</div>\n</div>\n<div style=\"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; font-size: 16px; align-content: start\">\n<a href=\"/productos/briosoma-focus-suplemento-concentracion/\" style=\"color: #F8F7DE\">FOCUS</a>\n<a href=\"/blog/\" style=\"color: #F8F7DE\">La ciencia</a>\n<a href=\"/productos/briosoma-noctis/\" style=\"color: #F8F7DE\">NOCTIS</a>\n<a href=\"/politica-de-devolucion/\" style=\"color: #F8F7DE\">Envíos y cambios</a>\n<a href=\"/productos/protocolo-circadiano/\" style=\"color: #F8F7DE\">Protocolo Circadiano</a>\n<a href=\"https://wa.me/5491121686310\" style=\"color: #F8F7DE\">Ayuda por WhatsApp</a>\n</div>\n<div style=\"grid-column: 1 / -1; margin-top: 18px; padding-top: 18px; border-top: 1px solid #37644D; display: flex; flex-direction: column; gap: 12px; font-size: 13px; line-height: 1.5; color: #C9D6CC\">\n<div style=\"display: flex; flex-direction: column; gap: 8px\"><span style=\"font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: #F8F7DE\">MEDIOS DE PAGO</span><div style=\"display: flex; flex-wrap: wrap; gap: 6px\" aria-label=\"Medios de pago\"><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/b937c93e17.png\" alt=\"Mercado Pago\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/87b57bba3d.png\" alt=\"Visa\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/edc90be409.png\" alt=\"Mastercard\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/ca19bde2c0.png\" alt=\"American Express\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/80c0ff649b.png\" alt=\"Diners Club\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/af7006e633.png\" alt=\"Banelco\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/5828757099.png\" alt=\"Cabal\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/99f1091980.png\" alt=\"Link\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/b8960ea4d0.png\" alt=\"Naranja X\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/bc11b1d0be.png\" alt=\"Nativa\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/02419fec81.png\" alt=\"Cencosud\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/ecfe785188.png\" alt=\"Argencard\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/1aaf53f009.png\" alt=\"Cabal Débito\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/1279c76687.png\" alt=\"Provincia NET\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/a34223ab1a.png\" alt=\"Maestro\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/dc8fa6c066.png\" alt=\"Visa Débito\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/74dd55fb50.png\" alt=\"Pago Fácil\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/be977954be.png\" alt=\"Rapipago\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span></div><span style=\"font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: #F8F7DE\">ENVÍOS</span><div style=\"display: flex; flex-wrap: wrap; gap: 6px\" aria-label=\"Envíos\"><span style=\"display: inline-flex; align-items: center; justify-content: center; width: 80px; height: 34px; padding: 3px; border-radius: 6px; background: #FFFFFF\"><img src=\"https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/e890c634ca.png\" alt=\"Bluemail\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></span></div></div>\n<div style=\"display: flex; flex-wrap: wrap; gap: 10px 18px; align-items: center\">\n<a href=\"/contacto/?order_cancellation_without_id=true\" style=\"display: inline-flex; align-items: center; min-height: 44px; padding: 0 16px; border-radius: 22px; border: 1.5px solid #F8F7DE; color: #F8F7DE; font-weight: 600; font-size: 14px; text-decoration: none\">Botón de arrepentimiento</a>\n<a href=\"/terminos-y-condiciones/\" style=\"color: #F8F7DE\">Términos y condiciones</a>\n<a href=\"/politica-de-privacidad/\" style=\"color: #F8F7DE\">Política de privacidad</a>\n<a href=\"/politica-de-devolucion/\" style=\"color: #F8F7DE\">Cambios y devoluciones</a>\n<a href=\"/nuestra-filosofia/\" style=\"color: #F8F7DE\">Quiénes somos</a>\n<a href=\"/compra-mayorista/\" style=\"color: #F8F7DE\">Compra mayorista</a>\n</div>\n<div style=\"display: flex; gap: 14px; align-items: flex-start\">\n<a href=\"http://qr.afip.gob.ar/?qr=2ixuvOLV6cM0JWPS6Zj6Yw,,\" target=\"_F960AFIPInfo\" rel=\"noopener\" style=\"flex-shrink: 0; display: block; width: 64px; background: #FFFFFF; border-radius: 6px; overflow: hidden\"><img src=\"https://www.afip.gob.ar/images/f960/DATAWEB.jpg\" alt=\"Data Fiscal\" border=\"0\" style=\"width: 64px; height: auto; display: block\"></a>\n<p style=\"margin: 0\">BRIOSOMA S.R.L. · CUIT 30-71906101-6 · IVA Responsable Inscripto · Nicaragua 4817, Ciudad Autónoma de Buenos Aires · <a href=\"mailto:info@briosoma.com.ar\" style=\"color: #F8F7DE\">info@briosoma.com.ar</a> · Tel. y WhatsApp <a href=\"https://wa.me/5491121686310\" style=\"color: #F8F7DE\">11 2168-6310</a></p>\n</div>\n<p style=\"margin: 0\">Defensa de las y los consumidores: para reclamos ingresá <a href=\"https://www.argentina.gob.ar/produccion/defensadelconsumidor/formulario\" style=\"color: #F8F7DE\">aquí</a>. En la Ciudad de Buenos Aires, línea gratuita 147.</p>\n<p style=\"margin: 0\">© 2026 BríoSoma. Precios en pesos argentinos con IVA incluido.</p>\n</div>\n</footer>\n</div>", logic: function (DCLogic, BS) {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { bio: 0, bioManual: false, check: 0, checkManual: false, sci: 'focus', added: {} };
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
          new IntersectionObserver((es) => es.forEach((e) => {
            if (e.isIntersecting) { go(); } else { v.pause(); }
          }), { threshold: 0.2 }).observe(v);
        }
        go();
      });
    };
    this.startVideos();
    this.videoTimer = setInterval(this.startVideos, 1000);
    this.timer = setInterval(() => {
      const next = {};
      if (!this.state.bioManual) next.bio = (this.state.bio + 1) % 3;
      if (!this.state.checkManual) next.check = (this.state.check + 1) % 4;
      if (Object.keys(next).length) this.setState(next);
    }, 4000);
  }
  componentWillUnmount() { clearInterval(this.timer); clearInterval(this.videoTimer); }
  renderVals() {
    const raw = [
      { id: 'focus', tag: 'TU DÍA', name: 'FOCUS', line: 'Claridad y energía sostenida', perDay: 'ARS 1.320', href: '/productos/briosoma-focus-suplemento-concentracion/', img: 'Frasco FOCUS girando', vsrc: 'https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/980351cb0a.mp4', valt: 'Frasco de FOCUS girando despacio', vbg: '#EBE5E0', bg: '#E9E8F2', fg: '#36454F', tagColor: '#5E5A8B' },
      { id: 'noctis', tag: 'TU NOCHE', name: 'NOCTIS', line: 'Un descanso profundo', perDay: 'ARS 1.320', href: '/productos/briosoma-noctis/', img: 'Frasco NOCTIS girando', vsrc: 'https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/noctis-frasco-loop.mp4', valt: 'Frasco de NOCTIS girando despacio', vbg: '#1F3A2E', bg: '#1F3A2E', fg: '#F8F7DE', tagColor: '#37644D' },
      { id: 'proto', tag: 'DÍA Y NOCHE', name: 'Protocolo Circadiano', line: 'FOCUS + NOCTIS juntos', perDay: 'ARS 2.376', href: '/productos/protocolo-circadiano/', img: 'Los dos frascos juntos', vsrc: 'https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/bc8768c970.mp4', valt: 'Los frascos de FOCUS y NOCTIS juntos', vbg: '#F8F7DE', bg: '#F8F7DE', fg: '#36454F', tagColor: '#A86344' }
    ];
    const products = raw.map((p) => {
      const on = !!this.state.added[p.id];
      return {
        ...p,
        note: 'El + agrega el trimestral',
        imgStyle: 'height: 300px; background: ' + p.bg + '; color: ' + p.fg + '; display: flex; align-items: center; justify-content: center; text-align: center; font-size: 14px; padding: 8px; text-decoration: none;',
        tagStyle: 'font-size: 13px; font-weight: 600; letter-spacing: 0.08em; color: ' + p.tagColor + ';',
        btn: on ? '✓' : '+',
        addLabel: on ? p.name + ' agregado al carrito' : 'Agregar ' + p.name + ' al carrito',
        btnStyle: 'width: 48px; height: 48px; border-radius: 24px; border: none; cursor: pointer; font-size: 24px; font-family: Montserrat, Arial, sans-serif; color: #FFFFFF; background: ' + (on ? '#37644D' : '#17382C') + ';',
        add: () => this.setState({ added: { ...this.state.added, [p.id]: true } })
      };
    });
    const cartCount = Object.keys(this.state.added).length;
    const bio = [
      { title: 'No forzamos al cuerpo. Le damos con qué.', text: 'Tu organismo ya sabe regular su energía y su descanso. Nosotros le aportamos los nutrientes y cofactores que usa para hacerlo.', video: 'Loop: hojas que crecen solas', src: 'https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/bio-brotes-loop-16x9.mp4' },
      { title: 'Varias vías a la vez, en armonía.', text: 'Cada fórmula combina ingredientes que actúan en distintos procesos del organismo, en lugar de uno solo a la fuerza.', video: 'Loop: ondas que se acompasan', src: 'https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/bio-ondas-loop-16x9.mp4' },
      { title: 'Tu autonomía, el objetivo.', text: 'Acompañamos al cuerpo durante un ciclo de 90 días, junto con hábitos que lo sostienen después.', video: 'Loop: un camino que se abre', src: 'https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/bio-sendero-loop-16x9.mp4' }
    ];
    const bioDots = bio.map((b, i) => ({
      label: 'Ver idea ' + (i + 1) + ' de 3',
      style: 'height: 12px; border-radius: 6px; border: none; cursor: pointer; padding: 0; ' + (this.state.bio === i ? 'width: 36px; background: #F8F7DE;' : 'width: 12px; background: #37644D;'),
      pick: () => this.setState({ bio: i, bioManual: true })
    }));
    const checks = [
      { label: 'Empezás', title: 'Elegí descanso, energía o ritmo', text: '8 preguntas, una por pantalla. Te lleva 2 minutos y no pide ningún dato para empezar.', src: 'https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/071d648f25.jpg', alt: 'Una mano responde en el celular', hasImg: true, noImg: false },
      { label: 'Tu índice', title: 'Tu resultado, al instante', text: 'Ves el índice de ese pilar, de 0 a 100, y los hábitos que más te pueden ayudar, ordenados para tu caso.', src: 'https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/2f01964604.jpg', alt: 'Pantalla del resultado del autochequeo: índice de descanso 67 de 100', hasImg: true, noImg: false },
      { label: '21 días', title: 'Repetís y sumás un pilar', text: 'Si guardás tu resultado con tu mail, a los 21 días te avisamos para repetirlo y ver cómo cambió. En cada vuelta se abre un pilar nuevo.', src: 'https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/3e8252e9db.jpg', alt: 'Una lista de hábitos tildados', hasImg: true, noImg: false },
      { label: 'Tu panel', title: 'Tu Índice de Autonomía', text: 'En Mis chequeos ves todos tus pilares juntos. El índice es el promedio de los que ya hiciste: se completa con cada pilar nuevo y sube cuando mejoran tus hábitos.', src: 'https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/6b92eaa629.jpg', alt: 'La misma persona, plena, tres meses después', hasImg: true, noImg: false }
    ];
    const checkSteps = checks.map((s, i) => ({
      ...s,
      tabStyle: 'min-height: 46px; border-radius: 23px; font-size: 14px; font-weight: 600; cursor: pointer; font-family: Montserrat, Arial, sans-serif; ' + (this.state.check === i ? 'background: #17382C; color: #FFFFFF; border: 1.5px solid #17382C;' : 'background: #FFFFFF; color: #17382C; border: 1.5px solid #D9D7C2;'),
      pick: () => this.setState({ check: i, checkManual: true })
    }));
    const sciData = {
      focus: [
        { name: 'Centella asiática', dose: '500 mg', art: 'Planta', src: 'https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/focus-centella.png', alt: 'Dibujo de la planta de centella' }, { name: 'Ginseng', dose: '200 mg', art: 'Raíz', src: 'https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/focus-ginseng.png', alt: 'Dibujo de la raíz de ginseng' }, { name: 'Ginkgo biloba', dose: '120 mg', art: 'Hoja', src: 'https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/focus-ginkgo.png', alt: 'Dibujo de hojas de ginkgo' },
        { name: 'Melena de León', dose: '100 mg', art: 'Hongo', src: 'https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/focus-melena-de-leon.png', alt: 'Dibujo del hongo melena de león' }, { name: 'Vitamina B6', dose: '6 mg', art: 'Molécula', src: 'https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/17e3e65e5e.png', alt: 'Estructura química de la vitamina B6' }, { name: 'Vitamina B12', dose: '10 µg', art: 'Molécula', src: 'https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/b2b23fc2a0.png', alt: 'Estructura química de la vitamina B12 (metilcobalamina)' }
      ],
      noctis: [
        { name: 'Magnesio glicinato', dose: '260 mg', art: 'Molécula', src: 'https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/f2baa2f393.png', alt: 'Estructura química del glicinato de magnesio' }, { name: 'L-triptófano', dose: '250 mg', art: 'Molécula', src: 'https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/ed4f347f65.png', alt: 'Estructura química del L-triptófano' }, { name: 'L-teanina', dose: '200 mg', art: 'Molécula', src: 'https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/816520fefd.png', alt: 'Estructura química de la L-teanina' },
        { name: 'Melisa', dose: '140 mg', art: 'Planta', src: 'https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/noctis-melisa.png', alt: 'Dibujo de una rama de melisa' }, { name: 'Zinc glicinato', dose: '30 mg', art: 'Molécula', src: 'https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/33d5c8fc7c.png', alt: 'Estructura química del glicinato de zinc' }, { name: 'Vitamina B6', dose: '1,3 mg', art: 'Molécula', src: 'https://cdn.jsdelivr.net/gh/Briosoma/briosoma-web@2be668147264c8590f190c4c647a4624e8e2d457/a/e1d079aab0.png', alt: 'Estructura química de la vitamina B6' }
      ]
    };
    const sciTabs = [{ id: 'focus', label: 'FOCUS' }, { id: 'noctis', label: 'NOCTIS' }].map((t) => ({
      ...t,
      style: 'min-height: 46px; border-radius: 23px; border: none; cursor: pointer; font-weight: 600; font-size: 16px; font-family: Montserrat, Arial, sans-serif; ' + (this.state.sci === t.id ? 'background: #17382C; color: #FFFFFF;' : 'background: transparent; color: #17382C;'),
      pick: () => this.setState({ sci: t.id })
    }));
    const qs = ['¿Cuál me conviene, FOCUS o NOCTIS?', '¿Puedo tomar los dos juntos?', '¿Lo puedo tomar con mi medicación?', '¿Cuánto tarda el envío a mi ciudad?'];
    const faqs = qs.map((q) => ({ q, href: 'https://wa.me/5491121686310?text=' + encodeURIComponent('Hola, tengo una pregunta: ' + q) }));
    const n = this.state.bio;
    return {
      products, cartCount, hasCart: cartCount > 0,
      bioNow: { ...bio[n], n: n + 1 }, bioVids: bio.map((b, i) => ({ src: b.src, label: b.video.replace('Loop: ', 'Video: '), style: 'position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; transition: opacity 0.8s ease; opacity: ' + (i === n ? 1 : 0) })), bioDots,
      checkSteps, checkNow: checks[this.state.check],
      checkBar: 'height: 6px; border-radius: 3px; background: #A86344; width: ' + ((this.state.check + 1) * 25) + '%;',
      sciTabs, sciCards: sciData[this.state.sci], faqs
    };
  }
}
var __r = Component.prototype.renderVals;
Component.prototype.renderVals = function () { return BS.enhance("HomePC.dc.html", this, __r.call(this)); };
return Component; } });

(function(){function go(){try{BS.clarity();BS.start();}catch(e){document.documentElement.classList.add("bs-native");if(window.console)console.error("[BríoSoma]",e);}}if(document.readyState!=="loading"||document.getElementById("bs-root"))go();else document.addEventListener("DOMContentLoaded",go);document.addEventListener("DOMContentLoaded",function(){try{BS.refresh();}catch(e){}});document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest('a[href*="wa.me"]');if(a)BS.track("contact",{origen:"whatsapp"});},true);})();

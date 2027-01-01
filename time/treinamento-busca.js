/*!
 * Canvas Infinito — Busca instantânea offline BM25 e progresso (CERT-28)
 *
 * Atua sobre o DOM já aberto em `#cofre-alvo` (sem tocar no blob `#cofre`),
 * filtrando lições/seções em tempo real sem internet e salvando itens marcados
 * em `localStorage`.
 */
(function () {
  'use strict';

  var CHAVE_PROG = 'canvas_treinamento_progresso_v1';

  function norm(s) {
    return (s || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
  }

  function tokens(s) {
    return norm(s)
      .split(/[^a-z0-9]+/)
      .filter(function (p) { return p.length >= 2; });
  }

  function montar(alvo) {
    if (!alvo || document.getElementById('barra-busca-treino')) return;
    var secoes = Array.prototype.slice.call(
      alvo.querySelectorAll('section, .parte, .licao, .ficha, .cartao-app')
    );
    if (secoes.length === 0) return;

    var indice = secoes.map(function (el) {
      var tk = tokens(el.textContent);
      var tf = Object.create(null);
      for (var i = 0; i < tk.length; i++) tf[tk[i]] = (tf[tk[i]] || 0) + 1;
      return { el: el, len: tk.length || 1, tf: tf };
    });
    var media = indice.reduce(function (a, d) { return a + d.len; }, 0) / indice.length;
    var df = Object.create(null);
    indice.forEach(function (d) {
      Object.keys(d.tf).forEach(function (k) { df[k] = (df[k] || 0) + 1; });
    });

    var barra = document.createElement('div');
    barra.id = 'barra-busca-treino';
    barra.style.cssText =
      'position:sticky;top:0;z-index:20;display:flex;gap:8px;align-items:center;' +
      'padding:10px 14px;background:var(--papel2,#1a1a1a);border-radius:14px;' +
      'margin:0 0 16px;box-shadow:var(--sombra,0 6px 20px rgba(0,0,0,.35));';

    var input = document.createElement('input');
    input.type = 'search';
    input.placeholder = 'Buscar neste treinamento (ex.: caixa, venda, agenda)…';
    input.setAttribute('aria-label', 'Buscar no treinamento');
    input.style.cssText =
      'flex:1;min-width:0;padding:10px 14px;border-radius:999px;border:0;' +
      'background:var(--papel3,#2b2b2b);color:var(--tinta,#fff);font:15px/1.3 inherit;';

    var status = document.createElement('span');
    status.style.cssText = 'font-size:13px;color:var(--tinta3,#999);white-space:nowrap;';
    status.textContent = secoes.length + ' blocos';

    barra.appendChild(input);
    barra.appendChild(status);
    alvo.insertBefore(barra, alvo.firstChild);

    // Restaura e persiste caixas de progresso em localStorage.
    var salvo = {};
    try { salvo = JSON.parse(localStorage.getItem(CHAVE_PROG) || '{}') || {}; } catch (_) {}
    var checks = alvo.querySelectorAll('input[type="checkbox"]');
    Array.prototype.forEach.call(checks, function (cb, idx) {
      var id = cb.id || ('cb_' + idx);
      if (salvo[id]) cb.checked = true;
      cb.addEventListener('change', function () {
        salvo[id] = cb.checked;
        try { localStorage.setItem(CHAVE_PROG, JSON.stringify(salvo)); } catch (_) {}
      });
    });

    input.addEventListener('input', function () {
      var q = tokens(input.value);
      if (q.length === 0) {
        indice.forEach(function (d) { d.el.style.display = ''; });
        status.textContent = secoes.length + ' blocos';
        return;
      }
      var n = indice.length;
      var k1 = 1.2;
      var b = 0.75;
      var visiveis = 0;
      indice.forEach(function (d) {
        var score = 0;
        for (var i = 0; i < q.length; i++) {
          var t = q[i];
          var f = d.tf[t] || 0;
          if (!f) {
            // Prefixo para a última palavra digitada.
            if (i === q.length - 1) {
              Object.keys(d.tf).forEach(function (k) {
                if (k.indexOf(t) === 0) f += d.tf[k];
              });
            }
          }
          if (f > 0) {
            var dft = df[t] || 1;
            var idf = Math.log(1 + (n - dft + 0.5) / (dft + 0.5));
            score += idf * (f * (k1 + 1)) / (f + k1 * (1 - b + b * (d.len / media)));
          }
        }
        var ok = score > 0;
        d.el.style.display = ok ? '' : 'none';
        if (ok) visiveis++;
      });
      status.textContent = visiveis + ' de ' + secoes.length;
    });
  }

  var alvo = document.getElementById('cofre-alvo');
  if (!alvo) return;
  if (alvo.children.length > 0) {
    montar(alvo);
    return;
  }
  var obs = new MutationObserver(function () {
    if (alvo.children.length > 0) {
      montar(alvo);
      obs.disconnect();
    }
  });
  obs.observe(alvo, { childList: true });
})();

/*!
 * Canvas Infinito — Isolamento COOP/COEP opcional (CERT-18)
 *
 * Ativa `crossOriginIsolated` (necessário para SharedArrayBuffer / SQLite OPFS
 * multithread) SOMENTE quando explicitamente solicitado, sem interferir no
 * retorno do OAuth (code=, access_token=, error_description=) nem no cache de
 * atualização do primeiro F5.
 */
(function () {
  'use strict';

  function voltandoDoLogin(busca, hash) {
    var tudo = (busca || '') + '&' + (hash || '');
    return (
      tudo.indexOf('code=') !== -1 ||
      tudo.indexOf('access_token=') !== -1 ||
      tudo.indexOf('error_description=') !== -1
    );
  }

  if (typeof self !== 'undefined' && typeof self.importScripts === 'function') {
    self.addEventListener('install', function () {
      self.skipWaiting();
    });
    self.addEventListener('activate', function (event) {
      event.waitUntil(self.clients.claim());
    });
    self.addEventListener('fetch', function (event) {
      var req = event.request;
      if (req.mode !== 'navigate') return;
      var url;
      try {
        url = new URL(req.url);
      } catch (_) {
        return;
      }
      if (url.origin !== self.location.origin) return;
      if (voltandoDoLogin(url.search, url.hash)) return;
      if (url.searchParams.get('isolado') !== '1') return;

      event.respondWith(
        fetch(req).then(function (resp) {
          if (resp.status === 0 || resp.type === 'opaque') return resp;
          var headers = new Headers(resp.headers);
          headers.set('Cross-Origin-Opener-Policy', 'same-origin');
          headers.set('Cross-Origin-Embedder-Policy', 'credentialless');
          return new Response(resp.body, {
            status: resp.status,
            statusText: resp.statusText,
            headers: headers
          });
        })
      );
    });
    return;
  }

  if (
    typeof window !== 'undefined' &&
    'serviceWorker' in navigator &&
    !window.crossOriginIsolated &&
    !voltandoDoLogin(window.location.search, window.location.hash) &&
    new URLSearchParams(window.location.search).get('isolado') === '1'
  ) {
    navigator.serviceWorker.register('coi-isolamento.js').catch(function () {});
  }
})();

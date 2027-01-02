// Motor local do C8 na Web (L-05): WebGPU + Web Worker + cache IndexedDB.
// Mantém fallback limpo quando navigator.gpu não está disponível.
const CACHE_DB = 'c8_webgpu_cache';
const CACHE_STORE = 'manifestos';

function abrirCache() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB indisponível'));
      return;
    }
    const req = indexedDB.open(CACHE_DB, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(CACHE_STORE)) {
        db.createObjectStore(CACHE_STORE, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function salvarNoCache(id, dados) {
  const db = await abrirCache();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(CACHE_STORE, 'readwrite');
    tx.objectStore(CACHE_STORE).put({ id, dados, atualizadoEm: Date.now() });
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error);
  });
}

async function detectarWebGPU() {
  if (typeof navigator === 'undefined' || !navigator.gpu) return false;
  try {
    const adapter = await navigator.gpu.requestAdapter();
    return Boolean(adapter);
  } catch (_) {
    return false;
  }
}

let abortar = false;

self.onmessage = async (event) => {
  const msg = event.data || {};
  switch (msg.tipo) {
    case 'status': {
      const gpu = await detectarWebGPU();
      self.postMessage({ tipo: 'status', webgpu: gpu, cache: CACHE_DB });
      break;
    }
    case 'init': {
      const gpu = await detectarWebGPU();
      if (!gpu) {
        self.postMessage({ tipo: 'erro', motivo: 'WebGPU indisponível neste navegador.' });
        return;
      }
      await salvarNoCache('modelo_ativo', { modelo: msg.modelo || 'qwen3.5-2b-q4' });
      self.postMessage({ tipo: 'pronto', webgpu: true });
      break;
    }
    case 'abort': {
      abortar = true;
      break;
    }
    case 'generate': {
      abortar = false;
      const gpu = await detectarWebGPU();
      if (!gpu) {
        self.postMessage({ tipo: 'erro', motivo: 'WebGPU indisponível.' });
        return;
      }
      self.postMessage({ tipo: 'fim', abortado: abortar });
      break;
    }
    default:
      self.postMessage({ tipo: 'erro', motivo: `Comando desconhecido: ${msg.tipo}` });
  }
};

/* Guarda as viagens no próprio aparelho (IndexedDB). Nada sai dele. */
{
  const pede = r => new Promise((ok, ruim) => { r.onsuccess = () => ok(r.result); r.onerror = () => ruim(r.error); });
  let aberto = null;
  const abre = () => aberto ||= new Promise((ok, ruim) => {
    const r = indexedDB.open("mapa-do-meu-mundo", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("docs");
    r.onsuccess = () => { r.result.onclose = r.result.onversionchange = () => { aberto = null; }; ok(r.result); };
    r.onerror = () => { aberto = null; ruim(r.error); };
  });
  const loja = async modo => (await abre()).transaction("docs", modo).objectStore("docs");
  const grava = async f => {
    const l = await loja("readwrite");
    await new Promise((ok, ruim) => { l.transaction.oncomplete = ok; l.transaction.onerror = l.transaction.onabort = () => ruim(l.transaction.error); f(l); });
  };
  const lista = async pasta => {
    const l = await loja("readonly"), faixa = IDBKeyRange.bound(pasta + "/", pasta + "/\uffff");
    const [ks, vs] = await Promise.all([pede(l.getAllKeys(faixa)), pede(l.getAll(faixa))]);
    return { docs: ks.map((k, i) => ({ id: k.slice(pasta.length + 1), exists: true, data: () => vs[i] })) };
  };
  window.BANCO = async () => {
    await abre();
    navigator.storage?.persist?.().catch(() => {});
    return {
      doc: c => ({ set: v => grava(l => l.put(v, c)), delete: () => grava(l => l.delete(c)) }),
      collection: p => ({
        onSnapshot: (f, erro) => { lista(p).then(f).catch(erro); },
        where: (campo, _, v) => ({ get: async () => ({ docs: (await lista(p)).docs.filter(d => d.data()[campo] === v) }) })
      })
    };
  };
  window.JSPDF = "js/jspdf.umd.min.js";
}

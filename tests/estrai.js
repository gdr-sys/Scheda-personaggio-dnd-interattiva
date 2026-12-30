// Prende singole funzioni da index.html, per provarle senza aprire la pagina.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

function sorgente(nome) {
  const inizio = html.search(new RegExp('function ' + nome + '\\s*\\('));
  if (inizio < 0) throw new Error('funzione non trovata: ' + nome);
  // La prima parentesi graffa che chiude una funzione completa
  for (let fine = html.indexOf('}', inizio); fine > 0; fine = html.indexOf('}', fine + 1)) {
    const codice = html.slice(inizio, fine + 1);
    try { new vm.Script('(' + codice + ')'); return codice; } catch { /* continua */ }
  }
  throw new Error('funzione incompleta: ' + nome);
}

// Restituisce le funzioni richieste, con "ambiente" al posto delle variabili della pagina.
module.exports = function estrai(nomi, ambiente = {}) {
  const ctx = vm.createContext({ ...ambiente });
  vm.runInContext(nomi.map(sorgente).join('\n'), ctx);
  return ctx;
};

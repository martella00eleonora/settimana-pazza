import { chromium, devices } from 'playwright';
import fs from 'fs';
/* Il sito vero non ha più la modalità prova: niente Prova una giornata, Settimana finta, Cerimonia di prova.
   Questa prova usa una copia con il config.js "vero" (senza MODALITA_PROVA), cioè come il sito online. */
fs.rmSync('vero-test', {recursive: true, force: true});
fs.cpSync('local-test', 'vero-test', {recursive: true});
fs.writeFileSync('vero-test/js/config.js', 'const SUPABASE_URL = "";\nconst SUPABASE_ANON_KEY = "";\n');
const b = await chromium.launch(); const ctx = await b.newContext({...devices['iPhone 13']}); const pg = await ctx.newPage(); pg.setDefaultTimeout(6000);
const errs=[]; pg.on('pageerror',e=>errs.push(e.message)); const R={}; const bad=[];
await pg.clock.install({time: new Date(2026,11,17,21,0)});
await pg.goto('file://'+process.cwd()+'/vero-test/index.html'); await pg.evaluate(()=>localStorage.clear());
// una prova rimasta attiva nel telefono dell'admin, da prima che la modalità prova venisse tolta
await pg.evaluate(()=>{ localStorage.setItem('sp-prova','2026-12-24'); localStorage.setItem('sp-prova-chiusa','1'); });
await pg.reload(); await pg.waitForTimeout(300);
R.provaChiusa = await pg.evaluate(()=>localStorage.getItem('sp-prova') === null && localStorage.getItem('sp-prova-chiusa') === null);
R.barraProva = await pg.isVisible('#trial-bar');
await pg.tap('#adm-fab'); await pg.fill('#in-pin','1234'); await pg.tap('#pin-go'); await pg.waitForTimeout(200);
await pg.tap('#adm-fab'); await pg.waitForTimeout(300);
R.riquadroProve = await pg.isVisible('#trial-chips');
R.settimanaFinta = await pg.isVisible('#trial-fill');
R.esciAdmin = await pg.isVisible('#mode-btn');
await pg.screenshot({path:'look/23-area-admin.png'});
if (!R.provaChiusa) bad.push('la prova rimasta nel telefono non si chiude');
if (R.barraProva) bad.push('si vede ancora la barra della modalità prova');
if (R.riquadroProve || R.settimanaFinta) bad.push('nell\'Area admin ci sono ancora le prove');
if (!R.esciAdmin) bad.push('manca «Esci da admin»');
console.log(JSON.stringify(R), errs, bad.length ? 'NON VA: '+bad.join(', ') : 'tutto ok'); await b.close();
fs.rmSync('vero-test', {recursive: true, force: true});
if (errs.length || bad.length) process.exitCode = 1;

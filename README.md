# Settimana Pazza · Winter Edition 2026

Segnapunti della settimana pazza (21–31 dicembre 2026, prorogata il 27/12): classifica, programma per giornata, bonus e malus, Jolly presidenziale, mini-sfide, certificati e cerimonia di chiusura con il duello finale e i fuochi d'artificio.

Online su <https://martella00eleonora.github.io/settimana-pazza/>.

- **[LAVORO_FATTO.md](LAVORO_FATTO.md)**: il racconto completo di cosa è stato fatto, come e perché, e da dove partire per studiare il codice.
- Ogni cartella ha il suo README: [js/](js/README.md), [css/](css/README.md), [supabase/](supabase/README.md), [foto/](foto/README.md), [tests/](tests/README.md).

## Cosa c'è nella cartella

```
settimana-pazza/
├── index.html          struttura della pagina (intestazione, schede, barra in basso)
├── css/style.css       tutta la grafica: colori, font, animazioni
├── js/config.js        collegamento a Supabase (vuoto = solo questo dispositivo)
├── js/dati.js          dati di partenza: giocatori, programma, bonus/malus, foto dei profili
├── js/db-online.js     archivio online su Supabase, con aggiornamenti in diretta
├── js/app.js           la logica: giornate, punti, Malus Ele, Jolly presidenziale, copertura, cerimonia
├── supabase/schema.sql tabelle e regole di sicurezza del database online
├── tests/              le prove automatiche con Playwright (vedi tests/README.md)
├── foto/profili/       le foto dei profili già ritagliate (224×224) usate dall'app
├── foto/originali/     le foto originali ricevute (solo sul computer, non su GitHub)
└── appunti/            le foto dei fogli con idee e programma (solo sul computer, non su GitHub)
```

Per cambiare un giocatore, un'attività o un bonus/malus si tocca `js/dati.js`. **Programma e bonus/malus** seguono sempre quel file: quando l'admin entra, l'app aggiorna il database (o il browser, in locale). **I giocatori** invece valgono solo alla prima apertura.

## Come farla girare

Apri `index.html` con il browser: doppio clic sul file. Non serve installare niente.

Serve internet solo per i **font** (Google Fonts). Senza internet compare un font di riserva.

Se preferisci aprirla come un sito, dentro la cartella lancia:

```bash
python3 -m http.server 8000
```

e vai su <http://localhost:8000/>.

## Dove finiscono i punti

I punti si salvano **nel browser** in cui apri il file, non nel file. Quindi:

- l'admin usa sempre **lo stesso dispositivo e lo stesso browser**, mai in incognito;
- copiare una versione nuova del file nello stesso posto **non cancella** i punti;
- un altro telefono vede una classifica sua, vuota. Per condividerla serve la versione online (vedi in fondo).

## Admin

- **Area admin**: il pulsante con la chiave, in alto a destra. Online si entra con email e password; in locale, la prima volta, si sceglie un PIN di almeno 4 cifre.
- **La modalità prova è stata tolta il 17 dicembre** (Prova una giornata, Settimana finta, Cerimonia e Cerimonia in diretta di prova). Nel codice resta, ma si accende solo nelle copie delle prove automatiche, che scrivono `MODALITA_PROVA = true` nel loro `js/config.js`. Sul sito vero non c'è modo di accenderla; se nel telefono dell'admin era rimasta una prova attiva, si chiude da sola, e quando l'admin entra i dati di prova rimasti nel database si cancellano.

## Regole che l'app applica da sola

- **La giornata cambia alle 6 del mattino**: alle 2 di notte si segna ancora sulla giornata precedente.
- **Programma**: per chi non è admin è coperto fino al 30 novembre; dal 1° dicembre si vede tutto (descrizioni, dress code e punti), tranne la nota a sorpresa della festa del 27, che compare dal 21 a mezzanotte (campo `notesFrom` in `js/dati.js`). L'admin vede sempre tutto.
- **Punti dal 21 alle 19**: prima la settimana è partita ma non si segna niente (in modalità prova invece sì).
- **Pagina lasciata aperta**: ogni 30 secondi l'app ricontrolla l'ora e, se è scattata una tappa (giornata nuova, programma, punti, certificati, chiusura), si aggiorna da sola.
- **Bonus e malus**: alcuni valgono 1 volta al giorno, altri sono cumulabili. Il secondo tentativo su uno da 1 volta mostra un avviso.
- **Malus Ele** (tenacia): se nella stessa giornata una persona prende **di nuovo lo stesso malus**, dalla seconda volta quel −1 vale come Malus Ele (es. inglesismo −1, bestemmia −1, bestemmia di nuovo: −1 di Malus Ele). È cumulabile: ogni ripetizione di ogni malus è un Malus Ele. I malus delle attività del programma e delle mini-sfide non contano. Ogni malus si assegna al massimo 2 volte al giorno (la seconda è il Malus Ele), il Malus Federica una sola volta.
- **Bonus, malus e programma** si cambiano solo in `js/dati.js`: quando l'admin entra, l'app aggiorna da sola quelli del database.
- **Jolly presidenziale**: si guadagna prendendo **tutti i bonus fissi** nella stessa giornata e scatta da solo, una volta al giorno. Si decide quando scatta: +2 se fino a quel momento non hai malus, altrimenti te ne toglie uno (+1). I malus che arrivano dopo valgono −1 come sempre. Non è salvato: l'app lo calcola dai punti.
- **Mini-sfide**: create al volo durante la giornata, +1 o −1, una volta al giorno per persona.
- **26 e 27**: la classifica è coperta (??) per chi non è admin.
- **27 sera**: i punti si chiudono alle 23 oppure al primo **certificato** consegnato; poi solo certificati (+1) e messaggio del Presidente.
- **28 a mezzanotte**: si chiude tutto e l'admin trova **Scopri il vincitore**. Dopo la cerimonia la classifica è scoperta per tutti e non si può più modificare niente.

## Il Direttivo

Giorgio · Presidente — Laura · Vicepresidente — Ele e Coronaus · Assessori.

## Versione online (classifica in diretta su tutti i telefoni)

Con `js/config.js` vuoto l'app lavora solo sul dispositivo dell'admin. Collegata a Supabase:

- tutti aprono lo stesso link e vedono la classifica in diretta;
- **solo l'admin scrive**: entra con email e password, e il database rifiuta le modifiche di chiunque altro;
- il 26 e il 27 i punti **non arrivano proprio** sui telefoni degli altri fino alla cerimonia, quindi la copertura non si aggira;
- i punti della modalità prova li vede solo l'admin;
- la **cerimonia** del 28 si vede in diretta su ogni telefono, passo per passo.

### Come collegarla

1. Su <https://supabase.com> crea un progetto (piano gratuito).
2. Apri `supabase/schema.sql`, metti in fondo le email degli admin, poi incolla tutto in **SQL Editor → New query → Run**.
3. In **Authentication → Users → Add user** crea gli stessi admin con una password, e attiva "Auto Confirm User".
4. In **Project Settings → API** copia "Project URL" e la chiave **anon/public** dentro `js/config.js`. La chiave `service_role` non va mai nel sito.
5. Apri l'app ed entra come admin: al primo accesso il database si riempie da solo con giocatori, programma e bonus/malus.

I punti segnati prima in locale, nel browser, non vengono copiati online: il database online parte pulito.

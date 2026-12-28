/* One page per system. Each page opens with the question the system answers and a bar figure that answers it.
   Facts must stay true to the real systems. Figure numbers are sample data and the page says so.
   After editing run: node build.mjs

   Figures (fig.kind):
   - few:  labelled bars. Bar = [label, shown value, height 0-100, type]. type: '' navy, 'up' blue arrow, 'down' amber arrow
   - many: thin unlabelled bars. Bar = [height 0-100, type]. type: '' navy, 'on' blue, 'bad' amber, 'off' faded
   - calc: the live pricing calculator (logic in assets/site.js) */

const eur = (n, l) => (n < 0 ? '-' : '') + '€' + Math.abs(n).toLocaleString(l === 'it' ? 'it-IT' : 'en-GB', { useGrouping: 'always' });

/* CliniRise: revenue, materials, pay, what is left */
const doctors = [[18400, 3120, 3680], [15250, 2890, 3050], [4100, 4650, 820]];
const doctorBars = (l, labels) => doctors.map(([rev, mat, pay]) => {
  const left = rev - mat - pay, h = (v) => Math.max(3, Math.round((Math.abs(v) / 18400) * 100));
  return [[labels[0], eur(rev, l), h(rev), ''], [labels[1], eur(mat, l), h(mat), ''], [labels[2], eur(pay, l), h(pay), ''], [labels[3], eur(left, l), h(left), left < 0 ? 'down' : 'up']];
});

/* Lead Engine: 24 sample scores. Hot 55+, warm 35-54, cold below 35 */
const scores = [28, 61, 19, 42, 33, 72, 24, 47, 15, 39, 58, 21, 30, 68, 36, 12, 51, 27, 44, 18, 64, 31, 23, 40];
const leads = (min, max) => scores.map((s) => [s / 0.76, s >= min && s <= max ? (s >= 55 ? 'on' : '') : 'off']);

/* Fluenta: 60 bars of 3 minutes = 3 hours */
const rows = [88, 94, 82, 97, 90, 85, 93, 87, 96, 83];
const lesson = (n) => Array.from({ length: 60 }, (_, i) => [rows[i % 10], i < n ? (n === 1 ? 'on' : '') : 'off']);

/* Ads Management: spend in each half hour of the day, 48 checks */
const day = Array.from({ length: 48 }, (_, i) => Math.round(14 + 58 * Math.exp(-(((i - 26) / 9) ** 2)) + 40 * Math.exp(-(((i - 41) / 4.5) ** 2)) + (i * 7) % 9));
const ads = [
  day.map((h) => [h, '']),
  day.map((h, i) => [i >= 22 && i < 25 ? h + 18 : h, i >= 22 && i < 25 ? 'bad' : i >= 25 ? 'off' : '']),
  day.map((h, i) => [i === 24 ? 60 : 2, i === 24 ? 'bad' : i > 24 ? 'off' : '']),
];

/* EcomOS: the seven real parts of the score and their maximum points */
const max = [20, 20, 15, 15, 15, 10, 5];
const verdict = (labels, pts) => [...pts.map((p, i) => [labels[i], `${p}/${max[i]}`, (p / max[i]) * 78, '']), [labels[7], String(pts.reduce((a, b) => a + b)), pts.reduce((a, b) => a + b), 'up']];
const products = [[15, 12, 12, 8, 8, 7, 4], [18, 16, 12, 11, 12, 8, 5], [11, 9, 6, 7, 3, 5, 3]];

export const systems = [
  {
    key: 'clinirise', name: 'CliniRise', tone: 'live', slug: { it: 'clinirise', en: 'clinirise' }, shot: 's-clinirise', size: [1504, 876], kind: 'few',
    it: {
      status: 'In uso', q: 'Quale medico ti fa guadagnare davvero?',
      sub: 'CliniRise tiene insieme prenotazioni, sedute, magazzino, stipendi e conti della clinica. Così sai quanto resta per ogni sede, medico e servizio.',
      desc: 'CliniRise è il sistema per cliniche di ScaleCraft: prenotazioni, sedute, magazzino, stipendi e margine per ogni medico, in un solo posto.',
      figLabel: 'Il mese di un medico', tabs: ['Dott.ssa Lina', 'Dott. Hadi', 'Dott. Sami'],
      notes: ['Incassa più di tutti e il margine tiene. Qui conviene aprire altri orari.', 'Incassa un po\' meno, ma ogni seduta lascia un buon margine.', 'L\'agenda sembra piena, ma materiali e dispositivi costano più di quanto incassa. In un foglio di calcolo non si vede.'],
      bars: doctorBars('it', ['Incasso', 'Materiali', 'Compenso', 'Resta']),
      flowH: 'Una giornata in clinica',
      flow: [['Alla reception', 'Il paziente arriva e la sua prenotazione cambia stato. Tutti vedono chi aspetta, chi è in stanza e chi non si è presentato.'], ['In stanza', 'Il medico registra la seduta, gli impulsi del laser e i materiali usati. Il pacchetto del paziente si scala da solo.'], ['Alla cassa', 'Il pagamento va alla sede giusta. Saldo, debiti e sedute rimaste sono nella scheda del paziente.'], ['La sera', 'Il titolare apre una schermata: entrate, uscite e margine per ogni medico.']],
      auto: ['Registra le spese ricorrenti alla scadenza', 'Conta il ricavo dei pacchetti a ogni seduta, non il giorno della vendita', 'Avvisa se manca una timbratura', 'Trasforma i controlli in promemoria per la reception'],
      you: ['Confermi le prenotazioni dal sito', 'Autorizzi rimborsi e movimenti manuali', 'Approvi gli stipendi', 'Correggi le giacenze'],
      fitH: 'Non hai una clinica?', fit: 'La domanda resta la stessa ovunque qualcuno lavori su appuntamento: chi e che cosa ti lascia un margine. Saloni, studi e officine hanno altre parole, ma lo stesso problema.',
      end: 'Vuoi vedere i margini della tua clinica?',
    },
    en: {
      status: 'In use', q: 'Which doctor really makes you money?',
      sub: 'CliniRise keeps the clinic\'s bookings, sessions, stock, payroll and accounts together. You know what is left for every branch, doctor and service.',
      desc: 'CliniRise is ScaleCraft\'s clinic system: bookings, sessions, stock, payroll and the margin for every doctor, in one place.',
      figLabel: 'One doctor\'s month', tabs: ['Dr Lina', 'Dr Hadi', 'Dr Sami'],
      notes: ['Brings in the most, and the margin holds. This is where more hours make sense.', 'Brings in a little less, but every session leaves a good margin.', 'The diary looks full, but materials and devices cost more than the sessions bring in. A spreadsheet hides this.'],
      bars: doctorBars('en', ['Revenue', 'Materials', 'Doctor pay', 'What is left']),
      flowH: 'One day at the clinic',
      flow: [['At reception', 'The patient arrives and the booking changes status. Everyone sees who is waiting, who is in a room and who did not show up.'], ['In the room', 'The doctor records the session, laser pulses and materials used. The patient\'s package counts down by itself.'], ['At the till', 'The payment goes to the right branch. Balance, debt and sessions left are on the patient\'s page.'], ['In the evening', 'The owner opens one screen: money in, money out and the margin for every doctor.']],
      auto: ['Records recurring expenses when they are due', 'Counts package revenue session by session, not on the day of the sale', 'Warns when a staff check-in is missing', 'Turns follow-up dates into reminders for reception'],
      you: ['Confirm bookings from the website', 'Authorise refunds and manual entries', 'Approve payroll', 'Correct stock levels'],
      fitH: 'Not a clinic?', fit: 'The question is the same anywhere people work by appointment: who and what leaves you a margin. Salons, studios and garages use other words for the same problem.',
      end: 'Want to see your clinic\'s margins?',
    },
  },
  {
    key: 'lead-engine', name: 'Lead Engine', tone: 'built', slug: { it: 'lead-engine', en: 'lead-engine' }, shot: 's-lead-engine', size: [1504, 824], kind: 'many',
    it: {
      status: 'Costruito', q: 'Quali aziende contattare per prime?',
      sub: 'Scegli un settore e una città. Lead Engine trova le aziende, le studia e dà a ognuna un punteggio con regole fisse. Per ogni contatto passi da circa un\'ora a circa un minuto.',
      desc: 'Lead Engine trova aziende locali, le analizza e le ordina con un punteggio a regole fisse. Tu approvi ogni email prima dell\'invio.',
      figLabel: 'Ventiquattro aziende, un punteggio ciascuna', tabs: ['Tutte', 'Calde', 'Tiepide', 'Fredde'],
      notes: ['Ogni barra è un\'azienda. Il punteggio dipende da email, social, recensioni e pubblicità attive.', 'Da 55 punti in su. Si parte da queste.', 'Da 35 a 54 punti. Ci torni quando hai finito con le prime.', 'Sotto i 35 punti. Sai già dove non perdere la mattina.'],
      bars: [leads(0, 100), leads(55, 100), leads(35, 54), leads(0, 34)],
      flowH: 'Dalla città alla prima email',
      flow: [['Cerca', 'Dai un settore e una città. Il sistema propone le parole di ricerca e raccoglie le aziende.'], ['Pesa', 'Punti fissi, uguali per tutti. Il punteggio non lo decide l\'AI, quindi puoi sempre controllare da dove arriva.'], ['Studia', 'Per i contatti migliori prepara un\'analisi con i problemi trovati e una pagina dedicata a quell\'azienda.'], ['Scrive', 'Prepara la bozza della prima email e delle risposte. Parte solo quando premi Invia.']],
      auto: ['Trova le aziende e ne completa i dati', 'Vede chi sta già facendo pubblicità', 'Segnala chi ha aperto la pagina dedicata', 'Riconosce le risposte e ti ricorda di richiamare'],
      you: ['Leggi e approvi ogni email', 'Approvi ogni risposta', 'Scegli quali aziende meritano un\'analisi più profonda'],
      fitH: 'Vendi altro?', fit: 'Le regole del punteggio cambiano con quello che vendi. Partiamo dai tuoi ultimi clienti buoni, capiamo che cosa avevano in comune e scriviamo le regole su quello.',
      end: 'Vuoi sapere chi contattare per primo?',
    },
    en: {
      status: 'Built', q: 'Which businesses should you contact first?',
      sub: 'Choose an industry and a city. Lead Engine finds the businesses, studies them and scores each one with fixed rules. Each lead takes about a minute instead of about an hour.',
      desc: 'Lead Engine finds local businesses, checks them and ranks them with fixed scoring rules. You approve every email before it goes out.',
      figLabel: 'Twenty-four businesses, one score each', tabs: ['All', 'Hot', 'Warm', 'Cold'],
      notes: ['Each bar is a business. The score depends on email, social pages, reviews and active ads.', '55 points and above. Start with these.', '35 to 54 points. Come back to them after the first group.', 'Below 35 points. Now you know where not to spend the morning.'],
      bars: [leads(0, 100), leads(55, 100), leads(35, 54), leads(0, 34)],
      flowH: 'From a city to the first email',
      flow: [['Search', 'You give an industry and a city. The system suggests search terms and collects the businesses.'], ['Weigh', 'Fixed points, the same for everyone. AI does not decide the score, so you can always check where it came from.'], ['Study', 'For the best leads it prepares an audit with the problems it found and a page made for that business.'], ['Write', 'It drafts the first email and the replies. Nothing leaves until you press Send.']],
      auto: ['Finds businesses and completes their details', 'Sees who is already running ads', 'Shows who opened their page', 'Spots replies and reminds you to follow up'],
      you: ['Read and approve every email', 'Approve every reply', 'Choose which businesses deserve a deeper audit'],
      fitH: 'Selling something else?', fit: 'The scoring rules change with what you sell. We start from your last good customers, find what they had in common and write the rules around that.',
      end: 'Want to know who to contact first?',
    },
  },
  {
    key: 'fluenta', name: 'Fluenta', tone: 'built', slug: { it: 'fluenta', en: 'fluenta' }, shot: 's-fluenta', size: [1504, 1026], kind: 'many',
    it: {
      status: 'Costruito', q: 'Perché una lezione deve costarti tre ore?',
      sub: 'Fluenta prende le pagine del libro che usi già e ne fa una lezione interattiva. L\'insegnante la rivede, poi la assegna alla classe.',
      desc: 'Fluenta trasforma le pagine di un libro di testo in lezioni interattive, che l\'insegnante rivede. Gestisce anche gruppi, pagamenti e report per i genitori.',
      figLabel: 'Ogni barra vale tre minuti', tabs: ['Con Fluenta', 'A mano'],
      notes: ['Una barra: circa 3 minuti per avere la bozza. Poi serve il tempo dell\'insegnante per rivederla.', 'Sessanta barre: circa 3 ore per costruire a mano la stessa lezione.'],
      bars: [lesson(1), lesson(60)], noSample: true,
      flowH: 'Dal libro al telefono dello studente',
      flow: [['Carichi il libro', 'Scegli le pagine da insegnare. Fluenta usa solo il testo che hai selezionato.'], ['Arriva la bozza', 'Vocaboli, lettura, parlato, scrittura, dettato e test. Undici controlli automatici prima che la veda qualcuno.'], ['L\'insegnante rivede', 'Corregge, rigenera una parte o approva. Senza approvazione gli studenti non vedono niente.'], ['Gli studenti si esercitano', 'Entrano con un codice dal telefono. Punteggi e tempi finiscono nel report del mese per i genitori.']],
      auto: ['Legge le pagine e prepara la lezione', 'Corregge i quiz', 'Misura il tempo su ogni sezione', 'Prepara la bozza del report mensile'],
      you: ['Approvi ogni lezione', 'Valuti il parlato', 'Cambi un voto se serve', 'Controlli i report prima che partano'],
      fitH: 'Non insegni lingue?', fit: 'Se la tua azienda ha manuali, procedure o corsi che nessuno legge, il principio è lo stesso: partire dal materiale che hai e trasformarlo in qualcosa che le persone fanno davvero.',
      end: 'Hai già il libro. Facciamo la lezione?',
    },
    en: {
      status: 'Built', q: 'Why should one lesson cost you three hours?',
      sub: 'Fluenta takes pages from the book you already use and makes an interactive lesson. The teacher reviews it, then gives it to the class.',
      desc: 'Fluenta turns textbook pages into interactive lessons, which a teacher reviews. It also runs groups, payments and reports for parents.',
      figLabel: 'Each bar is three minutes', tabs: ['With Fluenta', 'By hand'],
      notes: ['One bar: about 3 minutes to get the draft. The teacher\'s review time comes on top.', 'Sixty bars: about 3 hours to build the same lesson by hand.'],
      bars: [lesson(1), lesson(60)], noSample: true,
      flowH: 'From the book to the student\'s phone',
      flow: [['You upload the book', 'Choose the pages to teach. Fluenta only uses the text you selected.'], ['The draft arrives', 'Vocabulary, reading, speaking, writing, dictation and a test. Eleven automatic checks before anyone sees it.'], ['The teacher reviews', 'Correct it, regenerate a part or approve it. Students see nothing until it is approved.'], ['Students practise', 'They join from their phone with a code. Scores and times go into the monthly report for parents.']],
      auto: ['Reads the pages and prepares the lesson', 'Marks the quizzes', 'Measures the time spent on each section', 'Drafts the monthly report'],
      you: ['Approve every lesson', 'Rate the speaking', 'Change a grade when needed', 'Check reports before they go out'],
      fitH: 'Not teaching languages?', fit: 'If your company has manuals, procedures or courses nobody reads, the idea is the same: start from the material you have and turn it into something people actually do.',
      end: 'You have the book. Shall we make the lesson?',
    },
  },
  {
    key: 'ads', name: 'Ads Management', tone: 'live', slug: { it: 'ads-management', en: 'ads-management' }, shot: 's-ads', size: [1048, 1112], kind: 'many',
    it: {
      status: 'In uso', q: 'Chi guarda le tue inserzioni quando tu non ci sei?',
      sub: 'Questo sistema controlla le campagne Meta ogni 30 minuti, avvisa il team quando qualcosa non va e prepara il report prima che inizi la giornata.',
      desc: 'Il sistema di ScaleCraft controlla le campagne Meta ogni 30 minuti, avvisa il team sugli sprechi e prepara il report del mattino.',
      figLabel: 'Quarantotto controlli in un giorno', tabs: ['Giornata normale', 'Spesa senza risultati', 'Niente parte'],
      notes: ['Ogni barra è la spesa di mezz\'ora. Se va tutto bene, non ricevi nessun messaggio.', 'Alle 11 un\'inserzione spende e non porta contatti. Il team riceve un avviso e decide se fermarla.', 'A mezzogiorno la campagna non è ancora partita. Lo sai subito, non la sera.'],
      bars: ads, axis: ['00:00', '06:00', '12:00', '18:00', '24:00'],
      flowH: 'Quello che succede mentre lavori',
      flow: [['Ore 6:30', 'Arriva il report di ieri: spesa, risultati, costo per risultato e un riassunto in poche righe.'], ['Ogni 5 minuti', 'I nuovi contatti dai moduli vanno al gruppo vendite, così qualcuno li chiama subito.'], ['Ogni 30 minuti', 'Controllo di tutte le inserzioni: costi alti, pubblico stanco, inserzioni rifiutate, offerte scadute ancora attive.'], ['Quando serve', 'Prepari una modifica e ne vedi prima l\'effetto. Diventa reale solo dopo la tua conferma.']],
      auto: ['Salva i dati di ogni inserzione', 'Manda gli avvisi al team', 'Smista i contatti alle vendite', 'Scrive il report del mattino'],
      you: ['Approvi ogni modifica a una campagna attiva', 'Fai partire tu ogni nuova campagna, che nasce in pausa'],
      fitH: 'E i numeri sono giusti?', fit: 'Li confrontiamo con quelli di Meta. In una campagna di cinque giorni il nostro primo report contava due volte alcune conversazioni. Il costo vero era circa il 40% più alto. Lo abbiamo corretto e il budget è stato rifatto sul numero reale.',
      end: 'Vuoi qualcuno che guardi le tue campagne?',
    },
    en: {
      status: 'In use', q: 'Who watches your ads when you are not looking?',
      sub: 'This system checks your Meta campaigns every 30 minutes, alerts the team when something is wrong and has the report ready before the day starts.',
      desc: 'ScaleCraft\'s system checks Meta campaigns every 30 minutes, alerts the team about wasted spend and prepares the morning report.',
      figLabel: 'Forty-eight checks in one day', tabs: ['Normal day', 'Spend, no results', 'Nothing runs'],
      notes: ['Each bar is half an hour of spend. When all is well, you get no messages.', 'At 11:00 one ad is spending and bringing in nobody. The team gets an alert and decides whether to stop it.', 'By midday the campaign has not started. You know now, not tonight.'],
      bars: ads, axis: ['00:00', '06:00', '12:00', '18:00', '24:00'],
      flowH: 'What happens while you work',
      flow: [['At 6:30', 'Yesterday\'s report arrives: spend, results, cost per result and a summary in a few lines.'], ['Every 5 minutes', 'New leads from forms go to the sales group, so someone can call them right away.'], ['Every 30 minutes', 'A check of every ad: high costs, tired audiences, rejected ads, expired offers still running.'], ['When needed', 'You prepare a change and see its effect first. It only becomes real after you confirm.']],
      auto: ['Saves the data of every ad', 'Sends alerts to the team', 'Passes leads to sales', 'Writes the morning report'],
      you: ['Approve every change to a live campaign', 'Start every new campaign yourself, since each one is created paused'],
      fitH: 'Are the numbers right?', fit: 'We check them against Meta\'s own. In one five-day campaign our first report counted some conversations twice. The true cost was about 40% higher. We corrected it, and the budget was reset on the real number.',
      end: 'Want someone watching your campaigns?',
    },
  },
  {
    key: 'pricing', name: { it: 'Simulatore prezzi', en: 'Pricing simulator' }, tone: 'live', slug: { it: 'simulatore-prezzi', en: 'pricing-simulator' }, shot: 's-pricing', size: [1504, 694], kind: 'calc',
    it: {
      status: 'Consegnato a un cliente', q: 'Quanto ti resta dopo i resi?',
      sub: 'Per chi vende con pagamento alla consegna. Un prezzo che sembra buono può andare in perdita quando i pacchi tornano indietro. Provalo qui, con i tuoi numeri.',
      desc: 'Calcola quanto resta su 100 ordini con pagamento alla consegna, dopo prodotto, spedizioni, pubblicità e resi. Provalo con i tuoi numeri.',
      figLabel: 'Il risultato su 100 ordini', inputs: [['price', 'Prezzo di vendita', 39, 5, 150, '€'], ['cost', 'Costo del prodotto', 12, 1, 100, '€'], ['ship', 'Spedizione per ordine', 5, 0, 25, '€'], ['ad', 'Pubblicità per ordine', 4.5, 0, 40, '€'], ['rate', 'Pacchi consegnati', 72, 20, 100, '%']],
      calcLabels: ['Incasso', 'Prodotti', 'Spedizioni', 'Pubblicità', 'Resta'],
      notes: ['Versione semplice: i prodotti resi tornano in magazzino e il ritorno non costa nulla. Il sistema consegnato al cliente conta anche imballo, conferma dell\'ordine e costo del reso.'],
      flowH: 'Tre passi prima di fissare un prezzo',
      flow: [['Metti i costi', 'Prodotto, imballo, spedizione, pubblicità e conferma dell\'ordine. Tutti, anche quelli piccoli.'], ['Confronta tre prezzi', 'Economico, consigliato e premium, con il margine e il guadagno su ogni pezzo.'], ['Simula 100 ordini', 'Con la tua percentuale reale di consegna. Vedi quanti pacchi tornano e che cosa resta.']],
      auto: ['Somma ogni costo, compreso un margine di sicurezza', 'Calcola i tre prezzi', 'Rifà i conti ogni volta che cambi un numero'],
      you: ['Scegli il prezzo', 'Decidi se il prodotto vale la pena'],
      fitH: 'Non vendi con pagamento alla consegna?', fit: 'Preventivi, sconti, commissioni, ore di lavoro: quasi ogni azienda ha un conto che oggi vive in un foglio e che solo una persona sa usare. Quello è un buon primo progetto.',
      end: 'Quale conto vorresti vedere chiaro?',
    },
    en: {
      status: 'Delivered to a client', q: 'What is left after the returns?',
      sub: 'For shops that sell cash on delivery. A price that looks good can lose money once parcels come back. Try it here with your own numbers.',
      desc: 'Work out what is left on 100 cash-on-delivery orders after product, shipping, ads and returns. Try it with your own numbers.',
      figLabel: 'The result over 100 orders', inputs: [['price', 'Selling price', 39, 5, 150, '€'], ['cost', 'Product cost', 12, 1, 100, '€'], ['ship', 'Shipping per order', 5, 0, 25, '€'], ['ad', 'Ads per order', 4.5, 0, 40, '€'], ['rate', 'Parcels delivered', 72, 20, 100, '%']],
      calcLabels: ['Revenue', 'Products', 'Shipping', 'Ads', 'What is left'],
      notes: ['A simple version: returned products go back into stock and the return trip costs nothing. The system we delivered also counts packaging, order confirmation and the return fee.'],
      flowH: 'Three steps before you set a price',
      flow: [['Enter the costs', 'Product, packaging, shipping, ads and order confirmation. All of them, even the small ones.'], ['Compare three prices', 'Economical, recommended and premium, with the margin and the profit on each item.'], ['Simulate 100 orders', 'At your real delivery rate. See how many parcels come back and what is left.']],
      auto: ['Adds up every cost, with a safety margin', 'Works out the three prices', 'Recalculates whenever you change a number'],
      you: ['Choose the price', 'Decide if the product is worth it'],
      fitH: 'Not selling cash on delivery?', fit: 'Quotes, discounts, commissions, working hours: almost every business has a calculation that lives in a spreadsheet only one person can use. That makes a good first project.',
      end: 'Which number would you like to see clearly?',
    },
  },
  {
    key: 'elevate', name: 'Elevate OS', tone: 'dev', slug: { it: 'elevate-os', en: 'elevate-os' }, shot: 's-elevate', size: [1504, 884], kind: 'few',
    it: {
      status: 'In sviluppo', q: 'Perché questo post dovrebbe funzionare?',
      sub: 'Elevate OS dà a un\'agenzia un posto solo per ogni cliente: pubblico, concorrenti, contenuti e risultati. Ogni testo parte da una persona e da una struttura precisa.',
      desc: 'Elevate OS è lo spazio di lavoro per agenzie che ScaleCraft sta sviluppando: pubblico, concorrenti, contenuti e risultati di ogni cliente.',
      figLabel: 'Tre modi per costruire un testo', tabs: ['PAS', 'AIDA', 'BAB'],
      notes: ['Si parte dal problema, si mostra quanto pesa, poi arriva la soluzione. Utile quando il cliente sa già che cosa non va.', 'Si attira l\'attenzione, si crea interesse, si accende il desiderio, si chiede un\'azione. Utile con chi non ti conosce.', 'Com\'è oggi, come potrebbe essere, e il ponte per arrivarci. Utile quando il cambiamento si vede.'],
      bars: [[['Problema', '1', 34, ''], ['Peso', '2', 62, ''], ['Soluzione', '3', 100, 'up']], [['Attenzione', '1', 28, ''], ['Interesse', '2', 48, ''], ['Desiderio', '3', 70, ''], ['Azione', '4', 100, 'up']], [['Prima', '1', 34, ''], ['Dopo', '2', 62, ''], ['Ponte', '3', 100, 'up']]],
      noSample: true,
      flowH: 'Un cliente, uno spazio',
      flow: [['Chi è', 'Il profilo del marchio e le persone a cui parla, con desideri e dubbi.'], ['Contro chi gioca', 'I post e le nuove inserzioni dei concorrenti, raccolti ogni giorno.'], ['Che cosa dice', 'Scegli persona, obiettivo e struttura. Il sistema prepara il testo e le indicazioni per l\'immagine.'], ['Che cosa ottiene', 'I risultati di Meta aggiornati ogni giorno, senza esportare tabelle.']],
      auto: ['Aggiorna i risultati di Meta ogni giorno', 'Raccoglie post e inserzioni dei concorrenti', 'Prepara bozze di testo quando le chiedi', 'Tiene il conto di quanto costa l\'AI'],
      you: ['Approvi ogni post', 'Controlli la qualità con una lista di 16 punti', 'Rispondi tu ai clienti'],
      fitH: 'A che punto è?', fit: 'È in sviluppo, quindi non lo vendiamo come prodotto finito. Se hai un\'agenzia e ti riconosci nel problema, parliamone adesso: è il momento in cui il tuo parere può cambiare il sistema.',
      end: 'Hai un\'agenzia? Dicci come lavori.',
    },
    en: {
      status: 'In development', q: 'Why should this post work?',
      sub: 'Elevate OS gives an agency one place for each client: audience, competitors, content and results. Every text starts from a person and a clear structure.',
      desc: 'Elevate OS is the agency workspace ScaleCraft is developing: audience, competitors, content and results for every client.',
      figLabel: 'Three ways to build a text', tabs: ['PAS', 'AIDA', 'BAB'],
      notes: ['Start with the problem, show how much it weighs, then bring the solution. Useful when customers already know what is wrong.', 'Get attention, build interest, create desire, ask for action. Useful with people who do not know you.', 'How it is today, how it could be, and the bridge between them. Useful when the change is easy to see.'],
      bars: [[['Problem', '1', 34, ''], ['Agitate', '2', 62, ''], ['Solution', '3', 100, 'up']], [['Attention', '1', 28, ''], ['Interest', '2', 48, ''], ['Desire', '3', 70, ''], ['Action', '4', 100, 'up']], [['Before', '1', 34, ''], ['After', '2', 62, ''], ['Bridge', '3', 100, 'up']]],
      noSample: true,
      flowH: 'One client, one space',
      flow: [['Who they are', 'The brand profile and the people it speaks to, with their wishes and doubts.'], ['Who they are up against', 'Competitors\' posts and new ads, collected every day.'], ['What they say', 'Choose a person, a goal and a structure. The system drafts the text and the brief for the image.'], ['What they get', 'Meta results updated every day, with no tables to export.']],
      auto: ['Updates Meta results every day', 'Collects competitors\' posts and ads', 'Drafts texts when you ask', 'Keeps track of what the AI costs'],
      you: ['Approve every post', 'Check quality against a 16-point list', 'Answer customers yourself'],
      fitH: 'How far along is it?', fit: 'It is in development, so we do not sell it as a finished product. If you run an agency and know this problem, talk to us now, while your opinion can still change the system.',
      end: 'Run an agency? Tell us how you work.',
    },
  },
  {
    key: 'ecomos', name: 'EcomOS', tone: 'dev', slug: { it: 'ecomos', en: 'ecomos' }, shot: 's-ecomos', size: [1504, 1044], kind: 'few',
    it: {
      status: 'Prima versione', q: 'Vale la pena testare questo prodotto?',
      sub: 'Carichi le foto e scegli un mercato. EcomOS riconosce il prodotto, studia domanda e concorrenza e gli dà un voto da 0 a 100, prima che tu spenda in pubblicità.',
      desc: 'EcomOS dà a un prodotto un voto da 0 a 100 partendo dalle foto e dal mercato, così sai se vale un test prima di spendere in pubblicità.',
      figLabel: 'Un voto fatto di sette parti', tabs: ['Supporto per laptop', 'Lampada da lettura', 'Vaso in ceramica'],
      notes: ['66 su 100. La domanda c\'è, ma il margine è stretto. Meglio venderlo in un set.', '82 su 100. Domanda, margine e pochi resi. Un buon candidato per un test.', '44 su 100. Si rompe in viaggio e i resi si mangiano il guadagno. Meglio passare al prossimo.'],
      bars: products.map((p) => verdict(['Domanda', 'Margine', 'Tendenza', 'Concorrenza', 'Resi', 'Creatività', 'Semplicità', 'Voto'], p)),
      flowH: 'Dalla foto alla decisione',
      flow: [['Carichi le foto', 'Scegli il mercato e, se lo sai, il prezzo del fornitore.'], ['Lo riconosce', 'Categoria, cliente tipo e parole di ricerca in due lingue.'], ['Lo pesa', 'Sette parti con un peso diverso. Vedi sempre da dove arriva il voto.'], ['Decidi', 'Un verdetto, il rischio principale e un\'idea per l\'offerta.']],
      auto: ['Riconosce il prodotto dalle foto', 'Cerca domanda e concorrenza', 'Calcola il voto', 'Analizza molti prodotti in una volta'],
      you: ['Accetti o rifiuti il verdetto', 'Approvi ogni creatività', 'Decidi ogni spesa'],
      fitH: 'A che punto è?', fit: 'È una prima versione. Il voto serve a scartare presto le idee deboli e non promette vendite. L\'ultima parola resta a un test piccolo, con un budget deciso prima.',
      end: 'Hai un prodotto in mente?',
    },
    en: {
      status: 'Early version', q: 'Is this product worth testing?',
      sub: 'Upload photos and choose a market. EcomOS identifies the product, studies demand and competition and scores it from 0 to 100, before you spend on ads.',
      desc: 'EcomOS scores a product from 0 to 100 from its photos and market, so you know if it is worth a test before you spend on ads.',
      figLabel: 'One score, seven parts', tabs: ['Laptop stand', 'Reading lamp', 'Ceramic vase'],
      notes: ['66 out of 100. The demand is there, but the margin is thin. Better sold as a set.', '82 out of 100. Demand, margin and few returns. A good candidate for a test.', '44 out of 100. It breaks in transit and returns eat the profit. Better move to the next one.'],
      bars: products.map((p) => verdict(['Demand', 'Margin', 'Trend', 'Competition', 'Returns', 'Creative', 'Simplicity', 'Score'], p)),
      flowH: 'From a photo to a decision',
      flow: [['You upload photos', 'Choose the market and, if you know it, the supplier\'s price.'], ['It identifies it', 'Category, typical customer and search terms in two languages.'], ['It weighs it', 'Seven parts with different weights. You always see where the score comes from.'], ['You decide', 'A verdict, the main risk and an idea for the offer.']],
      auto: ['Identifies the product from photos', 'Researches demand and competition', 'Calculates the score', 'Handles many products at once'],
      you: ['Accept or reject the verdict', 'Approve every ad creative', 'Decide every spend'],
      fitH: 'How far along is it?', fit: 'It is an early version. The score helps you drop weak ideas sooner and does not promise sales. A small test, with a budget set in advance, still has the last word.',
      end: 'Have a product in mind?',
    },
  },
];

/* shared labels */
export const ui = {
  it: { dir: 'sistemi', back: 'Sistemi', auto: 'Lo fa da solo', you: 'Decidi tu', sample: 'Dati di esempio.', shot: 'Schermata del sistema, in inglese, con dati di esempio', next: 'Prossima domanda', wa: (n) => `Ciao ScaleCraft, ho visto ${n} sul vostro sito e vorrei saperne di più.` },
  en: { dir: 'systems', back: 'Systems', auto: 'It does this by itself', you: 'You decide this', sample: 'Sample data.', shot: 'A screen from the system, with sample data', next: 'Next question', wa: (n) => `Hi ScaleCraft, I saw ${n} on your website and would like to know more.` },
};

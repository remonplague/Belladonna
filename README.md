# Belladonna

Skin e script del forum **Belladonna** (the26thforce.forumfree.it), un GDR play by forum di streghe
contemporaneo con personaggi originali: una città che non compare sulle mappe, un lago, uno Studio sul colle
e una Ninna Nanna da cantare prima del Solstizio d'inverno del **2027**.

Il motore (barra in alto, pannelli, più personaggi per account con "Chi scrive?", Tocca a te, calendario delle
giocate, registro dei personaggi, profilo, la tagboard come chat) deriva da quello di Shadowhunters Rebirth;
identità grafica, homepage, scheda, ambientazione e funzioni sono nuove.

## File

| File | Cosa contiene | Dove viene caricato |
|---|---|---|
| `bd-boot.js` | Avvio: dati salvati, tema Candela/Magnolia, ingresso riservato (per chi non ha un account, un muro di mattoni che con una goccia di belladonna diventa una porta) | Riquadro "in cima", per primo |
| `bd.css` | Tutta la grafica del forum (Candela e Magnolia), homepage compresa | Riquadro "in cima" |
| `bd.js` | Tutti gli script | Riquadro "in cima" |
| `forumfree/` | Il codice da incollare nei riquadri di ForumFree e in "Colori e stili" | - |

`forumfree/colori-e-stili.css` è una base di emergenza: vale solo se i file di GitHub non arrivano e nelle
pagine di errore, dove ForumFree non carica i riquadri HTML.

## L'identità

- Un grimorio di notte: inchiostro nero, la luce d'oro delle candele e il viola della belladonna.
  **Candela** (notte, predefinita) e **Magnolia** (giorno): il tasto con la candela nella barra.
- Sotto la barra corre una **fascia di lune**: le otto fasi, con quella di stanotte accesa.
- **Il Mazzo** (pulsante nella barra o Alt+M): ogni destinazione del forum è una carta dei tarocchi.
- I **Sussurri** (la busta nella barra o Alt+I): la tagboard come una chat.
- Le sezioni sono pagine di un grimorio con un **sigillo** tracciato in oro; i sigilli sono disegni originali
  (blocco `RUNE` di `bd.js`).
- Caratteri: Cormorant Garamond (titoli), EB Garamond (testo), IM Fell English (citazioni), Jost (etichette),
  Pinyon Script (il nome della città).
- Foto da Unsplash; icone dei Collegi da soeurdelune (tumblr, uso libero).

## La homepage

Il lago di notte con la stagione che cade dal cielo (neve, petali, lucciole o foglie) e una luce di candela
che segue il cursore; il **lunario** (ora, alba e tramonto, luna, cielo da Open-Meteo); **la Ninna Nanna**
(le notti al Solstizio, i sette frammenti, lo stato del Velo); la Piazza (avvisi, ultime attività, chi
passeggia, il Consiglio, ultimi arrivi); i **quattro Collegi**; la **mappa di Belladonna** con chi ci vive.

Nel riquadro homepage: `data-bd-year="2027"` (l'anno di gioco), `data-bd-ninna="2"` (lo stato della Ninna
Nanna da 1 a 5), `data-bd-fragments="2"` (i frammenti ritrovati, da 0 a 7). I luoghi della mappa sono nel
blocco `DIST` di `bd.js`.

## La magia (senza dadi)

- **Elemento** (Fuoco, Acqua, Aria, Terra) e **Arte** (Arcani, Rune, Erbe e veleni, Incanti, Sogno,
  Evocazione, Soglia): blocchi `BD_ELEMENTI` e `VILL` in `bd.js`.
- **Incantesimi caratteristici**: sei per Arte (`SHR_TALENTI`). Nella scheda basta il nome.
- **Collegi**: Mandragora, Digitale, Cicuta, Aconito (`BD_COLLEGI`).
- **Nature**: Strega, Occhio Aperto, Lunatico, Notturno (`SHR_RAZZE`).

## Le schede

Una scheda è il primo messaggio di una discussione in Schede approvate (o in revisione), con righe
`Campo: valore`. Campi letti: Nome, Ritratto, Volto, Soprannome, Natura, Elemento, Arte, Collegio, Anno,
Famiglio, Famiglia, Ruolo, Età, Dimora, Incantesimi, Sigilli, Oggetti, Citazione, Moodboard, Interpretato da.
Parti del racconto (in grassetto): Aspetto, Carattere, Storia, Segreti, Legami, Moodboard.

Ogni account può avere fino a **6 personaggi** (`pgLimit` in `WG_CONFIG`).

## Il Grimorio

Le discussioni della sezione Il Grimorio si scrivono in BBCode semplice e la skin le impagina: una riga tutta
in **grassetto** = un capitolo; `- ` = elenco; `Nota:`, `Attenzione:`, `Esempio:`, `Consiglio:`,
`Importante:`, `In breve:` = riquadri; `[tabella: elementi]`, `[tabella: arti]`, `[tabella: incantesimi]`,
`[tabella: collegi]`, `[tabella: nature]`, `[tabella: sigilli]` = tabelle automatiche; un blocco `[code]`
diventa un modello con il tasto Copia. L'ordine dei capitoli è nel blocco `MANUAL` di `bd.js`.

## Aggiornare

I file arrivano al forum tramite jsDelivr con il codice di un commit fisso (per esempio `@1a2b3c...`).
Una modifica qui diventa visibile sul forum solo quando si scrive il codice del nuovo commit nel riquadro
"in cima" di ForumFree (tre volte).

## Regole

- Solo codice: niente immagini o file pesanti in questo progetto.
- Niente password, chiavi o dati privati: il progetto è pubblico.
- Le pubblicità e i crediti di ForumFree non vengono toccati.
- Ambientazione originale: nessun testo di altri manuali o romanzi copiato.
- Foto da Unsplash (licenza Unsplash).
- La tavola della belladonna nella capsula: Hermann Adolf Koehler, *Medizinal-Pflanzen* (1887), pubblico dominio, da Wikimedia Commons.

## Versioni

- **Versione 2 "Notte di carta"** (in uso): fondo fotografico velato di seppia, testate d'inchiostro damascate, fogli di carta, titoli in maiuscolo, la capsula con la belladonna. Lo strato "NOTTE DI CARTA" è in fondo a `bd.css`, la capsula in fondo a `bd.js`.
- **Versione 1 "Candela e Magnolia"** (viola e oro): commit `683a9d5db10879431ea026427638a4d6ac14d73b`. Per tornarci basta rimettere quel codice nel riquadro 1 dell'HTML di ForumFree: istruzioni e copie in `versioni/v1/`.

Codice di Skylark. Tutti i diritti riservati.

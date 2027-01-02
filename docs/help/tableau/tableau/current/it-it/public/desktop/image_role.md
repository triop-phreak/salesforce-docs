---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4e993d8e93001fb2208ac7a833e0aebccf4a797ddfa633b77e04de55b9ecc0fe
title: Aggiungere immagini Web ai fogli di lavoro in modo dinamico
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/image_role.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/image_role.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 33021d2487f35902dfe8cd3e2b5f8346fb05902a7a3734fdd240f63b0067bdee
description: Assign an image role to URL fields to add web images dynamically to worksheets.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Aggiungere immagini Web ai fogli di lavoro in modo dinamico

Noi di Tableau sappiamo che le immagini rappresentano un potente strumento per l’analisi dei dati.Immagina di esaminare una visualizzazione relativa alle vendite mensili di scarpe.I dati indicano che hai venduto più tacchi alti che zeppe, ma non riesci a cogliere la differenza tra i due tipi di scarpe.È qui che entra in gioco Ruolo dell’immagine, una funzionalità che ti consente di aggiungere immagini Web ai tuoi fogli di lavoro in modo dinamico e utilizzarle nelle intestazioni per aggiungere dettagli visivi.  
  
![Visualizzazione con immagini di scarpe insieme al tipo di scarpa e alle vendite](/tableau/current/it-it/public/desktop/it-it/Img/imagerole_1.png)  

## Preparare l’origine dati

Ruolo dell’immagine può essere assegnato a campi dimensione discreti contenenti URL che puntano a immagini Web.Per preparare i dati, assicurati che i campi immagine soddisfino i requisiti stabiliti da Tableau per l’assegnazione di un ruolo dell’immagine:

- Assicurati che i tuoi URL puntino a file di immagine con estensione .png, .jpeg, .jpg, .svg, .webp, .jfif, .ico o .gif.
- Verifica che ogni URL inizi con http o https.Se non includi un protocollo di trasporto, Tableau presuppone che sia https.
- Ottimizza il numero di immagini utilizzate nel tuo set di dati.In genere, puoi caricare fino a 500 immagini per campo.
- Assicurati che le dimensioni di ogni file di immagine non superino 200 KB.

**Nota:** se utilizzi Tableau 2023.1 o versioni precedenti, i tuoi URL devono accedere a file di immagine con estensione .jpg, .jpeg o .png.  
  
In Tableau 23.2 e versioni successive sono supportati i file .gif, ma le **animazioni** .gif verranno visualizzate solo in Tableau Cloud e Tableau Server con rendering lato client.In Tableau Desktop e Tableau Server con rendering lato server, il file .gif verrà visualizzato come immagine statica.  
  
A seconda della complessità della tua visualizzazione, per impostazione predefinita Tableau potrebbe utilizzare un rendering lato server, che limita a 100 il numero di immagini per campo.Per maggiori informazioni sulle impostazioni di complessità e sul rendering lato server, consulta [Configurare il rendering lato client](https://help.tableau.com/current/server/it-it/browser_rendering.htm).

### Set di dati di esempio:

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1" style="width: -1788px;"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Nome del prodotto</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">URL dell’immagine del prodotto</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Vendite dei prodotti</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ballerine</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">https://img.example.com/flats.png</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">12.118</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tacchi alti</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">https://img.example.com/highheels.png</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">15.865</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Scarpe da corsa</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">https://img.example.com/runningshoes.png</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">14.200</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Zeppe</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">https://img.example.com/wedges.png</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">8.665</td></tr></tbody></table>

## Assegnare un ruolo dell’immagine agli URL

Dopo esserti connesso all’origine dati, puoi assegnare un ruolo dell’immagine ai tuoi URL dalla pagina Origine dati o dal riquadro Dati in un foglio di lavoro.

### Dalla pagina Origine dati:

1. Individua la colonna che contiene gli URL delle immagini.
2. Fai clic con il pulsante destro del mouse (CTRL+clic su Mac) sull’icona in alto a sinistra della colonna e seleziona Ruolo dell’immagine > URL.  
    L’icona si trasforma in un’icona di immagine e le tue immagini sono pronte per l’uso.  
      
    ![Opzione dell’origine dati per assegnare un ruolo immagini agli URL](/tableau/current/it-it/public/desktop/it-it/Img/imagerole_3.png)

### Da un foglio di lavoro:

1. Apri un nuovo foglio di lavoro.
2. Individua un campo dimensione discreto contenente gli URL delle immagini.
3. Fai clic con il pulsante destro del mouse (CTRL+clic su Mac) sul campo dimensione e seleziona Ruolo dell’immagine > URL.  
    L’icona si trasforma in un’icona di immagine e le tue immagini sono pronte per l’uso.  
      
    ![Opzione del riquadro dati per assegnare un ruolo immagini ai dati](/tableau/current/it-it/public/desktop/it-it/Img/imagerole_2.png)

## Aggiungere immagini alle visualizzazioni

Dal foglio di lavoro trascina il campo Ruolo dell’immagine nello spazio Righe o Colonne.Ora puoi visualizzare le immagini insieme ai dati associati nella tua visualizzazione.  
  
![Creare un ruolo immagini nel riquadro Dati.](/tableau/current/it-it/public/desktop/it-it/Img/imagerole_addtoviz2.gif)

## Condividere le visualizzazioni

Puoi esportare le tue cartelle di lavoro con immagini e condividerle.Assicurati che le immagini utilizzate nelle tue visualizzazioni siano disponibili per essere visualizzate da tutti coloro con cui condividi le tue visualizzazioni.Ad esempio, se utilizzi immagini ospitate su un server interno protetto da un firewall, assicurati che tutte le persone con cui condividi la visualizzazione dispongano di autorizzazioni sufficienti per accedere alle immagini.In questo esempio gli utenti che accedono alla visualizzazione mentre sono connessi allo stesso server non dovrebbero avere problemi a visualizzare le immagini.Gli utenti che esportano la visualizzazione in un PDF su un server Tableau Cloud potrebbero, invece, non riuscire a visualizzare le immagini.

Se esporti la cartella di lavoro, l’utente che prova ad aprirla in Tableau 2022.3 o versioni precedenti non riuscirà a visualizzare le immagini.

**Nota:** è consigliabile allineare sempre un campo Ruolo dell’immagine a una descrizione testuale per rendere il contenuto accessibile alle utilità di lettura dello schermo e ad altri software di accessibilità.

## Risolvere i problemi relativi alle connessioni delle immagini

A volte le immagini non vengono visualizzate se superi il numero di immagini consentite per campo, se le dimensioni dei file di immagine sono eccessive in una visualizzazione complessa o se accedi alla visualizzazione da un dispositivo mobile.Questa sezione contiene informazioni utili per risolvere questi problemi.

### Nessuna immagine visualizzata nella visualizzazione

La visualizzazione contiene troppe immagini

A seconda della complessità della tua visualizzazione, in genere puoi caricare 500 immagini per campo.Se la tua visualizzazione è complessa, il rendering lato server potrebbe essere attivato per impostazione predefinita.Con il rendering lato server puoi caricare 100 immagini per campo.

Se ricevi un messaggio di errore che indica che la visualizzazione contiene troppe immagini, filtra le immagini e riprova.

Tableau non è riuscito ad accedere alle immagini

Se al posto delle immagini vengono visualizzate icone di immagini danneggiate, verifica prima di disporre di autorizzazioni sufficienti per visualizzare le immagini (o se, ad esempio, sono protette da un firewall).Tableau deve poter accedere alle immagini e le immagini non possono richiedere un’autenticazione separata per visualizzarle.

Se sei sicuro di disporre dell’autorizzazione per visualizzare le immagini e che queste rientrano nei requisiti relativi alle dimensioni, controlla che le immagini Web siano abilitate nella pagina delle impostazioni.

In Tableau Desktop:

1. Dalla cartella di lavoro fai clic su Guida nella barra degli strumenti.
2. Seleziona Impostazioni e prestazioni > Imposta sicurezza visualizzazione Web della dashboard.
3. Assicurati che l’opzione Abilita oggetti pagina Web e immagini Web sia selezionata.

In Tableau Cloud:

1. Dalla home page fai clic su Impostazioni.
2. In Generale scorri verso il basso e individua Oggetti pagina Web e immagini Web.
3. Assicurati che l’opzione Abilita oggetti pagina Web e immagini Web sia selezionata.

### Alcune immagini non visualizzate nella visualizzazione

Le dimensioni del file di immagine sono eccessive

Per consentire il rendering, le dimensioni di ogni file di immagine non devono superare 200 KB.Controlla le dimensioni del file di immagine e riprova.

Stai utilizzando una versione precedente di Tableau

Se utilizzi Tableau 2023.1 o versioni precedenti, sono supportati solo i file di immagine con estensione .png, .jpeg e .jpg.Esegui l’upgrade della tua versione di Tableau opppure utilizza un tipo di file supportato per la versione di Tableau che stai utilizzando.

L’URL dell’immagine deve iniziare con http o https

Ogni URL di immagine deve iniziare con http o https.Tableau attualmente non supporta le chiamate a FTP/SMTP.Verifica il formato dell’URL e riprova.

Il file di immagine deve essere un URL

Un ruolo dell’immagine può essere assegnato solo agli URL che accedono a file di immagine con estensione .png, .jpeg o .jpg, .svg, .webp, .jfif, .ico, .bmp o .gif.Verifica il formato dell’URL e riprova.

Il tipo del file di immagine non è supportato

Un ruolo dell’immagine può essere assegnato solo agli URL che accedono a file di immagine con estensione .png, .jpeg o .jpg, .svg, .webp, .jfif, .ico, .bmp o .gif.Verifica il formato dell’URL e riprova.

Se utilizzi Tableau 2023.1 o versioni precedenti, sono supportati solo i file di immagine con estensione .png, .jpeg e .jpg.Esegui l’upgrade della tua versione di Tableau opppure utilizza un tipo di file supportato per la versione di Tableau che stai utilizzando.  
In Tableau 23.2 e versioni successive sono supportati i file .gif, ma le **animazioni** .gif verranno visualizzate solo in Tableau Cloud e Tableau Server con rendering lato client.In Tableau Desktop e Tableau Server con rendering lato server, il file .gif verrà visualizzato come immagine statica.  

Il file di immagine contiene caratteri non validi

Non è possibile assegnare un ruolo dell’immagine a URL che includono i seguenti caratteri:

< > & \\ ^ '

o le seguenti sequenze di caratteri:

..\\\\.\\r \\n \\t

Verifica che il tuo URL non contenga questi caratteri o queste sequenze di caratteri e riprova.

### Le immagini non vengono visualizzate all’esterno del foglio di lavoro

Le immagini non vengono visualizzate nella visualizzazione descrizioni comandi

La visualizzazione descrizioni comandi viene elaborata con il rendering lato server, che consente di caricare un massimo di 100 immagini per campo.Verifica che siano presenti meno di 100 immagini per campo e riprova.

Per maggiori informazioni sul rendering lato server e lato client, consulta [Configurare il rendering lato client](https://help.tableau.com/current/server/it-it/browser_rendering.htm).

Per maggiori informazioni sulla visualizzazione descrizioni comandi, consulta [Creare viste nelle informazioni (Vista in Informazioni)](https://help.tableau.com/current/pro/desktop/it-it/viz_in_tooltip.htm).

Le immagini non vengono visualizzate nell’anteprima della vista

L’anteprima della vista viene elaborata con il rendering lato server, che consente di caricare un massimo di 100 immagini per campo.Verifica che siano presenti meno di 100 immagini per campo e riprova.

Per maggiori informazioni sul rendering lato server e lato client, consulta [Configurare il rendering lato client](https://help.tableau.com/current/server/it-it/browser_rendering.htm).

Le immagini non vengono visualizzate quando si esporta la cartella di lavoro

Tutte le esportazioni e le funzionalità relative all’esportazione vengono elaborate con il rendering lato server, che consente di caricare un massimo di 100 immagini per campo.Verifica che siano presenti meno di 100 immagini per campo e riprova.

Le immagini non vengono visualizzate su un dispositivo mobile

I dispositivi mobili hanno una soglia di complessità inferiore rispetto ai computer, quindi l’elaborazione viene completata tramite il rendering lato server, che consente di caricare un massimo di 100 immagini per campo.Verifica che siano presenti meno di 100 immagini per campo e riprova.

Puoi modificare le impostazioni di complessità sul tuo dispositivo mobile.Per altre informazioni sulle soglie di complessità, consulta [Configurare la soglia di complessità per computer e dispositivi mobili.](https://help.tableau.com/current/server/it-it/browser_rendering.htm#configure-the-complexity-threshold-for-computers-and-mobile-devices)
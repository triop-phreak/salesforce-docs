---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c0875aa3491c39649d3200e3837441ed2ec9021f6613c6085d33be54f2827285
title: "Fase 8: Condividere i risultati con gli altri"
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/guides/get-started-tutorial/get-started-tutorial-share.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/it-it/get-started-tutorial-share.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1b9cedf578ed0aea34f629f2a61360c60bc8eec488759dfe385b1a445101cb80
description: "Tutorial step 8: share your findings using Tableau Public, Cloud, or Server."
---
[Passa al contenuto principale](#main-content)

# Fase 8: Condividere i risultati

Hai fatto un bel lavoro, anzi un fantastico lavoro, scoprendo che Burlington, in Carolina del Nord, ha bisogno di un po' di ottimizzazione. Condividiamo queste informazioni con i colleghi.

**Prima di continuare**, seleziona una delle seguenti opzioni:

- Se tu o la tua azienda non utilizzate Tableau Cloud o Tableau Server, o se desideri conoscere un’opzione di condivisione alternativa gratuita, passa a [Utilizzare Tableau Public](#Use_Tableau_Public).
    
    **Nota:** se utilizzi Tableau Desktop Free Edition e la tua azienda non consente la pubblicazione di contenuti su Tableau Public, devi attivare Tableau Desktop con una licenza a pagamento prima di poter condividere o pubblicare il tuo lavoro.
- Se tu o la tua azienda utilizzate Tableau Cloud o Tableau Server e conosci già le autorizzazioni che ti sono state assegnate, passa a [Utilizzare Tableau Cloud o Tableau Server](#Use_Tableau_Server).

## Utilizzare Tableau Public

La tua storia è stata un successo. Puoi pubblicarla per il team in Tableau Public in modo che possa visualizzarla online.

**Nota:** quando pubblichi su Tableau Public, come suggerisce il nome, le viste sono accessibili a tutti. Ciò significa che condividi le viste e i dati sottostanti con chiunque abbia accesso a Internet. Quando condividi informazioni riservate, prendi in considerazione l’utilizzo di [Tableau Server](http://www.tableau.com/it-it/products/server) o [Tableau Cloud](http://www.tableau.com/it-it/products/cloud-bi).

1. Seleziona **Server** > **Tableau Public** > **Salva su Tableau Public**.
2. Inserisci le tue credenziali di Tableau Public nella finestra di dialogo.
    
    ![Schermata di accesso di Tableau Public](/tableau/current/it-it/guides/get-started-tutorial/it-it/Img/gs_Share7.png)
    
    Se non disponi di un profilo di Tableau Public, fai clic su **Creane uno nuovo gratuitamente** e segui le istruzioni.
3. Se vedi questa finestra di dialogo, apri la pagina Origine dati. Quindi, nell’angolo superiore destro modifica il tipo di **connessione** da **Live** a **Estrazione**.
    
    ![Finestra di dialogo Estrazione dati richiesta che indica "Si è verificato un errore durante il tentativo di salvare la cartella di lavoro"](/tableau/current/it-it/guides/get-started-tutorial/it-it/Img/gs_Share10.png)
    
    Per saperne di più: perché è necessario creare un’estrazione? E cos’è un’estrazione?
    
    Tableau Public non supporta connessioni dati in tempo reale, pertanto devi creare un’estrazione dati prima della pubblicazione.
    
    I dati estratti vengono salvati in sottoinsiemi di origini dati che puoi utilizzare per condividere uno snapshot dei dati nella cartella di lavoro, migliorare le prestazioni o sfruttare le funzioni di Tableau non disponibili nei dati sottostanti.
    
    **Scopri di più sull’utilizzo delle estrazioni** nella Biblioteca didattica (nel menu in alto).
4. Per la seconda (e ultima) volta, seleziona **Server** > **Tableau Public** > **Salva su Tableau Public**.
5. Quando si apre il browser, controlla la storia incorporata. Avrà un aspetto simile a questo:
    
    ![Visualizzazione degli articoli con prestazioni inferiori alle aspettative nel Sud caricata in Tableau Public](/tableau/current/it-it/guides/get-started-tutorial/it-it/Img/gs_Share8.png)
6. Fai clic su **Modifica dettagli** per aggiornare il titolo della visualizzazione, aggiungere una descrizione e altro ancora.
7. Fai clic su **Salva**.
    
    La storia è ora pubblicata sul Web.
8. Per condividerla con i colleghi, fai clic su **Condividi** nella parte inferiore della visualizzazione.  
    ![Finestra di dialogo Condividi in Tableau Public](/tableau/current/it-it/guides/get-started-tutorial/it-it/Img/gs_Share9.png)
9. Come vuoi condividere la tua storia?
    1. Incorpora sul tuo sito Web: copia il **Codice di incorporamento** e incollalo nel codice HTML della tua pagina Web.
    2. Invia un collegamento: copia il **collegamento** e invialo ai tuoi colleghi.
    3. Invia un’e-mail utilizzando il tuo client di posta predefinito facendo clic sull’icona dell’e-mail.
    4. Condividi su Twitter o Facebook facendo clic sull’icona appropriata.

Dopo aver completato questi passaggi, [fai clic qui](#Congrats,_you_did_it!) per passare alla sezione finale dell’esercitazione.

## Utilizzare Tableau Cloud o Tableau Server

La tua storia è stata un successo. Puoi pubblicarla per il team in Tableau Server in modo che possa visualizzarla online.

### Pubblicare in Tableau Cloud o Tableau Server

1. Seleziona **Server** > **Pubblica cartella di lavoro** o fai clic su Condividi ![Icona Condividi](/tableau/current/it-it/guides/get-started-tutorial/it-it/Img/Share_Icon.png) nella barra degli strumenti.
2. Fai clic su **Tableau Cloud** in **Connessione rapida** per connetterti a Tableau Cloud oppure immetti il nome (o l’indirizzo IP) dell’istanza di Tableau Server a cui desideri connetterti nella finestra di dialogo e fai clic su Connetti.
    
    ![Finestra di dialogo Condividi tramite Tableau Server o Tableau Cloud](/tableau/current/it-it/guides/get-started-tutorial/it-it/Img/gs_share1.png)
3. Nel campo Nome, inserisci **Migliorare i profitti nel Sud**.
4. Se lo desideri, aggiungi una descrizione per il riferimento, ad esempio “Suggerimenti per migliorare i profitti nel Sud”.
5. Sotto **Fogli**, fai clic su **Modifica**, quindi deseleziona tutti i fogli, ad eccezione di **Migliorare i profitti nel Sud**.
    
    Per saperne di più: condividere più di una semplice storia.
    
    Se lo desideri, puoi condividere tutti i fogli della tua cartella di lavoro con i colleghi in Tableau Server. Tuttavia, potresti voler pensare a quali fogli desideri rendere disponibili per i colleghi.
    
    **Nota:** le autorizzazioni possono variare a seconda dell’amministratore.
    
    **Scopri di più sulle autorizzazioni di Tableau Server** nella Biblioteca didattica (nel menu in alto).
6. Fai clic su **Pubblica**.
    
    Tableau Server si apre nel tuo browser Internet. Se ti viene chiesto, inserisci le credenziali del server.
    
    La finestra di dialogo Pubblicazione completata ti consente di sapere che la tua storia è pronta per essere visualizzata.
    
    ![Finestra di dialogo Pubblicazione completata](/tableau/current/it-it/guides/get-started-tutorial/it-it/Img/gs_share3.png)

Ottimo lavoro! Hai pubblicato la tua storia utilizzando Tableau Server.

### Inviare un link all’ufficio

Condividiamo il tuo lavoro con i colleghi, in modo che possano interagire con la storia online.

1. In Tableau Server, passa alla storia Migliorare i profitti nel Sud che hai pubblicato. Vedrai una schermata simile a questa:
    
    ![Storia Migliorare i profitti nel Sud caricata in Tableau Server](/tableau/current/it-it/guides/get-started-tutorial/it-it/Img/gs_Share5.png)
    
    _Se hai pubblicato altri fogli dalla tua cartella di lavoro, questi saranno elencati insieme a Migliorare i profitti nel Sud._
2. Fai clic su **Migliorare i profitti nel Sud**.
3. Dal menu, scegli **Condividi**.
    
    ![Finestra di dialogo Condividi](/tableau/current/it-it/guides/get-started-tutorial/it-it/Img/gs_Share4.png)
4. Come vuoi condividere la tua storia?
    1. Incorporala sul tuo sito Web copiando il **codice di incorporamento** e incollandolo nel codice HTML della tua pagina Web.
    2. Invia un collegamento copiando il **collegamento** e inviandolo ai tuoi colleghi.
    3. Invia un’e-mail utilizzando il tuo client di posta predefinito: fai clic sull’icona dell’e-mail.

## Complimenti, ce l’hai fatta!

Hai utilizzato Tableau Desktop per creare una vista dei dati dei prodotti, mappare le vendite e la redditività dei prodotti per regione, creare una dashboard relativa ai risultati, raccontare una storia da presentare e condividere i risultati sul Web in modo che i membri del team in remoto possano consultarli.

**Sei una rockstar dei dati.**

Ottimo lavoro! Hai iniziato a esercitarti con successo sul metodo "Scoperta dei dati" di Tableau:

- Fare una domanda

- Raccogliere i dati

- Organizzare i dati

- Esplorare i dati

- Condividere le informazioni

Questo è il flusso di lavoro di base che seguirai quando lavorerai in Tableau, anche se potresti dover dedicare molto più tempo alla revisione rispetto a quanto fatto qui. Ad esempio, potrebbero essere necessarie alcune revisioni per mettere a punto la domanda iniziale da qualcosa di generale (cosa succede con le vendite?) a qualcosa di specifico (quale città del Sud è responsabile del profitto negativo?).

Inoltre, le revisioni potrebbero portarti in direzioni inaspettate. È quello che noi ci auguriamo, ovvero che tu possa individuare opportunità che non sapevi nemmeno che esistessero quando hai guardato i dati per la prima volta.

Se vuoi iniziare a lavorare con i dati, procedi e comincia a esplorare i tuoi dati in Tableau. Se invece desideri saperne di più prima, consulta la Biblioteca didattica.

Continua con la [Biblioteca didattica](https://help.tableau.com/current/guides/get-started-tutorial/it-it/get-started-tutorial-next.htm).
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1aaec8e876fdfa2f454dcce0da51d9f8b321a1da2ddbf6a464d4a69c4dcde550
title: Oracle Eloqua
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/examples_eloqua.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/examples_eloqua.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bc23e08c35b95b17418e938db34ea555b9b8bc08b3d60a6537fe6199d9ddcb3b
description: Connect Tableau to Oracle Eloqua and set up the data source.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Oracle Eloqua

Questo argomento descrive come connettere Tableau a Oracle Eloqua e impostare l’origine dati.

**Nota:** questo connettore sostituisce il connettore Eloqua deprecato documentato di seguito in [Eloqua (deprecato)](#Eloqua_\(deprecated\))

## Prima di iniziare

Prima di iniziare, raccogli queste informazioni di connessione:

- Devi essere membro dei gruppi di sicurezza seguenti:
    
    - Utenti avanzati - Marketing
    - Utenti API
- Nome società
- Nome utente
- Password

### Driver necessario

Questo connettore richiede un driver per comunicare con il database. Se il driver non è installato sul computer, Tableau visualizza un messaggio nella finestra di dialogo di connessione con un link alla pagina di [download dei driver](https://www.tableau.com/it-it/support/drivers) dove si trovano i link del driver e le istruzioni di installazione.

## Effettuare la connessione e impostare l’origine dati

1. Avvia Tableau e in Connetti, seleziona Oracle Eloqua. Per un elenco completo delle connessioni dati, seleziona Altro in A un server. Quindi procedi come segue:
    1. Immetti utente, password e società.
    2. Seleziona lo **schema**.
    3. Seleziona Accedi.
        
        **Nota**: se Tableau non riesce a effettuare la connessione, verifica che le credenziali siano corrette. Se ancora non riesci a connetterti, significa che il tuo computer ha problemi a localizzare il server. Contatta l’amministratore di rete o l’amministratore Eloqua.
2. Nella pagina dell’origine dati, esegui le seguenti operazioni:
    
    1. (Facoltativo) Seleziona il nome dell’origine dati predefinita nella parte superiore della pagina, quindi immetti un nome univoco per l’origine dati da utilizzare in Tableau. Ad esempio, utilizza una convenzione di denominazione dell’origine dati che aiuti gli altri utenti a capire a quale origine dati connettersi.
    2. Dall’elenco a discesa **Database** seleziona un database.
    3. In Tabella, seleziona una tabella o utilizza il campo di ricerca per cercare una tabella per nome.
    4. Trascina la tabella sul canvas, quindi seleziona la scheda foglio per avviare l’analisi.

Eloqua (deprecato)

> [!WARNING]
> 
> **Avviso**: il connettore Oracle Eloqua è stato deprecato a partire dalla versione 2023.1. Puoi utilizzare il connettore finché non viene ritirato. Una volta ritirato, il connettore verrà rimosso dall’interfaccia utente di Tableau e qualsiasi origine dati che utilizza il connettore non funzionerà più come previsto. Il connettore deprecato verrà ritirato 1-2 versioni dopo che sarà reso disponibile il connettore sostitutivo.

**Importante:** in questo argomento viene descritto un connettore deprecato che verrà ritirato in una delle prossime versioni. Una volta ritirato questo connettore deprecato, questa documentazione verrà rimossa.

## Prima di iniziare

Prima di iniziare, raccogli e conferma queste informazioni per la connessione:

- Devi essere membro dei gruppi di sicurezza seguenti:
    
    - Utenti avanzati - Marketing
    - Utenti API
- Nome società
- Nome utente
- Password

## Effettuare la connessione e impostare l’origine dati

1. Avvia Tableau e in Connetti, seleziona Oracle Eloqua. Per un elenco completo delle connessioni dati, seleziona Altro in A un server. Quindi procedi come segue:
    1. Immetti il nome società, il nome utente, la password e quindi seleziona Accedi.
    2. Per Tipo filtro, seleziona Intervallo di date relativo o Intervallo di date fisso, quindi seleziona o specifica l’intervallo.
    3. Seleziona Connetti.
        
        Se Tableau non riesce a effettuare la connessione, verifica che le tue credenziali siano corrette. Se ancora non riesci a connetterti, significa che il tuo computer ha problemi a localizzare il server. Contatta l’amministratore di rete o l’amministratore Eloqua.
        
        Dopo la verifica delle credenziali, il connettore Eloqua ti chiederà di autenticarti solo quando necessario. L’opzione Disconnetti avvia nuovamente il processo di autenticazione.
        
        ![Finestra con le opzioni per la connessione a Oracle Eloqua.](/tableau/current/it-it/pro/desktop/it-it/Img/example_eloqua_2.png)
2. Nella pagina dell’origine dati, esegui le seguenti operazioni:
    
    1. (Facoltativo) Seleziona il nome dell’origine dati predefinita nella parte superiore della pagina, quindi immetti un nome univoco per l’origine dati da utilizzare in Tableau. Ad esempio, utilizza una convenzione di denominazione dell’origine dati che aiuti gli altri utenti a capire a quale origine dati connettersi.
    2. In Tabella, seleziona una tabella e trascinala nella parte superiore del canvas.
    3. Seleziona la scheda foglio per avviare l’analisi.
        
        Dopo aver selezionato la scheda foglio, Tableau importa i dati creando un’estrazione. Nota che Tableau Desktop supporta solo estrazioni per Eloqua. Puoi aggiornare i dati aggiornando l’estrazione. Per maggiori informazioni, consulta [Estrarre i dati](https://help.tableau.com/current/pro/desktop/it-it/extracting_data.htm).
        
        La creazione di estrazioni può richiedere più o meno tempo a seconda della quantità di dati inclusi.

## Utilizzare gli acceleratori

Puoi utilizzare un acceleratore per creare rapidamente progettazioni di dashboard informative realizzate appositamente per le principali metriche di business su Tableau Desktop e Tableau Cloud. Per ulteriori informazioni, consulta [Utilizzare gli acceleratori per visualizzare rapidamente i dati](https://help.tableau.com/current/pro/desktop/it-it/accelerators.htm).

Le selezioni dell’intervallo date possono influire sulle prestazioni

Quando esegui un’analisi tenta di raccogliere il maggior numero possibile di dati, tuttavia il recupero dei record da Eloqua può richiedere molto tempo. Tableau non rileva la quantità di dati inclusi in un determinato intervallo date fino a quando non li recupera. Per questo motivo, dovresti prima limitare l’intervallo date, per poi espanderlo dopo aver valutato le prestazioni. Puoi modificare l’intervallo date nella pagina Origine dati. In Connessioni, seleziona la freccia a discesa per la connessione e seleziona Modifica connessione.

Per darti un’idea approssimativa del tempo necessario per il recupero dei dati da Eloqua, sono stati eseguiti test con una connessione ad alta velocità. Questa tabella mostra quanto tempo ha richiesto recuperare un dato numero di record nell’ambiente di test. Il connettore recupera 1000 record per richiesta.

<table style="width: 100%;border-left-style: solid;border-left-width: 1px;border-right-style: solid;border-right-width: 1px;border-top-style: solid;border-top-width: 1px;border-bottom-style: solid;border-bottom-width: 1px;border-collapse: separate;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Numero di record</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tempo di recupero</p></th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>50,662 record</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>3 minuti e 17 secondi</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>95.214 righe</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>6 minuti e 14 secondi</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>194.679 righe</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>12 minuti e 55 secondi</p></td></tr></tbody></table>

Limiti Eloqua

### Limiti relativi ai campi

Alcune tabelle Eloqua possono essere personalizzate per avere più di 250 campi. Tableau al memento recupera i primi 250 campi e ignora il resto. Quando selezioni una tabella Eventi, Oggetti personalizzati, Contratti o Conto, Tableau mostra un avviso se sono presenti più campi di quelli che Tableau può recuperare.

### Limiti relativi alle richieste delle tabelle giornaliere

Ogni tabella richiesta da Tableau a fronte di un limite giornaliero di richiesta Eloqua di 2000. Quando il limite viene superato, le operazioni Eloqua possono scegliere di disabilitare l’insieme di test. In tal caso verranno contattati i proprietari degli account. Puoi monitorare l’utilizzo quotidiano in Eloqua utilizzando il Centro operativo Marketing Eloqua.

### Aggiornamento incrementale

Per tutte le etichette attività (con l’eccezione di "Activities- all"), ora puoi implementare gli aggiornamenti incrementali. Per maggiori informazioni, consulta [Aggiornare le estrazioni](https://help.tableau.com/current/pro/desktop/it-it/extracting_refresh.htm).

## Vedi anche

- [Impostare le origini dati](https://help.tableau.com/current/pro/desktop/it-it/datasource_prepare.htm), per aggiungere altri dati a questa origine dati o preparare i dati prima di analizzarli.
- [Creazione di grafici e analisi dei dati](https://help.tableau.com/current/pro/desktop/it-it/design_and_analyze.htm), per iniziare l’analisi dei dati.
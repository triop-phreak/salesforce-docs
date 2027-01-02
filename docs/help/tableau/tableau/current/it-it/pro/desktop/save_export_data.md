---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3293b05443156595d9303def63c89333c80d5257460624f08992dadc09e68bf7
title: Esportare i dati da Tableau Desktop
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/save_export_data.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/save_export_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: df11d40fdb164300f1b448c13ec5106bfc976661264b9c2308ad8f6e280d6524
description: Export data from a Tableau Desktop data source or view to CSV, Access, or Excel.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Esportare i dati da Tableau Desktop

Puoi esportare i dati in un’origine dati di Tableau, inclusi tutti i record dei dati originali o solo una parte.In alternativa, puoi esportare solo la parte di dati utilizzata per generare la vista.

**Nota:** se utilizzi Tableau Cloud o Tableau Server, consulta [Scaricare viste e cartelle di lavoro](https://help.tableau.com/current/pro/desktop/it-it/export.htm) e [Collegamento a un PNG, PDF o CSV di una vista](https://help.tableau.com/current/pro/desktop/it-it/link_view.htm).

## Esportare i dati nell’origine dati

Dopo aver creato un join delle tabelle da una o più connessioni e avere fatto personalizzazioni generali alla tua origine dati di Tableau (come creare un campo calcolato, campi pivot, creare gruppi, applicare origini dati o estrarre filtri e così via) potresti voler condividere o riutilizzare i dati nella nuova forma.A tale scopo puoi utilizzare una delle procedure indicate di seguito.

- [Esportare i dati in file .csv](#data_csv)
- [Estrarre i dati](#data_extract)
- [Esportare l’origine dati](#data_datasource)

**Nota:** l’esportazione può escludere alcuni calcoli tabella ed espressioni dei livelli di dettaglio.

### Esportare i dati in file .csv

Poiché il formato .csv è uno dei formati per i dati dalla struttura più semplice, è supportato da un’ampia gamma di strumenti, database e linguaggi di programmazione.L’esportazione dei dati nell’origine dati di Tableau in questo formato crea un insieme di dati indipendente e può essere un modo pratico e flessibile per condividere i dati con altri utenti.

Esistono due modi principali di esportare i dati nell’origine dati in un file con estensione .csv in Tableau: dalla pagina Origine Dati e dalla vista.

- **Dalla pagina Origine Dati:** nella pagina Origine Dati seleziona Dati > Esporta dati in CSV per esportare tutti i dati dell’origine dati nel file con estensione .csv.
- **Dalla vista:** nella scheda foglio, trascina un campo allo spazio colonne o righe, fai clic sull’icona Visualizza dati nel riquadro Dati e fare clic sul pulsante Esporta tutto.
    
    ![Funzione di esportazione dei dati in Tableau.](/tableau/current/it-it/pro/desktop/it-it/Img/save_export_viewdata_exportall.png)

### Estrarre i dati

Un altro modo per esportare tutti i dati o un sottoinsieme dei dati dell’origine dati consiste nel creare un file di estrazione (.hyper).Un’estrazione funge da insieme di dati indipendente, che puoi utilizzare per una connessione diretta da Tableau.Per maggiori informazioni, consulta [Estrarre i dati](https://help.tableau.com/current/pro/desktop/it-it/extracting_data.htm).

### Esportare l’origine dati

Dopo aver eseguito la connessione ai dati, puoi esportare e salvare l’origine dati come file di origine dati di Tableau (con estensione .tds).Il salvataggio dell’origine dati ti consente di creare un collegamento ai dati remoti e di evitare di dover creare una nuova connessione a un insieme di dati specifico ogni volta.Per maggiori informazioni, vedi [Salvare le origini dati](https://help.tableau.com/current/pro/desktop/it-it/export_connection.htm).

## Esportare i dati utilizzati nella vista

Dopo aver creato una vista, puoi anche esportare i dati utilizzati per generarla.

I campi che vengono esportati provengono dai campi negli spazi del foglio.Tuttavia, i campi che funzionano da filtri esterni, in altre parole, i campi visibili solo nello spazio Filtri, non sono inclusi nell’esportazione.Se desideri includere altri campi con i dati esportati senza modificare la vista di base, puoi inserire tali campi nello spazio Dettagli.

Di seguito sono riportati i diversi metodi per l’esportazione dei dati utilizzati per generare la vista.

- [Esportare dati nella vista in Microsoft Access o in file csv](#view_access_csv)
- [Esportare i campi incrociati dei dati nella vista in Excel](#view_crosstab)
- [Copiare i dati della vista negli appunti](#view_copy_clipboard)
- [Copiare i campi incrociati dati della vista negli appunti](#view_copy_crosstab)

### Esportare dati nella vista in Microsoft Access o in file csv

Esporta i dati utilizzati per generare la vista come database di Access (solo Windows) o file con estensione .csv (solo Mac).

1. In Tableau Desktop, seleziona Foglio di lavoro > Esporta > Dati.
2. Seleziona una posizione e digita un nome per il database di Access o il file .csv.
3. Fai clic su Salva.
    
    Se sei in Windows, la finestra di dialogo Esporta dati in Access viene visualizzata per consentire di utilizzare il nuovo database di Access e continuare a lavorare in Access senza interrompere il flusso di lavoro.
    
    ![Finestra di dialogo con campi per l’esportazione di dati in Access.](/tableau/current/it-it/pro/desktop/it-it/Img/save_export7.png)

### Esportare i campi incrociati dei dati nella vista in Excel

Puoi esportare direttamente in Excel i dati utilizzati per generare la vista in formato campi incrociati.Quando esporti la vista in formato campi incrociati, Tableau apre automaticamente l’applicazione Excel e incolla una versione a campi incrociati della vista corrente in una nuova cartella di lavoro di Excel.

Sebbene questa opzione offra un metodo diretto per l’esportazione dei dati in un’altra applicazione, le prestazioni dell’esportazione possono essere compromesse perché i dati vengono copiati e formattati simultaneamente.Se la vista che stai esportando contiene molti dati, verrà visualizzata una finestra di dialogo in cui viene chiesto se desideri esportare la formattazione.In questo caso, se scegli di escludere la formattazione dall’esportazione, le prestazioni dell’esportazione potrebbero migliorare.

- In Tableau Desktop: seleziona Foglio di lavoro > Esporta > Campi incrociati su Excel.  
    Se utilizzi un Mac, questa opzione apre una finestra di dialogo in cui è possibile salvare il file.Devi quindi aprire manualmente il file in Excel.
- In Tableau Server o Tableau Cloud, apri una vista o una dashboard e seleziona Scarica > Campi incrociati.  
    Seleziona i fogli della cartella di lavoro da cui esportare i dati.

### Copiare i dati della vista negli appunti

Copia i dati utilizzati per generare la vista in modo da poterli incollare in un’altra applicazione.

1. Crea una vista.
    
    ![Grafico a barre orizzontali con i nomi dei clienti e i volumi di vendita.](/tableau/current/it-it/pro/desktop/it-it/Img/save_export2.png)
2. Seleziona Foglio di lavoro > Copia > Dati.
3. Apri un’altra applicazione, ad esempio Word, quindi incolla i dati nel documento.
    
    In questo esempio i campi inseriti negli spazi Colonne, Righe e Colore vengono copiati nel documento.Tuttavia, il campo Segmento cliente non viene copiato perché è un filtro esterno poiché appare solo nello spazio Filtri.
    
    ![Tabella che mostra le vendite in base al nome del cliente e alla categoria.](/tableau/current/it-it/pro/desktop/it-it/Img/save_export_copyclipboard.png)

### Copiare i campi incrociati dati della vista negli appunti

Puoi copiare una versione a campi incrociati di una vista in modo da poter incollare o trasferire i dati in un’altra applicazione.I dati incollati vengono sempre visualizzati come campi incrociati, anche se la vista iniziale dei dati in Tableau non utilizzava un formato a campi incrociati.

La copia dei campi incrociati è limitata da alcune condizioni generali:

- Devi copiare tutti i record nella vista.Non puoi copiare un sottoinsieme di record.
- Questa opzione è valida solo per le viste aggregate.Non può essere utilizzata in viste di dati non aggregate perché i campi incrociati sono per definizione una vista aggregata di dati.Questo significa che devi necessariamente selezionare l’opzione Aggrega misure nel menu Analisi perché la copia dei campi incrociati funzioni correttamente.
- Non puoi copiare un campo incrociato se la vista contiene dimensioni continue come date e orari continui.
- A seconda dei dati nella vista, possono essere applicate altre restrizioni.

Una volta soddisfatte le condizioni generali, copia i dati incrociati.

1. Crea una vista.
    
    ![Grafico a barre orizzontali con i nomi dei clienti e i volumi di vendita.](/tableau/current/it-it/pro/desktop/it-it/Img/save_export2.png)
2. Seleziona Foglio di lavoro > Copia > Campi incrociati .
3. Apri un’altra applicazione, ad esempio Excel, quindi incolla i campi incrociati.
    
    ![Foglio di calcolo che mostra i nomi dei clienti e gli importi dei loro acquisti per categoria.](/tableau/current/it-it/pro/desktop/it-it/Img/save_copy_cross2.png)
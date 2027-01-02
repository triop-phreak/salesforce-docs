---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e4093842c56eb31727fd89b5acc188cadd416cbbfd4e58ed5e43c75830250c23
title: Visualizzare gli attributi dell’origine dati
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server-linux/datasource_view_attributes.md
canonical_url: https://help.tableau.com/v0.0/server-linux/it-it/datasource_view_attributes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9cb545f8334b705e445bd5aa774080654a972df1ae07765940227eb537c168fc
description: Filter and view data source attributes and connections in the Tableau Server web environment.
---
[Passa al contenuto principale](#main-content)

# Visualizzare gli attributi dell’origine dati

Nell’area Contenuto dell’ambiente di web authoring Tableau Server, puoi filtrare la vista per mostrare solo le origini dati o le connessioni e i relativi attributi.

## Visualizzare le origini dati per nome

Per filtrare in base al nome dell’origine dati, in Esplora seleziona Origini dati.

![](/tableau/next/it-it/server-linux/it-it/Img/ds_connect1.png)

Gli attributi inclusi nell’elenco dei nomi di origine dati includono:

- **Tipo**: l’icona accanto al nome dell’origine dati indica se l’origine dati è pubblicata come una connessione live (![](/tableau/next/it-it/server-linux/it-it/Img/datasource_icon_published.png)), una connessione di estrazione (![](/tableau/next/it-it/server-linux/it-it/Img/datasource_icon_extract.png)), oppure è incorporata in una cartella di lavoro (![](/tableau/next/it-it/server-linux/it-it/Img/datasource_icon_embedded.png)).
    
    - Seleziona il nome di un’origine dati pubblicata per aprire la relativa pagina dell’origine dati, con schede per visualizzare connessioni e cartelle di lavoro che eseguono la connessione a questa origine dati.
    - Seleziona il nome di un’origine dati incorporata per aprire la cartella di lavoro associata, nonché schede per la visualizzazione di altri dati a cui si connette.
- Connetti a: indica il nome del server di database o del file di dati. Potrebbe essere un database esterno a Tableau Server, un’estrazione o un’origine dati pubblicata.
- Estrazione live o Ultima estrazione: questa colonna indica se la connessione ai dati è live, se si tratta di una connessione a un’estrazione, quando l’estrazione è stata aggiornata l’ultima volta.

## Visualizzare un elenco di connessioni

Per filtrare in base al tipo di connessione, seleziona Connessioni nell’elenco Vista.

![Menu a discesa Mostra come con opzioni per la visualizzazione come origini dati o connessioni.](/tableau/next/it-it/server-linux/it-it/Img/ds_connect2.png)

Gli attributi di connessione includono:

- Connetti a: indica il nome del server di database o del file di dati. Potrebbe essere un database esterno a Tableau Server, un’estrazione o un’origine dati pubblicata.
- Tipo di connessione: mostra il tipo di dati. **Tableau Server** indica che la connessione è a un’origine dati pubblicata nl sito. Motore dati Tableau indica che l’origine dati ha un’estrazione archiviata nel server dati di Tableau.
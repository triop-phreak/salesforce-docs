---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a44d1ff04420ee9a308c9fc4d74e59a6075ab0785c834778663d97d8ee164882
title: Aggiornare le estrazioni pubblicate da Tableau Desktop
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/online/to_refresh_desktop.md
canonical_url: https://help.tableau.com/v0.0/online/it-it/to_refresh_desktop.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6c492cebc701482a837f9797f01eac8910b0112b50a8e2956e999e4fe3e0df32
description: Refresh published extracts from Tableau Desktop.
---
[Passa al contenuto principale](#main-content)

# Aggiornare le estrazioni pubblicate da Tableau Desktop

Puoi inviare aggiornamenti alle estrazioni pubblicate da Tableau Desktop.Questa opzione è consigliata per aggiornare le estrazioni di dati presenti sulla rete locale.

1. In Tableau Desktop, connettiti all’origine dati pubblicata su Tableau Cloud o apri una cartella di lavoro che si collega ad essa.
    
    Per connetterti al server, utilizza l’indirizzo **https://online.tableau.com**.
    
    Nel riquadro Dati, un’origine dati pubblicata in un server Tableau mostra un’icona Tableau accanto al nome.
    
    ![Origine dati di esempio Superstore sul server.](/tableau/next/it-it/online/it-it/Img/DataSourceOnServer.png)
2. Seleziona Dati > Tableau Data Server, e quindi scegli una delle opzioni seguenti:
    
    - Aggiorna dall’origine
        
        Aggiorna l’estrazione (completa o incrementale) utilizzando i dati nell’origine dati originale.
        
        Questo comando è disponibile solo per le estrazioni che includono una connessione all’origine dati originale.Se ti sei collegato direttamente al file di un’estrazione e lo hai pubblicato, il collegamento all’origine dati originale non è incluso.
    - Aggiungere i dati dall’origine dati
        
        Aggiorna l’estrazione da un’altra origine dati nella cartella di lavoro.
    - Aggiungere i dati da file
        
        Aggiorna l’estrazione dal contenuto di un file se il tipo di origine dati originale dell’estrazione è lo stesso dell’origine dati o del file di estrazione basato sul file.

**Nota:** se l’opzione Tableau Data Server non è disponibile, l’origine dati potrebbe non essere pubblicata in Tableau Cloud (in tal caso non mostrerà l’icona sopra).Se viene visualizzata l’opzione Tableau Data Server, ma i comandi di aggiornamento non sono disponibili, l’origine dati esiste sul server, ma non è un’estrazione.Ad esempio, è una connessione attiva ai dati ospitati su Internet.

## Vedi anche

Argomenti nella sezione [Estrarre i dati](https://help.tableau.com/current/pro/desktop/it-it/help.htm#extracting_data.htm) della Guida di Tableau.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 90ef348d2409e5a792177f8c3ba208b2c185b15aaa960cee86f288082512de73
title: Aggiornamento delle estrazioni su Tableau Server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/extracting_push.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/extracting_push.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7454eda6c46d5e133a6544360c99ace114947f197f3c79773f07df74d72a7e7a
description: Update extract data sources published to Tableau Server or Tableau Cloud.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Aggiornare le origini dati del server che utilizzano le estrazioni

Sono disponibili le seguenti opzioni per aggiornare le estrazioni delle origini dati pubblicate su Tableau Server o Tableau Cloud:

- **Opzione 1:** puoi aggiungere l’origine dati o una cartella di lavoro che si connette all’origine dati ad un aggiornamento pianificato in Tableau Server o Tableau Cloud (solo origini dati basate su cloud).
- **Opzione 2:** puoi aggiornare l’origine dati in Tableau Desktop e poi ripubblicarla.
- **Opzione 3:** puoi aggiungere o aggiornare l’origine dati su Tableau Server o Tableau Cloud, da Tableau Desktop, senza prima aggiungerla o aggiornare l’estrazione in Tableau Desktop.

Nella parte restante dell’argomento è descritta l’opzione 3.

## Aggiornare le estrazioni di Tableau Server o Tableau Cloud da Tableau Desktop

Prima di provare ad aggiornare l’estrazione di un’origine dati su Tableau Server o Tableau Cloud, verificare che Tableau Desktop sia connesso a un’origine dati pubblicata. Puoi verificare che Tableau Desktop sia connesso a un’origine dati pubblicata con l’icona di Tableau Server accanto al nome dell’origine dati nel riquadro Dati:

![Origine dati di esempio Superstore sul server.](/tableau/current/it-it/pro/desktop/it-it/Img/DataSourceOnServer.png)

Per aggiornare l’origine dati pubblicata, procedi come segue:

1. In Tableau Desktop, fai clic con il pulsante destro del mouse (Control-clic su un Mac) sull’origine dati nel riquadro Dati.
2. Seleziona Tableau Data Server e scegli una delle seguenti opzioni:

- Modifica percorso di server e sito
    
    Se hai modificato il percorso dell’origine dati in Tableau Server o Tableau Cloud, seleziona questa opzione per indirizzare Tableau Desktop al nuovo percorso corretto.
- Aggiorna dall’origine
    
    Aggiorna l’estrazione (completa o incrementale) utilizzando i dati originali.
    
    Questo comando è disponibile solo per le estrazioni che includono una connessione ai dati originali. Se ti sei connesso direttamente a un file di estrazione (.hyper) e lo hai pubblicato, la connessione ai dati originali non è inclusa e questa opzione non è quindi disponibile.
- Recupera da un’origine dati
    
    Aggiorna l’estrazione da un’altra origine dati aperta (e compatibile). Se ti sei connesso direttamente a un file di estrazione (.hyper) e lo hai pubblicato, la connessione ai dati originali non è inclusa e questa opzione non è quindi disponibile.

**Nota:** se viene visualizzata l’opzione Data Server di Tableau, ma i comandi nel sottomenu non sono disponibili, l’origine dati esiste sul server, ma non è un estrazione.

Puoi anche aggiornare un’estrazione su Tableau Server usando un’utilità da riga di comando. Per maggiori informazioni, consulta [Utilità a riga di comando per l’estrazione di dati di Tableau](https://help.tableau.com/current/pro/desktop/it-it/extracting_TDE.htm).
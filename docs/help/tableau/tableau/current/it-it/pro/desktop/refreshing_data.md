---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ac3b4876f5de23bef11273c8ce217e46f86cb3264a5ecfe8d26604fad79c50dd
title: Aggiornare le origini dati
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/refreshing_data.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/refreshing_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7dc288febeecd5d293db1a65c94f1ab440f9c3a583790cc89af739f104e6321b
description: Refresh live, extract, and published data sources in Tableau Desktop.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Aggiornare le origini dati

Se si è connessi a un’origine dati modificata, è possibile aggiornare immediatamente Tableau Desktop con le modifiche selezionando un’origine dati nel menu Dati e quindi facendo clic su Aggiorna.

Non tutte le connessioni si comporteranno nello stesso modo. Esistono tre tipi di connessione primaria: connessione live, estrazione e origine dati pubblicata. Il tipo di connessione viene visualizzato dall’icona accanto all’origine dati nel riquadro Dati.

### Connessione live

![Icona di un’origine dati.](/tableau/current/it-it/pro/desktop/it-it/Img/Menu_Ds.png)

Una connessione live invia query al database e aggiorna la vista in base ai risultati. I campi specifici interrogati, tuttavia, vengono definiti quando la connessione viene inizialmente creata. L’aggiornamento dell’origine dati aggiornerà i campi nuovi o modificati. Per maggiori informazioni, consulta [Connettersi ai dati](https://help.tableau.com/current/pro/desktop/it-it/basicconnectoverview.htm).

### Estrazione

![Icona estrazione origine dati.](/tableau/current/it-it/pro/desktop/it-it/Img/Menu_Ds_Extract.png)

L’aggiornamento di un’estrazione consente di eseguire query sull’origine dati per cui è stata creata l’estrazione e di ricostruirla. A seconda delle dimensioni delle estrazioni, questo processo può richiedere alcuni minuti.

Per maggiori informazioni, consulta [Estrarre i dati](https://help.tableau.com/current/pro/desktop/it-it/extracting_data.htm).

### Origine dati pubblicata

![Icona di Tableau Cloud.](/tableau/current/it-it/pro/desktop/it-it/Img/Online_Tableau_Sparkle.png)

Quando si è connessi a un’origine dati pubblicata, questa può corrispondere a una connessione live o un’estrazione. Selezionando la scheda Origine dati, sarà possibile visualizzare se l’origine dati pubblicata è una connessione live o un’estrazione. Se l’origine dati è un’estrazione, tutti i relativi aggiornamenti vengono gestiti da Tableau Server e possono essere aggiornati solo dal server.

Per maggiori informazioni, consulta [Best practice per le origini dati pubblicate](https://help.tableau.com/current/pro/desktop/it-it/publish_datasources_about.htm).

## Modifiche ai dati sottostanti

Se un campo utilizzato in un foglio di lavoro Tableau viene rimosso dai dati sottostanti dell’origine dati e, pertanto, quest’ultima viene aggiornata, la visualizzazione di un messaggio di avviso indica che il campo verrà rimosso dalla vista e il foglio di lavoro non verrà visualizzato correttamente a causa del campo mancante.

Se i dati sottostanti vengono modificati, ad esempio se vengono aggiunti nuovi campi o righe, se i valori dei dati o i nomi dei campi vengono modificati o i dati vengono eliminati, Tableau rifletterà le modifiche alla successiva connessione all’origine dati. Tuttavia, poiché Tableau Desktop esegue la query sui dati e non li importa, è possibile aggiornare immediatamente Tableau per riflettere le modifiche ai dati senza doverlo scollegare, purché le modifiche siano state salvate prima nei dati sottostanti.

**Nota sul web authoring (Tableau Cloud e Tableau Server):** se ti connetti a un **file flat** (Excel o testo) pubblicato direttamente in Tableau Cloud o Tableau Server, tali dati non verranno aggiornati anche se vengono modificati. Se i dati si trovano in un **server locale** e vengono pubblicati sul Web attraverso Tableau Desktop, saranno resi come un’estrazione e non saranno aggiornati. Se necessiti di mantenere aggiornati i dati pubblicati sul Web attraverso Tableau Desktop, puoi usare Tableau Bridge. Per saperne di più su questi requisiti, consulta [Mantenere i dati aggiornati](https://help.tableau.com/current/online/it-it/to_keep_data_fresh.htm) e [Utilizzare Bridge per mantenere aggiornati i dati](https://help.tableau.com/current/pro/desktop/it-it/qs_refresh_local_data.htm).
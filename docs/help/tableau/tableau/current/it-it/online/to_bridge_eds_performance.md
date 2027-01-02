---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9adb2f66bf0845498fce3931e0fdd68f806340c7961b3457eac69fb99aa3b665
title: Ottimizzare le prestazioni di aggiornamento di Bridge
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/to_bridge_eds_performance.md
canonical_url: https://help.tableau.com/current/online/it-it/to_bridge_eds_performance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 03819d0eead56f6ec38a4e32cf8035a70cf972dcf844db67a8d764df4962598e
description: Optimize Tableau Bridge refresh performance for embedded data sources.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Ottimizzare le prestazioni di aggiornamento di Bridge

Tableau Bridge supporta gli aggiornamenti delle estrazioni di origini dati pubblicate e origini dati incorporate. Le origini dati pubblicate consentono di estendere il pubblico per l’analisi dei dati all’interno dell’organizzazione. Le origini dati incorporate vengono salvate in una cartella di lavoro e possono essere condivise facilmente senza dover condividere l’origine dati separatamente.

Sia le origini dati pubblicate che quelle incorporate presentano vantaggi. In generale, l’aggiornamento di un’origine dati pubblicata tramite Bridge è la soluzione migliore per le attività di aggiornamento di lunga durata. L’aggiornamento di un’origine dati incorporata tramite Bridge è ideale per le attività di aggiornamento di breve durata e per le origini dati integrate.

La tabella seguente fornisce alcuni suggerimenti per la scelta tra origini dati pubblicate e origini dati incorporate in base alle prestazioni durante l’utilizzo di Bridge.

**Nota**: le prestazioni possono variare a seconda dell’hardware e dell’infrastruttura in uso.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 280px;"><col style="width: 300px;"></colgroup><tbody><tr><td><b>Utilizzare un’origine dati pubblicata </b></td><td><b>Utilizzare un’origine dati incorporata</b></td></tr><tr><td>La pubblicazione delle origini dati è un passaggio verso la centralizzazione della gestione dei dati. Puoi condividere l’origine dati con più cartelle di lavoro e creare criteri per ridurre al minimo la proliferazione delle origini dati e consentire agli utenti di trovare i dati appropriati per il loro lavoro. Per maggiori informazioni sulle origini dati pubblicate, consulta <a href="https://help.tableau.com/current/pro/desktop/it-it/publish_datasources_about.htm">Best practice per le origini dati pubblicate</a>.</td><td>Non è necessario condividere le origini dati. I dati sono disponibili solo all’interno della cartella di lavoro, gli altri utenti non possono connettersi ad essi.</td></tr><tr><td>Quando ci si connette a un’origine dati integrata che include solo connessioni di rete private o dove sono presenti solo connessioni pubbliche leggere insieme a connessioni di rete private.</td><td>L’origine dati incorporata include insiemi di dati di grandi dimensioni provenienti da un’origine dati di rete pubblica e attività di breve durata da connessioni di rete private.</td></tr><tr><td>Per le attività di aggiornamento di lunga durata, a seconda della distribuzione di Bridge, un’origine dati pubblicata può offrire prestazioni superiori.</td><td><p>Per attività di aggiornamento di breve durata. L’utilizzo di origini dati incorporate potrebbe non fornire prestazioni ottimali se si prevede un tempo di aggiornamento dell’origine dati superiore a 10 minuti per una cartella di lavoro o un’origine dati pubblicata esistente con connessioni dirette ai dati.</p><p>Per garantire che le attività di aggiornamento di lunga durata non esauriscano tutte le risorse di sistema e non impediscano gli aggiornamenti di altre estrazioni del sito, Tableau Cloud impone un timeout di 120 minuti per le attività di aggiornamento. Vedi <a href="https://help.tableau.com/current/online/it-it/schedule_add.htm">Ora limite per gli aggiornamenti estrazioni</a>.</p></td></tr></tbody></table>

## Risoluzione dei problemi relativi all’aggiornamento delle estrazioni delle origine dati incorporate

Se un’attività di aggiornamento raggiunge il limite di timeout, puoi provare a risolvere il problema utilizzando le seguenti opzioni.

- Riduci le dimensioni delle estrazioni. Per maggiori informazioni, consulta [Eseguire l’ottimizzazione per le estrazioni](https://help.tableau.com/current/server/it-it/perf_optimize_extracts.htm).
- Se stai usando un aggiornamento completo, in alcuni casi può essere consigliabile l’utilizzo di un aggiornamento incrementale. Per maggiori informazioni, consulta [Mantenere il limite di timeout](https://help.tableau.com/current/online/it-it/schedule_add.htm).
- Converti l’origine dati incorporata in un’origine dati pubblicata.
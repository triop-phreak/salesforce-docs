---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: d24caf213a4ff532a04cc78814e219bc49970afd69e9977a41e2b63bede325f6
title: Elaborazione asincrona nella guida alle decisioni di Lightning Platform
collection: architect
version: next
locale: it-it
portal_url: https://docs.salesforce.com/architect/next/it-it/decision-guides/guides/async-processing.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/it-it/decision-guides/guide/async-processing.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 490339363d637921156aeda5c220ffd9c5af4bc250ec9130aee81159a166b820
products:
  - Guide alle decisioni
  - Architect Site Content Repo
updated_at: 2026-03-01T00:00:00Z
---
# Elaborazione asincrona

Utilizzare questa guida per scegliere l'approccio di elaborazione asincrona Salesforce corretto per ogni caso d'uso.

## Panoramica della guida

Questa guida consente di valutare l'approccio corretto per i requisiti di elaborazione asincrona nella piattaforma Salesforce. Spiega ogni approccio, descrivendone i punti di forza e le limitazioni. La maggior parte degli approcci sono allineati a una funzione del prodotto, ma alcuni utilizzano più funzioni in coordinamento. La guida include casi d'uso per evidenziare quando utilizzare ogni approccio.

L'elaborazione asincrona offre due vantaggi principali per l'architettura. Innanzitutto, aumenta la scalabilità perché i processi asincroni hanno limiti governor più elevati. In secondo luogo, le richieste asincrone vengono eseguite nei propri thread in modo che gli utenti possano eseguire altro lavoro mentre le operazioni asincrone vengono eseguite in background.

Tenere presente che questa guida si concentra esclusivamente sulla scelta di una tecnologia di elaborazione asincrona all'interno di Salesforce Platform. Altre risorse utili per il processo decisionale sono elencate nella [sezione Risorse](#risorse).

## Prodotti nell'ambito di questa guida

<table>
  <tbody>
    <tr>
      <td style="text-align:center;vertical-align:middle;border:none;padding:0.25rem 0"><img style="border:none;margin:2rem 0rem;width:52px;height:52px;object-fit:contain" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/salesforce.svg" alt="Salesforce Platform"></td>
      <td><a href="https://www.salesforce.com/platform/agentforce-platform">Salesforce Lightning Platform</a> è una piattaforma completa basata sull'intelligenza artificiale che unifica dipendenti, agenti autonomi dell'intelligenza artificiale, dati aziendali e applicazioni in un unico sistema affidabile per migliorare la produttività e l'esperienza dei clienti. Consente la creazione di un'"azienda autentica" collegando le app Customer 360, Data Cloud e Slack per l'automazione end-to-end.</td>
    </tr>
  </tbody>
</table>

Questo documento non tratta le tecnologie in altri ecosistemi come MuleSoft, Informatica, Commerce Cloud, Tableau e Marketing Cloud.

## Takeaway

- **Prima di utilizzare l'elaborazione asincrona, assicurarsi che i casi d'uso corrispondano allo schema.** Gli schemi asincroni non hanno SLA, sono soggetti a più meccanismi governor, possono avere limiti di capacità definiti in base alle licenze e possono causare ritardi di elaborazione a causa della natura finita delle risorse allocate all'infrastruttura asincrona all'interno di Salesforce Platform. Tenere presenti le seguenti limitazioni quando si utilizza l'elaborazione asincrona in scenari in cui un utente richiede una risposta dal sistema prima di poter continuare a lavorare.
- **L'elaborazione asincrona con Salesforce non è una soluzione per esigenze di scalabilità infinite.** Salesforce Platform non scala all'infinito e gli schemi asincroni sono soggetti a limitazioni. L'elaborazione asincrona utilizza i thread, che contengono le informazioni contestuali necessarie a una CPU per eseguire un flusso di istruzioni. I thread possono essere eseguiti in parallelo. Il numero di thread disponibili in qualsiasi CPU è limitato, quindi la piattaforma dispone di meccanismi per utilizzare i thread disponibili nel modo più efficiente possibile. Il [meccanismo di controllo](https://staging.architect.salesforce.com/docs/architect/it-it/fundamentals/guide/async-fundamentals#controllo-del-flusso) del flusso della piattaforma evita che le organizzazioni consumino troppi thread e influiscano negativamente sulle altre organizzazioni. L'[algoritmo di fair use](https://staging.architect.salesforce.com/docs/architect/it-it/fundamentals/guide/async-fundamentals#utilizzo-equo) della piattaforma controlla anche il numero di thread disponibili per un'organizzazione per ogni tipo di messaggio specifico.
- **Tenere conto degli eventi che possono causare carichi estremi.** Quando si progettano processi asincroni, assicurarsi che siano in grado di gestire in modo prevedibile picchi e pause del carico di lavoro. Considerare il modo in cui l'implementazione gestisce gli eventi imprevisti, ad esempio le interruzioni di corrente, e progettare misure di protezione che riducono la perdita di dati o di funzionalità.

## Confronto dei prodotti

Questa tabella descrive gli strumenti disponibili per l'elaborazione asincrona con Salesforce. Fare riferimento a questa tabella per esaminare le principali caratteristiche di ogni strumento durante il processo decisionale. Vedere [Casi d'uso](#casi-duso) e [punti decisionali](#punti-decisione) per informazioni sulla scelta degli strumenti più adatti alla propria architettura.

<table style="border-color:white;overflow-x:scroll;">
  <thead>
    <tr>
      <th>Approccio</th>
      <th>Descrizione</th>
      <th>Competenze richieste</th>
      <th>Licenze e limiti</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><b>Apex in area</b> di attesa</td>
      <td>Utilizzare per processi che comportano operazioni di database di lunga durata o chiamate a servizi Web esterni. Queueable Apex offre funzioni come ID processo, supporto per tipi non primitivi e concatenamento dei processi.</td>
      <td>Pro-code</td>
      <td><a href="https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_apexgov.htm">Il numero di licenze può aumentare i limiti.</a></td>
    </tr>
    <tr>
      <td><b>Batch Apex</b></td>
      <td>Creare processi complessi e di lunga durata che coinvolgono milioni di record suddividendo l'insieme di record ed elaborandolo in blocchi gestibili.</td>
      <td>Pro-code</td>
      <td><a href="https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_apexgov.htm">Il numero di licenze può aumentare i limiti.</a></td>
    </tr>
    <tr>
      <td><b>Apex pianificato</b></td>
      <td>Eseguire Apex a un'ora pianificata definita da un'espressione cron. Sebbene l'atto di pianificare Apex tramite l'espressione cron sia un processo asincrono, il codice sottostante viene eseguito in modo sincrono all'avvio del processo.</td>
      <td>Pro-code</td>
      <td><a href="https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_apexgov.htm">Il numero di licenze può aumentare i limiti.</a></td>
    </tr>
    <tr>
      <td><b>Chiamate continuazione Apex</b></td>
      <td>Eseguire chiamate dai metodi Apex in esecuzione in un contesto di transazione sincrona.</td>
      <td>Pro-code</td>
      <td>No</td>
    </tr>
    <tr>
      <td><b>Percorso asincrono (flussi attivati da record)</b></td>
      <td>Eseguire un'operazione che si desidera eseguire nel proprio tempo. Evitare errori DML misti che si verificano quando si aggiorna un valore di un record correlato che non fa parte del record che ha attivato un flusso.</td>
      <td>Basso codice</td>
      <td><a href="https://help.salesforce.com/s/articleView?id=platform.flow_considerations_limit.htm&type=5">Il numero e il tipo di licenze possono aumentare i limiti.</a></td>
    </tr>
    <tr>
      <td><b>Percorso pianificato (dopo l'impegno dei flussi)</b></td>
      <td>Eseguire l'esecuzione in un momento pianificato dinamicamente dopo un evento di attivazione, ad esempio quando viene creato, aggiornato o eliminato un record.</td>
      <td>Basso codice</td>
      <td><a href="https://help.salesforce.com/s/articleView?id=platform.flow_considerations_limit.htm&type=5">Il numero e il tipo di licenze possono aumentare i limiti.</a></td>
    </tr>
    <tr>
      <td><b>Flussi pianificati</b></td>
      <td>Eseguire un flusso in background a un'ora specificata e con una frequenza ripetuta (giornaliera, settimanale o una volta) per eseguire azioni su un batch di record.</td>
      <td>Basso codice</td>
      <td><a href="https://help.salesforce.com/s/articleView?id=platform.flow_considerations_limit.htm&type=5">Il numero e il tipo di licenze possono aumentare i limiti.</a></td>
    </tr>
    <tr>
      <td><b>Trigger evento piattaforma</b></td>
      <td>Associare liberamente Salesforce a sistemi esterni e comunicare tra componenti asincroni all'interno di Salesforce Platform.</td>
      <td>Low-code + Pro-code</td>
      <td><a href="https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_event_limits.htm">Per i casi d'uso di eventi piattaforma a volume elevato è necessaria una licenza aggiuntiva</a></td>
    </tr>
    <tr>
      <td><b>Modifica acquisizione dati</b></td>
      <td>Acquisire ed elaborare gli eventi di modifica in modo asincrono dopo la conferma della transazione del database.</td>
      <td>Pro-code</td>
      <td><a href="https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_allocations.htm">Per scalare al di sopra dell'allocazione di base è necessaria una licenza aggiuntiva.</a></td>
    </tr>
    <tr>
      <td><b>Bulk API</b></td>
      <td>Inserire, aggiornare, inserire con aggiornamento, eseguire query o eliminare molti record in modo asincrono ed elaborare i risultati in un secondo momento.</td>
      <td>Pro-code</td>
      <td><a href="https://developer.salesforce.com/docs/atlas.en-us.260.0.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_bulkapi.htm">Ci sono dei limiti.</a></td>
    </tr>
    <tr>
      <td><b>Azioni Lightning</b></td>
      <td>Consente alle pagine Lightning di interagire con il server senza costringere gli utenti ad aggiornare completamente la pagina.</td>
      <td>Basso codice</td>
      <td>No</td>
    </tr>
  </tbody>
</table>

## Punti decisione

Questa tabella contiene una panoramica dei punti da considerare quando si decide quale strumento asincrono utilizzare.

<table>
  <tbody>
    <tr>
      <td><b>Competenze richieste</b></td>
      <td>Alcuni degli strumenti descritti in questa guida richiedono codice, mentre altri possono essere configurati in modo dichiarativo. Quando si valutano le opzioni disponibili, pensare alle competenze dei membri del team. Tenere presente che anche se gli sviluppatori sono disponibili per l'implementazione iniziale (ad esempio tramite un partner di implementazione), potrebbe essere necessario modificare le soluzioni in futuro. Se il team di manutenzione non dispone di sviluppatori, un'opzione low-code può essere più adatta.</td>
    </tr>
    <tr>
      <td><b>Tipo di limiti della piattaforma applicati</b></td>
      <td>Determinare il tipo di <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_gov_limits.htm">limiti</a> che si applicano all'esecuzione. Durante la progettazione delle soluzioni, riflettere attentamente su come il volume e la frequenza delle transazioni verranno conteggiati ogni giorno nei limiti stabiliti dal governor per l'approccio scelto. Calcolare il numero di esecuzioni che si verificheranno ogni giorno. Assicurarsi che i valori calcolati rientrino nei limiti associati agli strumenti selezionati.</td>
    </tr>
    <tr>
      <td><b>Latenza</b></td>
      <td>Determinare la velocità con cui i risultati dell'elaborazione saranno disponibili nella piattaforma. Per alcuni approcci, i cambiamenti saranno quasi immediati, mentre per altri possono essere minuti o ore.</td>
    </tr>
  </tbody>
</table>

## Casi d'uso

Quando si seleziona uno strumento per l'elaborazione asincrona, valutare innanzitutto i requisiti dell'organizzazione e le risorse disponibili. L'obiettivo è selezionare lo strumento o gli strumenti che riducono al minimo i costi di implementazione e manutenzione, garantendo al contempo la scalabilità e riducendo al minimo la probabilità di violazioni dei limiti. Questo obiettivo dipende dalle considerazioni tecniche descritte in precedenza e dalla composizione del team.

Si consideri un processo di ordinazione asincrono in Salesforce. Quando un ordine viene salvato, viene attivato un messaggio a un sistema di gestione del magazzino esterno con istruzioni speciali su come imballare e spedire un articolo. Poiché l'utente che effettua l'ordine non necessita di una risposta immediata dal sistema di gestione del magazzino, la richiesta può essere inviata in modo asincrono. L'elaborazione asincrona consente all'utente di continuare il lavoro senza attendere una risposta.

Per questo caso d'uso, può essere utile implementare Apex. Questo approccio funzionerà solo se nel team sono presenti sviluppatori Apex in grado di gestire la soluzione pro-code. In caso contrario, un approccio dichiarativo ha più senso. Inoltre, tenere presente che diversi insiemi di [limiti si](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_gov_limits.htm) applicano a strumenti diversi.

In questa tabella sono elencati i casi d'uso comuni nella colonna più a sinistra, seguiti da una descrizione. La colonna _Prima scelta_ fornisce l'approccio più tipico utilizzato per soddisfare un caso d'uso di questo tipo, insieme alla logica dell'approccio Prima scelta. Utilizzarlo come punto di partenza nell'analisi: l'approccio Prima scelta potrebbe avere limitazioni che non funzioneranno per il proprio caso d'uso.

<table>
  <thead>
    <tr>
      <th>Caso d'uso</th>
      <th>Descrizione</th>
      <th>Approccio di prima scelta</th>
      <th>Motivo</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><b>Elaborazione batch ad alte prestazioni</b></td>
      <td>Qualsiasi automazione che deve elaborare migliaia o milioni di record in modo efficiente</td>
      <td>Batch <b>Apex</b></td>
      <td>Batch Apex fornisce API complete per l'interfacciamento con la piattaforma e per la velocità di stampa.</td>
    </tr>
    <tr>
      <td><b>Processo di pulitura dati</b></td>
      <td>Un processo eseguito regolarmente o su richiesta che pulisce i dati. Gli esempi includono l'annullamento della duplicazione, la verifica dell'indirizzo o il consolidamento dei dati.</td>
      <td>Batch <b>Apex</b></td>
      <td>Batch Apex fornisce API complete per l'interfacciamento con la piattaforma e per la velocità di stampa.</td>
    </tr>
    <tr>
      <td><b>Nightly Roll-up Job (Lavoro di roll-up notturno)</b></td>
      <td>Processo che calcola i dati di roll-up al termine di una giornata lavorativa.</td>
      <td>Batch <b>Apex</b></td>
      <td>Batch Apex fornisce API complete per l'interfacciamento con la piattaforma e per la velocità di stampa.</td>
    </tr>
    <tr>
      <td><b>Logica attivata da record</b></td>
      <td>Eseguire la logica in risposta a un aggiornamento di record.</td>
      <td><i>Varia</i></td>
      <td>Vedere la guida alle decisioni associata, <a href="https://staging.architect.salesforce.com/docs/architect/it-it/decision-guides/guide/record-triggered">Automazione eventi attivati</a> da record. Include un albero decisionale per i casi d'uso asincroni, tra cui Apex inseribile in area di attesa, Apex batch, Apex pianificato, Flusso pianificato, Flussi percorso asincrono e Acquisizione dati di modifica.</td>
    </tr>
    <tr>
      <td><b>Aggiornamenti a catena tramite un grafico a oggetti</b></td>
      <td>Consente di completare rapidamente l'azione di salvataggio di un utente, rinviando l'esecuzione asincrona degli aggiornamenti a catena ad altri oggetti.</td>
      <td><b>Apex</b> in area di attesa</td>
      <td>Queueable Apex dispone di potenti funzioni di concatenazione che consentono alla logica di suddividere una catena di aggiornamenti in una serie di transazioni asincrone.</td>
    </tr>
    <tr>
      <td><b>Elaborazione pianificata specifica del record</b></td>
      <td>Automazione in una data futura e dinamica specifica del record (ad esempio, 3 giorni prima di una data di chiusura).</td>
      <td><b>Flusso</b> con un percorso pianificato</td>
      <td>I percorsi pianificati rappresentano un punto di forza unico per il flusso, poiché la piattaforma gestisce automaticamente la pianificazione, l'annullamento e la riprogrammazione di questi percorsi se i dati del record cambiano.</td>
    </tr>
    <tr>
      <td><b>Invocazione di più servizi esterni lenti in parallelo</b></td>
      <td>Durante un'esecuzione sincrona, più servizi esterni vengono richiamati in parallelo per ottimizzare il tempo di esecuzione complessivo.</td>
      <td>Chiamate continuazione <b>Apex</b></td>
      <td>Consentendo l'esecuzione parallela di più callout a esecuzione lenta si riduce al minimo il tempo complessivo per completare il lavoro.</td>
    </tr>
    <tr>
      <td><b>Migrazione dei dati dei record da un sistema esterno</b></td>
      <td>Spostare grandi quantità di record in Salesforce Platform da un sistema esterno. Un processo singolo o pianificato regolarmente.</td>
      <td><b>API in</b> <b>bulco</b></td>
      <td>Questo è l'approccio più efficiente e rispettoso dei limiti per la migrazione dei dati.</td>
    </tr>
    <tr>
      <td><b>Esecuzione di logica aggiuntiva in un sistema esterno</b></td>
      <td>Schema Fire-and-forget che prevede la notifica di un evento sulla piattaforma a un sistema esterno e quindi l'elaborazione asincrona dell'evento.</td>
      <td><b>Eventi piattaforma</b> o <b>acquisizione dati modifica</b></td>
      <td>Un modello pub-sub funziona meglio qui e consente al sistema esterno di elaborare l'evento quando è pronto. Per ulteriori dettagli su questo schema, vedere <a href="https://staging.architect.salesforce.com/docs/architect/it-it/decision-guides/guide/event-driven">Architettura basata sugli eventi</a>.</td>
    </tr>
  </tbody>
</table>

La tabella Casi d'uso è una guida all'approccio più adatto per ogni caso d'uso. Tuttavia, sarà necessario verificare se la tecnologia First Choice soddisfa le esigenze specifiche del proprio caso d'uso. In particolare, determinare se l'approccio scelto può rispettare i limiti del governor per l'organizzazione.

Dopo aver identificato un approccio candidato per il proprio caso d'uso, la [Guida ai fondamenti](https://staging.architect.salesforce.com/docs/architect/it-it/fundamentals/guide/async-fundamentals) sull'elaborazione asincrona può essere utile per un controllo completo della soluzione.

## Risorse

Queste risorse aggiuntive possono essere utili per il processo decisionale:

- Approfondisci la conoscenza di ciascuna delle tecnologie asincrone della piattaforma: [Nozioni di base sull'elaborazione asincrona](https://staging.architect.salesforce.com/docs/architect/it-it/fundamentals/guide/async-fundamentals)
- Scegliere tra Apex e Flusso per i trigger di record: [Automazione degli eventi attivati da record](https://staging.architect.salesforce.com/docs/architect/it-it/decision-guides/guide/record-triggered)
- Informazioni sugli schemi di integrazione asincrona: [Architettura basata sugli eventi](https://staging.architect.salesforce.com/docs/architect/it-it/decision-guides/guide/event-driven)

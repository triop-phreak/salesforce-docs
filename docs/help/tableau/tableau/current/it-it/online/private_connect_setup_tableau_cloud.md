---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7659e310dcf0dcd9845107a47ccd5f8c5c1e2e406bd59b8686561a79de9e2a88
title: "Configurazione di una connessione privata in uscita: Tableau Cloud"
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/private_connect_setup_tableau_cloud.md
canonical_url: https://help.tableau.com/current/online/it-it/private_connect_setup_tableau_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 330be46ab400277b72ea549fc5023d2abc88f98684b48ac8d77d793efb13a9b3
description: Create, assign, edit, and delete private connections in Tableau Cloud Manager.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Configurazione di una connessione privata in uscita: Tableau Cloud

Gli amministratori cloud creano, modificano ed eliminano connessioni private in Tableau Cloud Manager (TCM). Assegnano inoltre connessioni private ai siti e possono fornire informazioni sulla connessione ai Creator e ai gruppi che li supportano.

## Prerequisiti

- **Il servizio endpoint AWS e il provider dei dati ospitato da AWS sono configurati.** Per informazioni sulla configurazione di AWS e del provider dei dati ospitato da AWS, consulta gli argomenti di [Configurazione di una connessione privata in uscita: AWS](https://help.tableau.com/current/online/it-it/private_connect_setup_aws.htm).
- **Sei un amministratore cloud** con la capacità di utilizzare Tableau Cloud Manager (TCM).
- **Puoi visualizzare la scheda Private Connect nelle impostazioni di TCM.** La scheda Private Connect viene visualizzata quando disponi di Tableau Cloud con un’edizione in licenza Enterprise o Tableau+ e di almeno una licenza per il componente aggiuntivo endpoint Private Connect.
- **TCM visualizza la capacità disponibile per le connessioni private.** Sopra la tabella delle connessioni private, la capacità è rappresentata nel formato X/Y, dove X è il numero corrente di connessioni private e Y è il numero massimo. Se non è disponibile alcuna capacità, elimina una connessione privata o rivolgiti al responsabile del tuo account Tableau per richiedere maggiore capacità.
- **Conosci il nome del servizio endpoint AWS.** Il nome del servizio endpoint inizia con “com.amazonaws.vpce” ed è simile a quanto segue: `com.amazonaws.vpce.us-west-1.vpce-svc-0123456789abcdef0`. Potresti essere in grado di ottenere il nome del servizio endpoint direttamente oppure potresti aver bisogno di affidarti a terze parti per ottenerlo. Dipende dal provider dei dati. Per maggiori informazioni, consulta gli argomenti in [Configurazione di una connessione privata in uscita: AWS](https://help.tableau.com/current/online/it-it/private_connect_setup_aws.htm).
- **Sei consapevole delle limitazioni e dei requisiti relativi alla connessione con un indirizzo personalizzato.** Per maggiori informazioni, consulta gli argomenti in [Configurazione di una connessione privata in uscita: AWS](https://help.tableau.com/current/online/it-it/private_connect_setup_aws.htm).

### Creare una connessione privata

1. Accedi a Tableau Cloud Manager (TCM).
2. Vai a Impostazioni.
3. Seleziona la scheda Private Connect.
4. Seleziona Crea.

Nella finestra di dialogo Crea connessione privata:

1. Immetti un Nome. Il nome della connessione privata può essere visualizzato dagli amministratori cloud e dagli amministratori del sito. Questo nome non ha alcun effetto funzionale sulla connessione privata, ma può aiutare gli amministratori a distinguerla dalle altre.
2. Facoltativamente, immetti una Descrizione. La descrizione della connessione privata può essere visualizzata dagli amministratori cloud e dagli amministratori del sito. Questa descrizione non ha alcun effetto funzionale sulla connessione privata, ma può aiutare gli amministratori a distinguere una connessione privata dall’altra.
3. Seleziona una Regione. Seleziona la regione per il tuo sito Tableau Cloud. La regione corrisponde anche all’ARN IAM consentito come entità per il servizio endpoint AWS. Per le connessioni private ad Athena, Heroku Postgres o Teradata Vantage Cloud, il sito Tableau Cloud e il provider di dati ospitato da AWS devono trovarsi nella stessa regione AWS. Per una tabella che include i pod Tableau Cloud e le regioni associate, consulta [Indirizzi IP per Tableau Cloud](https://help.tableau.com/current/online/it-it/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud).
4. Immetti il Nome del servizio endpoint da AWS. Il nome del servizio endpoint inizia con “com.amazonaws.vpce”.
5. Se richiesto o consentito dal servizio endpoint, immetti l’Indirizzo personalizzatodel servizio endpoint. Il gruppo che amministra il servizio endpoint AWS può aiutarti a determinare se in questo campo l’opzione relativa all’indirizzo personalizzato è necessaria o facoltativa.
6. Seleziona Crea per creare la connessione privata.

![Finestra di dialogo Crea connessione privata](/tableau/current/it-it/online/it-it/Img/private_connect_create_private_connection.png)

La nuova connessione privata viene aggiunta alla tabella delle connessioni private. All’inizio il suo stato è Allocating.

## Stato della connessione privata

Seleziona Sincronizza nel menu Azioni (...) della connessione privata per verificare la disponibilità di aggiornamenti dello stato della connessione privata stessa.

<table class="table--plain"><colgroup><col><col><col></colgroup><tbody><tr><td><strong>Stato</strong></td><td><strong>Descrizione</strong></td><td><strong>Fasi successive</strong></td></tr><tr><td>Allocating</td><td>È in corso il provisioning della connessione privata. Si tratta di uno stato di sospensione che si conclude con un esito positivo o negativo.</td><td>Seleziona <span class="uicontrol">Sincronizza</span> nel menu <span class="uicontrol">Azioni</span> (...) per controllare lo stato, che viene aggiornato ogni pochi minuti, fino a quando non cambia. Se lo stato Allocating non cambia mai, verifica che il tuo sito Tableau Cloud e il servizio endpoint si trovino nella stessa area AWS.</td></tr><tr><td>PendingAcceptance</td><td>Il provisioning è in attesa perché la connessione privata deve essere accettata dal servizio endpoint in AWS.</td><td>Accetta la connessione in AWS. Facoltativamente, configura il servizio endpoint in AWS in modo che non richieda l’accettazione.</td></tr><tr><td>RejectedRemotely</td><td>La connessione privata è stata rifiutata dal servizio endpoint in AWS. Questo è uno stato di errore.</td><td>Verifica che il servizio endpoint sia configurato in modo da consentire le connessioni da Tableau Cloud. Verifica che l’ARN IAM sia un’entità consentita per il servizio endpoint AWS.</td></tr><tr><td>Ready</td><td>Il provisioning è stato completato e la connessione privata può essere assegnata ai siti.</td><td>Seleziona <span class="uicontrol">Assegna ai siti</span> nel menu <span class="uicontrol">Azioni</span> (...) per assegnare la connessione privata ai siti. Dopo l’assegnazione di una connessione privata a un sito, gli amministratori del sito possono visualizzarla nella scheda <span class="uicontrol">Private Connect</span> delle impostazioni del sito e i Creator possono utilizzarla per creare contenuti.</td></tr><tr><td>Inactive</td><td>La connessione privata è configurata ma inattiva. Dopo 30 giorni di stato Inactive, la connessione privata viene eliminata.</td><td>Elimina la connessione privata se non viene utilizzata o risolvi la causa dello stato Inactive.</td></tr></tbody></table>

![Tabella delle connessioni private di un amministratore cloud](/tableau/current/it-it/online/it-it/Img/private_connect_cloud_admin_private_connection_table.png)

## Assegnare una connessione privata ai siti

Dopo che lo stato di una connessione privata è cambiato in Ready, la connessione può essere assegnata ai siti. Dopo l’assegnazione di una connessione privata a un sito, gli amministratori del sito possono visualizzarla nella scheda Private Connect delle impostazioni del sito e i Creator possono utilizzarla per creare cartelle di lavoro e origini dati. Il traffico dati che utilizza una connessione privata non passa mai attraverso la rete Internet pubblica.

Per assegnare una connessione privata ai siti:

1. Individua la connessione privata nell’elenco delle connessioni private.
2. Seleziona Assegna ai siti nel menu Azioni (...).
3. Seleziona o deseleziona i siti per modificare l’assegnazione della connessione privata. Puoi cercare i siti utilizzando la barra di ricerca oppure selezionare o deselezionare tutti i siti utilizzando la casella di controllo nell’intestazione della tabella. Il numero sul pulsante Salva l’assegnazione indica il numero totale di siti a cui verrà assegnata la connessione privata.
4. Seleziona Salva l’assegnazione.

## Modificare la descrizione della connessione privata

Per modificare la descrizione di una connessione privata:

1. Individua la connessione privata nell’elenco delle connessioni private.
2. Seleziona Modifica descrizione nel menu Azioni (...).
3. Modifica la descrizione.
4. Seleziona Salva.

La descrizione non ha alcun effetto funzionale sulla connessione privata, ma può aiutare gli amministratori a distinguere una connessione privata dall’altra.

## Eliminare una connessione privata

Per eliminare una connessione privata:

1. Individua la connessione privata nell’elenco delle connessioni private.
2. Seleziona Elimina nel menu Azioni (...).
3. Seleziona Elimina nella finestra di dialogo **Elimina connessione privata**.

Non è possibile annullare un’eliminazione. Dopo l’eliminazione della connessione privata, le cartelle di lavoro e le origini dati che utilizzano la connessione privata non funzionano. Inoltre, poiché in fase di creazione a ogni connessione privata viene assegnato un indirizzo di connessione univoco, anche ricreando la connessione privata non potrai risolvere il problema del mancato funzionamento delle cartelle di lavoro e delle origini dati. Se, tuttavia, sia la connessione privata eliminata che la connessione privata ricreata utilizzano un indirizzo personalizzato e tali indirizzi corrispondono, dopo l’eliminazione e la ricreazione della connessione privata le cartelle di lavoro e le origini dati continueranno a funzionare.
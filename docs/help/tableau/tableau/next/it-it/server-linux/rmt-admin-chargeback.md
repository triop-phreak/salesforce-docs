---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ad90c02dbc4609be41271ca34e167152fa223ffca1251efc54b61f90a176cd90
title: Report di chargeback
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server-linux/rmt-admin-chargeback.md
canonical_url: https://help.tableau.com/v0.0/server-linux/it-it/rmt-admin-chargeback.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6e5bd39cdc0494c2b43e3e00a569d8830af659cbff25e6519d934713e3a014fc
description: Use chargeback reports to show Tableau usage per project or site in RMT.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Report di chargeback

I rapporti di chargeback mostrano l’utilizzo per progetto o per sito e sono disponibili per gli utenti autorizzati attraverso il menu _Amministratore_. Il report viene generato come cartella di lavoro di Tableau utilizzando un estrazione generata, che consente di modificare il report o di riutilizzare l’estrazione secondo necessità.

Il foglio di lavoro _Panoramica chargeback_ mostra una suddivisione delle varie metriche in base al sito e/o al progetto:

![Panoramica](/tableau/next/it-it/server-linux/it-it/Img/rmt-rpts-chgback_overview.png)

Panoramica

Puoi personalizzare gli importi in dollari utilizzando il campo del costo totale e regolando le ponderazioni dei costi per ciascuna metrica.

Facendo clic su un progetto o un sito potrai accedere a un report dettagliato e personalizzato simile a una fattura per quel progetto/sito:

![Dettaglio](/tableau/next/it-it/server-linux/it-it/Img/rmt-rpts-chgback_detail.png)

Dettaglio

## Sicurezza

L’accesso degli utenti è controllato attraverso il ruolo del server _Genera report di chargeback_.

## Generazione dei dati

I dati per il report di chargeback sono aggregati a livello giornaliero, con le seguenti metriche incluse nell’insieme di dati:

| Metrica | Descrizione |
| --- | --- |
| Uso del file di estrazione | La dimensione, in kilobyte, dei file di estrazione viene raccolta una volta al giorno. Per il report predefinito, viene semplicemente sommata in tutto il periodo di tempo per il rapporto/confronto tra progetti/siti. |
| Durata della query di estrazione | L’arco di tempo, in millisecondi, di esecuzione delle query in esecuzione sui file di estrazione eseguiti, per un totale al giorno. |
| Durata dell’attività di aggiornamento dell’estrazione | L’arco di tempo, in millisecondi, di esecuzione delle attività in background degli aggiornamenti delle estrazioni, per un totale al giorno. |
| Durata della query | La durata del tempo, in millisecondi, di esecuzione delle query, per un totale al giorno. Questo include sia le query di estrazione che quelle di non estrazione. |
| Durata della richiesta della vista | Il tempo, in millisecondi, dell’esecuzione delle richieste per eseguire il rendering delle viste, per un totale al giorno. Questo include la durata di tutte le query di dati che hanno bloccato il rendering della vista. |

### Chi può farlo

Amministratore di Resource Monitoring Tool o un utente di Resource Monitoring Tool con ruolo **Gestione server/ambiente.**
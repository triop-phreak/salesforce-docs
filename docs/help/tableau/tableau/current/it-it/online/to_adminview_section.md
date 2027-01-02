---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b5790640005b95ca0fabe0cddc8cdd350ded6beb1a7129dfb8da8a74e4df77da
title: Monitorare l’attività del sito
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/to_adminview_section.md
canonical_url: https://help.tableau.com/current/online/it-it/to_adminview_section.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 27c6ee55c9f19443ed3678554387a3b05e377c706213815c62a736c434e93f05
description: Monitor site activity with administrative views and Admin Insights.
---
[Passa al contenuto principale](#main-content)

# Monitorare l’attività del sito

Monitora l’utilizzo e l’attività del sito con queste viste amministrative e queste origini dati predefinite.

- **Viste amministratore:** insieme di dashboard incorporate a cui puoi accedere dalla pagina Stato. Mostrano informazioni quasi in tempo reale sugli eventi in corso sul tuo sito. Puoi utilizzarle per visualizzare l’attività del sito, ma non modificarle o sottoscriverle.

- **Admin Insights:** origini dati e cartella di lavoro iniziale pubblicate nel progetto Admin Insights sul tuo sito. I dati vengono aggiornati quotidianamente e possono essere utilizzati per creare dashboard amministrative personalizzate per la tua organizzazione.

Per controllare la sicurezza o l’analisi personalizzata dei dati, ricevi i log eventi del tenant e del sito tramite queste funzionalità aggiuntive.

- **API REST di Tableau Cloud Manager (TCM):** i metodi dati della piattaforma ricevono i log eventi del tenant e del sito. Gli utenti con un ruolo di amministratore cloud possono accedere a questi eventi utilizzando un qualsiasi client in grado di effettuare chiamate API. Per maggiori informazioni, consulta [Dati della piattaforma](https://help.tableau.com/current/api/cloud-manager/it-it/docs/platform_data.html) nella documentazione di riferimento dell’API REST di TCM (in inglese).
- **Log attività:** il log attività invia i log eventi del sito a un bucket Amazon Simple Storage Service (S3) per l’analisi. Per utilizzare il log attività, devi disporre di un account Amazon Web Services (AWS), di un bucket Amazon S3 per la ricezione dei dati e di una chiave KWS (Key Management Service) di AWS. Per maggiori informazioni, consulta [Log attività](https://help.tableau.com/current/online/it-it/activity_log_overview.htm).

## Altri articoli in questa sezione
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7871f97e4f05603c92fabb758bda21671b9af62875ef952887c0505a13436cab
title: Ricreare le pianificazioni di aggiornamento per Tableau Cloud
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/guides/migration/cloud_migration_part4.md
canonical_url: https://help.tableau.com/v0.0/guides/migration/it-it/cloud_migration_part4.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7bd09ae2b933c8f1eabe54a38ecb727db00c406617b7e72a150fac48d3d2bc45
description: Sei nella Guida alla migrazione manuale di Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Ricreare le pianificazioni di aggiornamento per Tableau Cloud

Sei nella [Guida alla migrazione manuale di Tableau Cloud.](https://help.tableau.com/current/guides/migration/it-it/emg_intro.htm) Questa guida descrive come eseguire la migrazione manuale delle distribuzioni di Tableau Server con meno di 100 utenti a Tableau Cloud.

## Stabilire nuove pianificazioni di aggiornamento per le origini dati di estrazione

- Per le origini dati di estrazione, passa all’origine dati pubblicata o incorporata in Tableau Cloud. Seleziona Aggiornamenti estrazioni > Nuovo aggiornamento estrazione > Seleziona una pianificazione di estrazione.
    
    Per le origini dati che richiedono Tableau Bridge, assicurati che Bridge sia configurato per la connessione prima di stabilire gli aggiornamenti delle estrazioni. Vedi [Utilizzare Bridge per i dati in un cloud privato](https://help.tableau.com/current/online/it-it/to_bridge_vpc.htm).

## Stabilire nuove pianificazioni di aggiornamento per i flussi di Tableau Prep

I flussi di pianificazione sono disponibili solo per i clienti di Data Management.

- Per stabilire nuove pianificazioni di aggiornamento per il flusso di Tableau Prep, passa al flusso in Tableau Cloud. Seleziona Attività pianificate > Nuova attività > seleziona e configura la pianificazione. Esegui la stessa operazione per qualsiasi attività collegata. Per maggiori informazioni, consulta [Pianificare attività di flusso](https://help.tableau.com/current/online/it-it/prep_conductor_schedule_flow_task.htm).

Le pianificazioni personalizzate per i flussi non sono supportate in Tableau Cloud.

## Flusso di lavoro della migrazione

Questa guida è organizzata secondo un processo in più fasi per la migrazione a Tableau Cloud:

1. [Pianificare la migrazione](https://help.tableau.com/v0.0/guides/migration/it-it/cloud_migration_part1.htm)
2. [Creare e configurare un sito di Tableau Cloud](https://help.tableau.com/v0.0/guides/migration/it-it/cloud_migration_part2.htm)
3. [Eseguire la migrazione delle connessioni virtuali](https://help.tableau.com/v0.0/guides/migration/it-it/cloud_migration_part2-5.htm)
4. [Eseguire la migrazione di origini dati, cartelle di lavoro e flussi di Prep in Tableau Cloud](https://help.tableau.com/v0.0/guides/migration/it-it/cloud_migration_part3.htm)
5. **Sei qui**: Ricreare le pianificazioni di aggiornamento per Tableau Cloud
6. [Configurare le autorizzazioni e l’accesso ai contenuti per gli utenti migrati](https://help.tableau.com/v0.0/guides/migration/it-it/cloud_migration_part5.htm)
7. [Aggiungere gli utenti rimanenti a Tableau Cloud](https://help.tableau.com/v0.0/guides/migration/it-it/cloud_migration_part6.htm)
8. [Elenco di controllo per la migrazione degli utenti finali](https://help.tableau.com/v0.0/guides/migration/it-it/cloud_migration_part7.htm)
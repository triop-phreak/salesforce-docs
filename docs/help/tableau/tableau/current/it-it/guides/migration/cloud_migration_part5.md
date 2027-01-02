---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 45661b1d9264ed668022ffc616419c271af0415b2e939a33e83d6cbc2926f964
title: Configurare le autorizzazioni e l’accesso ai contenuti per gli utenti migrati
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/guides/migration/cloud_migration_part5.md
canonical_url: https://help.tableau.com/current/guides/migration/it-it/cloud_migration_part5.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bf5aaaa9e8f6b5d411e0305b93376b377b034c15defc9c56cb2452b67b588d79
description: Sei nella Guida alla migrazione manuale di Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Configurare le autorizzazioni e l’accesso ai contenuti per gli utenti migrati

Sei nella [Guida alla migrazione manuale di Tableau Cloud.](https://help.tableau.com/current/guides/migration/it-it/emg_intro.htm) Questa guida descrive come eseguire la migrazione manuale delle distribuzioni di Tableau Server con meno di 100 utenti a Tableau Cloud.

Una volta che hai aggiunto le origini dati, le cartelle di lavoro e i flussi di Prep a Tableau Cloud, puoi aggiungere gli utenti. Prima di farlo, è importante capire in che modo Tableau determina chi ha accesso a quali dati. Tableau Cloud ti consente di designare chi ha accesso ai contenuti e di limitare l’accesso ai dati all’interno di un’origine dati.

Utilizzeremo strumenti di accesso ai contenuti per limitare chi ha accesso a un elemento di contenuto e strumenti di sicurezza a livello di riga per limitare i dati che un utente può visualizzare in un’origine dati.

## Accesso ai contenuti

I progetti, i progetti nidificati e i singoli elementi di contenuto sono tutti soggetti a regole di autorizzazione. Puoi vedere come vengono utilizzate queste regole nel tuo ambiente Tableau Server e quindi ricrearle in Tableau Cloud. Consulta [Autorizzazioni](https://help.tableau.com/current/online/it-it/permissions.htm).

## Sicurezza a livello di riga

Se disponi di origini dati o cartelle di lavoro con la sicurezza a livello di riga, i calcoli e le autorizzazioni per la sicurezza a livello di riga dovranno essere aggiornati per Tableau Cloud perché i nomi utente e i nomi dei gruppi potrebbero cambiare durante una conversione. Consulta [Limitare l’accesso a livello di riga di dati](https://help.tableau.com/current/pro/desktop/it-it/publish_userfilters.htm) e [Creare un criterio dati per la sicurezza a livello di riga](https://help.tableau.com/current/online/it-it/dm_vconn_create_rlspolicy.htm).

## Flusso di lavoro della migrazione

Questa guida è organizzata secondo un processo in più fasi per la migrazione a Tableau Cloud:

1. [Pianificare la migrazione](https://help.tableau.com/current/guides/migration/it-it/cloud_migration_part1.htm)
2. [Creare e configurare un sito di Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/cloud_migration_part2.htm)
3. [Eseguire la migrazione delle connessioni virtuali](https://help.tableau.com/current/guides/migration/it-it/cloud_migration_part2-5.htm)
4. [Eseguire la migrazione di origini dati, cartelle di lavoro e flussi di Prep in Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/cloud_migration_part3.htm)
5. [Ricreare le pianificazioni di aggiornamento per Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/cloud_migration_part4.htm)
6. **Ti trovi qui**: Configurare le autorizzazioni e l’accesso ai contenuti per gli utenti migrati
7. [Aggiungere gli utenti rimanenti a Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/cloud_migration_part6.htm)
8. [Elenco di controllo per la migrazione degli utenti finali](https://help.tableau.com/current/guides/migration/it-it/cloud_migration_part7.htm)
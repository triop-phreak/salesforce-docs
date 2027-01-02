---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cfebac00741890cec7eaced27c5706a3117b6280b2c0eaf0f108130c441d3977
title: Creare e configurare un sito di Tableau Cloud
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/guides/migration/cloud_migration_part2.md
canonical_url: https://help.tableau.com/current/guides/migration/it-it/cloud_migration_part2.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b8de80b69e68269a6d0be9e7699e8ad92d688e69b919a762b2a11578b8fe402f
description: Sei nella Guida alla migrazione manuale di Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Creare e configurare un sito di Tableau Cloud

Sei nella [Guida alla migrazione manuale di Tableau Cloud.](https://help.tableau.com/current/guides/migration/it-it/emg_intro.htm) Questa guida descrive come eseguire la migrazione manuale delle distribuzioni di Tableau Server con meno di 100 utenti a Tableau Cloud.

Per iniziare il processo di migrazione descritto in questa guida, è necessario collaborare con il responsabile del tuo account per trasferire le licenze di Tableau dal server al cloud. Se desideri provare Tableau Cloud prima della migrazione, puoi utilizzare la [versione di prova di Tableau Cloud](https://www.tableau.com/it-it/products/trial) in qualsiasi momento.

## Fase 1. Collaborare con un responsabile dell’account Tableau per la transizione delle licenze

La prima fase della migrazione consiste nel collaborare con il responsabile del tuo account per trasferire le licenze dal server al cloud. Al termine, hai 60 giorni di accesso per entrambi i prodotti. La maggior parte dei clienti con 100 utenti o meno completa questo processo di migrazione entro una settimana, quindi il tempo dovrebbe essere sufficiente per accedere a entrambi i prodotti durante la transizione. Puoi collaborare con il responsabile del tuo account se è necessario più tempo.

## Fase 2. Creare siti aggiuntivi di Tableau Cloud

Se hai creato più siti su Tableau Server, potresti voler creare siti equivalenti su Tableau Cloud utilizzando [Tableau Cloud Manager](https://help.tableau.com/current/online/it-it/cloud_manager_intro.htm). In qualità di amministratore cloud, puoi [aggiungere siti](https://help.tableau.com/current/online/it-it/cloud_manager_sites.htm) per separare gli ambienti dei contenuti, gestire utenti e licenze e controllare le autorizzazioni. Il numero di siti Tableau Cloud che puoi creare dipende dall'edizione di Tableau acquistata.

Dopo aver creato siti aggiuntivi, prosegui con le fasi rimanenti di questo argomento per ciascun sito.

## Fase 3. Specificare un metodo di autenticazione

Il metodo di autenticazione predefinito è quello basato su nome utente e password (TableauID). L’autenticazione a più fattori è necessaria per gli utenti TableauID al fine di garantire un accesso sicuro a Tableau Cloud. Sono supportate anche molte opzioni Single Sign-On standard del settore. Per maggiori informazioni, consulta [Autenticazione](https://help.tableau.com/current/online/it-it/security_auth.htm) per determinare quale metodo di autenticazione è più appropriato per la tua organizzazione.

## Fase 4. Familiarizzare con il sito

Esamina le [impostazioni del sito](https://help.tableau.com/current/online/it-it/sites_add.htm) e assicurati che siano configurate correttamente per le esigenze della tua organizzazione.

## Fase 5. Configurare la connettività dei dati

Il modo in cui Tableau Cloud si connette ai dati varia a seconda della posizione in cui sono archiviati. Ogni metodo può richiedere una diversa preparazione ed è descritto di seguito. Se non sei sicuro di quale sia l’opzione giusta per te, contatta il responsabile del tuo account.

### Dati cloud pubblicamente disponibili

I dati cloud pubblicamente disponibili includono, ad esempio, Google Drive, Dropbox, OneDrive e Snowflake.

Se la connessione è un database, potrebbe essere necessario abilitare Tableau Cloud per eseguire query. Per abilitare la connettività, consulta [Autorizzare l’accesso ai dati cloud pubblicati su Tableau Cloud](https://help.tableau.com/current/pro/desktop/it-it/publish_tableau_online_ip_authorization.htm).

Per file flat come file Excel e .csv: è consigliabile salvare questi file in un archivio cloud come Google Drive, Dropbox o OneDrive. Puoi quindi abilitare la connettività diretta ai dati da Tableau Cloud. Se questo non è possibile, dovrai configurare Tableau Bridge per mantenere la connettività ai file flat salvati localmente.

### Dati locali, file locali o dati in un cloud privato

I file locali, i dati in un cloud privato e i dati locali potrebbero ad esempio essere SQL Server, Oracle o file Excel locali.

Se hai requisiti di dati privati, dovrai installare e configurare [Tableau Bridge](https://help.tableau.com/current/online/it-it/to_bridge_install.htm). Tableau Bridge fornisce comunicazioni sicure tra Tableau Cloud e i dati protetti dai firewall. Installa Bridge dietro il tuo firewall su un computer separato che ha accesso ai dati. Vedi [Informazioni sul client Bridge](https://help.tableau.com/current/online/it-it/to_bridge_client.htm).

Facoltativo: per i file locali (Excel, CSV e così via), puoi salvarli in un archivio cloud come Google Drive, Dropbox, Onebox invece di utilizzare Tableau Bridge.

## Flusso di lavoro della migrazione

Questa guida è organizzata secondo un processo in più fasi per la migrazione a Tableau Cloud:

1. [Pianificare la migrazione](https://help.tableau.com/current/guides/migration/it-it/cloud_migration_part1.htm)
2. **Ti trovi qui:** Creare e configurare un sito di Tableau Cloud 00
3. [Eseguire la migrazione delle connessioni virtuali](https://help.tableau.com/current/guides/migration/it-it/cloud_migration_part2-5.htm)
4. [Eseguire la migrazione di origini dati, cartelle di lavoro e flussi di Prep in Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/cloud_migration_part3.htm)
5. [Ricreare le pianificazioni di aggiornamento per Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/cloud_migration_part4.htm)
6. [Configurare le autorizzazioni e l’accesso ai contenuti per gli utenti migrati](https://help.tableau.com/current/guides/migration/it-it/cloud_migration_part5.htm)
7. [Aggiungere gli utenti rimanenti a Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/cloud_migration_part6.htm)
8. [Elenco di controllo per la migrazione degli utenti finali](https://help.tableau.com/current/guides/migration/it-it/cloud_migration_part7.htm)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8a4299e4da018a1d375212c2ed51f9ff67e7803a80adde2f80731c5a013a730f
title: Gestione delle risorse
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/blueprint/bp_resource_management.md
canonical_url: https://help.tableau.com/current/blueprint/it-it/bp_resource_management.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fc8663bc115998297d8f85b48623cf8fae318f65b87460cb8e185ae701a58eb4
description: Blueprint guidance on resource management through stale content, size, and load-time audits.
---
[Passa al contenuto principale](#main-content)

# Gestione delle risorse

> [!TIP]
> 
> Questo contenuto fa parte di Tableau Blueprint, un framework di valutazione della maturità che ti consente di approfondire e migliorare l’utilizzo dei dati nella tua organizzazione per aumentarne un impatto. Per iniziare il tuo percorso, esegui la [valutazione](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment) (in inglese).

Nota: questa sezione si riferisce solo a Tableau Server.

Mentre gli amministratori del sito devono garantire che i loro siti siano aggiornati e pertinenti, come indicato nella sezione [Misurazione del coinvolgimento e dell’adozione degli utenti di Tableau](https://help.tableau.com/current/blueprint/it-it/bp_measure_user_engagement.htm), gli amministratori del server si occupano della supervisione dell’intero server e delle modalità di utilizzo delle sue risorse, come indicato nella sezione [Monitoraggio di Tableau](https://help.tableau.com/current/blueprint/it-it/bp_monitoring.htm). Gli standard che definisci devono essere documentati e pubblicati nella [Rete intranet di abilitazione per Tableau](https://help.tableau.com/current/blueprint/it-it/bp_enablement_intranet.htm), descritta nella sezione [Comunicazione in Tableau](https://help.tableau.com/current/blueprint/it-it/bp_communications.htm). Tieni presente che la responsabilità relativa alle prestazioni del sistema è condivisa.

## Valutazione dei contenuti inutilizzati

Se i contenuti vengono pubblicati con un aggiornamento pianificato ma non vengono visualizzati, consumano risorse di sistema e rendono potenzialmente più difficile l’individuazione di contenuti più pertinenti in Tableau Server da parte degli utenti. I contenuti inutilizzati influiranno anche sui tempi di backup e di ripristino di Tableau Server. I contenuti inutilizzati devono essere rimossi da due a quattro volte all’anno. Per ulteriori informazioni, consulta la sezione [Contenuto inutilizzato](https://help.tableau.com/current/server/it-it/adminview-stale-content.htm).

## Valutazione delle dimensioni

Tieni monitorati i contenuti stabilendo criteri per le dimensioni delle cartelle di lavoro e delle origini dati. Definisci degli [avvisi basati sui dati](https://help.tableau.com/current/pro/desktop/it-it/data_alerts.htm) nella vista dedicata alle statistiche sull’utilizzo dello spazio, per individuare le cartelle di lavoro e le origini dati che superano le dimensioni previste, utilizzando la versione della cartella di lavoro delle viste amministratore predefinite scaricata e pubblicata con le origini dati estratte. Ad esempio, se definisci uno standard secondo cui le dimensioni delle estrazioni devono essere inferiori a 1 GB, verrà emesso un avviso per qualsiasi elemento più grande.

## Valutazione del tempo di caricamento

Tieni monitorati i contenuti definendo dei criteri relativi ai tempi di caricamento delle cartelle di lavoro. Definisci degli [avvisi basati sui dati](https://help.tableau.com/current/pro/desktop/it-it/data_alerts.htm) per le viste con tempi di caricamento lunghi, utilizzando la versione della cartella di lavoro delle viste amministrative predefinite scaricata e pubblicata con le origini dei dati estratte. Per le cartelle di lavoro con tempi di caricamento lunghi, utilizza lo strumento di registrazione delle prestazioni di [Tableau Desktop](https://help.tableau.com/current/pro/desktop/it-it/perf_record_create_desktop.htm) o [Tableau Server](https://help.tableau.com/current/server/it-it/perf_record_create_server.htm) per conoscere i dettagli degli eventi e dei tempi.
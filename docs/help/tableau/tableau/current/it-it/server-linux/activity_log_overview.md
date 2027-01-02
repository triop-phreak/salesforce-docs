---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 64e73e56e0142809bb982fad68f5677e3c553bcf1aef0e7b731c154751b3e2df
title: Log attività
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/activity_log_overview.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/activity_log_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0ab57f68a99f81f11cc706349a7de23aaf96d584920a6e2b45c2aadf347341bc
description: Overview of Activity Log tenant and site events used to audit Tableau Cloud activity, with retention details.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Log attività

Se disponi di Tableau Server con Advanced Management, i file del log attività vengono registrati automaticamente per eseguire analisi e controlli dettagliati.

Utilizza questi log per:

- **Visualizzare e analizzare i dati degli eventi:** accedi ai dati dettagliati degli eventi relativi a Tableau Server, acquisendo informazioni sulla conformità e monitorando le attività tra i siti.Tutti gli eventi includono un timestamp e l’ID dell’attore, nonché, se pertinente, l’ID del contenuto interessato.
- **Controllare le modifiche alle autorizzazioni:** monitora e controlla le modifiche alle autorizzazioni, ad esempio l’aggiunta o la rimozione di utenti da un gruppo, lo spostamento di un contenuto tra progetti e la modifica esplicita delle autorizzazioni del contenuto.Ciò è essenziale per implementare controlli efficaci ai fini della conformità.
- **Integrare le informazioni fornite da Viste amministrative:** integra informazioni fornite da Viste amministrative per monitorare l’attività del sito e le metriche di utilizzo.È possibile integrare i dati del log attività con strumenti di monitoraggio, come Splunk o Amazon EventBridge, per eseguire una query sui campi del log e rispondere a domande su quali siano le ultime 10 azioni eseguite da un utente, chi ha eseguito per ultimo un evento sul contenuto e qual è stata l’ultima azione sul contenuto.

## Accesso agli eventi del log attività

Gli eventi del log attività vengono archiviati nelle cartelle `vizportal` e `vizqlserver` dell’unità disco locale.Per impostazione predefinita, le cartelle si trovano in `/var/opt/tableau/tableau_server/data/tabsvc/logs/`.In ogni directory troverai i file denominati `<process name>-cepp-canonical-events_*.log` in cui vengono registrati eventi e operazioni per la tua distribuzione.

Per un elenco completo degli eventi del log attività, consulta [Informazioni di riferimento sui tipi di eventi sito del log attività](https://help.tableau.com/current/server-linux/it-it/activity_log_schema.htm).

## Altri articoli in questa sezione
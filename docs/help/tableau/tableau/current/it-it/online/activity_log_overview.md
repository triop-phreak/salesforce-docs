---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3abcffcef91bd3d50c06701e02a22236c84957220bed166c93b4d00cb4ed335b
title: Log attività
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/activity_log_overview.md
canonical_url: https://help.tableau.com/current/online/it-it/activity_log_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b3e5ae64494c52bba6a51edbbfa36313bac34143c5040dee6415e8df69d19085
description: Overview of Activity Log tenant and site events used to audit Tableau Cloud activity, with retention details.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Log attività

> [!TIP]
> 
> **Importante:** tra il 16 e il 31 marzo 2026, è stata eseguita la migrazione della funzionalità Log attività in Tableau Cloud su Hyperforce.Per informazioni dettagliate sugli aggiornamenti dei criteri richiesti e sulle nuove strutture delle cartelle, consulta [Informazioni sulla migrazione a Hyperforce](https://help.tableau.com/current/online/it-it/activity_log_setup.htm#hyperforce-migration).

Tableau Cloud registra i registri eventi per l’attività di tenant e siti sotto forma di file di testo JSON.L’edizione in licenza determina la modalità di accesso ai log, la frequenza con cui vengono aggiornati e l’intervallo di conservazione dei dati.Per maggiori informazioni, consulta [Frequenza di aggiornamento e conservazione dei dati degli eventi](#update-frequency-and-data-retention).

Utilizza questi log per:

- **Visualizzare e analizzare i dati degli eventi:** accedi ai dati dettagliati degli eventi relativi a Tableau Cloud, acquisendo informazioni sulla conformità e monitorando le attività su tenant e siti.Tutti gli eventi includono un timestamp e l’ID dell’attore, nonché, se pertinente, l’ID del contenuto interessato.
- **Controllare le modifiche alle autorizzazioni:** monitora e controlla le modifiche alle autorizzazioni, ad esempio l’aggiunta o la rimozione di utenti da un gruppo, lo spostamento di un contenuto tra progetti e la modifica esplicita delle autorizzazioni del contenuto.Ciò è essenziale per implementare controlli efficaci ai fini della conformità.
- **Integrare le informazioni fornite da Admin Insights:** integra informazioni fornite da Admin Insights e Viste amministrative per monitorare l’attività del sito e le metriche di utilizzo.È possibile integrare i dati del log attività con strumenti di monitoraggio, come Splunk o Amazon EventBridge, per eseguire una query sui campi del log e rispondere a domande su quali siano le ultime 10 azioni eseguite da un utente, chi ha eseguito per ultimo un evento sul contenuto e qual è stata l’ultima azione sul contenuto.I dati del log attività possono anche essere importati in data warehouse cloud per l’analisi, come Snowflake, Data Bridge, Google BigQuery.

Se disponi di una licenza Tableau Enterprise o Tableau+, puoi accedere agli snapshot di entità anche tramite l’API REST di Tableau Cloud Manager.Si tratta di un tipo di dati separato che acquisisce lo stato completo del contenuto, degli utenti e delle relazioni del sito in un determinato momento.Gli snapshot di entità non sono disponibili tramite l’integrazione S3 del log attività.Per maggiori informazioni, consulta [Utilizzare snapshot di entità](https://help.tableau.com/current/online/it-it/activity_log_entity_snapshots.htm).

## Accesso agli eventi del log attività

Prima di passare al log attività, è importante conoscere i diversi tipi di eventi disponibili in Tableau Cloud e sapere come accedervi.

### Eventi tenant

Gli eventi tenant registrano le modifiche che si verificano in Tableau Cloud Manager (TCM).Tra questi eventi rientrano attività quali l’assegnazione di ruoli sul sito agli utenti, la modifica dei limiti di capacità dei ruoli sul sito e il monitoraggio del consumo di licenze tra i siti.Gli utenti con un ruolo di amministratore cloud possono ottenere eventi tenant utilizzando i metodi per i dati della piattaforma nell’API REST di TCM.Per maggiori informazioni, consulta [Dati della piattaforma](https://help.tableau.com/current/api/cloud-manager/it-it/docs/platform_data.html) nella documentazione di riferimento dell’API REST di TCM (in inglese).

Per un elenco completo degli eventi tenant, consulta [Informazioni di riferimento sui tipi di eventi tenant del log attività](https://help.tableau.com/current/online/it-it/activity_log_tenant_schema.htm).

### Eventi sito

Gli eventi sito registrano le modifiche che si verificano nei siti Tableau.Tra questi eventi rientrano attività quali accessi riusciti e non riusciti, modifiche delle autorizzazioni e interazioni dell’utente con il contenuto.

Puoi ottenere gli eventi sito in due modi:

- **API REST di TCM:** utilizza i metodi per i dati della piattaforma.Per utilizzare questa API, devi essere un amministratore cloud.Per maggiori informazioni, consulta [Dati della piattaforma](https://help.tableau.com/current/api/cloud-manager/it-it/docs/platform_data.html) nella documentazione di riferimento dell’API REST di TCM (in inglese).
- **Amazon S3:** configura il log attività in modo che i dati del log vengano inviati al bucket Amazon Simple Storage Service (S3) per l’analisi.Per maggiori informazioni, consulta [Impostare il log attività](https://help.tableau.com/current/online/it-it/activity_log_setup.htm).

Per un elenco completo degli eventi sito, consulta [Informazioni di riferimento sui tipi di eventi sito del log attività](https://help.tableau.com/current/online/it-it/activity_log_schema.htm).

## Frequenza di aggiornamento e conservazione dei dati degli eventi

A seconda dell’edizione in licenza in uso, sono disponibili valori diversi per la frequenza di aggiornamento e la conservazione dei dati del log.

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Tableau (impostazione predefinita)</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Advanced Management, Tableau Enterprise e Tableau+</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Metodo di accesso</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API REST di Tableau Cloud Manager</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>API REST di Tableau Cloud Manager</p><p>Bucket Amazon S3 gestito dal cliente</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Frequenza di aggiornamento</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1 giorno*</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Meno di 15 minuti</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Conservazione dei dati</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">14 giorni</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>365 giorni</p><ul><li><p>La conservazione dei dati relativi ai metodi per i dati della piattaforma dell’API REST di TCM è iniziata il 2 dicembre 2025.Se esegui l’upgrade da un’edizione in licenza di Tableau a una licenza Enterprise o Tableau+, avrai accesso a un massimo di 365 giorni di dati cronologici.</p></li><li><p>La conservazione dei dati per Amazon S3 è determinata dalla configurazione del ciclo di vita S3 del bucket.Per maggiori informazioni, consulta <a href="https://docs.aws.amazon.com/it_it/AmazonS3/latest/userguide/how-to-set-lifecycle-configuration-intro.html" target="_blank">Impostazione di una configurazione del ciclo di vita S3 in un bucket</a> nella Guida di AWS.</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"></tr><tr class="TableStyle-Basic-Border-Body-Body1"></tr></tbody></table>

**\*Nota:** i log vengono raggruppati su base giornaliera e in genere quelli relativi all’attività del giorno precedente arrivano poche ore dopo la mezzanotte.Il tempo di disponibilità dipende dal fuso orario locale del pod del tuo sito.Ad esempio, per un sito ospitato su prod-useast-a i log diventano disponibili in base all’ora della costa orientale.

## Altri articoli in questa sezione
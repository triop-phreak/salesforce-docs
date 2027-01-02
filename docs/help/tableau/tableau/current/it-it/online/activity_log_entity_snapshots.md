---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b417269a69db61260065e648db0230f9fd000783557ad839e21f8a5e0d8a516d
title: Utilizzare snapshot di entità
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/activity_log_entity_snapshots.md
canonical_url: https://help.tableau.com/current/online/it-it/activity_log_entity_snapshots.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5724e4826d12fbd7f87ca2dde30f8c14adef7324ae7de0e967dfb95569a2e9c6
description: Gli snapshot di entità consentono agli amministratori cloud di disporre di una registrazione in formato tabulare del contenuto, degli utenti e delle relazioni che costituiscono il sito
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Utilizzare snapshot di entità

Gli snapshot di entità consentono agli amministratori cloud di disporre di una registrazione in formato tabulare del contenuto, degli utenti e delle relazioni che costituiscono il sito. Mentre i registri eventi standard registrano quanto accaduto in un momento specifico, gli snapshot di entità acquisiscono lo stato completo di tutti gli elementi presenti in quel determinato momento. Gli snapshot di entità sono disponibili solo tramite l’API REST di Tableau Cloud Manager (TCM), non tramite l’integrazione S3 del log attività.

Con gli snapshot di entità, puoi monitorare e ottimizzare la tua distribuzione, automatizzare la gestione dei contenuti e assicurarti che il tuo sito soddisfi i requisiti di sicurezza e conformità.

## Prima di iniziare

- Devi disporre di una licenza Tableau Enterprise o Tableau+.
- Devi disporre del ruolo di amministratore cloud in TCM.
- Devi configurare un token di accesso personale (PAT) o un token di accesso unificato (UAT) per autenticare le sessioni dell’API REST di TCM.

## Confronto tra snapshot di entità e registri eventi

Gli snapshot di entità e i registri eventi sono entrambi preziosi strumenti amministrativi, ma hanno scopi diversi. Per determinare quale tipo di dati si adatta al tuo caso di utilizzo, prendi in considerazione quanto segue:

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Snapshot di entità</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Registro eventi</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Scopo</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Acquisisce lo stato completo del contenuto, degli utenti e delle relazioni del sito in un momento specifico.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Acquisisce azioni e attività tra tenant e siti mentre si verificano.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Frequenza di aggiornamento</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ogni 60 minuti</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tableau (Impostazione predefinita): 1 giorno</p><p>Advanced Management, Tableau Enterprise e Tableau+: meno di 15 minuti</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Conservazione dei dati</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">14 giorni</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tableau (Impostazione predefinita): 14 giorni</p><p>Advanced Management, Tableau Enterprise e Tableau+: fino a 365 giorni</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Formato</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Insiemi di dati tabulari forniti come file Parquet</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Record di eventi semistrutturati forniti come file di testo JSON</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><b>Accesso</b></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">API REST di Tableau Cloud Manager</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">API REST di Tableau Cloud Manager o Amazon S3</td></tr></tbody></table>

## Recuperare snapshot di entità

Per recuperare gli snapshot di entità, utilizza i metodi per i dati della piattaforma `List entity snapshots for site` e `Get entity snapshots for site` nell’API REST di Tableau Cloud Manager. Per maggiori informazioni, consulta [Dati della piattaforma](https://help.tableau.com/current/api/cloud-manager/it-it/docs/platform_data.html) (in inglese).

Il processo di recupero prevede le seguenti fasi:

1. Autenticazione della sessione tramite un token di accesso personale (PAT) o un token di accesso unificato (UAT).
2. Identificazione del LUID (identificatore univoco locale) del sito.
3. Generazione degli URL di download per i file degli snapshot.

## Comprendere lo schema degli snapshot

Ogni download di snapshot contiene un insieme di tabelle, in cui ogni tabella rappresenta un tipo di entità specifico nel sito, ad esempio cartelle di lavoro, utenti o progetti. Per comprendere gli attributi disponibili in ogni tabella, esamina le definizioni dello schema prima di creare integrazioni o dashboard. Per un elenco completo delle tabelle degli snapshot di entità, consulta [Informazioni di riferimento sugli snapshot di entità](https://help.tableau.com/current/online/it-it/activity_log_entity_snapshots_reference.htm).

## Integrare i dati degli snapshot

Dopo aver scaricato i file degli snapshot, completa queste fasi per archiviare e integrare i dati nei flussi di lavoro. Puoi anche automatizzare questo processo utilizzando [Platform Data Loader per Tableau Cloud](https://github.com/tableau/tabcloud_platform_data_loader), uno strumento open source disponibile su GitHub.

1. **Copia in un archivio centralizzato**: carica i file in un repository cloud, come Amazon S3, Azure o Google Cloud Storage. Se preferisci, puoi anche utilizzare l’archiviazione dei file in locale.
2. **Importazione in data warehouse**: importa i dati in data warehouse come Snowflake, Amazon Redshift o Google BigQuery.
3. **Creazione di dashboard di monitoraggio**: combina i dati cronologici degli snapshot con gli eventi del log attività in Tableau o di altri strumenti di analisi per creare dashboard che consentano di controllare la conformità e le prestazioni del sito. Queste dashboard possono anche essere condivise con utenti non amministratori tramite la sicurezza a livello di riga.

Gli snapshot di entità vengono aggiornati ogni 60 minuti e conservati per 14 giorni. Per informazioni sulla frequenza di aggiornamento e la conservazione dei dati degli eventi del log attività, consulta [Frequenza di aggiornamento e conservazione dei dati degli eventi](https://help.tableau.com/current/online/it-it/activity_log_overview.htm#update-frequency-and-data-retention).
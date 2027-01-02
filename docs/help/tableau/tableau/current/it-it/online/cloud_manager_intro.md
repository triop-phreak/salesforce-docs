---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 31dda210fb0ae8c1278330ee7b1cd7933b4ef40cb50d2689759a6bdfee4c9882
title: Utilizzare Tableau Cloud Manager
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/cloud_manager_intro.md
canonical_url: https://help.tableau.com/current/online/it-it/cloud_manager_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3b45afeb49a0f88a81b3c6a64b0e68ec265c3da28ddb0041b59f04f2f2f3e12c
description: Use Tableau Cloud Manager as a centralized management interface for overseeing Tableau Cloud sites.
---
[Passa al contenuto principale](#main-content)

# Utilizzare Tableau Cloud Manager

Tableau Cloud Manager (TCM) fornisce agli amministratori un'interfaccia di gestione centralizzata per supervisionare i siti Tableau Cloud della propria organizzazione. Con TCM, gli amministratori cloud possono creare e modificare siti, gestire gli utenti e monitorare l'utilizzo di licenze su più siti, il tutto da un'unica posizione. Qualsiasi modifica apportata all'interno di TCM viene applicata al livello più alto, o tenant, e quindi condivisa tra tutti i siti associati, garantendo amministrazione e governance semplificate.

Per informazioni sulle funzionalità dell'API REST di Tableau Cloud Manager, consulta [API REST di Tableau Cloud Manager](https://help.tableau.com/current/api/cloud-manager/it-it/index.html).

Gli amministratori cloud sono gli unici utenti con accesso a Tableau Cloud Manager, un ruolo assegnato esplicitamente all'interno di TCM. Sebbene la maggior parte degli amministratori cloud in genere acceda a un singolo tenant TCM, la struttura della tua organizzazione potrebbe consentire l'accesso a più tenant.

Ora che abbiamo discusso le funzionalità di TCM, esploriamo i concetti gestiti all'interno di Tableau Cloud.

## Comprendere l'amministrazione del tenant e del sito in Tableau Cloud

Prima di passare a Tableau Cloud Manager (TCM), è importante apprendere i concetti di tenant e sito per comprendere la struttura amministrativa di Tableau Cloud.

**Tenant:** un tenant in Tableau Cloud è il livello amministrativo di primo livello che include la distribuzione di Tableau Cloud della tua organizzazione. Pensa a un tenant come al contenitore che contiene tutti i tuoi siti, utenti e licenze. Gli amministratori cloud operano a questo livello tramite TCM, garantendo il controllo centralizzato su Tableau Cloud. All'interno di questa struttura, TCM funge da posizione centralizzata per configurare le modifiche per più siti, come l'aggiunta o l'eliminazione di utenti e la gestione delle licenze.

**Sito:** un sito, al contrario, si trova nel tenant e può essere considerato uno spazio di lavoro o un ambiente dedicato per un team, un reparto o un progetto specifico. Ogni sito ha il proprio insieme di contenuti, utenti e autorizzazioni, gestiti dagli amministratori del sito. Sebbene gli amministratori dei siti abbiano il controllo sui singoli siti, inclusa la gestione delle cartelle di lavoro, delle origini dati e dell'accesso degli utenti, operano entro i vincoli impostati a livello di tenant. I siti forniscono un'area mirata per la collaborazione e l'analisi senza esporre le funzioni amministrative del tenant.

![](/tableau/current/it-it/online/it-it/Img/tcm_tenant_sites.png)

In sintesi, il tenant è il livello amministrativo che contiene tutti i siti e un sito è un ambiente contenuto in cui i team possono lavorare in modo indipendente. Questa struttura consente il controllo centralizzato a livello di tenant e una gestione flessibile a livello di sito, permettendo alle organizzazioni di scalare l'utilizzo di Tableau Cloud in modo efficiente e sicuro.

## Altri articoli in questa sezione
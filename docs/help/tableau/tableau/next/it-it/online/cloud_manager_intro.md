---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b2f3eeaaa5f71d62b3357d5aa5b3d46ce554b4c00ff4cee9cf7917d07cf8cbf8
title: Utilizzare Tableau Cloud Manager
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/online/cloud_manager_intro.md
canonical_url: https://help.tableau.com/v0.0/online/it-it/cloud_manager_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 04a2ad97e6f05db0fcc7649e4d89c8ad44050d8111575ec742e055ed6e6f0684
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

![](/tableau/next/it-it/online/it-it/Img/tcm_tenant_sites.png)

In sintesi, il tenant è il livello amministrativo che contiene tutti i siti e un sito è un ambiente contenuto in cui i team possono lavorare in modo indipendente. Questa struttura consente il controllo centralizzato a livello di tenant e una gestione flessibile a livello di sito, permettendo alle organizzazioni di scalare l'utilizzo di Tableau Cloud in modo efficiente e sicuro.

## Altri articoli in questa sezione
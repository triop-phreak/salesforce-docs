---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 614eaac190a9697200ad1b556431d33d8eb6ff8ebb186826b69891aee9f64c16
title: Provisioning degli utenti e sincronizzazione dei gruppi
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/blueprint/bp_active_directory_synchronization.md
canonical_url: https://help.tableau.com/current/blueprint/it-it/bp_active_directory_synchronization.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 72b1d2e64859a05501d64e7717286340961a790b329417c459f8997e35769a3c
description: Blueprint guidance on provisioning users and synchronizing Active Directory groups in Tableau.
---
[Passa al contenuto principale](#main-content)

# Provisioning degli utenti e sincronizzazione dei gruppi

> [!TIP]
> 
> Questo contenuto fa parte di Tableau Blueprint, un framework di valutazione della maturità che ti consente di approfondire e migliorare l’utilizzo dei dati nella tua organizzazione per aumentarne un impatto. Per iniziare il tuo percorso, esegui la [valutazione](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment) (in inglese).

## Tableau Server

Se si utilizza l’autenticazione di Active Directory, è necessario sincronizzare regolarmente tutti i gruppi di Active Directory utilizzando la scheda Generale della pagina delle impostazioni del server. Se si esegue Tableau Server su Linux, la comunicazione con la directory esterna si configura e gestisce mediante un archivio identità LDAP. Per la sincronizzazione degli utenti e dei gruppi, Tableau Server configurato con l’archivio identità LDAP è equivalente ad Active Directory. Le funzionalità di sincronizzazione con Active Directory in Tableau Server funzionano senza difficoltà con soluzioni per la gestione delle directory LDAP ([Windows](https://help.tableau.com/current/server/it-it/groups_globalsync.htm) | [Linux](https://help.tableau.com/current/server-linux/it-it/groups_globalsync.htm)) correttamente configurate.

## Tableau Cloud

Puoi automatizzare l’aggiunta e la rimozione degli utenti per Tableau Cloud o l’aggiunta e la rimozione dei membri dei gruppi utilizzando il provider di identità (IdP). La gestione degli utenti dell’IdP di Tableau Cloud si basa sullo standard aperto System for Cross-domain Identity Management (SCIM), per automatizzare lo scambio di informazioni sull’identità degli utenti. Attualmente sono supportati gli IdP Okta e OneLogin per SCIM. Per maggiori informazioni, consulta [Automatizzare il provisioning degli utenti e la sincronizzazione dei gruppi tramite un provider di identità esterno](https://help.tableau.com/current/online/it-it/scim_config_online.htm).
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6af00cd3e985690606c7b4bad2492222c1b31fdb879e6132b9ab5648f543f394
title: "Avvio rapido: utilizzare la gestione delle licenze basata sull’accesso con Tableau Server"
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/license_lblm_quick_start.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/license_lblm_quick_start.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8c2dc9d00a4c946477317c7633d5b3e377ee41dacccbc496607541c7e57a3865
description: Quick start for using login-based license management with Tableau Server.
---
[Passa al contenuto principale](#main-content)

# Avvio rapido: utilizzare la gestione delle licenze basata sull’accesso con Tableau Server

Puoi utilizzare la seguente procedura per iniziare velocemente a usare la gestione delle licenze basata sull’accesso.

### Fase 1. Installare Tableau Server

Per utilizzare la gestione delle licenze basata sull’accesso per attivare Tableau, devi installare Tableau Server versione 2021.1 o successiva e attivarlo con un codice prodotto abilitato per la gestione delle licenze basata sull’accesso.Gestione delle licenze basata sull’accesso consente agli utenti Creator di Tableau di accedere e attivare Tableau Desktop o Tableau Prep Builder.

**Nota:** se il codice prodotto di Tableau Server non è abilitato per la gestione delle licenze basata sull’accesso nel Portale clienti di Tableau, contatta il rappresentante dell’account Tableau.

I seguenti argomenti forniscono ulteriori informazioni sull’installazione di Tableau Server e l’utilizzo della gestione delle licenze basata sull’accesso per attivare Tableau Desktop e Tableau Prep Builder:

- [Installare e configurare Tableau Server](https://help.tableau.com/current/server-linux/it-it/install_config_top.htm)
- [Introduzione a Tableau Server su Linux](https://help.tableau.com/current/server-linux/it-it/get_started_server.htm)

Per modificare le impostazioni di configurazione della gestione delle licenze basata sull’accesso o per disabilitare la gestione delle licenze basata sull’accesso su Tableau Server, consulta [Modificare le impostazioni della gestione delle licenze basata sull’accesso](https://help.tableau.com/current/server-linux/it-it/license_lblm.htm#Step_2).

### Fase 2. Aggiungere utenti autorizzati a Tableau Server

Dopo aver attivato Tableau Server, puoi [aggiungere utenti autorizzati](https://help.tableau.com/current/server-linux/it-it/users_add.htm).Quando si aggiungono utenti, è necessario selezionare il ruolo del sito per l’utente, ad esempio Creator, Explorer o Amministratore del sito.Agli utenti che attiveranno Tableau Desktop o Tableau Prep Builder deve essere assegnato un ruolo del sito Creator (Creator o Creator amministratore sito).Per maggiori informazioni sui ruoli del sito, consulta [Impostare i ruoli sul sito degli utenti](https://help.tableau.com/current/server-linux/it-it/users_site_roles.htm).

### Fase 3. Attivare Tableau Desktop o Tableau Prep Builder

Un utente Creator deve scaricare e installare Tableau Desktop e/o Tableau Prep Builder sul proprio computer prima che possano essere attivati tramite la gestione delle licenze basata sull’accesso.Per maggiori informazioni, consulta [Installare Tableau Desktop o Tableau Prep Builder dall’interfaccia utente](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_download_and_install.htm).

1. Avvia Tableau Desktop o Tableau Prep Builder.
    
    Se è la prima volta che avvii Tableau Desktop o Tableau Prep Builder, puoi scegliere se iniziare una versione di prova gratuita di 14 giorni per Tableau Prep Builder, di scaricare Tableau Desktop Free Edition o di attivare Tableau.
2. Fai clic su Attiva Tableau.
3. Nella schermata Attiva Tableau fai clic su Attiva accedendo a un server per accedere e attivare Tableau utilizzando la gestione delle licenze basata sull’accesso.
4. Quando richiesto, specifica l’URL per Tableau Server per accedere tramite le tue credenziali.
5. Dopo essere stato autenticato da Tableau Server, Tableau Desktop e/o Tableau Prep Builder sono attivati e pronti all’uso.
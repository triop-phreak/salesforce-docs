---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3924c1c09de0778f9a957cce933155607557ad8cd5f353977a2c3b313fc1e26f
title: Convalidare l’installazione
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/validate_install_linux.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/validate_install_linux.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5b13ba99b7dd6710a7a95b2365cb65e3c19029bc2d85c94512debf777de7c382
description: Validate a Tableau Server installation on Linux using the PostgreSQL driver.
---
[Passa al contenuto principale](#main-content)

# Convalidare l’installazione

Per convalidare che Tableau Server sia correttamente installato e in esecuzione e per rivedere le viste amministrative integrate, è necessario installare il driver PostgreSQL.

## Prerequisiti

Prima di eseguire la procedura riportata in questo argomento, completa i seguenti prerequisiti come descritto in [Installare e configurare Tableau Server](https://help.tableau.com/current/server-linux/it-it/install_config_top.htm):

- [Installare e inizializzare TSM](https://help.tableau.com/current/server-linux/it-it/setup.htm)
- [Attivare e registrare Tableau Server](https://help.tableau.com/current/server-linux/it-it/activate.htm)
- [Configurare le impostazioni iniziali dei nodi](https://help.tableau.com/current/server-linux/it-it/config_general.htm)
- [Aggiungere un account Amministratore](https://help.tableau.com/current/server-linux/it-it/startup.htm)

## Installare driver PostgresSQL e convalidare l’installazione

Per convalidare l’installazione:

1. Scarica i driver di PostgreSQL dalla [pagina di download dei driver](https://www.tableau.com/it-it/support/drivers).
2. Copia il file .jar in questa cartella (potrebbe essere necessario crearla manualmente): `/opt/tableau/tableau_driver/jdbc`.
3. Riavvia TSM:
    
    `tsm restart`
4. Per convalidare l’installazione dei driver, passa a [Viste amministrative](https://help.tableau.com/current/server-linux/it-it/adminview.htm) in Tableau Server.
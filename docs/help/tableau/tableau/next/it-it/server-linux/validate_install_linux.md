---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 694c07f75008cf0f12554d9f4fe6623526d553014cc4b047c0918cf0dd9391d8
title: Convalidare l’installazione
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server-linux/validate_install_linux.md
canonical_url: https://help.tableau.com/v0.0/server-linux/it-it/validate_install_linux.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 05597abe267bd0deede4d0c1f0feb257dcb718be50607670b4efb996416802ca
description: Validate a Tableau Server installation on Linux using the PostgreSQL driver.
---
[Passa al contenuto principale](#main-content)

# Convalidare l’installazione

Per convalidare che Tableau Server sia correttamente installato e in esecuzione e per rivedere le viste amministrative integrate, è necessario installare il driver PostgreSQL.

## Prerequisiti

Prima di eseguire la procedura riportata in questo argomento, completa i seguenti prerequisiti come descritto in [Installare e configurare Tableau Server](https://help.tableau.com/v0.0/server-linux/it-it/install_config_top.htm):

- [Installare e inizializzare TSM](https://help.tableau.com/v0.0/server-linux/it-it/setup.htm)
- [Attivare e registrare Tableau Server](https://help.tableau.com/v0.0/server-linux/it-it/activate.htm)
- [Configurare le impostazioni iniziali dei nodi](https://help.tableau.com/v0.0/server-linux/it-it/config_general.htm)
- [Aggiungere un account Amministratore](https://help.tableau.com/v0.0/server-linux/it-it/startup.htm)

## Installare driver PostgresSQL e convalidare l’installazione

Per convalidare l’installazione:

1. Scarica i driver di PostgreSQL dalla [pagina di download dei driver](https://www.tableau.com/it-it/support/drivers).
2. Copia il file .jar in questa cartella (potrebbe essere necessario crearla manualmente): `/opt/tableau/tableau_driver/jdbc`.
3. Riavvia TSM:
    
    `tsm restart`
4. Per convalidare l’installazione dei driver, passa a [Viste amministrative](https://help.tableau.com/v0.0/server-linux/it-it/adminview.htm) in Tableau Server.
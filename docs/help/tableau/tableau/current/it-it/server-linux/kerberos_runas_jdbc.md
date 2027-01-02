---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e2ce6f7dd0c882731a291f59bac72d749bb43e7ad0d196f5b0d554e8ef3fad87
title: Abilitare l’esecuzione Esegui come di Kerberos per i connettori JDBC
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/kerberos_runas_jdbc.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/kerberos_runas_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3b36c5e5d1435bc8946b84f47ee8066e16b6bab34886b664f38788ca7d9a3148
description: Enable Kerberos Run As authentication for JDBC connectors in Tableau Server.
---
[Passa al contenuto principale](#main-content)

# Abilitare l’esecuzione Esegui come di Kerberos per i connettori JDBC

A partire dalla versione 2020.2, Tableau Server supporta l’autenticazione Kerberos per i connettori JDBC.

Puoi configurare Tableau Server per l’utilizzo di un account di servizio Kerberos per accedere a un database. In questo scenario, Tableau Server si connette ai database con un account servizio, anche denominato "account servizio Esegui come". Questo scenario viene definito "autenticazione Esegui come".

Per utilizzare l’autenticazione Esegui come su Tableau Server, è prima necessario creare una cartella di lavoro o un’origine dati in Tableau Desktop che utilizzi l’autenticazione integrata. Al momento della pubblicazione su Tableau Server, verrà visualizzata l’opzione per l’utilizzo dell’autenticazione Esegui come. Durante la creazione una risorsa dati con Web authoring, l’operazione predefinita è l’autenticazione Esegui come se si seleziona l’autenticazione integrata.

## Origini dati supportate

Tableau supporta la delega Kerberos JDBC con le seguenti origini dati:

- Oracle
- PostgreSQL

Sia i connettori nativi che quelli basati su JDBC utilizzano la stessa configurazione in Tableau Server su Linux. Per configurare l’autenticazione Esegui come, consulta [Abilitare l’accesso all’account di servizio Kerberos](https://help.tableau.com/current/server-linux/it-it/kerberos_runas_linux.htm).
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 081ec64ed54218f633cc8579b3b4e505fa6491c0d63fcca5052313a902418e9f
title: Abilitare la delega Kerberos per i connettori JDBC
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/kerberos_delegation_jdbc.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/kerberos_delegation_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 86effda9d3d6105a2ab7ea86f312e30a85a273bd1a557161c829142dc410f8a3
description: Enable Kerberos delegation for JDBC connectors in Tableau Server.
---
[Passa al contenuto principale](#main-content)

# Abilitare la delega Kerberos per i connettori JDBC

A partire dalla versione 2020.2, Tableau Server supporta la delega Kerberos per i connettori JDBC.

La delega Kerberos consente a Tableau Server di utilizzare le credenziali Kerberos del visualizzatore di una cartella di lavoro o vista per eseguire una query per conto del visualizzatore. Ciò è utile nelle situazioni seguenti:

- Devi sapere chi accede ai dati (il nome del visualizzatore comparirà nei registri di accesso per l’origine dati).
- L’origine dati ha una sicurezza a livello di riga, in cui utenti diversi hanno accesso a righe diverse.

## Origini dati supportate

Tableau supporta l’autenticazione RunAs di Kerberos JDBC con le seguenti origini dati:

- Oracle
- PostgreSQL

Sia i connettori nativi che quelli basati su JDBC utilizzano la stessa configurazione in Tableau Server su Linux. Consulta [Attivare la delegazione Kerberos](https://help.tableau.com/current/server-linux/it-it/kerberos_delegation.htm).
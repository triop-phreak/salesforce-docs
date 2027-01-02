---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bf7773b3a31bbb8fd81263aff22b182026e576664e10b6cb7d605a0a96cf20ba
title: Kerberos-delegatie voor JDBC-connectors inschakelen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/kerberos_delegation_jdbc.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/kerberos_delegation_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d06b6d36e5208197787b06f5a01458d49be979d78310140782310125aea9f5a9
description: Enable Kerberos delegation for JDBC connectors in Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Kerberos-delegatie voor JDBC-connectors inschakelen

Vanaf versie 2020.2 ondersteunt Tableau Server Kerberos-delegatie voor JDBC-connectors.

Met Kerberos-delegatie kan Tableau Server de Kerberos-referenties van de kijker van een werkmap of weergave gebruiken om een query uit te voeren namens de kijker. Dit is handig in de volgende situaties:

- U moet weten wie toegang heeft tot de data (de naam van de kijker wordt weergegeven in de toegangslogboeken voor de databron).
- Uw databron is beveiligd op rijniveau, waarbij verschillende gebruikers toegang hebben tot verschillende rijen.

## Ondersteunde databronnen

Tableau ondersteunt JDBC Kerberos Uitvoeren als-verificatie met de volgende databronnen:

- Oracle
- PostgreSQL

Zowel native als JDBC-gebaseerde connectors gebruiken dezelfde configuratie op Tableau Server op Linux. Zie [Kerberos-delegatie inschakelen](https://help.tableau.com/current/server-linux/nl-nl/kerberos_delegation.htm).
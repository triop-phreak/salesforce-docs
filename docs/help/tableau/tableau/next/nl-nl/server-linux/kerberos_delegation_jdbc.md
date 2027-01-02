---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e06f4d3697911d84d1aaa1b117ea11b0679872b9436026febbe32a47445a38d0
title: Kerberos-delegatie voor JDBC-connectors inschakelen
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/kerberos_delegation_jdbc.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/kerberos_delegation_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1569ee3240e6b3fba22b6b57f51cc42908624b8257b1035b4f846b940168ba1c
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

Zowel native als JDBC-gebaseerde connectors gebruiken dezelfde configuratie op Tableau Server op Linux. Zie [Kerberos-delegatie inschakelen](https://help.tableau.com/v0.0/server-linux/nl-nl/kerberos_delegation.htm).
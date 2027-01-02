---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cae226a61fb7f69020837d76be42d27bcdcbc82a450e77df790d5cb5d05e883c
title: De verificatie 'Uitvoeren als' inschakelen voor Kerberos voor JDBC-connectors
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/kerberos_runas_jdbc.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/kerberos_runas_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2a2cafd40509a37d77d83dc9fb35ecfc275d789d6ab47830b54ed21df70abbaa
description: Enable Kerberos Run As authentication for JDBC connectors in Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# De verificatie 'Uitvoeren als' inschakelen voor Kerberos voor JDBC-connectors

Vanaf versie 2020.2 ondersteunt Tableau Server Kerberos-verificatie voor JDBC-connectors.

U kunt Tableau Server configureren om een Kerberos-serviceaccount te gebruiken voor toegang tot een database. In dit scenario maakt Tableau Server verbinding met databases via een serviceaccount, ook wel een Uitvoeren als service-account genoemd. Dit scenario wordt Uitvoeren als-verificatie genoemd

Om Uitvoeren als-verificatie op Tableau Server te gebruiken, moet u eerst een werkmap of databron in Tableau Desktop maken die gebruikmaakt van geïntegreerde verificatie. Wanneer u publiceert naar Tableau Server, krijgt u de mogelijkheid om Uitvoeren als-verificatie te gebruiken. Wanneer u een databron maakt met webauthoring, is Uitvoeren als-verificatie de standaardbewerking als u geïntegreerde verificatie selecteert.

## Ondersteunde databronnen

Tableau ondersteunt JDBC Kerberos-delegatie met de volgende databronnen:

- Oracle
- PostgreSQL

Zowel native als JDBC-gebaseerde connectors gebruiken dezelfde configuratie op Tableau Server op Linux. Zie [Toegang tot het Kerberos-serviceaccount inschakelen](https://help.tableau.com/current/server-linux/nl-nl/kerberos_runas_linux.htm) om Uitvoeren als-verificatie te configureren.
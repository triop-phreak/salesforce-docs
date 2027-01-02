---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8a2e35b2cb511a3566288bba1320889b1184b3166d2490bad528c9dd015ed486
title: Aktivera Kerberos-delegering för JDBC-kopplingar
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/kerberos_delegation_jdbc.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/kerberos_delegation_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2cbf3a36b2a8fe2e11fd77ccf5d9b928820753f6afb8c4b33671cb026a1c2253
description: Enable Kerberos delegation for JDBC connectors in Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Aktivera Kerberos-delegering för JDBC-kopplingar

Från och med version 2020.2 stöder Tableau Server Kerberos-delegering för JDBC-kopplingar.

Med Kerberos-delegering kan Tableau Server använda användarens Kerberos-autentiseringsuppgifter för en arbetsbok eller vy för att köra en fråga å användarens vägnar. Detta är användbart i följande situationer:

- Du måste veta vem som har åtkomst till data (användarens namn visas i datakällans åtkomstloggar).
- Datakällan har säkerhet på radnivå, vilket innebär att olika användare har åtkomst till olika rader.

## Datakällor som stöds

Tableau stöder JDBC Kerberos RunAs-autentisering med följande datakällor:

- Oracle
- PostgreSQL

Både interna och JDBC-baserade kopplingar använder samma konfiguration för Tableau Server på Linux. Se [Aktivera Kerberos-delegering](https://help.tableau.com/current/server-linux/sv-se/kerberos_delegation.htm).
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cabc9ee0b4076dc9d7077e71a912f6ef46dd32db733fba7820ead10438996b20
title: Aktivera Kerberos-delegering för JDBC-kopplingar
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/kerberos_delegation_jdbc.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/kerberos_delegation_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1a1a3b1f3026c797b8ebd8875247e7b20ea91e1631e59c465544471f57741bab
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

Både interna och JDBC-baserade kopplingar använder samma konfiguration för Tableau Server på Linux. Se [Aktivera Kerberos-delegering](https://help.tableau.com/v0.0/server-linux/sv-se/kerberos_delegation.htm).
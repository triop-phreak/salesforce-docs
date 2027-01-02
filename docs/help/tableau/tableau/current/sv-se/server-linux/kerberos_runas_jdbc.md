---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ecc27f7f614feb580ae4f48d8a1a3ae126d1efb600ed988c68faa82de9dc2c34
title: Aktivera Kerberos Kör som-autentisering för JDBC-kopplingar
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/kerberos_runas_jdbc.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/kerberos_runas_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a1640096e0ca1258942a39f2c11dd601b716803fdc9706c8871dd8d7a056c65b
description: Enable Kerberos Run As authentication for JDBC connectors in Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Aktivera Kerberos Kör som-autentisering för JDBC-kopplingar

Från och med version 2020.2 stöder Tableau Server Kerberos-autentisering för JDBC-kopplingar.

Du kan konfigurera Tableau Server till att använda ett Kerberos-tjänstkonto för att få åtkomst till en databas. I det här scenariot ansluter sig Tableau Server till databaser med ett tjänstkonto, även kallat ”Kör som tjänst-konto”. Det här scenariot kallas ”Kör som-autentisering”

Om du vill använda Kör som-autentisering på Tableau Server måste du först skapa en arbetsbok eller datakälla i Tableau Desktop som använder integrerad autentisering. När du publicerar på Tableau Server får du möjlighet att använda Kör som-autentisering. När du skapar en datakälla med webbredigering är Kör som-autentisering standardåtgärden om du väljer integrerad autentisering.

## Datakällor som stöds

Tableau stöder JDBC Kerberos-delegering med följande datakällor:

- Oracle
- PostgreSQL

Både interna och JDBC-baserade kopplingar använder samma konfiguration för Tableau Server på Linux. Information om hur du konfigurerar Kör som-autentisering finns i [Aktivera tillgång till Kerberos-tjänstkontot](https://help.tableau.com/current/server-linux/sv-se/kerberos_runas_linux.htm).
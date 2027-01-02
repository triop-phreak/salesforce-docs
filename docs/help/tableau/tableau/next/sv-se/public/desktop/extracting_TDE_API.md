---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b613d812f590740d02e5f3d679bf2e8c1df78514aeb9d31c870cf18aef88afd3
title: Tableau Extrakt-API
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/public/desktop/extracting_TDE_API.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/sv-se/extracting_TDE_API.htm
source_site: help.tableau.com
content_type: documentation
content_hash: db2e21d19096ec3706ad4b256b3c829202fb569f5476a289f486df6b615eaf00
description: Use the Tableau Hyper API to create and modify .hyper extract files programmatically.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Tableau Hyper-API

Du kan använda Tableau Hyper-API för att skapa `.hyper`\-extraktfiler (stöds i Tableau 10.5 och senare). Hyper API låter dig skapa applikationer som kan infoga, läsa, uppdatera och radera data från dessa filer.

- Se [Dokumentation om Hyper-API](https://help.tableau.com/current/api/hyper_api/sv-se/) för mer information om Tableau Hyper-API.
- Se [Extraktuppgradering till .hyper-format](https://help.tableau.com/v0.0/public/desktop/sv-se/extracting_upgrade.htm) för mer information om `.hyper`\-extraktformatet.

Om du använder Tableau 10.5 och senare kan du fortfarande använda [Uppgradera från extrakt-API 2.0 till Hyper-API](https://help.tableau.com/current/api/hyper_api/sv-se/docs/hyper_api_upgrade.html) för att skapa `.hyper`\-filer. Hyper-API:et erbjuder dock fler alternativ för att arbeta med extraktfilerna samt förbättrad prestanda.

Hyper-API:et körs på Windows, Linux och macOS och har stöd för flera programmeringsspråk, inklusive C++, Java och Python och .NET (C#).
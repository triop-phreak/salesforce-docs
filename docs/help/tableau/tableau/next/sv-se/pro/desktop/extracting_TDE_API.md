---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6a7740061d2f946f9ec4145895ae0db5dc08cd42d12ebc5e76aa69616e5371e5
title: Tableau Extrakt-API
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/pro/desktop/extracting_TDE_API.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/sv-se/extracting_TDE_API.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 883d9aaa6db90e64747123e485fb1ef58e6f96b1ac2e8f27044d7f81b1024244
description: Use the Tableau Hyper API to create and modify .hyper extract files programmatically.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Tableau Hyper-API

Du kan använda Tableau Hyper-API för att skapa `.hyper`\-extraktfiler (stöds i Tableau 10.5 och senare). Hyper API låter dig skapa applikationer som kan infoga, läsa, uppdatera och radera data från dessa filer.

- Se [Dokumentation om Hyper-API](https://help.tableau.com/current/api/hyper_api/sv-se/) för mer information om Tableau Hyper-API.
- Se [Extraktuppgradering till .hyper-format](https://help.tableau.com/v0.0/pro/desktop/sv-se/extracting_upgrade.htm) för mer information om `.hyper`\-extraktformatet.

Om du använder Tableau 10.5 och senare kan du fortfarande använda [Uppgradera från extrakt-API 2.0 till Hyper-API](https://help.tableau.com/current/api/hyper_api/sv-se/docs/hyper_api_upgrade.html) för att skapa `.hyper`\-filer. Hyper-API:et erbjuder dock fler alternativ för att arbeta med extraktfilerna samt förbättrad prestanda.

Hyper-API:et körs på Windows, Linux och macOS och har stöd för flera programmeringsspråk, inklusive C++, Java och Python och .NET (C#).
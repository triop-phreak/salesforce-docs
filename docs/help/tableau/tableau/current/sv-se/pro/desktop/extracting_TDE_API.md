---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 37a31a83ab54e7abec3ffee7aa4689c571f4ddd5c2ef987661a8bbff71e1623f
title: Tableau Extrakt-API
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/extracting_TDE_API.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/extracting_TDE_API.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8349a2a545fb1cfa2b8a287c863ee1b9bee0a7ea0f2fcf9fe501248215b7520c
description: Use the Tableau Hyper API to create and modify .hyper extract files programmatically.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Tableau Hyper-API

Du kan använda Tableau Hyper-API för att skapa `.hyper`\-extraktfiler (stöds i Tableau 10.5 och senare). Hyper API låter dig skapa applikationer som kan infoga, läsa, uppdatera och radera data från dessa filer.

- Se [Dokumentation om Hyper-API](https://help.tableau.com/current/api/hyper_api/sv-se/) för mer information om Tableau Hyper-API.
- Se [Extraktuppgradering till .hyper-format](https://help.tableau.com/current/pro/desktop/sv-se/extracting_upgrade.htm) för mer information om `.hyper`\-extraktformatet.

Om du använder Tableau 10.5 och senare kan du fortfarande använda [Uppgradera från extrakt-API 2.0 till Hyper-API](https://help.tableau.com/current/api/hyper_api/sv-se/docs/hyper_api_upgrade.html) för att skapa `.hyper`\-filer. Hyper-API:et erbjuder dock fler alternativ för att arbeta med extraktfilerna samt förbättrad prestanda.

Hyper-API:et körs på Windows, Linux och macOS och har stöd för flera programmeringsspråk, inklusive C++, Java och Python och .NET (C#).
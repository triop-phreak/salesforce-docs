---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 931c2c46fc7dc5f49a16064bfe04338ae04b3be791a8fafa5052c2ac438ea118
title: Hämta status för Eventing
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/dm_tools_eventing.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/dm_tools_eventing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5ea1f1912924a8189194105bcddab92d8e4632e318d13b7258545a4d75c6275e
description: Use the Eventing API to gauge Tableau Catalog (Metadata API) indexing performance.
---
[Hoppa till huvudinnehåll](#main-content)

# Hämta status för Eventing

Efter att du aktiverat Tableau Catalog (eller Tableau Metadata-API) i din Tableau Server-miljö så kan du använda Eventing-API för att mäta indexeringsprestanda.

Stegen som beskrivs nedan måste utföras av en serveradministratör.

## Steg 1: Autentisera med hjälp av REST-API:et

För att komma åt Eventing-API måste du först autentisera dig mot Tableau Server och få en token. Du kan göra det med hjälp av Tableaus REST API. Mer information finns i [Logga in och logga ut (autentisering)](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_concepts_auth.htm) i hjälpen om REST API:et.

Du kan också logga in i Tableau Server med dina inloggningsuppgifter som administratör.

## Steg 2: Skicka en GET-begäran

Skicka följande GET-begäran eller klistra in URL:en i webbläsaren.

http://my\_tableau\_server/api/metadata/v1/control/eventing/status

### Statusvärden från svaret

Följande värden returneras av Eventing-API.

- `contentType` är den innehållstyp som senaste indexerades.
- `queueSize` är antalet objekt i indexeringskön. Ju större köstorlek desto längre kan det ta innan objekt visas i Catalog- eller Metadata-API. Om köstorleken ökar med tiden så kan du behöva justera kapaciteten för backgrounder så den stödjer icke-interaktiva behållare och inxeringsprocessen. Du hittar mer information i [Minne för icke-interaktiva mikrotjänstbehållare](https://help.tableau.com/v0.0/server/sv-se/dm_catalog_enable.htm#Memory).
- `checkpointCreatedTime` är den senaste registrerade tiden i UTC när ett objekt indexerades. Eventing-API kontrollerar efter det senast indexerade objektet var femte minut.

### Exempelsvar

Begäran returnerar JSON-text. Om du vill visa JSON-koden i ett mer lättläst format kan du använda ett JSON-visningsverktyg eller ett webbläsartillägg.

{        

   "contentType": "PublishedDatasource",

   "queueSize": 312,

   "checkpointCreatedTime": "2020-07-29T23:50:25.763Z"

}
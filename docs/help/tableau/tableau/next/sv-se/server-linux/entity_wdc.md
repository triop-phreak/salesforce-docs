---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9d4bc9ec2d96d0009ed2ddf5d08aac412a447aa988b43902b2fd6b4de4dee537
title: web-data-connector-settings Entity
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/entity_wdc.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/entity_wdc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 65cd204055338b21d9c05dbd0cadb79d48f7ae55ea6eed4ad9983a5f294d04c4
description: Reference for the web-data-connector-settings entity to manage WDC settings via JSON.
---
[Hoppa till huvudinnehåll](#main-content)

# web-data-connector-settings Entity

Den här entiteten används för att hantera inställningar för webbdatakoppling (WDC). Mer information om att använda WDC i Tableau Server finns i [Webbdatakopplingar i Tableau Server](https://help.tableau.com/v0.0/server-linux/sv-se/datasource_wdc.htm) och [tsm data-access](https://help.tableau.com/v0.0/server-linux/sv-se/cli_data-access.htm).

Använd konfigurationsfilsmallen nedan för att skapa en .json-fil. När du har fyllt i alternativen med lämpliga värden skickar du JSON-filen och tillämpar inställningarna genom att köra följande kommandon:

`tsm settings import -f /path/to/file.json`

`tsm pending-changes apply`

Om de väntande ändringarna kräver att servern startas om visar kommandot `pending-changes apply` en kommandotolk så att du vet att en omstart kommer att ske. Kommandotolken visas även om servern stoppas, men i så fall sker ingen omstart. Du kan utelämna tolken med alternativet `--ignore-prompt`, men det påverkar inte omstartsbeteendet. Om ändringarna inte kräver omstart används de utan någon kommandotolk. Du hittar mer information i [tsm pending-changes apply](https://help.tableau.com/v0.0/server-linux/sv-se/cli_pending-changes.htm#pending-changes-apply).

### Inställningar för webbdatakoppling

Inställningarna för webbdatakoppling (WDC) i mallen nedan anger om WDC är aktiverat, om uppdatering av WDC är aktiverat samt visar de primära och sekundära säkerhetslistorna. Säkerhetslistorna anger vilka WDC-URL:er som är godkända för användning vid installation av Tableau Server och de domäner eller URL:er som en koppling kan skicka begäranden till och ta emot begäranden från.

### Konfigurationsmall

Använd den här mallen för att konfigurera WDC-inställningarna.

**Viktigt:** Alla enhetsalternativ är skiftlägeskänsliga.

Mer information om konfigurationsfiler, entiteter och nycklar finns i [Exempel på konfigurationsfil](https://help.tableau.com/v0.0/server-linux/sv-se/config_file_example.htm).

{
  "configEntities": {
    "web-data-connector-settings": {
      "\_type": "webDataConnectorSettingsType",
      "refreshEnabled": true,
      "whitelist": {
        "https://www.example.com:443/wdc/": {
          "secondaryWhitelist": \[
          "https://www.example.com/.\*",
          "https://www.coolapi.com/.\*"
          \]
        }
      },
      "enabled": true
    }
  }
}

{
  "configEntities": {
    "web-data-connector-settings": {
      "\_type": "webDataConnectorSettingsType",
      "refreshEnabled": true,
      "whitelist": {
        "https://www.example.com:443/wdc/": {
          "secondaryWhitelist": \[
          "https://www.example.com/.\*"
          \]
        },
        "https://www.mysite.com:443/coolwdc/": {
          "secondaryWhitelist": \[
          "https://www.mysite.com/.\*",
          "https://www.coolapi.com/.\*"
          \]
        }
      },
      "enabled": true
    }
  }
}

### Referens för konfigurationsfiler

Den här tabellen innehåller alla alternativ som kan inkluderas med entitetsuppsättningen `web-data-connector-settings`.

\_type

Obligatoriskt.

Värde: `webDataConnectorSettingsType`

Ändra inte.

refreshEnabled

Ange som `false` för att avaktivera uppdatering av WDC:er. Standardvärdet är `true`.

whitelist

Obligatoriskt.

Kan innehålla en eller flera matchande uppsättningar säkra listor och sekundära säkra listor (en uppsättning per WDC). Den första URL:en är den säkra listan, där du anger WDC-URL och port enligt följande format:

`<scheme>://<host>:<port>/<path>`

För många WDC:er är `<port>`\-värdet 443, vilket är standardporten för HTTPS, men du hittar värdet för din koppling i informationen om datakällan på Tableau Server eller Tableau Cloud.

secondaryWhitelist

Obligatoriskt.

Anger de domäner eller URL:er som en koppling kan skicka begäranden till och ta emot begäranden från, till exempel externa JavaScript-bibliotek, REST-API:er eller lokala filer. Om du vill lägga till en hel domän i den här sekundära säkerhetslistan kan du använda ett jokertecken `.*` i slutet av URL:en, vilket visas i följande exempel:

`https://www.example.com/.*`  

enabled

Ange som `false` för att inaktivera WDC:er. Standardvärdet är `true`.
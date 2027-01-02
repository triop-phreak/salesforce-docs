---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7bf14a18f22fbf0a45fa7561506051cca634f93b0a5c4a78e6f00d10e1ac5392
title: shareProductUsageDataSettings Entity
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/entity_usage.md
canonical_url: https://help.tableau.com/current/server/sv-se/entity_usage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2f246aaf980634497aacdeda55c4ec6e566fbd540c0cb42e7f9b2675576f0f8f
description: Reference for the shareProductUsageDataSettings entity to control product usage data sharing.
---
[Hoppa till huvudinnehåll](#main-content)

# shareProductUsageDataSettings Entity

Innan du konfigurerar den här entiteten läser du [Produktanvändningsdata](https://help.tableau.com/current/server/sv-se/config_general.htm#product_data) för att få en bättre förståelse för beteende- och användningsdata som samlas in av Tableau. (Konfidentiella databasvärden ingår aldrig.)

Skapa en JSON-fil med hjälp av mallen för konfigurationsfiler nedan. När du har fyllt i alternativen med lämpliga värden skickar du JSON-filen och tillämpar inställningarna genom att köra följande kommandon:

`tsm settings import -f /path/to/file.json`

`tsm pending-changes apply`

Om de väntande ändringarna kräver att servern startas om visar kommandot `pending-changes apply` en kommandotolk så att du vet att en omstart kommer att ske. Kommandotolken visas även om servern stoppas, men i så fall sker ingen omstart. Du kan utelämna tolken med alternativet `--ignore-prompt`, men det påverkar inte omstartsbeteendet. Om ändringarna inte kräver omstart används de utan någon kommandotolk. Du hittar mer information i [tsm pending-changes apply](https://help.tableau.com/current/server/sv-se/cli_pending-changes.htm#pending-changes-apply).

## Konfigurationsmall

Använd den här mallen för att konfigurera inställningarna för produktanvändningsinformation.

**Viktigt:** Alla enhetsalternativ är skiftlägeskänsliga.

Mer information om konfigurationsfiler, entiteter och nycklar finns i [Exempel på konfigurationsfil](https://help.tableau.com/current/server/sv-se/config_file_example.htm).

{
  "configEntities": {
	"shareProductUsageDataSettings": {
		"\_type": "shareProductUsageDataSettingsType",
		"enabled": "true"
        }
     }			
 }

## Referens för konfigurationsfiler

Följande lista innehåller alla alternativ som kan inkluderas med entitetsuppsättningen `"shareProductUsageDataSettings"`:

\_type

Obligatoriskt värde: `shareProductUsageDataSettingsType`

enabled

Alternativ: `true` eller `false`

Standardvärdet, `true`, delar produktanvändningsinformation från servern med Tableau.
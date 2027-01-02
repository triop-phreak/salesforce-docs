---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3fda6555f923c9ea58cb9c5001b1da96fa8fe68528f053649338a7e8993f21dd
title: kerberosSettings Entity
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/entity_kerberos.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/entity_kerberos.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3c2368b0b6e49bf674ecf62f1ea508d9c639c42d0a68c75118d173017022a5d2
description: Reference for the kerberosSettings entity to configure Kerberos authentication via JSON.
---
[Hoppa till huvudinnehåll](#main-content)

# kerberosSettings Entity

Innan du konfigurerar Kerberos-autentisering läser du igenom [Kerberos-krav](https://help.tableau.com/current/server-linux/sv-se/kerberos_requ.htm).

Skapa en JSON-fil med hjälp av mallen för konfigurationsfiler nedan. När du har fyllt i alternativen med lämpliga värden skickar du JSON-filen och tillämpar inställningarna genom att köra följande kommandon:

`tsm settings import -f /path/to/file.json`

`tsm pending-changes apply`

Om de väntande ändringarna kräver att servern startas om visar kommandot `pending-changes apply` en kommandotolk så att du vet att en omstart kommer att ske. Kommandotolken visas även om servern stoppas, men i så fall sker ingen omstart. Du kan utelämna tolken med alternativet `--ignore-prompt`, men det påverkar inte omstartsbeteendet. Om ändringarna inte kräver omstart används de utan någon kommandotolk. Du hittar mer information i [tsm pending-changes apply](https://help.tableau.com/current/server-linux/sv-se/cli_pending-changes.htm#pending-changes-apply).

## Konfigurationsmall

Använd den här mallen för att konfigurera inställningar för Kerberos.

**Viktigt:** Alla enhetsalternativ är skiftlägeskänsliga.

Mer information om konfigurationsfiler, entiteter och nycklar finns i [Exempel på konfigurationsfil](https://help.tableau.com/current/server-linux/sv-se/config_file_example.htm).

När du är klar med den inledande konfigurationen av Kerberos-autentisering använder du underkategorin [tsm authentication kerberos <kommandon>](https://help.tableau.com/current/server-linux/sv-se/cli_authentication_tsm.htm#TSMKerb) för att ange ytterligare värden.

{
  "configEntities": {
	"kerberosSettings": {
		"\_type": "kerberosSettingsType",
		"enabled": "true",
		"keytabFile": "/path/to/keytab\_file"
        }
     }			
 }

## Referens för konfigurationsfiler

Följande lista innehåller alla alternativ som kan inkluderas med entitetsuppsättningen `"kerberosSettings"`.

Alternativ

Värde

enabled

Alternativ: `true` eller `false`.

Aktiverar Kerberos-autentisering.

keytabFile

Obligatoriskt.

Sökväg till giltig Kerberos keytab-fil.

dBClasses

Kommaavgränsad lista över databasklasser för globala inloggningsuppgifter. Kan krävas för anslutning till Cloudera-datakällor.
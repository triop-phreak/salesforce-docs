---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 93dc5b007c4a1ce382402707c969e0f9127508337d40d0af132c221ee484d18c
title: sapHanaSettings-entiteten
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/entity_sapHanaSettings.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/entity_sapHanaSettings.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 17324400fd79da76a784db2bdd82d48c1d0397e38e3911482af4c09731aa17a5
description: Reference for the sapHanaSettings entity to configure SAP HANA SAML delegation.
---
[Hoppa till huvudinnehåll](#main-content)

# sapHanaSettings-entiteten

Använd entiteten sapHanaSettings för att konfigurera SAML-delegering för SAP HANA.

Granska [Konfigurera enkel inloggning med SAP HANA](https://help.tableau.com/current/server-linux/sv-se/config_sap_hana_sso.htm) innan du fortsätter.

Skapa en JSON-fil med hjälp av mallen för konfigurationsfiler nedan. När du har fyllt i alternativen med lämpliga värden skickar du JSON-filen och tillämpar inställningarna genom att köra följande kommandon:

`tsm settings import -f path-to-file.json`

`tsm pending-changes apply`

Om de väntande ändringarna kräver att servern startas om visar kommandot `pending-changes apply` en kommandotolk så att du vet att en omstart kommer att ske. Kommandotolken visas även om servern stoppas, men i så fall sker ingen omstart. Du kan utelämna tolken med alternativet `--ignore-prompt`, men det påverkar inte omstartsbeteendet. Om ändringarna inte kräver omstart används de utan någon kommandotolk. Du hittar mer information i [tsm pending-changes apply](https://help.tableau.com/current/server-linux/sv-se/cli_pending-changes.htm#pending-changes-apply).

### SAP HANA SAML-inställningar

Inställningarna i mallen nedan anger inställningarna för Tableau Server i ett SAML-delegeringsscenario med SAP HANA.

### Konfigurationsmall

Använd den här mallen för att konfigurera inställningar för betrodd autentisering.

Alla som hänvisas till i configEntities måste finnas på den lokala datorn. Använd inte UNC-sökvägar.

**Viktigt:** Alla enhetsalternativ är skiftlägeskänsliga.

Mer information om konfigurationsfiler, entiteter och nycklar finns i [Exempel på konfigurationsfil](https://help.tableau.com/current/server-linux/sv-se/config_file_example.htm).

{
  "configEntities": {
	"sapHanaSettings": {
	"\_type": "sapHanaSettingsType",
	"enabled": "true",
	"usernameFormat": "username",
	"usernameCase": "preserve",
	"certFile": "path-to-cert\_file",
	"keyFile": "path-to-key\_file"
	 }
	}
}		

### Referens för konfigurationsfiler

Den här tabellen innehåller alla alternativ som kan inkluderas med entitetsuppsättningen `"gatewaySettings"`.

aktiverad

Obligatoriskt.

Värden: `true` eller `false`

användarnamnFormat

Värden: `username`, `domain_and_username` eller `email`

Anger användarnamnets autentiseringsformat.

användarnamnCase

Värden: `lower`, `upper` eller `preserve`

Anger skiftläge för inmatning av användarnamn.

certFile

Anger sökväg och namn för certifikatfilen på den lokala datorn.

Till exempel `"/var/opt/tableau/tableau_server/data/saml/saml_cert.crt"`.

keyFile

Anger sökväg och namn för certifikatnyckeln på den lokala datorn.

Till exempel `"/var/opt/tableau/tableau_server/data/saml/saml_key.der"`.
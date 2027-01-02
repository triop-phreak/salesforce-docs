---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d2ca6d71cec528cc9551448f86d012d79a58e3ed7afddba271269f109c99c2e4
title: Inaktivera automatisk klientautentisering
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/devices_connected_credentials.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/devices_connected_credentials.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f3c651515621337a8c7b6eda920e23f85ef0a062df8e1c6fbee4ed3f71f35932
description: Disable automatic client authentication so connected clients and PATs must sign in again.
products:
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Inaktivera automatisk klientautentisering

När Tableau-anslutna klienter (Tableau Desktop, Tableau Mobile, Tableau Prep Builder) och personliga åtkomsttoken (PAT) lyckats logga in på Tableau Server autentiseras de automatiskt i framtiden. Både anslutna klientsessioner och PAT:er hanteras av uppdateringstokens.

Som standard återställs -token efter ett år. En klienttoken som inte har använts på 14 dagar förfaller. Som serveradministratör kan du ändra dessa värden genom att konfigurera alternativen `refresh_token.absolute_expiry_in_seconds` och `refresh_token.idle_expiry_in_seconds`. Läs mer i [Alternativ för tsm configuration set](https://help.tableau.com/v0.0/server/sv-se/cli_configuration-set_tsm.htm).

Som Tableau Server-administratör kan du även inaktivera automatisk autentisering för anslutna klienter. I det här fallet styrs sessionens tidsgräns enbart av Tableau Server-sessionens beteende, som i sin tur hanterar webbredigeringssessioner. Läs mer i [10.Verifiera konfiguration av sessionens livslängd](https://help.tableau.com/v0.0/server/sv-se/security_harden.htm#10.). Webbredigeringssessioner anses inte vara en "ansluten klient" och använder inte uppdateringstokens.

Så här kopplar du omedelbart bort anslutna klienter från Tableau Server och kräver att användare loggar in varje gång de ansluter:

1. Logga in på Tableau Server som serveradministratör.
2. Klicka på Hantera alla webbplatser på webbplatsmenyn och klicka sedan på Inställningar \> Allmänt.
3. Under Anslutna klienter avmarkerar du kryssrutan Låt klienter ansluta till Tableau Server automatiskt.
4. Klicka på Spara överst eller nederst på sidan.

**OBS!** Inställningen som beskrivs ovan gäller endast för anslutna klienter och påverkar inte skapandet och inlösen av PAT:er.
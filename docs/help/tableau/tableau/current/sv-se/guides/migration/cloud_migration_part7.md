---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 352db7e9a1864c1b7551fd1ff890fc16e97c509e824365023898c4549c73d4b7
title: Checklista för migrering av slutanvändare
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/guides/migration/cloud_migration_part7.md
canonical_url: https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part7.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1be137214e4e1787333779a9fcab3986e1682b5e80a85e5e17bd03e454dcd6ac
description: Du är i Guide till manuell migrering för Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Checklista för migrering av slutanvändare

Du är i [Guide till manuell migrering för Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/emg_intro.htm). I den här guiden beskrivs hur du migrerar Tableau Server-distributioner med färre än 100 användare manuellt till Tableau Cloud.

Välkommen till Tableau Cloud!

Du är här då din Tableau-administratör nyligen migrerade Tableau Server-miljön till [Tableau Cloud](https://online.tableau.com/) – Tableaus helt hanterade analysplattform.

Som en del av migreringen behöver vi några minuter av din tid för följande uppgifter. Detta för att se till att du har en smidig övergång till Tableau Cloud. Om du använde någon av funktionerna nedan i Tableau Server måste de återskapas i Tableau Cloud. Se över den här listan för att förstå vilka funktioner som behöver återskapas och följ stegen!

Samarbeta med Tableau-administratören för att komma åt både Tableau Server och Tableau Cloud medan dessa objekt migreras.

- **URL-åtgärder** : Du måste uppdatera URL-åtgärder som har Tableau Server som ursprung. De måste istället peka på Tableau Cloud-URL:er. Alternativt kan du använda uppdaterade fältvariabler. Se [URL-åtgärder](https://help.tableau.com/current/pro/desktop/sv-se/actions_url.htm).
- **Prenumerationer**: Du måste prenumerera igen på vyer, arbetsböcker och flöden på Tableau Cloud-platsen. Se [Skapa en prenumeration på en vy eller arbetsbok](https://help.tableau.com/current/online/sv-se/subscribe_user.htm).
- **Anpassade vyer**: En anpassad vy är en kopia av en vy där dina markeringar och filter tillämpas. Du måste tillämpa anpassade vyer igen på din Tableau Cloud-plats. Se [Använda anpassade vyer](https://help.tableau.com/current/pro/desktop/sv-se/customview.htm).
- **Säkerhet på radnivå**: Användar- och gruppnamn kan ändras i en migrering. Om du använde grupper och användarnamn i lösningar med säkerhet på radnivå i Tableaus datapolicyer, datakällor eller arbetsböcker, måste dessa uppdateras efter migreringen.
- **Fråga data-linser**: Du måste konfigurera Fråga data-linser igen på Tableau Cloud. Se [Skapa linser som fokuserar på Fråga data för specifika målgrupper](https://help.tableau.com/current/pro/desktop/sv-se/ask_data_lenses.htm).
- **Favoriter** : Du måste skapa dina favoriter igen. Du kan lägga till valfri typ av innehåll till dina favoriter, med undantag av inbäddade datakällor. Se [Markera favoriter](https://help.tableau.com/current/pro/desktop/sv-se/favorites.htm).
- **Samlingar**: Samlingar måste återskapas av användarna i Tableau Cloud.
- **Användarkontoinställningar**: Uppdatera dina e-postinställningar och alternativ för användargränssnitt. Se [Hantera kontoinställningar](https://help.tableau.com/current/pro/desktop/sv-se/useracct.htm).
- **Sparade inloggningsuppgifter för datakällor**: Du måste uppdatera alla datakällor och flöden som tidigare inkluderade sparade inloggningsuppgifter. Se [Hantera sparade inloggningsuppgifter för dataanslutningar](https://help.tableau.com/current/pro/desktop/sv-se/manage_stored_credentials.htm).
- **Webhooks**: Du måste återskapa Webhooks i Tableau Cloud. Se [Tableau Webhooks](https://help.tableau.com/current/developer/webhooks/sv-se/index.html).
- **Inbäddade lösningar**: Om Tableau Server-vyer är inbäddade i andra applikationer måste dessa lösningar uppdateras för att använda Tableau Cloud-konfigurationer. Detta inkluderar, men är inte begränsat till, webbadressen till innehållsobjektet, hur webbplatsen interagerar med objekten och autentiseringen till visualiseringen.
- **Tillägg för instrumentpaneler**: Beroende på användningsfallet kan tillägg för instrumentpaneler behöva anpassas till den nya Tableau Cloud-miljön. Se [Tillägg för instrumentpaneler](https://help.tableau.com/current/pro/desktop/sv-se/dashboard_extensions.htm). Tableau-administratören kan behöva [konfigurera stöd för tillägg för instrumentpaneler på din Cloud-plats](https://help.tableau.com/current/online/sv-se/dashboard_extensions_server.htm).
- **Datahantering**: Om organisationen har funktioner för datahantering (antingen via tidigare inköp av Data Management Add-on eller Tableau Enterprise) måste du uppdatera datakvalitetsvarningar och fältbeskrivningar. Se [Om virtuella anslutningar och datapolicyer](https://help.tableau.com/current/online/sv-se/dm_vconn_overview.htm).

## Arbetsflöde för migrering

Den här guiden är ordnad i en stegvis process för migreringen till Tableau Cloud:

1. [Planera migreringen](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part1.htm)
2. [Skapa och konfigurera en Tableau Cloud-plats](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part2.htm)
3. [Migrera virtuella anslutningar](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part2-5.htm)
4. [Migrera datakällor, arbetsböcker och Prep-flöden till Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part3.htm)
5. [Återskapa uppdateringsscheman för Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part4.htm)
6. [Konfigurera behörighet och innehållsåtkomst för migrerade användare](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part5.htm)
7. [Lägg till återstående användare till Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part6.htm)
8. **Du är här**: Checklista för användarmigrering
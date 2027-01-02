---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5b4c55492bdfe62780a3267df266ecd044b29290d381291da8e2fd320f5f9cd3
title: Konfigurera behörighet och innehållsåtkomst för migrerade användare
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/guides/migration/cloud_migration_part5.md
canonical_url: https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part5.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 80aebf68744b927aa7f281b1459974a2a2c01a55fc9cb84228303c79a48cd015
description: Du är i Guide till manuell migrering för Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera behörighet och innehållsåtkomst för migrerade användare

Du är i [Guide till manuell migrering för Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/emg_intro.htm). I den här guiden beskrivs hur du migrerar Tableau Server-distributioner med färre än 100 användare manuellt till Tableau Cloud.

Nu när du har lagt till datakällor, arbetsböcker och Prep-flöden i Tableau Cloud är du redo att lägga till användare. Innan vi gör det är det dock viktigt att förstå hur Tableau fastställer vem som har tillgång till vilka typer av data. Tableau Cloud låter dig indikera vem som har tillgång till vilket innehåll och även begränsa dataåtkomsten inom en datakälla.

Vi använder verktyg för innehållsåtkomst som begränsar vem som har åtkomst till ett innehållsobjekt samt säkerhetsverktyg på radnivå för att begränsa data som en användare kan se i en datakälla.

## Åtkomst till innehåll

Projekt, kapslade projekt och enskilda innehållsobjekt är alla föremål för behörighetsregler. Du kan se hur dessa regler används i en Tableau Server-miljö och sedan återskapa dem i Tableau Cloud. Se [Behörigheter](https://help.tableau.com/current/online/sv-se/permissions.htm).

## Säkerhet på radnivå

Om du har datakällor eller arbetsböcker med säkerhet på radnivå måste behörigheter och beräkningar med säkerhet på radnivå uppdateras för Tableau Cloud, då användarnamn och gruppnamn kan ändras under en konvertering. Se [Begränsa åtkomst på dataradnivå](https://help.tableau.com/current/pro/desktop/sv-se/publish_userfilters.htm) och [Skapa en datapolicy för säkerhet på radnivå](https://help.tableau.com/current/online/sv-se/dm_vconn_create_rlspolicy.htm).

## Arbetsflöde för migrering

Den här guiden är ordnad i en stegvis process för migreringen till Tableau Cloud:

1. [Planera migreringen](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part1.htm)
2. [Skapa och konfigurera en Tableau Cloud-plats](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part2.htm)
3. [Migrera virtuella anslutningar](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part2-5.htm)
4. [Migrera datakällor, arbetsböcker och Prep-flöden till Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part3.htm)
5. [Återskapa uppdateringsscheman för Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part4.htm)
6. **Du är här**: Konfigurera behörighet och innehållsåtkomst för migrerade användare
7. [Lägg till återstående användare till Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part6.htm)
8. [Checklista för migrering av slutanvändare](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part7.htm)
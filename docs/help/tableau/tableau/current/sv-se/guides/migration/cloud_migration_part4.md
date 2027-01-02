---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5912dd3aa3884b6e56165681941144d46f2131d192b4b011e85b69dcf2c2d24b
title: Återskapa uppdateringsscheman för Tableau Cloud
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/guides/migration/cloud_migration_part4.md
canonical_url: https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part4.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6c1599da1dc3a513df7a602e1c58a36a314895e607496407e51c7c9b5d90f49c
description: Du är i Guide till manuell migrering för Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Återskapa uppdateringsscheman för Tableau Cloud

Du är i [Guide till manuell migrering för Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/emg_intro.htm). I den här guiden beskrivs hur du migrerar Tableau Server-distributioner med färre än 100 användare manuellt till Tableau Cloud.

## Upprätta nya uppdateringsscheman för extraktdatakällor

- För extraktdatakällor går du till den publicerade eller inbäddade datakällan i Tableau Cloud. Välj Extraktuppdateringar > Ny extraktuppdatering > Välj ett extraktschema.
    
    För datakällor som kräver Tableau Bridge ska du se till att Bridge är konfigurerat för anslutningen innan extraktuppdateringar etableras. Se [Använda Bridge för privata molndata](https://help.tableau.com/current/online/sv-se/to_bridge_vpc.htm).

## Upprätta nya uppdateringsscheman för Tableau Prep-flöden

Schemaläggning av flöden är bara tillgängligt för datahanteringskunder.

- Om du vill upprätta nya uppdateringsscheman för ett Tableau Prep-flöde navigerar du till flödet i Tableau Cloud. Välj Schemalagda uppgifter > Ny uppgift och välj och konfigurera schemat. Gör samma sak för alla länkade uppgifter. Mer information finns i [Schemalägga flödesuppgifter](https://help.tableau.com/current/online/sv-se/prep_conductor_schedule_flow_task.htm).

Anpassade scheman för flöden stöds inte i Tableau Cloud.

## Arbetsflöde för migrering

Den här guiden är ordnad i en stegvis process för migreringen till Tableau Cloud:

1. [Planera migreringen](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part1.htm)
2. [Skapa och konfigurera en Tableau Cloud-plats](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part2.htm)
3. [Migrera virtuella anslutningar](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part2-5.htm)
4. [Migrera datakällor, arbetsböcker och Prep-flöden till Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part3.htm)
5. **Du är här**: Återskapa uppdateringsscheman för Tableau Cloud
6. [Konfigurera behörighet och innehållsåtkomst för migrerade användare](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part5.htm)
7. [Lägg till återstående användare till Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part6.htm)
8. [Checklista för migrering av slutanvändare](https://help.tableau.com/current/guides/migration/sv-se/cloud_migration_part7.htm)
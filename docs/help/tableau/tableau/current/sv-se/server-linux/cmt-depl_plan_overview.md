---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1fcc5055be4ffb92af96335d4329f91c20038e8da7376cd324d7e470d88bf871
title: Översikt över migreringsplaner
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/cmt-depl_plan_overview.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/cmt-depl_plan_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5b7a1c71ed19eed6bbefdbf6adf12d22294be1c6669d6d1603852ec03ac36d72
description: Understand the Content Migration Tool migration plan process for moving content between projects.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Översikt över migreringsplaner

Tableau Content Migration Tool skapar en effektiv process för att migrera Tableau-innehåll mellan platser och projekt. Planen som är lätt att följa kan granskas, är upprepningsbar och fungerar via en batchprocess så att valfritt antal arbetsböcker och datakällor kan migreras i en enkel och effektiv process.

Content Migration Tool kommer att visa kontextuella tips för att hjälpa dig att skapa eller redigera en migreringsplan. När du har valt käll- och destinationsplatser visas en sammanfattning av migreringen högst upp på skärmen enligt följande:

![Migrera från en webbplats till en annan.](/tableau/current/sv-se/server-linux/sv-se/Img/ptd-plan-summary.png)

## Begränsningar vid innehållsmigrering

Se till att du förstår begränsningarna innan du migrerar innehåll med Content Migration Tool. Du hittar mer information i [Begränsningar för migrering](https://help.tableau.com/current/server-linux/sv-se/cmt-migration_limitations.htm).

## Krypteringsnycklar

Varje migreringsplanfil genereras med en krypteringsnyckel som är unik för det program som skapade planen. Krypteringsnycklar kan delas om migreringsplanen måste köras genom ett program som ursprungligen inte genererade filen. När du delar krypteringsnycklar måste du skriva över den befintliga nyckeln i programmet för att köra migreringsplanen. Om du vill visa din krypteringsnyckel väljer du Help > Settings.

![Menyn Inställningar med alternativ för en äldre licensnyckel, diagnostik och säkerhetskrypteringsnyckel.](/tableau/current/sv-se/server-linux/sv-se/Img/cmt-plan-encryption.png)

Om du kommer att använda Content Migration Tool konsolprogram för migreringsplaner, måste du ange krypteringsnyckeln med kommandot `tabcmt-runner encryption` innan du kör planen. Du hittar mer information i [Använda konsolprogrammet för Tableau Content Migration Tool](https://help.tableau.com/current/server-linux/sv-se/cmt-deployment_console_runner.htm).

## Migreringsprocess

### Steg 1: Starta

Kärnan i migreringsprocessen är att skapa en plan som du kan spara och återanvända för framtida migreringar eller ändra och uppdatera efter behov. Det första steget är att välja om du vill skapa en ny plan eller välja en tidigare sparad plan.

Om du vill skapa en ny plan klickar du på Create New Plan. Om du redan har skapat en migreringsplan och vill använda den klickar du på Browse for a Plan.

![Knapparna Skapa ny plan och Bläddra efter en plan.](/tableau/current/sv-se/server-linux/sv-se/Img/ptd-plan-start.jpg)

Som standard lagras alla dina sparade migreringsplaner i `Tableau Content Migration Tool Plans` i mappen Mina dokument. Alla migreringsplaner sparas med ett `.tcmx` tillägg, med nyligen öppnade planer listade separat för att göra dem enkla att välja:

![Sökvägen för att skapa en ny plan, bläddra efter en plan och visa de senaste planerna.](/tableau/current/sv-se/server-linux/sv-se/Img/ptd-plan-recent.png)

Du kan välja en nyligen öppnad plan och duplicera den för att ändra planen och spara den som en ny plan. Välj det plan du vill kopiera och klicka på Duplicate.

![Ikonen för dubblett.](/tableau/current/sv-se/server-linux/sv-se/Img/cmt-icon-duplicate.png)

### Steg 2: Planering

Content Migration Tool guidar dig när du bygger eller redigerar din migreringsplan i sex steg.

Klicka på varje steg för detaljerade instruktioner:

- [Migreringsplaner: platser](https://help.tableau.com/current/server-linux/sv-se/cmt-plan_servers.htm)
- [Migreringsplaner: källprojekt](https://help.tableau.com/current/server-linux/sv-se/cmt-plan_source_projects.htm)
- [Migreringsplaner: arbetsböcker](https://help.tableau.com/current/server-linux/sv-se/cmt-plan_workbooks.htm)
- [Migreringsplaner: publicerade datakällor](https://help.tableau.com/current/server-linux/sv-se/cmt-plan_datasources.htm)
- [Migreringsplaner: Behörigheter och ägande](https://help.tableau.com/current/server-linux/sv-se/cmt-plan_users.htm)
- [Migreringsplaner: migreringsskript](https://help.tableau.com/current/server-linux/sv-se/cmt-plan_scripts.htm)
- [Migreringsplaner: planalternativ](https://help.tableau.com/current/server-linux/sv-se/cmt-plan_options.htm)

### Steg 3: Migrering

När du har slutfört din plan är du redo att köra batchprocessen för migrering. När du når det sista steget i migreringen visas en plansammanfattning för din verifiering:

![Plansammanfattningen Granska med en lista över datakällor och källa, destination, projekt, arbetsböcker, publicerade datakällor och automatisk arkivering.](/tableau/current/sv-se/server-linux/sv-se/Img/ptd-plan-summary-verification.png)

Om du vill ändra några aspekter av din plan kan du klicka på ett avsnitt i det vänstra sidofältet för att gå direkt till den fasen. När du är redo klickar du på Run för att påbörja migreringen.

När du klickar på Run kommer migreringsverktyget att fråga dig om eventuella osparade delar av din plan. Som standard kommer alla osparade element att sparas när du klickar på Yes. Kom ihåg att du alltid kan behålla din tidigare plan utan att göra några ändringar genom att duplicera den under migreringsprocessens startfas.

![Ett alternativ för att bekräfta sparandet av en plan.](/tableau/current/sv-se/server-linux/sv-se/Img/ptd-plan-save-confirm.png)

Din migreringsplan kommer att köras och en statusrad visas för den övergripande planens förlopp och varje arbetsbok som skickas till destinationsservern.

![En förloppsindikator som indikerar nerladdningen av källarbetsböcker och testdata för 2019.](/tableau/current/sv-se/server-linux/sv-se/Img/ptd-plan-status.png)

När planen är klar kan du klicka på flikarna längst ner på skärmen för mer information om migreringen.

#### Publicerade arbetsböcker

Published Workbooks de nyligen publicerade arbetsböckerna och de projekt där de migrerades.

![En tabell som visar publicerade arbetsböcker, projekt och en länk för att visa data i Tableau Server.](/tableau/current/sv-se/server-linux/sv-se/Img/ptd-plan-pub-workbooks.png)

#### Publicerade datakällor

Published Data Sources de nyligen publicerade datakällorna och de projekt där de migrerades.

#### Utdata

Fliken Output beskriver migreringsloggen för din plan.

![Information om en Tableau Content Migration Tool-körning.](/tableau/current/sv-se/server-linux/sv-se/Img/ptd-plan-output.png)

Du kan spara den här loggen genom att klicka på Save Log.

![Ikonen för att spara en logg.](/tableau/current/sv-se/server-linux/sv-se/Img/cmt-icon-save-log.png)

#### Fel och varningar

Errors and Warnings Fliken belyser eventuella problem som uppstod under migreringen.

![En tabell med fel och varningar samt meddelanden, arbetsböcker eller datakällor och projekt.](/tableau/current/sv-se/server-linux/sv-se/Img/ptd-plan-errors.png)

Du kan korrigera dessa och köra din plan igen. När du har slutfört din migrering och sparat din plan klickar du Done för att slutföra.

![Ikonen för klar.](/tableau/current/sv-se/server-linux/sv-se/Img/cmt-icon-done.png)

## Vem kan göra detta?

Tableau-platsanvändare med rollen Explorer eller högre. Du måste ha behörigheterna **Visa** och **Ladda ner/Spara en kopia** för arbetsböcker på källplatsen och möjligheter att **Visa** och **Publicera** för målprojekt på målplatsen. Du hittar mer information i [Behörigheter](https://help.tableau.com/current/server-linux/sv-se/permissions.htm).

## Andra artiklar i det här avsnittet
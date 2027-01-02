---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1ad0a3e37d7211d31fa1bba09396d406c47a16c898241c2afeb69be998f8dfdc
title: "Migreringsplaner: planalternativ"
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/cmt-plan_options.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/cmt-plan_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f11777cb7f036ec1e6bd26133b67b056e2f71869fd8a3af5da0020738bd45dba
description: Configure Content Migration Tool plan options like extract refresh and version control.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Migreringsplaner: planalternativ

Det sista steget i att skapa en migreringsplan i Tableau Content Migration Tool är att konfigurera planalternativen.

## Steg 1: Konfigurera alternativ

![Inställningar för planalternativ, inklusive uppdateringsextrakt, felhantering och automatiskt skapande av scheman.](/tableau/current/sv-se/server-linux/sv-se/Img/cmt-plan-options02.png)

Plan Name är det namn på planen som visas i Content Migration Tool. Vi rekommenderar att du använder ett användarvänligt namn för ditt plannamn.

Följande alternativ är tillgängliga:

- Refresh Extracts After Migration: Om du väljer det här alternativet uppdateras dataextrakt omedelbart efter migreringen om Content Migration Tool upptäcker att de har ändrats under migreringen. Klicka på länken Filter för att utesluta specifika extrakt. Mer information finns i [Utesluta extraktuppdateringar](#exclude-extract-refreshes).
- Automatically create Extract Refresh Schedules that do not Exist: Skapar automatiskt målextraktsscheman som inte finns. Om du inte väljer det här alternativet kopieras inte källscheman som inte finns på målservern.
- Continue Migration if Workbook or Data Source Fails: Om du väljer det här alternativet kommer fel i samband med att en arbetsbok eller datakälla migreras inte att stoppa migreringen. Felen loggas och migreringen fortsätter. Fel under versionskontrollen stoppar alltid migreringen.
- Fortsätt migreringen om tillstånds- eller ägandemappning misslyckas: Om markerad kommer fel vid kopiering av behörigheter eller ägande inte att få migreringen att stoppa. Felen loggas och migreringen fortsätter.

### Utesluta extraktuppdateringar

Genom att klicka på Filtrera bredvid Uppdatera extrakt efter migrering kan du välja arbetsböcker eller publicerade datakällor som inte ska uppdateras automatiskt. Använd pilknapparna för att välja de objekt du vill utesluta och klicka sedan på OK.

![Versionskontroll för att arkivera arbetsböcker och publicerade datakällor samt var de ska arkiveras.](/tableau/current/sv-se/server-linux/sv-se/Img/cmt-plan-options-exclude-extract-refresh.png)

## Steg 2: Versionskontroll

Med de här alternativen slipper du att riskera att förlora befintliga arbetsböcker på målplatsen som kan ersättas av de migrerade arbetsböckerna.

![Versionskontroll för att arkivera arbetsböcker och publicerade datakällor samt var de ska arkiveras.](/tableau/current/sv-se/server-linux/sv-se/Img/cmt-plan-options-version-control.png)

Välj Enable för att spara tidigare versioner av innehållet. Du kan välja att arkivera arbetsböcker och/eller publicerade datakällor. När versionskontroll har aktiverats måste du välja ett projekt på menyn Archive To, där alla projekt på målplatsen visas. Du bör skapa ett separat arkivprojekt för att lagra versionshanterade arbetsböcker. Klicka på uppdateringsknappen för att visa alla projekt som har lagts till eller ändrats på platsen.

## Steg 3: Spara planen

När du har valt önskade planalternativ klickar du på Save Plan för att spara planen för framtida bruk. Planen sparas i mappen `Documents\Tableau Content Migration Tool Plans` på den lokala datorn.

## Steg 4: Fortsätt till nästa steg

När du är klar klickar du på Verify & Run för att avsluta planeringsfasen och förbereda körningen av planen.

## Vem kan göra detta?

Tableau-platsanvändare med rollen Explorer eller högre. Du måste ha behörigheterna **Visa** och **Ladda ner/Spara en kopia** för arbetsböcker på källplatsen och möjligheter att **Visa** och **Publicera** för målprojekt på målplatsen. Du hittar mer information i [Behörigheter](https://help.tableau.com/current/server-linux/sv-se/permissions.htm).
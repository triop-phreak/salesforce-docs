---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ec579fbe002775520ac6f6e30333e4d3d9c7d23ba12806eed54e0cc8c05b9832
title: Kör ditt flöde
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/prep/prep_conductor_run_flow.md
canonical_url: https://help.tableau.com/v0.0/prep/sv-se/prep_conductor_run_flow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f43c677ba4fd737b80871205c87fc25b7036a7600b919c5be42c1839229bc4ac
description: Run a Tableau Prep flow manually to generate its output.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Hoppa till huvudinnehåll](#main-content)

# Kör ditt flöde

> [!IMPORTANT]
> 
> **Viktigt**: Från och med version 2020.4.1 behövs inte längre Data Management för att köra flöden manuellt på webben. Det krävs endast (med Tableau Prep Conductor aktiverat) om du planerar att köra dina flöden enligt ett schema.

För att generera din flödesutmatning måste du köra ditt flöde. När du kör flödet körs alla dina data (inte bara det dataurval du eventuellt arbetar med) genom dina flödessteg. Alla dina rensningsåtgärder tillämpas på din fullständiga datauppsättning, vilket resulterar i en ren datauppsättning som du nu kan använda för att analysera dina data.

**Obs**! Från och med version 2021.4.1 ombeds du att ange parametervärden när du kör flöden som innehåller parametrar. Du måste ange de parametervärden som är obligatoriska. Du kan också ange valfria parametervärden eller acceptera det aktuella värdet (standardvärdet) för parametern. Mer information om hur man hanterar parametrar i flöden finns i [Kör flöden med parametrar](https://help.tableau.com/v0.0/prep/sv-se/prep_parameters.htm#run_flows).

## Alternativ för att köra flöden

Kör dina flöden manuellt från kommandoraden med hjälp av flödesmetoderna Tableau Server REST API eller med hjälp av ett schema.

- **Manuellt**: Kör när som helst dina flöden manuellt i Tableau Prep Builder och på webben. Data Management behövs inte. Flöden på webben måste publiceras innan de kan köras. Mer information finns i **Publicera flöden** i [Tableau Server](https://help.tableau.com/current/server/sv-se/prep_web_auth.htm#publishing-flows)\- och [Tableau Cloud](https://help.tableau.com/current/online/sv-se/prep_web_auth.htm#publishing-flows)\-hjälpen.
- **Kommandoradsgränssnitt**: Om du inte har Data Management kan du köra ett flöde i taget med kommandoradsgränssnittet. Mer information finns i [Uppdatera flödesutdatafiler från kommandoraden](https://help.tableau.com/v0.0/prep/sv-se/prep_run_commandline.htm).
- **REST API**: Använd REST API-metoderna Flöde och Flödesuppgift i Tableau Server för att köra flöden. Data Management krävs. Mer information finns i [Flödesmetoder](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref_flow.htm) i Tableau REST API-hjälpen.
- **Använda ett schema**: I Tableau Server och Tableau Cloud kan du schemalägga att köra enskilda flöden eller flera flöden efter varandra med hjälp av länkade uppgifter. Din server måste ha Data Management med Tableau Prep Conductor aktiverat.
    
    Mer information finns i **Tableau Prep Conductor** i [Tableau Server](https://help.tableau.com/current/server/sv-se/prep_publishserver_overview.htm)\- och [Tableau Cloud](https://help.tableau.com/current/online/sv-se/prep_conductor_online_intro.htm)\-hjälpen. Mer information om hur du schemalägger ditt flöde till att köras automatiskt finns i [Schemalägga flödesuppgifter](https://help.tableau.com/current/server/sv-se/prep_conductor_online_schedule_flow_task.htm) i Tableau Server-hjälpen.

## Kör flöden manuellt

När du kör flöden manuellt kan du bara köra ett flöde i taget. Du kan köra hela flödet eller köra flödet för en vald utmatning.

Om du kör flöden i webbredigering (version 2020.4 och senare) måste flödet publiceras på servern för att köra det, och du kan inte köra ett annat flöde förrän det första flödet är klart, inte ens från en separat flik. Mer information finns i [Publicera ett flöde i Tableau Server eller Tableau Cloud](https://help.tableau.com/v0.0/prep/sv-se/prep_conductor_publish_flow.htm).

Antalet flöden du kan köra på en dag i Tableau Cloud begränsas också av platsadministratören. Mer information finns i [Platskapacitet för Tableau Cloud](https://help.tableau.com/current/online/sv-se/to_site_capacity.htm) i Tableau Cloud-hjälpen.

1. Öppna ditt flöde i Tableau Prep Builder eller på din server.
2. Gör något av följande:
    - Klicka på Kör ![Knappen Kör flöde i form av en pil som pekar åt höger.](/tableau/next/sv-se/prep/sv-se/Img/prep_run_flow.png) i den övre menyn för att köra hela flödet eller klicka på listrutepilen för att välja flödesutmatning i listan.
        
        ![En meny med alternativen Skapa ”Årliga regionala presta ...” och Skapa ”Superstore Sales.hyper”.](/tableau/next/sv-se/prep/sv-se/Img/prep_run_flow2.png)
    - Från sidan Utforska på servern högerklickar eller Cmd-klickar (MacOS) du på ![Menyn Fler alternativ, som representeras av tre punkter.](/tableau/next/sv-se/prep/sv-se/Img/prep_moreoptions_icon.png) Fler åtgärder och väljer Kör nu på menyn. Hela ditt flöde körs då.
        
        ![Listrutemenyn från en flödesminiatyr som visar alternativet Kör nu för att köra flödet.](/tableau/next/sv-se/prep/sv-se/Img/prep_pwa_explore_runflow.png)
    - Klicka på ett utmatningssteg i flödet och sedan på Kör flöde i rutan Utmatning.
        
        Om flödet inte är öppet på webben måste du klicka på Redigera flöde för att öppna flödet i redigeringsläget. Klicka sedan antingen på Publicera för att publicera flödet eller acceptera uppmaningen att publicera flödet och klicka sedan på Kör flöde.
        
        ![Knappen Kör flöde.](/tableau/next/sv-se/prep/sv-se/Img/prep_run_flow3.png)
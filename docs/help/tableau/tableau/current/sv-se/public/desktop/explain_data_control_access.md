---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bb28808adee8d0a9855f6c9abb90619b0fc1037d6ccc6c4b769a9411c8bbdafa
title: Kontrollera åtkomst till Förklara data
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/explain_data_control_access.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/explain_data_control_access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 41ed83abbe038148a65975cf0f0ca166f97339ea9b34f5699fd1b17f4b80579e
description: Control who can access Explain Data and which explanation types and fields appear.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Kontrollera åtkomst till Förklara data

Din åtkomst till Förklara data varierar beroende på din platsroll och innehållsbehörighet. Förklara data är alltid tillgängligt för redigerare i Tableau Desktop. Författare med lämpliga behörigheter kan köra Förklara data i redigeringsläge i Tableau Cloud och Tableau Server.

Författare kan också kontrollera om Förklara data är tillgängligt i visningsläge i publicerade arbetsböcker och vilka förklaringstyper som visas.

Var medveten om att Förklara Data kan få fram värden från dimensioner och mätvärden i datakällan som inte finns representerade i vyn. Som författare bör du köra Förklara data och testa de resulterande förklaringarna för att se till att känsliga data inte exponeras i dina publicerade arbetsböcker.

## Vem har åtkomst till Förklara data

Som standard är Förklara data aktiverat på platsnivå. Serveradministratörer (Tableau Server) och platsadministratörer (Tableau Cloud) kan kontrollera om Förklara data är tillgängligt för en plats. Mer information finns i [Inaktivera eller aktivera Förklara data för en plats](https://help.tableau.com/current/public/desktop/sv-se/explain_data_enable.htm).

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">Läge</th><th class="table--plain" style="text-align: left;">Vem har åtkomst till</th></tr></thead><tbody><tr><td class="table--plain"><p><b>Visningsläge</b></p></td><td class="table--plain"><p>Tableau <b>Viewers</b>, <b>Explorers</b> och <b>Creators</b> som har behörighet att köra Förklara data kan köra och utforska Förklara data-förklaringar i visningsläge.</p></td></tr><tr><td class="table--plain"><p><b>Redigeringsläge</b></p><p style="font-weight: bold;">&nbsp;</p></td><td class="table--plain"><p>Tableau <b>Creators</b> kan köra Förklara data när de redigerar en vy i <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, Tableau Cloud eller Tableau Server. <b>Explorers</b> som har behörighet att köra Förklara data och redigeringsbehörighet kan köra Förklara data vid redigering av en arbetsbok i Tableau Cloud eller Tableau Server.</p><p>Creators och Explorers som har redigeringsbehörighet kan öppna nya arbetsblad för vidare analys.</p><p>De kan också använda Förklara datainställningar för att styra vem som kan använda Förklara data och vad de kan se.</p></td></tr></tbody></table>

## Kontrollera vem som kan använda Förklara data och vad de kan se

En kombination av inställningar måste vara aktiverad för att göra Förklara data tillgängligt i redigerings- och visningsläge i Tableau Cloud och Tableau Server.

### Redigeringsläge

Krav för redigerare för att köra Förklara data eller redigera Förklara data-inställningar i redigeringsläge:

- Platsinställning: Tillgänglighet av Förklara data inställt på Aktivera. Aktiverat som standard.
- Platsroll: Creator, Explorer (kan publicera)
- Behörigheter: Kapaciteten Kör Förklara data inställd på Tillåts. Som standard ospecificerat. Om du öppnar en arbetsbok (Tableau version 2022.1 eller tidigare) som använde den här behörigheten i Tableau version 2022.2 eller senare, måste du återställa kapaciteten Kör Förklara data till Tillåts.

**Obs!** Kapaciteten Ladda ner fullständiga data för en Creator eller Explorer (kan publicera) bestämmer om de ser alternativet Visa fullständiga data i Extrema värden-förklaringar. Viewers nekas alltid kapaciteten Ladda ner fullständiga data. Alla användare kan dock se information på postnivå när förklaringstypen Extrema värden har aktiverats i Förklara data-inställningarna.

Creators och Explorers med redigeringsbehörighet och behörighet att köra Förklara data kan komma åt **inställningar för Förklara data**, som ger alternativ för att kontrollera:

- De [förklaringstyper som visas](#ControlExpTypes) i rutan Dataguide.
- De [fält som ingår i eller utesluts från](#ControlFields) statistisk analys.

De här alternativen är inställda för hela arbetsboken och kan bara ställas in i dialogrutan Inställningar för Förklara data.

### Visningsläge

Krav för alla användare för att köra Förklara data i visningsläge:

- Platsinställning: Tillgänglighet av Förklara data inställt på Aktivera. Aktiverat som standard.
- Platsroll: Creator, Explorer eller Viewer
- Behörigheter: Kapaciteten Kör Förklara data inställd på Tillåts. Som standard ospecificerat. Om du öppnar en arbetsbok (Tableau version 2022.1 eller tidigare) som använde den här behörigheten i Tableau version 2022.2 eller senare, måste du återställa kapaciteten Kör Förklara data till Tillåts.

**Obs!** För att kunna se förklaringar av identifierade utstickare i dataguiden måste användare av en visualisering ha behörigheten Förklara data för arbetsboken eller vyn. Ägaren av arbetsboken måste öppna behörighetsinställningarna för arbetsboken i Tableau Server eller Tableau Cloud och bevilja Förklara data-behörigheten för den användaren.

### Öppna dialogrutan Inställningar för Förklara data

1. Från menyn Analys väljer du Förklara datainställningar. Eller klicka på inställningsikonen (nere till höger) i rutan Dataguide.  
      
    ![Ikonen för Förklara ikon-inställningar, som föreställer ett kugghjul.](/tableau/current/sv-se/public/desktop/sv-se/Img/explaindata_settingsbutton.png)

### Inkludera eller exkludera förklaringstyper som visas av Förklara data

Creators och Explorers som har redigeringsbehörighet kan välja att utesluta (eller inkludera) förklaringstyper som visas för alla arbetsboksanvändare.

1. Klicka på fliken Förklaringstyper i dialogrutan **[Inställningar för Förklara data](#OpenEXDsettings)**.  
      
    ![En lista med förklaringstyper för Förklara data, med kryssrutor för att välja eller avmarkera varje typ.](/tableau/current/sv-se/public/desktop/sv-se/Img/explaindata_explanationtypes.png)
2. Välj eller rensa en förklaringstyp i listan över förklaringstyper.
3. Klicka på OK.

Testa inställningen genom att spara och stänga den publicerade arbetsboken och sedan öppna en vy från arbetsboken i visningsläge. Välj en markering som vanligtvis har förklaringar av extremt värde och kör sedan Förklara data för att kontrollera förklaringsresultaten.

### Inkludera eller exkludera fält som används för statistisk analys

Creators eller Explorers som har redigeringsbehörighet kan välja att utesluta (eller inkludera) fält som är kvalificerade för analys.

1. Klicka på inställningsikonen i rutan Dataguide (nere till höger). Eller klicka på knappen Redigera i vyn [Analyserade fält](https://help.tableau.com/current/public/desktop/sv-se/explain_data_lm_status.htm#ViewAnalyzed).  
      
    ![Knappen Redigera i rutan Analyserade fält.](/tableau/current/sv-se/public/desktop/sv-se/Img/explaindata_editfields.png)
2. Klicka på fliken Fält i dialogrutan **[Inställningar för Förklara data](#OpenEXDsettings)**.
3. I listan över fält under Inkludera klickar du på listrutan och väljer Automatisk för att inkludera ett kvalificerat fält varje gång Förklara data körs för den arbetsboken.  
      
    Observera att fälten måste ha minst 500 unika värden för att inkluderas i analysen.  
      
    ![Fönstret Förklara data-inställningar med ett mätvärde valt och listrutemenyn expanderad för att visa alternativ för att inkludera eller exkludera fältet.](/tableau/current/sv-se/public/desktop/sv-se/Img/explaindata_excludefield.png)  
      
    Välj Inkludera aldrig om du uttryckligen vill utesluta fältet.  
    Välj Inkludera ingen om du vill köra en statistisk analys på data utan att ta hänsyn till fälten.  
    Välj Återställ för att återgå till standardinställningarna.
4. Klicka på OK.

Testa inställningen genom att spara den publicerade arbetsboken. Välj en markering och kör sedan Förklara data för att kontrollera förklaringsresultaten.

## Konfigurera Tableau för att låta användare dela förklaringar via e-post och Slack

Tableau-administratörer kan kontrollera om förklaringar kan delas i visningsläge via e-post eller Slack till andra Tableau-användare.

Följ dessa steg för att tillåta meddelanden och delning via e-post och Slack i Tableau Cloud eller Tableau Server:

1. Klicka på Inställningar.
2. Gå till fliken Allmänt och rulla till Hantera aviseringar.
3. För Samarbete väljer du Dela för På Tableau, E-post och Slack.

För att dela förklaringar via Slack måste Tableau-appen vara konfigurerad för din Slack-arbetsyta. Funktionen att dela förklaringar med Slack är aktiverad som standard i Tableau Cloud.

I Tableau Server måste en administratör konfigurera Tableau-appen för Slack. Mer information finns i [Integrera Tableau med en arbetsyta i Slack](https://help.tableau.com/current/server/sv-se/slack_admin.htm).
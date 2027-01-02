---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 69cc65b3a24e22592c27ef96a7f419a1c159b6f5d8271753a74fd7c1c79a1786
title: Bästa praxis för effektiva instrumentpaneler
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/dashboards_best_practices.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/dashboards_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0fa4833db812618d016397de192ae931ddd99e62ebd0df4fa70f3a8e5a0c22ba
description: "Apply best practices for effective dashboards: know your purpose, audience, layout, and interactivity."
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Bästa praxis för effektiva instrumentpaneler

En väldesignad instrumentpanel kan samordna organisationens ansträngningar, hjälpa till att klarlägga nyckelinsikter och snabba på den beslutsfattande processen. Använd det här avsnittet för att få tips om bästa praxis för att skapa effektiva instrumentpaneler i Tableau.

## Vad är målet?

### Var medveten om syftet och målgruppen

De bästa visualiseringarna har ett tydligt syfte och fungerar för den avsedda målgruppen. Vad vill du försöka säga med instrumentpanelen? Presenterar du en slutsats eller en viktig fråga?

Förutom att veta vad du vill säga är det viktigt att veta vem du säger det till. Känner din publik till ämnet väl eller är det nytt för dem? Vilka referenser behöver de? Om du tänker igenom dessa frågor innan du går in i designfasen är det lättare att skapa en framgångsrik instrumentpanel.

### Utnyttja den del som visas mest

De flesta börjar uppe till vänster på webbsidan när de går igenom innehåll på nätet. När du känner till instrumentpanelens främsta syfte ska du se till att placera den viktigaste vyn i det övre vänstra hörnet av instrumentpanelen. I instrumentpanelen nedan har konstruktören bestämt att det viktigaste budskapet finns i kartvyn.

![En karta över USA, stapeldiagram som visar vinst per delstat och tabeller som visar vinst per segment samt försäljning med genomsnittlig vinst per underkategori.](/tableau/current/sv-se/pro/desktop/sv-se/Img/dashboard_best_practices3.png)

## Designa för den riktiga världen

### Redigera i den slutliga visningsstorleken

Som standard använder Tableau-instrumentpaneler en fast storlek och om du behåller den här inställningen ska du se till att konstruera dina visualiseringar i den storlek som de kommer att visas i. Du kan också ställa inStorlek till Automatisk, vilket för att Tableau automatiskt anpassar de övergripande dimensionerna på en visualisering utifrån skärmstorleken. Detta innebär att om du utformar en instrumentpanel med en pixelstorlek på 1 300 x 700 så ändrar Tableau storleken på mindre skärmar, och ibland leder detta till ihoptryckta vyer eller rullningslister. Funktionen Storleksintervall är bra att använda för att undvika detta.

![En meny för att välja en fast eller relativ storlek på en instrumentpanel, med alternativ för enhetsförhandsgranskning.](/tableau/current/sv-se/pro/desktop/sv-se/Img/sizing3.png)

Om du använder Tableau Desktop för att skapa instrumentpaneler kan du också designa för en specifik enhetsanpassad layout, så att din instrumentpanel till exempel innehåller en uppsättning vyer och objekt på surfplattor och visar en annan på telefoner. Se stegen i [Skapa kontrollpanellayouter för olika enhetstyper](https://help.tableau.com/current/pro/desktop/sv-se/dashboards_dsd_create.htm).

### Begränsa antalet vyer

Ofta är det en bra idé att begränsa antalet vyer du inkluderar i en instrumentpanel till två eller tre. Om du lägger till för många vyer kan den visuella klarheten och den övergripande bilden gå förlorade i detaljerna. Om du känner att omfattningen av berättelsen behöver sträcka sig över fler än två eller tre vyer kan du alltid skapa fler instrumentpaneler.

För många vyer kan också störa prestandan för instrumentpanelen när den har publicerats. Mer information om prestanda finns i [Gör visualiseringar snabbare](https://help.tableau.com/current/pro/desktop/sv-se/perf_visualization.htm).

![Begränsa antalet vyer på din instrumentpanel.](/tableau/current/sv-se/pro/desktop/sv-se/Img/dashboard_best_practice1.gif)  
Klicka på bilden för att spela upp igen.

## Lägg till interaktivitet för att uppmuntra till utforskning

### Visa filter

Filter underlättar för användare att specificera vilka data som ska visas i vyn.

Aktivera filter för ett fält:

- I Tableau Desktop – högerklicka på fältet i fönstret Data och välj **Visa filter**.
- I Tableau Server eller Tableau Cloud – i verktygsfältet klickar du på Visa/dölj kort > Filter.

Du kan anpassa varje filter efter olika typer av data. Till exempel kan du visa filter som flervalskryssrutor, envalsknappar eller listrutor. Du kan inkludera en sökknapp, alternativet att visa alla fält, null-kontroller och mycket annat. Du kan också redigera titeln för ett filter för att ge användarna tydliga anvisningar för hur de kan interagera med data.

![En tabell som visar vinst per segment för olika kategorier och underkategorier för möbler, kontorsmaterial och teknik.](/tableau/current/sv-se/pro/desktop/sv-se/Img/best-practice-viz-design7.png)

### Aktivera framhävning

Du kan använda knappen **Framhäv** i verktygsfältet för att ställa in framhävning mellan vyer. När framhävning har aktiverats framhäver ett val i en vy relaterade data i de andra vyerna. Du kan aktivera framhävning för alla fält eller välja ut vissa specifika fält. Mer information om de olika metoderna du kan använda för att framhäva data finns i [Framhävningsåtgärder](https://help.tableau.com/current/pro/desktop/sv-se/actions_highlight.htm).

Du kan även visa ett framhävningsverktyg som gör att kunderna kan framhäva delar av en vy baserat på vad de anger eller väljer.

Visa ett framhävningsverktyg:

1. Gå till arbetsbladet när vyn finns (eller välj Gå till blad från instrumentpanelen).
2. Högerklicka på fältet du vill framhäva –måste vara ett diskret fält – och välj Visa framhävningsverktyg:
    
    ![En tabell som visar vinst per segment, med snabbmenyn expanderad och alternativet Visa framhävningsverktyget valt och markerat.](/tableau/current/sv-se/pro/desktop/sv-se/Img/dashboard_best_practices4.png)
    
    I framhävningsverktyget kan användarna välja eller ange termer för att framhäva data i vyn:
    
    ![En tabell som visar vinst per segment, med söktext inmatad för konfigurationsalternativet Framhäv underkategori.](/tableau/current/sv-se/pro/desktop/sv-se/Img/dashboard_best_practices5.png)
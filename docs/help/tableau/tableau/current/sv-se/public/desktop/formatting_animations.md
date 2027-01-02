---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e624a60916a4a337e9ff1fcea84ecfda9897f4d24fa158732cb360e488a5df65
title: Formatera animeringar
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/formatting_animations.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/formatting_animations.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bf16cd63a92f8639928727d80390dc901d945f7838613a1b440cdcf3898f3f67
description: Format animations to highlight changing patterns and transitions in visualizations.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Formatera animeringar

Animera visualiseringar för att framhäva ändrade mönster i dina data, visa toppar och utstickare samt för att se klustring och separation av datapunkter.

Animeringar växlar visuellt mellan inställningar för filter, sortering och zoom, olika sidor och ändringar av åtgärder för filter, parameter och uppsättning. Visualiseringar animeras som svar på dessa ändringar, vilket gör att du på ett tydligare sätt ser hur data skiljer sig åt och därmed kan fatta underbyggda beslut.

## Förstå samtidiga och sekventiella animeringar

När du skapar animeringar kan du välja mellan två olika stilar: samtidiga eller sekventiella. Här är exempel på varje typ.

### Samtidiga animeringar

Standardalternativet samtidiga animeringar är snabbare och fungerar bra när du vill visa värdeförändringar i enklare diagram och instrumentpaneler.

![En Tableau-animering.](/tableau/current/sv-se/public/desktop/sv-se/Img/animations.gif)  
Klicka på bilden ovan för att spela upp animeringen igen.

### Sekventiella animeringar

Sekventiella animeringar tar längre tid men gör komplexa förändringar tydligare genom att presentera dem steg för steg.

![En sekventiell animering.](/tableau/current/sv-se/public/desktop/sv-se/Img/animations_sequential.gif)  
Klicka på bilden ovan för att spela upp animeringen igen.

## Animera visualiseringar i en arbetsbok

När du skapar en ny arbetsbok aktiveras animeringar för din visualisering som standard i Tableau. Du kan aktivera eller inaktivera animeringar på användar- och arbetsboksnivå.  

1. Välj Format > Animeringar.
2. Om du vill animera varje blad klickar du på På under Standard för arbetsbok. Gör sedan följande:
    - För Varaktighet väljer du en förinställning eller anger en anpassad varaktighet på upp till 10 sekunder.
    - För Stil väljer du Samtidiga för att spela upp alla animeringar på en gång eller Sekventiella för att tona ut markeringar, flytta och sortera dem och sedan tona in dem.
3. Om du vill åsidosätta standarder för arbetsbok för ett visst blad ändrar du inställningarna under Valt blad.
    
    **Obs!** I avsnittet Valt blad indikerar ”(Standard)” en inställning som automatiskt återspeglar den relaterade inställningen under Standard för arbetsbok.
    
    ![Rutan Animeringar med alternativ för att konfigurera animeringar på arbetsboks- eller bladnivå.](/tableau/current/sv-se/public/desktop/sv-se/Img/animations_pane.png)

Om du vill spela upp en animering igen klickar du på knappen Spela igen i verktygsfältet. Från knappen Spela igen kan du också välja i vilken hastighet animeringen ska spelas upp igen: faktisk hastighet, 2x hastigheten eller 1/2 hastigheten.

![Listrutemeny för knappen Spela igen för att välja uppspelningshastighet](/tableau/current/sv-se/public/desktop/sv-se/Img/replay_speed.png)

## Återställa animeringsinställningarna för en arbetsbok

Du kan återställa animeringar för att återställa en hel arbetsbok till standardinställningarna för animering. Observera att det här alternativet stänger av animeringar som standard.

1. Välj Format > Animeringar.
2. Klicka på Återställ alla blad mitt i rutan Animeringar.

## Inaktivera alla animeringar helt

När du skapar en ny arbetsbok är animeringar aktiverade som standard. Om du tycker att animeringar distraherar dig när du tittar på visualiseringar kan du inaktivera dem helt så att de aldrig spelas upp. (Det här är inte en systemomfattande inställning. Varje användare måste tillämpa den separat.)

- I Tableau Desktop väljer du Hjälp > Inställningar och prestanda och avmarkerar Aktivera animeringar.
- I Tableau Cloud eller Tableau Server klickar du på din profilbild eller dina initialer i det övre högra hörnet i webbläsaren och väljer Mina kontoinställningar. Bläddra sedan ner till längst ner på sidan, avmarkera Aktivera animeringar och klicka på Spara ändringar.

**Obs!** När animeringar är inaktiverade kan du fortfarande välja Format > Animeringar i redigeringsläget och justera inställningarna – men de kommer inte att ha någon effekt.

## Formatera decimaler för axelanimeringar

Om antalet decimaler för ett mätvärde är inställt på standardvärdet kan antalet decimaler som visas under axelanimeringen variera under axelanimeringen. Du kan undvika det genom att formatera antalet decimaler som visas för ett mätvärde. Mer information finns i [Formatera siffror och null-värden](https://help.tableau.com/current/pro/desktop/sv-se/formatting_specific_numbers.htm).

## Varför animeringar inte spelas upp

### Serveråtergivning

Animeringar spelas inte upp om en visualisering återges på serversidan. Använd de här metoderna för att se till att visualiseringar återges på en klients dator eller mobila enhet:

- [Minska visualieringens komplexitet](https://help.tableau.com/current/pro/desktop/sv-se/perf_visualization.htm) om du är en visualiseringsutvecklare.
- [Öka komplexitetströskeln för återgivning på klientsidan](https://help.tableau.com/current/server/sv-se/browser_rendering.htm) om du är en Tableau Server-administratör.

**Obs!** På datorer med lägre processorkraft kan animeringar verka hackiga, men användarna kan fortfarande interagera med visualiseringar utan fördröjningar i responsen.

### Webbläsare och funktioner som inte stöds

Animeringar stöds av alla webbläsare utom Internet Explorer.

Följande Tableau-funktioner animeras inte:

- kartor, polygoner och densitetsmarkeringar i webbläsare
- cirkeldiagrams- och textmarkeringar
- Rubriker
- prognoser, trender och referenslinjer
- sidhistorikspår (om en visualisering inkluderar dessa stänger du av animeringar för att undvika oväntat beteende).
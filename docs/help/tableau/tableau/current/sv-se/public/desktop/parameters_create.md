---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 897f78a2daa7841cf5dabb961a22dd9109168abaa6660544cf1fe512f6523733
title: Skapa parametrar
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/parameters_create.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/parameters_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0971f447a4db11458265cb9f5cf1b1237e795e9579dd417736aa5048f75db9e1
description: Create, edit, and use parameters in calculations, filters, and reference lines.
products:
  - Tableau Desktop
  - Tableau Public
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa parametrar

En parameter är en arbetsboksvariabel som till exempel ett nummer, ett datum eller en sträng som kan ersätta ett konstant värde i beräkningar, filter eller referenslinjer.

Du kan till exempel skapa ett beräknat fält som returnerar Sant om Försäljning är större än 500 000 USD, och som returnerar Falskt om den inte är det.Du kan ersätta det konstanta värdet ”500000” i formeln med en parameter.Sedan kan du använda parameterkontrollen och ändra tröskelvärdet i beräkningen dynamiskt.

Om du vill använda en parameter måste du:

1. Ställa in den inledande parametern.
2. Använda parametern i ett element som en beräkning, ett filter eller en referenslinje.
3. Justera parametervärdet genom att:
    - Visa parameterkontrollen
    - Använda en parameteråtgärd
    - Ställa in en dynamisk parameter som uppdateras automatiskt

## Skapa en parameter

Så här skapar du en parameter från rutan Data:

1. Klicka på listrutan högst upp till höger i rutan Data och välj Skapa parameter.
    
    ![En snabbmeny med alternativ för att gruppera, sortera, dölja och expandera data.Alternativen Skapa parameter, Gruppera efter datakällstabell och Sortera efter namn är markerade.](/tableau/current/sv-se/public/desktop/sv-se/Img/DPVcreate-parameter-contextmenu.png)
2. Ge fältet ett namn i dialogrutan Skapa parameter.
    
    ![Fönstret Skapa parameter med fält för namn, datatyp, aktuellt värde, tillåtna värden och visningsformat.](/tableau/current/sv-se/public/desktop/sv-se/Img/DPVname-parameter.png)
3. Ange datatypen för de värden som är giltiga:
    
    ![Fönstret Egenskaper för anpassning av datatyper, med listrutemenyn Datatyp expanderad och alternativet Heltal valt.](/tableau/current/sv-se/public/desktop/sv-se/Img/DPVspecify-datatype.png)
4. _Valfritt:_ Ange ett aktuellt värde.Det här är parameterns standardvärde.
5. _Valfritt:_ Ange ett värde för när arbetsboken öppnas.
6. Ange det visningsformat som ska användas i parameterkontrollen (endast Tableau Desktop).
    
    ![Fönstret Egenskaper för anpassning av visningsformatet för numeriska data.](/tableau/current/sv-se/public/desktop/sv-se/Img/DPVdisplayformat.png)
7. Ange hur värden kan användas med parametern.Du kan välja bland följande alternativ:
    
    - Alla: Parameterkontrollen är ett enkelt textfält.
    - Lista: Parameterkontrollen visar en lista med möjliga värden som du kan välja mellan.
        - Om du väljer Lista måste du ange listan med värden.Klicka i den vänstra kolumnen och skriv listan med värden. Du kan också lägga till medlemmar i ett fält eller klistra in från Urklipp genom att välja Lägg till värden från.
            
            ![Ett fönster med alternativ för att lägga till värden.](/tableau/current/sv-se/public/desktop/sv-se/Img/DPV-Addvaluesfrom-FIXED.png)
    - Intervall: Du kan välja värden inom ett bestämt intervall med parameterkontrollen.
        - Om du väljer Intervall måste du ange ett minsta värde, ett största värde och en stegstorlek.Stegstorleken styr hoppen mellan värdena, du kan till exempel välja varje siffra (5, 6, 7 ...) eller gå från 5 till 10 till 15.
    
    Vilka alternativ som är tillgängliga beror på datatypen.En strängparameter har till exempel inte stöd för Intervall.
    
    Om du vill uppdatera parameterns lista med värden (eller domän) när arbetsboken öppnas väljer du Lista eller Intervall följt av När arbetsboken öppnas.Tänk på att vissa alternativ är nedtonade, eftersom värdena hämtas dynamiskt från datakällan till arbetsboken.
8. Klicka på OK när du är klar.

Nu visas parametern i avsnittet Parametrar längst ned i rutan Data.

![Delen Parametrar av rutan Data.](/tableau/current/sv-se/public/desktop/sv-se/Img/DPV-parameter-in-datapane.png)

## Redigera en parameter

Du kan redigera parametrar i rutan Data eller med parameterkontrollen.Redigering är till för sådant som att ändra det tillåtna intervallet eller datatypen.Om du bara vill ändra värdet eller en parameter använder du parameterkontrollen.Läs mer i [Visa en parameterkontroll i visualiseringen](#Show).

Så här redigerar du en parameter:

1. Gör något av följande:
    - Högerklicka på parametern i rutan Data och välj Redigera.
    - Välj Redigera parameter på menyn för parameterkontrollen.
2. Gör önskade ändringar i dialogrutan Redigera parameter.
3. Klicka på OK.Parametern uppdateras liksom alla element som använder den.

### Ta bort en parameter

Om du vill ta bort en parameter högerklickar du i rutan Data och väljer Ta bort.Alla beräknade fält som använder den borttagna parametern blir ogiltiga.

## Använda en parameter

En parameter utför inget förrän den kopplas till ett element i en visualisering. Parametrar kan användas i beräkningar, filter och referenslinjer.Parametrar är globala i arbetsboken och kan användas i alla arbetsblad.

När ett element hänvisar till en parameter ska du se till att du [Visa en parameterkontroll i visualiseringen](#Show) (eller ställer in en parameteråtgärd eller en dynamisk parameter).Om det inte finns något sätt att ändra värdet på parametern har du ingen nytta av att konfigurera den överhuvudtaget.

### Använda en parameter i en beräkning

Genom att använda en parameter kan du ändra värden i en beräkning på ett dynamiskt sätt.I stället för att manuellt redigera beräkningen (och alla beräkningar som använder den) kan du använda en parameter.När du sedan vill ändra värdet öppnar du parameterkontrollen och ändrar värdet, så uppdateras alla beräkningar som använder den parametern.

Om du vill använda en parameter i en beräkning skriver du namnet på parametern så visas den i de föreslagna alternativen, precis som när du skriver ett fältnamn. Du kan också dra parametern från rutan Data och släppa den i beräkningsredigeraren.

![En beräknad fältruta med en IF-sats som inkluderar en parameter i beräkningen.](/tableau/current/sv-se/public/desktop/sv-se/Img/parameter_in_calculation.png)

### Använda en parameter i ett filter

Genom att använda en parameter kan du ändra värden i ett filter av typen ”översta n” på ett dynamiskt sätt.I stället för att manuellt ange antalet värden som ska visas i filtret kan du använda en parameter.Du hittar en lista över parametrar i listrutorna på fliken Övre i dialogrutan Filter.Välj den parameter som du vill använda i filtret.

![En filtermeny med alternativ för filtrering efter fält eller parameter.](/tableau/current/sv-se/public/desktop/sv-se/Img/parameters_filters1.png)

### Använda en parameter i en referenslinje

Genom att använda en parameter kan du ändra referenslinjer, band eller rutor på ett dynamiskt sätt.Till exempel kan du referera till en parameter i stället för att visa en referenslinje på en fast plats på axeln.Sedan kan du använda parameterkontrollen för att flytta referenslinjen.

Du hittar en lista över parametrar i listrutan **Värde** i dialogrutan Lägg till referenslinje, band eller ruta.Välj den parameter som du vill använda.Referenslinjen dras vid det aktuella värdet som angetts av parametern.

![Dialogrutan Redigera referenslinje, band eller ruta, med alternativ för att infoga en parameter i ett värde.](/tableau/current/sv-se/public/desktop/sv-se/Img/parameters_referencelines1.png)

## Visa en parameterkontroll i visualiseringen

Parameterkontrollen är ett arbetsbladskort där du kan ändra parametervärdet.Precis som filterkort har parameterkontroller kontroller som ändrar vyn.Du kan öppna parameterkontroller i arbetsblad och på instrumentpaneler, och de tas med när du sparar innehåll till webben eller när du publicerar till Tableau Server.

Öppna parameterkontrollen genom att högerklicka (Ctrl-klicka på Mac) på parametern i rutan Data och sedan välja Visa parameter.

![Alternativet Visa parameter i listrutemenyn.](/tableau/current/sv-se/public/desktop/sv-se/Img/example_parameters13.png)

Precis som andra kort har parameterkontroller en meny som du kan öppna från listrutan högst upp till höger på kortet.På den här menyn kan du anpassa hur kontrollen visas.Du kan till exempel visa en lista med värden som alternativknappar, en kompakt lista, ett reglage eller ett fält av typen Fyll i.

Vilka alternativ som är tillgängliga på den här menyn beror på parameterns datatyp och på vilka värden den har stöd för: alla, en lista eller ett intervall med värden.

![Dialogrutan Redigera parameter med alternativ för att visa titel och välja parametertyp. Reglaget är valt.](/tableau/current/sv-se/public/desktop/sv-se/Img/parameters13.png)

## Skapa en dynamisk parameter

### Parameteråtgärder

Du kan göra parametrar mer dynamiska och interaktiva genom att använda dem i [Parameteråtgärder](https://help.tableau.com/current/public/desktop/sv-se/actions_parameters.htm).Om du gör det kan användarna ändra ett parametervärde genom att interagera direkt med en visualisering, till exempel genom att klicka på eller välja en markering.

### Dynamiskt aktuellt värde

Du kan skapa en parameter som kan uppdatera sitt aktuella värde automatiskt till resultatet av en beräkning, en lista med värden (baserat på ett fält) eller ett intervall med värden.Den här uppdateringen utförs varje gång arbetsboken öppnas eller när du väljer Uppdatera på datakällans snabbmeny.

**Använda en beräkning som aktuellt värde för en parameter**

Om det aktuella värdet är resultatet av en beräkning måste det vara en vyoberoende beräkning med ett värde.Om beräkningens resultat kan vara mer än ett värde kan arbetsboken inte välja ett standardvärde.Beräkningen måste också vara vyoberoende så att värdet inte ändras när visualiseringen ändras.

För att åstadkomma det kan du använda ett uttryck med en fast detaljnivå (FIXED LOD) som inte är beroende av visualiseringens struktur. Alla delar av beräkningen måste finnas inuti FIXED LOD-uttrycket.Om du använder ett FIXED LOD-uttryck som standardvärde och använder kontextfilter, så återges inte kontextfiltren med den dynamiska parametern.

Mer information om LOD-uttryck finns i [Skapa LOD-uttryck i Tableau](https://help.tableau.com/current/public/desktop/sv-se/calculations_calculatedfields_lod.htm).

Obs! Vi rekommenderar att du inte använder en dynamisk parameter i ett dataextraktionsfilter eftersom det påverkar prestandan.Om du använder en dynamisk parameter för ett dataextraktionsfilter måste Tableau först bearbeta alla data för att bestämma parameterns värde och därmed vilka data som ska filtreras.Om du till exempel använder ett dynamiskt parameterfilter för att returnera de senaste 30 dagarnas data, utvärderar Tableau hela datakällan för att hitta och filtrera de senaste 30 dagarnas data.Detta resulterar i sämre prestanda och längre inläsningstid.

## Felsöka parametrar

Nedan beskrivs några scenarier då ett förvalt parametervärde eller en uppdaterbar lista med parametervärden (domän) inte uppdateras som väntat:

- Standardfältet returnerar ett värde vars data är inkompatibla med parameterns datatyp.
- Standardfältet för parameterns aktuella värde returnerar inte ett enskilt värde.
- Standardfältet returnerar null.
- Standardfältet finns i en datakälla som inte är ansluten.
- Standardfältet finns i en datakälla som inte är kombinerad.
- Standardfältet har tagits bort.
- Användaren avbryter frågan till datakällan när Tableau försöker ansluta.

I Tableau Desktop utvärderas dessa frågor när arbetsboken öppnas och Tableau ansluter till fältens datakällor för första gången.Du kan också utvärdera frågorna genom att uppdatera datakällan.Det gör du genom att trycka på F5 eller genom att öppna datakällans snabbmeny och välja Uppdatera.I Tableau Server och Tableau Cloud kan du uppdatera datakällan genom att klicka på knappen Uppdatera datakälla i verktygsfältet.Glöm inte att i detta fall så beror värdet som returneras på serverns cachelagringsprinciper.

Om standardfälten inte returnerar några värden beter sig parametern så här:

- Det aktuella värdet behåller det senaste giltiga värdet.
- Listan med värden är tom, eftersom Tableau inte serialiserar värdena som returneras från frågan i arbetsboken.

För att parametern ska tilldelas det aktuella värdet måste det finnas i listan med värden.Om listan med värden är tom tilldelas parametern ett reservvärde baserat på datatypen: 1 för integer (heltal), 1,0 för float (flyttal), ”” för string (sträng) och det aktuella datumet för date (datum) och datetime (datum/tid).

## Andra artiklar i det här avsnittet
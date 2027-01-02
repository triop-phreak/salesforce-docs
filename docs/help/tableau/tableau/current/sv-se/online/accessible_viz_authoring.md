---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6b51798701ccf3ad37a517b2a1a7d913f00ea1a8c9fe719f9cd302256fcef546
title: Utveckla visualiseringar med hjälpmedelsteknik
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/accessible_viz_authoring.md
canonical_url: https://help.tableau.com/current/online/sv-se/accessible_viz_authoring.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 32d8993a2cbb32b63bcd43ae506520155795c0e9f32e5fcbb2517d5c2dac3847
description: Author and edit Tableau visualizations using only a keyboard with assistive technologies and screen readers.
---
[Hoppa till huvudinnehåll](#main-content)

# Utveckla visualiseringar med hjälpmedelsteknik

Från och med Tableau 2026.1 kan du skapa och redigera visualiseringar i Tableau Cloud och Tableau Public med bara tangentbordet. Med tangentbordsfunktionerna kan användarna skapa innehåll utan någon mus, vilket innebär att de som använder skärmläsare eller tangentbordsnavigering får en mer enhetlig upplevelse. Tableau visar meddelanden medan du navigerar, så att du säkert ska uppfatta vilken del av gränssnittet som är i fokus.

## Skapa en vy med tangentbordet

Du kan navigera i rutan Data, lägga till fält i visualiseringen och ordna om objekt på hyllorna med vanliga tangentbordskommandon.

### Lägga till fält i arbetsbladet från rutan Data

1. Använd Tabb för att växla fokus till rutan Data.
2. Använd uppåt\- och nedåtpilarna för att navigera i listan med fält.
3. Om du vill markera eller avmarkera ett fält trycker du på blanksteg. Om du vill markera ett fält och öppna dess snabbmeny trycker du på Retur.

Med hjälp av snabbmenyn kan du placera fältet exakt där du vill i visualiseringen.

1. Välj Lägg till på snabbmenyn.
2. Använd piltangenterna för att välja den plats där du vill placera fältet. När du navigerar genom platserna med piltangenterna visas en orange fokusindikator på målområdena, till exempel på hyllan Kolumner eller kortet Sidor.
3. Tryck på blanksteg för att släppa objektet på den valda platsen. Fältet läggs till i vyn och visualiseringen uppdateras omedelbart.

När fältet släpps på den valda platsen återgår fokus till rutan Data.

Om du vill avbryta en åtgärd eller stänga snabbmenyn utan att göra något val kan du trycka på Esc. Då återgår fokus till fältet i rutan Data.

Du kan också skapa visualiseringar med tangentbordet genom att interagera med panelen Visa mig. Mer information om hur du skapar en vy med Visa mig finns i [Använda Visa mig för att starta en vy](https://help.tableau.com/current/pro/desktop/sv-se/buildauto_showme.htm).

### Konfigurera alternativ för korten Filter och Markeringar

När du släpper ett fält på något av korten Filter eller Markeringar måste du utföra ytterligare några steg.

#### För kortet Filter:

1. Släpp fältet på kortet Filter. Dialogrutan för filterkonfiguration öppnas.
2. Använd Tabb för att växla mellan avsnitten i filterdialogrutan (t.ex. Allmänt eller Villkor).
3. Tryck på Retur för att öppna ett avsnitt eller en lista med alternativ.
4. Navigera bland de tillgängliga alternativen med hjälp av piltangenterna.
5. Tryck på Retur igen för att välja objekten som du vill filtrera.
6. När filtret har konfigurerats trycker du på Tabb tills du kommer till önskad åtgärdsknapp (t.ex. Återställ, Använd, Avbryt eller OK).
7. Tryck på Retur för att bekräfta ditt val. Filtret sparas och dialogrutan stängs automatiskt.

#### För kortet Markeringar:

1. Släpp önskat fält på kortet Markeringar.
2. Använd piltangenterna för att välja önskad visuell egenskap för kodning (t.ex. Färg, Storlek, Etikett).
3. Tryck på blanksteg för att placera fältet på den kodningsrutan.

##### Så här konfigurerar du inställningarna för ett befintligt fält på kortet Markeringar:

1. Se till att det relevanta kortet eller fältet är i fokus och tryck sedan på Enter för att öppna snabbmenyn som har fler visualiseringsalternativ.
2. Använd Tabb för att växla mellan de olika inställningarna på menyn. På kortet Färg kan du till exempel Växla mellan Redigera färger, Opacitet, Kantlinje och Halo.
3. Med inställningen i fokus kan du justera värdet med hjälp av piltangenterna. Om du t.ex. har Opacitet i fokus använder du vänster\- eller nedåtpilarna för att minska opaciteten och höger \- eller uppåtpilarna för att öka den.

### Interagera med fält i visualiseringen med tangentbordet

Ett fält som har placerats på en visualisering kallas ofta för ”pill” eller ett piller på engelska. Du kan flytta fält till andra platser, kopiera dem till andra platser och ta bort dem från visualiseringen, men tangentbordskommandona skiljer sig åt något.

1. Använd Tabb för att navigera genom arbetsbladet tills fältet som du vill interagera med är i fokus.
2. Tryck på Enter för att öppna snabbmenyn för fältet.
3. Använd piltangenterna för att navigera till nästa åtgärd du vill utföra, till exempel Flytta till eller Kopiera till, och tryck sedan på Enter igen.
4. Om du flyttar eller kopierar fältet kan du använda piltangenterna för att välja platsen där du vill placera fältet. När du navigerar genom platserna med piltangenterna visas en orange fokusindikator på målområdena.
5. Tryck på blanksteg för att flytta eller kopiera objektet till den valda platsen.
6. Om du ska ta bort ett fält från visualiseringen använder du piltangenterna för att navigera till Ta bort och trycker sedan på Retur.

Fokus ligger fast. Om du till exempel har kopierat ett fält till hyllan Rader kommer fokus att ligga kvar på hyllan Rader.

## Tangentbordskommandon för redigering

### Tangentbordskommandon för visualiseringsutveckling

Använd följande tangentbordskommandon för att skapa visualiseringar utan mus.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Åtgärd</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Tangenttryckningar</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Flytta fokus framåt genom visualiseringselementen</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Tabb</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Flytta fokus bakåt genom visualiseringselementen</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Skift+Tabb</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Välj och öppna en snabbmeny</p><p>Utöka eller minimera ett kort</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Retur </span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Öppna snabbmenyn</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Enter</span> eller <span class="uicontrol">Skift+F10</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Markera eller avmarkera ett objekt i schemat</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Blanksteg</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Flytta fält åt vänster</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Ctrl+vänsterpil</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Flytta fält åt höger</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Ctrl+högerpil</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Avbryt åtgärden och återgå till den senaste platsen</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><span class="uicontrol">Esc</span></td></tr></tbody></table>

### Dra och släpp med tangenttryckningar

Använd följande tangentbordskommandon för att dra och släppa objekt utan mus.

| Åtgärd | Tangenttryckningar |
| --- | --- |
| Gå in i dra-och-släpp-läge | Tryck på Enter på en destination (t.ex. Kolumner) via snabbmenyn |
| Flytta framåt | Höger- eller nedåtpil |
| Flytta bakåt | Vänster- eller uppåtpil |
| Släpp objekt | Blanksteg |
| Avbryt | Esc |

### Genomgång: Lägga till ett fält i arbetsbladet med tangentbordet i tre steg

**Steg ett:** Använd piltangenterna för att navigera till ett fält i rutan Data och tryck sedan på Enter för att markera det och öppna dess snabbmeny.  
![Rutan Data i Tableau med en dimensionen som heter Genre vald.](/tableau/current/sv-se/online/sv-se/Img/accessible_authoring_step1.png)  

**Steg två:** Navigera bland alternativen med piltangenterna och tryck sedan på Enter. Du kan till exempel flytta markeringen till Lägg till och trycka på Enter.  
  
![Rutan Data i Tableau med Genre vald. Snabbmenyn för Genre är öppen och fokus ligger på ”Blad (automatiskt)”.](/tableau/current/sv-se/online/sv-se/Img/accessible_authoring_step2.png)

**Steg tre**: Använd piltangenterna för att navigera till önskad plats för fältet, till exempel Blad (automatiskt) och tryck sedan på Enter.  
  
![Tableau-arbetsytan, där en tabell nu skapas efter stegen för att skapa en visualisering har utförts.](/tableau/current/sv-se/online/sv-se/Img/accessible_authoring_step3.png)

En visualisering med fältet skapas automatiskt och placeras på den mest logiska platsen utifrån datatypen och den aktuella vyn.

## Skapa en instrumentpanel med tangentbordet

Du kan lägga till och ta bort arbetsblad från instrumentpaneler, navigera på dem och öppna snabbmenyer på dem. Allt detta gör du med vanliga tangentbordskommandon.

### Så här fungerar tangentbordsfokus på instrumentpaneler

Med Tabb och Skift + Tabb flyttar du mellan instrumentpanelens huvudområden i läsordning:

1. Verktygsfält
2. Vänster ruta (rutan Data, rutan Analys eller rutan Instrumentpanel)
3. Panelens arbetsyta eller, på ett arbetsblad, hyllorna och kortet Markeringar
4. Bladflikar

Varje huvudområde fungerar som ett enda tabbstopp. När du har fokus på ett område kan du navigera mellan dess alternativ – som verktygsfältsknappar – med hjälp av piltangenterna. Du aktiverar eller väljer det markerade alternativet genom att trycka på Retur eller blanksteg, och du kan gå tillbaka till föregående navigeringsnivå genom att trycka på Esc.

### Välja och utforska zoner på en instrumentpanel

Varje objekt på en instrumentpanel, som ett blad, ett filter, en förklaring eller en behållare, är en zon. Zonkontrollerna visas först när du har valt zonen.

1. Tryck på tabbtangenten för att flytta fokus till en zon. Zoner nås i layoutordning, med behållare före objekten i dem.
2. Tryck på blanksteg för att välja zonen. Zonmenyknappen och draghandtaget visas.
3. Tryck på tabbtangenten för att flytta från zonen till dess draghandtag och sedan till zonmenyknappen. Använd piltangenterna för att gå mellan zonmenyknapparna.
4. Tryck på Retur för att gå in i zonen och arbeta med dess innehåll, till exempel en filterkontroll. Använd piltangenterna för att flytta runt i den.
5. Tryck på Esc för att lämna zoninnehållet. Tryck på Esc igen för att avmarkera zonen.
6. Tryck på Ctrl+Retur för att öppna zonens snabbmeny från zonen.

### Lägga till ett blad eller objekt på en instrumentpanel

1. Använd piltangenterna i den vänstra rutan för att navigera till ett blad eller instrumentpanelsobjekt och tryck på Retur för att öppna dess meny.
2. Använd uppåt\- och nedåtpilarna för att navigera till och sedan välja Lägg till i och tryck på Retur.
3. Välj ett mål:
    
    Instrumentpanel (automatiskt) placerar objektet med hjälp av Tableaus automatiska placering.
    
    Sektionszoner i instrumentpanelen placerar arbetsbladet på en specifik plats som du väljer.
4. Om du har valt en specifik plats använder du piltangenterna för att flytta mellan giltiga släppositioner. Vänster\- eller uppåtpilen flyttar bakåt och höger\- eller nedåtpilen flyttar framåt. Förflyttningen börjar inte om från början, och Tableau varnar dig när du når start- eller slutpositionen.
5. Tryck på blanksteg eller Retur för att släppa eller tryck på Esc för att avbryta.

När du flyttar meddelar Tableau varje position, till exempel: ”B3 till C5. Inuti lodrät behållare. Till vänster om diagrammet Försäljning. Ovanför vinsttabellen.” Positionen är en cell i ett rutnät på 26 × 26 över instrumentpanelen. Efter att du har släppt informerar Tableau om eventuella relaterade förklaringar eller kontroller som har lagts till, till exempel ”Filterkontroll för Sändningstyp har lagts till för dubbel axel”.

Fokus återgår till det objekt du drog från eller till det objekt du flyttade när du släpper eller avbryter.

### Tangentbordskommandon för instrumentpanelsutveckling

| Åtgärd | Tangenttryckningar |
| --- | --- |
| Flytta mellan områden, zoner, draghandtag och zonmeny | Tabb eller Skift + Tabb |
| Markera eller avmarkera en zon; aktivera knappen med fokus | Blanksteg |
| Flytta till zoninnehållet; aktivera knappen med fokus | Retur |
| Lämna zoninnehållet; därefter avmarkera zonen | Esc |
| Flytta inom zoninnehållet eller mellan zonmenyknappar | Piltangenter |
| Öppna zonens snabbmeny | Ctrl+Retur |

### Genomgång: Lägga till ett arbetsblad på en instrumentpanel med tangentbordet i tre steg

**Steg ett:** Använd piltangenterna för att navigera till ett arbetsblad i rutan Data och tryck sedan på Retur för att markera det och öppna dess snabbmeny.  
  
![Ett instrumentpanelsgränssnitt som visar en snabbmeny för ett blad.](/tableau/current/sv-se/online/sv-se/Img/dashboard_auth_step1_489x314.png)

**Steg två**: Navigera till Lägg till i med piltangenterna och tryck på Retur.  
  
![Ett instrumentpanelsgränssnitt som visar utökade alternativ för automatisk zonplacering och zonplacering sida vid sida.](/tableau/current/sv-se/online/sv-se/Img/dashboard_auth_step2_489x288.png)

**Steg tre**: Välj en målplacering, till exempel Instrumentpanel (automatiskt) med piltangenterna och tryck sedan på Retur.  
  
![En instrumentpanel med ett arbetsblad som visas på den.](/tableau/current/sv-se/online/sv-se/Img/dashboard_auth_step3_494x339.png)

Tableau lägger automatiskt till arbetsbladet på instrumentpanelen och släpper det på den mest logiska platsen.
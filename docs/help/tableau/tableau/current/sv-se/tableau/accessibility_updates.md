---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d3230d22ef603ca9ac484c6783cda0817a3c15c27ed85407c01e29ed8ae27e1c
title: Tillagda tillgänglighetsförbättringar efter version
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/tableau/accessibility_updates.md
canonical_url: https://help.tableau.com/current/tableau/sv-se/accessibility_updates.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fdeeaa72daa68f02dcc3879c5429c355eb2c531b3cd38348871f02288887ac6a
description: Obs! Om du vill visa alla funktioner som lagts till i Tableau efter version använder du Tableaus versionsnavigator
---
[Hoppa till huvudinnehåll](#main-content)

# Tillagda tillgänglighetsförbättringar efter version

> [!TIP]
> 
> **Obs!** Om du vill visa alla funktioner som lagts till i Tableau efter version använder du [Tableaus versionsnavigator](https://help.tableau.com/current/tableau/sv-se/whatsnew_all.htm).

## Tillgänglighetsförbättringar som lagts till i Tableau 2026.3

### Utökade Viewer-styrda teman

Viewer-styrda teman utökas till att omfatta visualiseringar.Viewer-användare kan välja mellan ljust och mörkt läge, där visualiseringarna automatiskt anpassar sig till den mörka versionen med utvecklarens valda färger.

### Utveckla instrumentpaneler som är tillgängliga för alla

Utvecklare kan nu navigera i behållare och placera element på arbetsytan med hjälp av ett nytt alfanumeriskt rutnät som utformats för hjälpmedelsteknik.Med den här uppdateringen blir det enklare för användare som använder skärmläsare att förstå den rumsliga layouten och följa ändringar på arbetsytan i realtid.

## Tillgänglighetsförbättringar som lagts till i Tableau 2026.2

### Viewer-styrda teman

Kunder kan välja om Tableaus gränssnitt ska visas i mörkt eller ljust läge.I den här första versionen gäller detta endast verktygsfältet och navigeringsområdena.

### Utökad tillgänglighet för visualiseringsutveckling

Vid utveckling av visualiseringar kan utvecklare använda en snabbmeny på varje objekt i rutan för instrumentpanelsutveckling för att flytta objekt till arbetsytan utan någon mus.Den här uppdateringen lägger till stöd för ytterligare släppmål på instrumentpanelens arbetsyta.

## Tillgänglighetsförbättringar som lagts till i Tableau 2026.1

### Tillgänglighet för visualiseringsutveckling

Utvecklare kan nu bygga webbaserade visualiseringar och ordna fält enbart med hjälp av ett tangentbord och en skärmläsare.Den här uppdateringen erbjuder en konsekvent tillgänglighetsupplevelse för våra kunder genom att ge användare möjlighet att generera insikter utan att använda mus.

## Tillgänglighetsförbättringar som lagts till i Tableau 2025.3

### Alt-text för filter

Utvecklare kan tillhandahålla kontext för vad ett filter ändrar i en instrumentpanel eller visualisering till personer som använder skärmläsare.

Så här lägger du till alt-text för ett filter:

1. Välj Arbetsblad i verktygsfältet och därefter Tillgänglighet.
2. Välj önskat filter i listrutan Filtrera alternativtext.
3. Ange alt-texten i rutan.
4. Välj OK.

### Val av skärmläsarmeddelande

Tableau Cloud-, Tableau Server- och Tableau Public-utvecklare kan nu anpassa hur hjälpmedelsteknik läser upp markeringar i en visualisering.De kan välja att använda antingen markeringsmetadata eller markeringsverktygstips för dessa meddelanden.Som standard läser skärmläsare upp markeringsmetadata, ett beslut vi har fattat eftersom inte alla visualiseringar innehåller verktygstips.

Så här väljer du verktygstips för markeringar för skärmläsarmeddelanden:

1. Välj Arbetsblad i verktygsfältet och därefter Tillgänglighet.
2. Markera rutan Använd markeringsverktygstips för alt-text i markeringar.
3. Välj OK.  
      
    ![Dialogrutan Tillgänglighet med bildtexter för att lägga till alt-text för filter (1) och använda markeringsverktygstips för alt-text för markeringar (2).](/tableau/current/sv-se/tableau/sv-se/Img/alt_text_for_filters.png)  
    (1) Använd alt-text för filter.
    
    (2) Ändra val av skärmläsarmeddelande.

## Tillgänglighetsförbättringar som lagts till i Tableau 2025.1

### Utföra åtgärder i visualiseringar

Användarna kan nu behålla, utesluta och sortera data i verktygstips.De kan också markera och framhäva markeringar i en visualisering utan mus.

Tack vare möjligheten att utföra åtgärder i visualiseringar utan någon mus kan fler utforska, förstå och agera utifrån data.Du kan behålla, utesluta och framhäva specifika markeringar med hjälp av blankstegstangenten, returtangenten och piltangenterna.  
  
![Ett tangentbord används för att navigera i en markering där du kan välja att endast behålla eller utesluta en markering.](/tableau/current/sv-se/tableau/sv-se/Img/access_actions.png)  
  

### Tillgänglighet för datamodeller

Med den här uppdateringen kan användarna använda tangentbordet för att flytta mellan tabeller och relaterade fält i datamodellen med hjälp av piltangenterna och tabbtangenten.En skärmläsare läser upp information i verktygstips och information om de tabeller som du har valt.När det gäller relationer bidrar skärmläsaren med sammanhang.Den talar om vilka tabeller du ska navigera till beroende på relationens ursprungstabell.  
  
![Ett tangentbord används för att flytta mellan tabeller och fält i Tableaus relationsdatamodell.](/tableau/current/sv-se/tableau/sv-se/Img/access_data_model.png)  
  

### Tillgänglighetsinställningar: Anpassa när informationsaviseringar stängs automatiskt

Som standard stängs aviseringar med icke-kritisk information automatiskt efter 5 sekunder.Med den här uppdateringen kan du ändra inställningen så att du förlänger tiden innan icke-kritiska aviseringar stängs automatiskt eller ändra inställningen så att de aldrig stängs automatiskt.  
  
![En tillgänglighetsinställning i Tableau Cloud där användaren kan välja att inte stänga icke-kritiska aviseringar automatiskt.](/tableau/current/sv-se/tableau/sv-se/Img/access_settings.png)  
  

- Om du vill ändra den här inställningen går du till Mina kontoinställningar i Tableau Cloud.
- Välj fliken Inställningar och gå till avsnittet Tillgänglighet.
- Markera eller avmarkera rutan för att automatiskt stänga icke-kritiska aviseringar.
- Använd piltangenterna för att förlänga eller förkorta tiden innan icke-kritiska aviseringar stängs.

## Tillgänglighetsförbättringar som lagts till i Tableau 2024.3

### Visualiseringsnavigering: alla typer av onlinevisualiseringar

Användare kan nu navigera bland markeringar i alla typer av onlinevisualiseringar i Tableau Cloud med hjälp av ett tangentbord och andra hjälpmedel.

Gå till en visualisering och tryck på Retur för att aktivera upplevelsen.

1. Välj Retur igen för att navigera bland markeringarna.
2. Använd piltangenterna för att navigera mellan rubriker, kolumner och rader.

Ytterligare ett navigeringsalternativ visas om din visualisering har en dubbel axel eller är ett punktdiagram eller en karta.Använd pilarna för att flytta fokus till en grupp markeringar och välj Retur för att navigera bland markeringarna i gruppen.

1. Tryck på Esc för att lämna texttabellen.

## Tillgänglighetsförbättringar som lagts till i Tableau 2024.2

### Visualiseringsnavigering: alla linjära visualiseringar

Användare kan nu använda tangentbordet för att navigera bland markeringar i vissa visualiseringar, bland annat stapel- och linjediagram, kombinationsdiagram och färgdiagram.Visualiseringar som inte ingår är punktdiagram och kartor.En kund som använder skärmläsare får informationen för varje verktygstips uppläst.

Linjära visualiseringar, till exempel linjediagram, följer en naturlig läsordning.  
  
![En linjär visualisering av ett linjediagram.](/tableau/current/sv-se/tableau/sv-se/Img/linegraph.png)

Icke-linjära visualiseringar, till exempel punktdiagram, följer inte någon naturlig läsordning.  
  
![En icke-linjär visualisering av ett punktdiagram.](/tableau/current/sv-se/tableau/sv-se/Img/scatterplot.png)  

Om du vill aktivera detta går du bara till en texttabell.

1. Välj Retur för att komma åt visualiseringen.
2. Välj Retur igen för att navigera bland markeringarna.
3. Där använder du piltangenterna för att navigera mellan kolumner, rader och rubriker.

## Tillgänglighetsförbättringar som lagts till i Tableau 2024.1

### Visualiseringsnavigering: texttabeller

Användare kan nu använda enbart ett tangentbord och hjälpmedelsteknik för att navigera bland markeringarna i en texttabell.En kund som använder skärmläsare får informationen för varje verktygstips uppläst.

Om du vill aktivera detta går du bara till en texttabell.

1. Välj Retur för att komma åt visualiseringen.
2. Välj Retur igen för att navigera bland markeringarna.
3. Där använder du piltangenterna för att navigera mellan kolumner, rader och rubriker.

Vi har uppdaterat Visa data så att du kan öppna det med Skift + Retur.

## Tillgänglighetsförbättringar som lagts till i Tableau 2023.3

### Redigerbar alt-text

Användare har nu tre ingångspunkter för att redigera alt-text i Tableau Cloud och Tableau Server.Utöver kalkylbladet och dataguiden har instrumentpanelerna nu en snabbmeny för visualisering.  
  
![En snabbmeny för visualisering på en instrumentpanel med menyalternativet Tillgänglighet markerat.](/tableau/current/sv-se/tableau/sv-se/Img/accessibility_dashboardcontext.png)

Den här funktionen finns nu i Tableau Desktop med alla tre ingångspunkter.

Alt-text påverkar bara visualiseringar som återges online.

## Tillgänglighetsförbättringar som lagts till i Tableau 2023.2

### Förbättringar av tillgänglighet för kort

Innehållsmetadata har flyttats till en widget där de är lättare att hitta.Vi har också lagt till fullständig tangentbordsnavigering (inklusive urval och gruppåtgärder) i rutnätsvyn.De här åtgärderna är nu tillgängliga i mobilenhetens webbläsare.Vi har korrigerat fokusindikatorn så att kunderna kan navigera tryggt i innehållet.

### Redigerbar alt-text

Användare kan nu redigera den automatiskt genererade alt-texten i Tableau Cloud och Tableau Server.Detta gör de via Dataguiden och menyn Arbetsblad.  
  
![Dialogrutan för redigering av alt-text som nås via Dataguiden.](/tableau/current/sv-se/tableau/sv-se/Img/accessibility_alttext.png)

## Tillgänglighetsförbättringar som lagts till i Tableau 2023.1

### Automatiskt genererad alt-text

Nu finns det automatiskt genererad alt-text i visualiseringar för kunder som använder skärmläsare.Alt-texten genereras från en formel som inkluderar titel, visualiseringstyp och information om kolumner och rader.

### Vänster funktionsnavigering

Vi har tagit bort duplicering av etiketter och lagt till sammanhang.

## Tillgänglighetsförbättringar som lagts till i Tableau 2022.4

### Länkar för miniatyrkort

Vi har ersatt komplexa webbadresser på kortminiatyrer med namnet på innehållet.I stället för att skärmläsaren läser upp ”https://help.tableau.com/current/pro/desktop/sv-se/accessibility\_dashboards.htm” läser den upp ”Skapa instrumentpaneler som är tillgängliga för alla”.

## Tillgänglighetsförbättringar som lagts till i Tableau 2021.3

### Ordning vid tangentbordsnavigering

Vi har uppdaterat standardnavigeringen för visualiseringar så att den går från vänster till höger, uppifrån och nedåt.Vi har också lagt till en manuell process för att uppdatera flikordningen.Det här hjälpdokumentet innehåller ytterligare anvisningar.

### Färgpaletter med hög kontrast

Vi har lagt till färgpaletter med hög kontrast för visualiseringar.  
  
![Dialogrutan Redigera färger med paletten Färgblind vald.](/tableau/current/sv-se/tableau/sv-se/Img/access_colorblindpalette.png)
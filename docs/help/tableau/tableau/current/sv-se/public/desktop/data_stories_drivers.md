---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5b4ce165a7ce4c9c572ea3e18e468ac78859e9751029428456fb6817ec3232e3
title: "Konfigurera inställningar för Tableau-databerättelse: Pådrivare"
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/data_stories_drivers.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/data_stories_drivers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a7dafadc003695dbfb349071f7d0b9a0f9aa27e402268fd53c970923dc69e613
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera inställningar för Tableau-databerättelse: Pådrivare

**Viktiga ändringar för Tableau Databerättelser**

Tableau Databerättelser fasades ut i Tableau Desktop, Tableau Cloud och Tableau Server i januari 2025 (2025.1). Tack vare framsteg inom tekniken för naturligt språk kan vi utveckla ett förbättrat gränssnitt, där det är enklare att ställa frågor om data och hålla koll på förändringar. Mer information finns i blogginlägget [How Tableau Pulse powered by Tableau AI is Reimagining the Data Experience](https://www.tableau.com/sv-se/blog/tableau-pulse-and-tableau-ai) (på engelska).

Låt oss hypotetiskt säga att din försäljning ökade avsevärt från en månad till en annan. Vad drev upp försäljningsökningen? Och vad kan ha negativt påverkat (reducerat) den ökade försäljningen? Genom att ställa in pådrivare för din databerättelse kan du få svar på dessa frågor.

I Databerättelser tillför pådrivarna till ett totalvärde. Förminskarna reducerar ett totalvärde. Du hittar insikter om pådrivare och förminskare i diskreta och kontinuerliga berättelser. Med dessa insikter blir det enklare att förstå exakt vad som händer i datan och varför.

## Ställa in dimensionspådrivare

1. [Lägg till en Tableau-databerättelse till en instrumentpanel](https://help.tableau.com/current/public/desktop/sv-se/data_stories_create.htm).
2. Från instrumentpanelen klickar du på ikonen Inställningar i det övre vänstra hörnet av Databerättelse-objektet.
3. Klicka på fliken Pådrivare i dialogrutan Databerättelse.
4. I avsnittet Dimensionspådrivare väljer du den typ av pådrivare som har störst inverkan på din analys:  
    För Antal anger du det högsta antalet bidragsfaktorer och förminskare.  
    För Enskild % anger du tröskelvärden för att skriva om enskilda bidragsfaktorer och förminskare.  
    För Kumulativ % ställer du in tröskelvärden för att skriva om bidragsfaktorer och förminskare baserat på deras samlade värde.
5. Klicka på Spara.

## Förstå olika typer av dimensionspådrivare

- Antal anger antalet entiteter (bidragsfaktorer och förminskare) som tillämpas på din berättelse. Använd till exempel Antal för att se de tre främsta bidragsfaktorerna och förminskarna i din data.
- Enskild % sätter ett tröskelvärde, och värden högre än det tröskelvärdet inkluderas i din berättelse. Använd till exempel Enskild % för att ange att du bara vill skriva om entiteter som representerar mer än 5 % av det totala värdet.
- Kumulativ % anger ett procentuellt tröskelvärde för det totala värdet som inkluderade entiteter tillsammans står för. Använd till exempel Kumulativ % för att ange att du vill skriva om de entiteter som bidrog till minst 90 % av det totala värdet. I det här exemplet skrivs det om entiteter i storleksordning tills att det kumulativa värdet av dessa entiteter står för 90 % av det totala värdet.

## Använda sekundära bidragsfaktorer

För att använda sekundära bidragsfaktorer måste du ha en andra dimension som inte är tid. När du använder sekundära bidragsfaktorer har varje pådrivare som det skrivs om också detaljer om och pådrivare för sin sekundära bidragsfaktor. Om du till exempel analyserar butiksförsäljning, skulle en sekundär bidragsfaktor vara en viss klass inom en avdelning. Sekundära bidragsfaktorer möjliggör en mer djupgående analys. Men sekundära bidragsfaktorer kan också innehålla för mycket information för att passa in i en enda mening i din berättelse.

## Ställa in pådrivare för mätvärden

För mått som är sammansatta av andra underkategorimått kan analys av pådrivarna förklara vilken inverkan varje mått hade på toppvärdet. Till exempel bidrar materialkostnader och driftkostnader till totalkostnaden.

För att använda pådrivare för mätvärden måste du ha flera mått för metrisk analys. Därefter kan du ange relationerna mellan vart och ett av mätvärdena.

1. [Lägg till en Tableau-databerättelse till en instrumentpanel](https://help.tableau.com/current/public/desktop/sv-se/data_stories_create.htm).
2. Från instrumentpanelen klickar du på ikonen Inställningar i det övre vänstra hörnet av Databerättelse-objektet.
3. Klicka på fliken Pådrivare i dialogrutan Databerättelse.
4. I avsnittet Pådrivare för mätvärden väljer du först det mätvärde som är en underkategori till ett annat mätvärde.
5. Välj sedan det mätvärde som är den primära kategorin.
6. Klicka på Spara.

> [!TIP]
> 
> **Tips:** Inställningen för detaljerad information gäller även för pådrivare. Genom att ändra inställningen för berättelsens ordantal kan du justera hur insikter skrivs. Om du använder ett högt ordantal kommer du att se mer information inom parenteser. Om du använder ett lägre ordantal får du en mer kortfattad insikt om dina pådrivare. Mer information finns i [Konfigurera inställningar för Tableau-databerättelse: Berättelse](https://help.tableau.com/current/public/desktop/sv-se/data_stories_narrative.htm).

![Animering som visar hur någon klickar på ikonen Inställningar i ett databerättelseobjekt, ställer in dimensionspådrivare, ställer in pådrivare för mätvärden och sparar.](/tableau/current/sv-se/public/desktop/sv-se/Img/data_stories_drivers.gif)
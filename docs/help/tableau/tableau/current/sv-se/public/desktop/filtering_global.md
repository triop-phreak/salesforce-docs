---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5d60327628cf8b60b0cccc648534589ebe9049706bd145da446a45090083a90f
title: Tillämpa filter på flera arbetsblad
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/filtering_global.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/filtering_global.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0968b136c56ca5d9b04b774a2dc9bee1c08cca4c8e1ce533ac1345be57d5e9a9
description: Apply filters to multiple worksheets that use the same or related data sources.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Tillämpa filter på flera arbetsblad

När du lägger till ett filter i ett arbetsblad tillämpas det som standard för det aktuella arbetsbladet. Ibland kanske du vill tillämpa filtret på andra arbetsblad i arbetsboken.

Du kan välja specifika arbetsblad att tillämpa filtret på, eller tillämpa det globalt på alla arbetsblad som använder samma datakälla eller relaterade datakällor. Du kan till exempel ha ett filter som bara innehåller en specifik region eller produkt som är av intresse. Istället för att lägga till detta filter varje gång du skapar ett nytt arbetsblad, kan du helt enkelt skapa filtret en gång och sedan tillämpa det på flera arbetsblad.

För fler exempel på globala filter, se fliken [Globala filter](https://www.ryansleeper.com/dashboard-element-4-the-global-filters-tab/) på [Ryan Sleepers](https://www.ryansleeper.com/tableau-tips/) webbplats och [Instrumentpanelsdesign: lägga till interaktivitet](https://interworks.com/blog/rcurtis/2017/05/22/tableau-deep-dive-dashboard-design-adding-interactivity/) på [Interworks blogg](https://interworks.com/blog/).

## Tillämpa filter på alla arbetsblad som använder en relaterad primär datakälla

Det här alternativet tillämpar filtret på alla arbetsblad som använder relaterade datakällor som sin primära datakälla.

**Obs!** För att tillämpa ett filter på arbetsblad som använder en relaterad primär datakälla vid webbredigering, måste relationerna mellan datakällorna ställas in i Tableau Desktop och sedan publiceras på webben.  
  
Mer information finns i [Filtrera data i flera olika datakällor](https://help.tableau.com/current/public/desktop/sv-se/filter_across_datasources.htm).

Så här tillämpar du ett filter på alla arbetsblad som använder en relaterad primär datakälla:

- Högerklicka på fältet i hyllan Filter och välj Tillämpa på arbetsblad > Alla som använder relaterade datakällor.

Filter som använder det här alternativet är globala och tillämpas över hela arbetsboken.

Filter som tillämpas på alla relaterade datakällor är markerade med en ikon. Filtret skapas automatiskt på alla befintliga arbetsblad, och på alla nya arbetsblad du skapar, som använder en relaterad datakälla.

Alla eventuella ändringar du gör av filtret påverkar alla arbetsbladen.

## Tillämpa filter på alla arbetsblad som använder aktuell primär datakälla

Det här alternativet tillämpar filtret på alla arbetsblad som använder det aktuella arbetsbladets primära datakälla som sin primära datakälla.

Så här tillämpar du ett filter på alla arbetsblad som använder den aktuella primära datakällan:

- Högerklicka på fältet i hyllan Filter och välj Tillämpa på arbetsblad > Alla som använder denna datakälla.

Filter som använder det här alternativet är globala och tillämpas över hela arbetsboken.

Filter som tillämpas på alla arbetsblad är markerade med en ikon för datakälla ![Ikonen för datakälla.](/tableau/current/sv-se/public/desktop/sv-se/Img/shared_filters2.png). Filtret skapas automatiskt på alla nya arbetsblad som du skapar när du drar ett fält till vyn.

Alla eventuella ändringar du gör av filtret påverkar alla arbetsbladen.

**Obs!** Om du kombinerar flera datakällor i en vy lägger Alla som använder denna datakälla till filtret på alla blad som använder samma primära datakälla i det aktuella bladet. De blad som filtret tillämpas på är inte baserade på filterfältets datakälla.

## Tillämpa filter på valda arbetsblad

Det här alternativet öppnar en dialogruta där du kan välja från en lista över arbetsblad som använder samma datakälla eller relaterade datakällor.

Så här tillämpar du filter på valda arbetsblad:

- Högerklicka på fältet i hyllan Filter och välj Tillämpa på arbetsblad > Valda arbetsblad.
- I dialogrutan Tillämpa filter på arbetsblad markerar du de arbetsblad som du vill tillämpa filtret på. Om någon av bladen redan innehåller ett filter i samma fält, ger dialogrutan information om filtret.
    
    Om du väljer bladet skrivs det aktuella filtret över de befintliga filtervalen.
    
    ![Processen för att tillämpa filter på arbetsblad.](/tableau/current/sv-se/public/desktop/sv-se/Img/shared_filters4.png)

Filter som tillämpas på ett urval av arbetsblad markeras med ikonen för arbetsblad ![Ikonen för delat filter.](/tableau/current/sv-se/public/desktop/sv-se/Img/shared_filters3.png). Eventuella ändringar du gör på filtret påverkar alla de valda arbetsbladen.

## Tillämpa endast filtret på det aktuella arbetsbladet

Det här alternativet gäller endast för det aktuella arbetsbladet. Det här alternativet väljs som standard när du skapar nya filter. Filter som är lokala för det aktuella arbetsbladet visas utan några ytterligare ikoner.

Så här tillämpar du filtret endast på det aktuella arbetsbladet:

- Högerklicka på fältet i hyllan Filter och välj Tillämpa på arbetsblad > Endast detta arbetsblad.

Om du tillämpar ett filter på alla arbetsblad eller valda arbetsblad, och sedan ändrar inställningen för att endast tillämpa filtret på det aktuella arbetsbladet, tas filtren inte bort från alla andra arbetsblad. Snarare kopplas alla filter bort och blir lokala i förhållande till sina respektive arbetsblad. Du kan gå till varje arbetsblad och ta bort filtret eller ändra valen.

## Filtrera alla arbetsblad på en instrumentpanel

Det här alternativet tillämpar filtret på alla arbetsblad i instrumentpanelen som använder samma datakälla eller relaterade datakällor som sin primära datakälla.

Så här filtrerar du alla arbetsblad på en instrumentpanel:

- Klicka på listrutemenyn på ett filterkort i en instrumentpanel och välj Tillämpa på arbetsblad > Valda arbetsblad.
- Klicka på Alla på instrumentpanelen i dialogrutan Tillämpa filter på arbetsblad och klicka sedan på OK.

**Obs!** I tidigare versioner av Tableau Desktop Public kallades alternativet Alla som använder denna datakälla för Gör global medan alternativet Endast detta arbetsblad kallades för Gör lokal.
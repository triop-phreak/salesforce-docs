---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5422f617924e9b62d5424b5a287664de303a59e99b2ead82641544bb579b44ed
title: "Konfigurera inställningar för Tableau-databerättelse: Berättelse"
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/data_stories_narrative.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/data_stories_narrative.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 90222b97fd830f116b38705c4f3740bc8b5fec01622e90fe2beca32d53d4dcb4
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera inställningar för Tableau-databerättelse: Berättelse

**Viktiga ändringar för Tableau Databerättelser**

Tableau Databerättelser fasades ut i Tableau Desktop, Tableau Cloud och Tableau Server i januari 2025 (2025.1). Tack vare framsteg inom tekniken för naturligt språk kan vi utveckla ett förbättrat gränssnitt, där det är enklare att ställa frågor om data och hålla koll på förändringar. Mer information finns i blogginlägget [How Tableau Pulse powered by Tableau AI is Reimagining the Data Experience](https://www.tableau.com/sv-se/blog/tableau-pulse-and-tableau-ai) (på engelska).

Du kan anpassa berättelseinställningarna för din Tableau-databerättelse. Möjligheten finns exempelvis att fastställa ordantalet och nivån av analytiska detaljer i din berättelse, och du kan lägga till termer som är unika för din data. Dessa inställningar hjälper dig att skriva en berättelse som använder rätt språk och uttrycker rätt detaljnivå för din instrumentpanel.

## Ställa in ordantal

Ordantalet fastställer längden och den nivå av analytiska detaljer som uttrycks av din berättelse. Om du väljer högt får din berättelse längre insikter med mer ingående analytisk analys. Om du väljer lågt blir din berättelse mer kortfattad med färre detaljer.

Om du ger tittare tillåtelse att ändra ordantalet, kan de ändra ordantalet för databerättelseobjekt på publicerade instrumentpaneler. Det är användbart när din instrumentpanel används av en bredare publik med tittare som vill ha olika detaljnivåer på din berättelse.

## Ställa in informationssystem

Ett informationssystem innehåller två dimensioner och beskriver de figurer som är associerade med varje dimension på din instrumentpanel.

Låt oss säga att du har en instrumentpanel med månatlig försäljning per produktkategori. Din berättelse är konfigurerad att skriva om båda dimensionerna, **Tid** och **Kategori**. I det här fallet innehåller den här berättelsen en insikt för varje kategori som beskriver dess prestanda i och över dimensionen **Tid**.

Genom att ställa in det högsta antalet informationssystem kan du styra hur många insikter som ingår i din berättelse. Informationssysteminsikter rangordnas också baserat på innebörden som tilldelas mätvärdets egenskaper. När antalet informationssystem minskar, elimineras de sämst presterande mätvärdena (de mätvärden som tilldelats en dålig innebörd).

## Lägga till dimensionstermer

Genom att lägga till termer kan du definiera hur var och en av dina mätvärden och dimensioner etiketteras och hänvisas till i din berättelse.

1. [Lägg till en Tableau-databerättelse till en instrumentpanel](https://help.tableau.com/current/public/desktop/sv-se/data_stories_create.htm).
2. Från instrumentpanelen klickar du på ikonen Inställningar i det övre vänstra hörnet av Databerättelse-objektet.
3. Klicka på fliken Berättelse i dialogrutan Databerättelse.
4. Utöka dimensionen för att se hur det kommer att skrivas om i både singular- och pluralform.
5. Klicka på Lägg till term för att lägga till ytterligare en variant som din berättelse kan använda för att beskriva din dimension.
6. Klicka på Spara.

Din berättelse använder (slumpmässigt) de termer du har lagt till när den ska skriva om en dimension.

## Hantera etiketter för mätvärden

På samma sätt som dimensioner kan du hantera de etiketter som används för mätvärden i din berättelse.

1. Expandera mätvärdet på fliken Berättelse för att se dess etikett.
2. Ange den nya etiketten som du vill använda för ditt mätvärde.
3. Klicka på Spara.
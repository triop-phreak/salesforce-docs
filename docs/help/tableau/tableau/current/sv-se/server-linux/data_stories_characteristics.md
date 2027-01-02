---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 598b22cab2baa51e6a76b64e322c01454c7e606b07e8f0ecf5a283fe88ea5fca
title: "Konfigurera inställningar för Tableau-databerättelse: Egenskaper"
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/data_stories_characteristics.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/data_stories_characteristics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9380f0f0a52f97efb1c7a8595bd64c9a47625a1c2624f2a474581acd5384fe6a
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera inställningar för Tableau-databerättelse: Egenskaper

**Viktiga ändringar för Tableau Databerättelser**

Tableau Databerättelser fasades ut i Tableau Desktop, Tableau Cloud och Tableau Server i januari 2025 (2025.1). Tack vare framsteg inom tekniken för naturligt språk kan vi utveckla ett förbättrat gränssnitt, där det är enklare att ställa frågor om data och hålla koll på förändringar. Mer information finns i blogginlägget [How Tableau Pulse powered by Tableau AI is Reimagining the Data Experience](https://www.tableau.com/sv-se/blog/tableau-pulse-and-tableau-ai) (på engelska).

I Tableau-databerättelsen kan du konfigurera egenskaperna för att ge sammanhang åt data, så att du får mer insiktsfulla berättelser. Till exempel kan du i din berättelse specificera att i samband med försäljning är ett högre nummer bra. Men i samband med kundklagomål är ett högre nummer dåligt.

## Använd dimensions- och mätvärdesegenskaper

Berättelsen och nummerformatet justeras baserat på vad mätvärdet är. Som standard mäter alla berättelseskrivare värden som siffror, och berättelsen kommer inte att utföra några ytterligare beräkningar eller tillämpa några speciella återgivningsregler.

1. [Lägg till en Tableau-databerättelse till en instrumentpanel](https://help.tableau.com/current/server-linux/sv-se/data_stories_create.htm).
2. Från instrumentpanelen klickar du på ikonen Inställningar i det övre vänstra hörnet av Databerättelse-objektet.
3. Klicka på fliken Egenskaper i dialogrutan Databerättelse.
4. Konfigurera formatet, som nummertyp, decimaler och negativa värden.
5. Klicka på Spara.

## Läs mer om mätvärdesegenskaper

### Formatering

Om värden är formaterade som procent så skriver berättelsen om skillnader i procentenheter, snarare än procentuella förändringar som en berättelse skulle göra för siffervärden. När du formaterar ett nummer som en procentandel på fliken Egenskaper multiplicerar Databerättelse värdet på numret med 100 för att skapa procentandelen som visas i berättelsen.

Om värden är formaterade som Valuta kan du ange önskad valuta. Du kan också ange vilket format du vill att stora värden (tal större än en miljon) ska ha, till exempel 1,3 miljoner USD istället för 1 300 000,00 USD.

För både Nummer och Valuta kan du ange hur du vill att det ska skrivas om stora värden och negativa värden. Om du väljer att det ska skrivas om negativa värden inom parentes, kan du se kapslade parenteser i berättelsen när det skrivs om det negativa värdet inom parentes.

När du väljer Nummer\-format kan du också ange om du vill att siffror mindre än eller lika med tio ska skrivas med bokstäver (istället för siffror) i berättelsen.

För decimaler är Dynamiskt standardalternativet. Det betyder att berättelsen avrundas till olika decimaler beroende på hur stort eller litet talet är. Om procentvärdet är mindre än tio har talet två decimaler. Om procentvärdet är större än tio avrundas talet till närmaste heltal. Du kan också ange hur många decimaler du vill använda, vilket används konsekvent genom hela berättelsen.

### Innehåll

Du kan tilldela betydelse till större värden. Till exempel är större värden för försäljning bra, men större värden för förluster är dåliga.

Dessutom kan du välja hur du ska aggregera värden efter summa eller genomsnitt. Det är bästa praxis att välja samma aggregeringsmetod som du använder i visualiseringen. För kvotmätvärden väljer du Genomsnitt och definierar sedan kvoten genom att välja komponentmätvärden för det kvotmätvärdet. Mätvärden som är komponenter i en kvot måste kunna summeras.

![Menyn Inställningar öppnas till fliken Egenskaper med aggregatet inställt på genomsnitt, kvot aktiverad och en kvot skapad för vinst och försäljning.](/tableau/current/sv-se/server-linux/sv-se/Img/data_stories_ratio.png)

För kumulativa mätvärden (endast tillgängligt för kontinuerliga berättelser) väljer du **Summa** och anger sedan att mätvärdet redan är kumulativt. Kontinuerliga berättelser skriver om summan av mätvärdet över hela serien.

### Sortering

För att sortera dimensionsvärden klickar du på ikonen med pil upp/ned för att sortera baserat på de äldsta eller senaste tidsvärdena i dimensionen.

**Obs!** Sortering efter dimensionsvärden är endast tillgänglig för kontinuerliga berättelser.
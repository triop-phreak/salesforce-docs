---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: af1a57836099173b0684da45358258c434c6055a252763ff1b3992b45b46907a
title: "Konfigurera inställningar för Tableau-databerättelse: Relationer"
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/data_stories_relationships.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/data_stories_relationships.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aee2e619c4f70383268f203969dcb28205a9ebdea0b3fb3cd2f29d772efb0623
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera inställningar för Tableau-databerättelse: Relationer

**Viktiga ändringar för Tableau Databerättelser**

Tableau Databerättelser fasades ut i Tableau Desktop, Tableau Cloud och Tableau Server i januari 2025 (2025.1). Tack vare framsteg inom tekniken för naturligt språk kan vi utveckla ett förbättrat gränssnitt, där det är enklare att ställa frågor om data och hålla koll på förändringar. Mer information finns i blogginlägget [How Tableau Pulse powered by Tableau AI is Reimagining the Data Experience](https://www.tableau.com/sv-se/blog/tableau-pulse-and-tableau-ai) (på engelska).

Inställningen Relationer låter dig tilldela relationer mellan mätvärden i en Tableau-databerättelse som har flera mätvärden. För att konfigurera relationer måste din berättelse ha en dimension och flera mätvärden. Mer information finns i [Skapa anpassade måttrelationer i din Tableau-databerättelse](https://help.tableau.com/current/public/desktop/sv-se/data_stories_relationship_story.htm).

Det finns två typer av relationer:

- faktisk kontra riktmärke
- aktuell/senaste kontra föregående period.

Använd Faktisk kontra riktmärke när du vill veta om du presterar över eller under dina prestandariktmärken, till exempel vid kvotrapportering. Den här typen av relation är också användbar för att identifiera datapunkter som kräver ytterligare analys, som de som ligger betydligt över eller under ditt riktmärke. För att använda Faktisk kontra riktmärke måste mätvärdena du jämför ha samma värdetyp.

Använd Aktuell/senaste kontra föregående period när du vill se om dina nyckeltal (KPI:er) ökar, minskar eller förblir konsekventa över tid. För att använda Aktuell/senaste kontra föregående period måste du använda en diskret berättelse-typ. Mer information finns i [Välja rätt berättelsetyp för en databerättelse i Tableau Desktop](https://help.tableau.com/current/public/desktop/sv-se/data_stories_story_types.htm).

Dessutom kan du använda relationerna Faktisk kontra riktmärke och Aktuell/senaste kontra föregående period samtidigt. Mätvärden i din visualisering som inte ingår i de konfigurerade relationerna skrivs om i separata stycken.

## Skapa relationen Faktisk kontra riktmärke för kontinuerliga eller diskreta berättelser

Använd relationen Faktisk kontra riktmärke när ett visst mätvärde är ett riktmärke för andra mätvärden. Du kan till exempel jämföra den faktiska försäljningen med ett försäljningsmål, så att berättelsen skriver insikter om huruvida du överträffade ditt mål eller underpresterade. När du använder den här typen av relation tar berättelsen bort onödigt innehåll och fokuserar på det som är viktigast – att jämföra ett mätvärde med motsvarande riktmärke.

1. [Lägg till en Tableau-databerättelse till en instrumentpanel](https://help.tableau.com/current/public/desktop/sv-se/data_stories_create.htm).
2. Från instrumentpanelen klickar du på ikonen Inställningar i det övre vänstra hörnet av Databerättelse-objektet.
3. Klicka på fliken Relationer i dialogrutan Databerättelse.
4. Markera rutan för Faktisk kontra riktmärke.
5. Välj först mätvärdet som är riktmärket.
6. Välj sedan mätvärdet som du vill jämföra med riktmärket.
7. Klicka på Spara.

## Skapa relationen Aktuell/senaste kontra föregående period

Använd relationen Aktuell/senaste kontra föregående period för att jämföra resultatet för två mätvärden under en period. Du kan till exempel jämföra två produkter för att se vilken produkt som genererade mest intäkter under det senaste året.

1. [Lägg till en Tableau-databerättelse till en instrumentpanel](https://help.tableau.com/current/public/desktop/sv-se/data_stories_create.htm).
2. Från instrumentpanelen klickar du på ikonen Inställningar i det övre vänstra hörnet av Databerättelse-objektet.
3. Klicka på fliken Relationer i dialogrutan Databerättelse.
4. Markera rutan för Aktuell/senaste kontra föregående period.
5. Välj först mätvärdet för föregående period.
6. Välj sedan mätvärdet för den aktuella perioden.
7. Ange etiketten för perioden som du mäter, till exempel år.
8. Välj antalet perioder som ska inräknas.
9. Klicka på Spara.
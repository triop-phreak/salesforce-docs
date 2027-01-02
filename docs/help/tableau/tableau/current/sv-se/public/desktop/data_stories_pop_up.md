---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2b9d5c0d7b13724748286d2db2c5c4890417ab2691f6394cdfa9c9bb1a954a70
title: Lägga till en Tableau-databerättelse till din instrumentpanel som popup-fönster
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/data_stories_pop_up.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/data_stories_pop_up.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 96c3d0bf33db43ffec085e49f323bff7daa2c22f66bd0cae9bbc10a5c329e877
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Lägga till en Tableau-databerättelse till din instrumentpanel som popup-fönster

**Viktiga ändringar för Tableau Databerättelser**

Tableau Databerättelser fasades ut i Tableau Desktop, Tableau Cloud och Tableau Server i januari 2025 (2025.1). Tack vare framsteg inom tekniken för naturligt språk kan vi utveckla ett förbättrat gränssnitt, där det är enklare att ställa frågor om data och hålla koll på förändringar. Mer information finns i blogginlägget [How Tableau Pulse powered by Tableau AI is Reimagining the Data Experience](https://www.tableau.com/sv-se/blog/tableau-pulse-and-tableau-ai) (på engelska).

Du kan placera en Tableau-databerättelse i ett popup-fönster som låter dina användare öppna en berättelse, läsa den och sedan stänga den när de är klara. Det är ett utmärkt sätt att spara utrymme som används av redan skapade instrumentpaneler eller för att minska röran och informationen på en enskild instrumentpanel.

1. [Lägg till en Tableau-databerättelse till en instrumentpanel](https://help.tableau.com/current/public/desktop/sv-se/data_stories_create.htm).
2. Ställ in behållaren på Flytande genom att klicka på menyn och välja Flytande.

> [!TIP]
> 
> **Tips:** Ett annat sätt att ställa in behållaren på Flytande är genom att hålla ned skifttangenten medan du drar behållaren till din instrumentpanel.

1. Navigera till fliken Layout i den vänstra kolumnen och ställ in bakgrundsfärgen till vit.

![Layoutrutan med bakgrunden inställd på 100 % och vit.](/tableau/current/sv-se/public/desktop/sv-se/Img/data_stories_white_background.png)

1. Klicka på menyn som är förknippad med din flytande behållare för att visa dess inställningar och välj sedan knappen Lägg till visa/dölj. Detta skapar en ”X”-ikon som låter dig visa eller dölja din berättelse.

![En databerättelse med en stor X-ikon som låter användare dölja berättelsen.](/tableau/current/sv-se/public/desktop/sv-se/Img/data_stories_x.png)

**Obs!** Om din berättelse är vald är din knapp delvis skymd av sidofältsalternativen som är en del av databerättelseobjektet. Klicka var som helst utanför berättelsen för att visa knappen.

1. Hovra över ”X”-ikonen för att visa anvisningarna för att öppna eller stänga berättelsen. I det här exemplet uppmanas du att trycka på Alt-tangenten samtidigt som du klickar på ”X”-ikonen.

![Ett databerättelseobjekt med en stor ”X”-ikon som låter användare dölja berättelsen och ett verktygstips med texten ”Dölj databerättelsen” (Alt+klicka för att dölja)](/tableau/current/sv-se/public/desktop/sv-se/Img/data_stories_hide_story.png)

1. Komprimera berättelsen genom att klicka på ”X”-ikonen samtidigt som du trycker på tangenten som anges i uppmaningen du får.

Berättelsen fälls ihop, men menyn finns kvar på instrumentpanelen så att användaren kan utöka berättelsen när så behövs. Du kan flytta runt din hopfällbara, flytande berättelse på instrumentpanelen som du vill.
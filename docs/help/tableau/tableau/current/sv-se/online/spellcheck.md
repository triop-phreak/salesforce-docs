---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3fe3a2a43d34a3b25fdc6fa7ed4733b76b8a22918ab4d883730724b35e9be5ac
title: Stavningskontroll (endast Tableau Cloud och Tableau Server)
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/spellcheck.md
canonical_url: https://help.tableau.com/current/online/sv-se/spellcheck.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e7c6494f12733111d79d54432418779d5ed027d107cd73b60e37c7ab4f58bbb0
description: Use your browser's spell check on rich text content in Tableau.
products:
  - Tableau Server
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Stavningskontroll (endast Tableau Cloud och Tableau Server)

Från och med Tableau 2024.2 kan du använda webbläsarens inbyggda stavningskontroll för att hitta stavfel och få korrekta stavningsförslag för textinnehåll i följande textkomponenter i Tableau:

- Verktygstips
- Bildtexter
- Arbetsbladstitlar
- Titlar för instrumentpaneler
- Beskrivningar för instrumentpaneler
- Titlar för förklaringar
- Titlar för filterkontroller
- Titlar för parameterkontroller
- Kommentarer
- Titlar för framhävningskontrollen
- Titlar för sidkontrollen
- Berättelsetitlar
- Berättelsebeskrivningar
- Markeringsetiketter
- Alt-text för visualiseringar
- Fältkommentarer
- Dialogrutorna Redigera grupper och Alias

När du skriver in text i de här textkomponenterna flaggas ord som misstänks innehålla möjliga stavfel. Om du till exempel använder Google Chrome eller Safari markeras orden med en vågig röd understrykning. Du kan högerklicka på ordet och visa en lista med stavningsförslag från webbläsaren.

Stavningskontroll stöds för närvarande inte för Tableau-attribut, till exempel när du skapar anpassade fältnamn med SQL-element.

Eftersom den här funktionen hanteras av webbläsaren kan det förekomma vissa mindre variationer i utseendet och stavningsförslagen. Om rättstavade ord flaggas felaktigt kan du lägga till orden i webbläsarens lokala ordbok.

Den webbläsare du använder styr om funktionen är aktiverad och vilka språk som stöds. Om du vill stänga av stavningskontrollen gör du det via webbläsarens inställningar för stavningskontroll.

## Webbläsare och språk som stöds

Tableau finns på följande språk: engelska (USA), engelska (Storbritannien), holländska, franska (Frankrike), franska (Kanada), tyska, italienska, spanska, brasiliansk portugisiska, svenska, japanska, koreanska, traditionell kinesiska, förenklad kinesiska och thailändska.

Eftersom den här funktionen hanteras av webbläsaren bör du kontrollera att webbläsaren har stöd för stavningskontroll på det valda språket.
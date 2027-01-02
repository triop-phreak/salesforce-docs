---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2774a445cc37f3bab28fe27fbb139990ff7bedf23f1930540399ad2f25d14fe3
title: Användning av Fråga data
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/adminview_ask_data_usage.md
canonical_url: https://help.tableau.com/current/server/sv-se/adminview_ask_data_usage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3b5fff65f03e605f240d2136371ec7a6afda9a902463912eeb5525bc53a34089
description: Understand the retired Ask Data Usage pre-built dashboard that allowed admins to review Ask Data use for a site.
---
[Hoppa till huvudinnehåll](#main-content)

# Användning av Fråga data

**Viktiga ändringar för Fråga data och Mätvärden**

Tableaus funktioner Fråga data och Mätvärden fasades ut Tableau Cloud i februari 2024 och i Tableau Server version 2024.2. Tack vare framsteg inom tekniken för naturligt språk kan vi utveckla ett förbättrat gränssnitt, där det är enklare att ställa frågor om data och hålla koll på förändringar. Mer information finns i blogginlägget [How Tableau AI and Tableau Pulse are reimagining the data experience](https://www.tableau.com/sv-se/blog/tableau-pulse-and-tableau-gpt) (på engelska).

Vyn Användning av Fråga data är en förbyggd instrumentpanel som tillåter plats- eller serveradministratörer se och förstå användningsmönstren och värdet av Fråga data för en plats. Administratörer kan se hur engagemanget ökar med Fråga data och övervaka resultaten av interna utbildningar eller produktversioner. Instrumentpanelen visar de viktigaste Fråga data-användarna, datakällorna och datakällornas ägare samt vissa rubrikers mätvärden.

![En instrumentpanel som visar Fråga data-användningen och spårar antalet användare, frågor och datakällor över tid.](/tableau/current/sv-se/server/sv-se/Img/adminview_ask_data_usage.png)

Se [Inaktivera eller aktivera Fråga data för en webbplats](https://help.tableau.com/current/server/sv-se/ask_data_enable.htm) för information om hur du aktiverar Fråga Data.

## Utforska instrumentpanelen

Vyn Användning av Fråga data erbjuder information om Fråga data över hela platsen. Du kan använda följande mätvärden för att förstå användares engagemang och hjälpa till att driva självbetjäningsanalyser inom organisationen.

![Fråga data-användningen bevisas av 22 användare, 177 frågor och 930 datakällor.](/tableau/current/sv-se/server/sv-se/Img/adminview_ask_data_usage_top.png)

Överst på instrumentpanelen erbjuder tre rubrikmätvärden en översikt över användningen av Fråga data på platsen.

- Antal användare på Fråga data – detta visar det totala antalet Fråga data-användare på platsen.
- Antal frågor på Fråga data – detta visar det totala antalet Fråga data-frågor på platsen.
- Antal datakällor som används med Fråga data – detta visar det totala antalet datakällor som används med Fråga data.

![Två linjediagram som visar tillväxten av distinkta användare och distinkta ägare av datakällor över tid.](/tableau/current/sv-se/server/sv-se/Img/adminview_ask_data_usage_middle.png)

I mitten av instrumentpanelen visar två linjediagram hur Fråga data används över tid.

- Distinkta användare över tid – detta visar det distinkta antalet Fråga data-användare över tid.
- Distinkta ägare av datakällor över tid – detta visar det distinkta antalet ägare av datakällor över tid.

![Tre stapeldiagram som visar de främsta användarna, datakällorna och ägarna av datakällor.](/tableau/current/sv-se/server/sv-se/Img/adminview_ask_data_usage_bottom.png)

Längst ned på instrumentpanelen listar tre stapeldiagram de mest frekventa Fråga data-användarna, datakällorna och ägare av datakällor.

- Mest frekventa Fråga data-användare – detta listar de mest frekventa Fråga data-användarna och det totala antalet frågor som har ställts av varje användare.
- Mest frekventa Fråga data-datakällor – detta listar de mest frekventa Fråga data-datakällorna och det totala antalet frågor som har skickats till varje datakälla.
- Mest frekventa Fråga data-ägare av datakällor – detta listar de mest frekventa Fråga data-ägare av datakällor och det totala antalet datakällor som ägs av varje användare.
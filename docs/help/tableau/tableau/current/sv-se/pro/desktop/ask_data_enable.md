---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 71b44fb0e52285905982e3ac219aab27c425772d0d87c8755c037743c36d05e1
title: Inaktivera eller aktivera Fråga data för en webbplats
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/ask_data_enable.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/ask_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0895e91b1d810aa31d7a3ea8c81db4ca67f9203910bc036fe3a479b0b4104c1c
description: Viktiga ändringar för Fråga data och Mätvärden
products:
  - Tableau Server
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Inaktivera eller aktivera Fråga data för en webbplats

**Viktiga ändringar för Fråga data och Mätvärden**

Tableaus funktioner Fråga data och Mätvärden fasades ut Tableau Cloud i februari 2024 och i Tableau Server version 2024.2. Tack vare framsteg inom tekniken för naturligt språk kan vi utveckla ett förbättrat gränssnitt, där det är enklare att ställa frågor om data och hålla koll på förändringar. Mer information finns i blogginlägget [How Tableau AI and Tableau Pulse are reimagining the data experience](https://www.tableau.com/sv-se/blog/tableau-pulse-and-tableau-gpt) (på engelska).

Fråga data är aktiverat för webbplatser som standard, men en Tableau-administratör kan inaktivera det.

1. Gå till de allmänna inställningarna för platsen.
2. (Endast Tableau Server) I delen Webbredigering markerar du Låt användare redigera arbetsböcker i sina webbläsare.
3. I avsnittet Tillgänglighet för fråga data väljer du bland följande alternativ:
    
    - Aktiverad aktiverar skapandet av Fråga data-linser för alla publicerade datakällor.
    - Inaktiverad döljer Fråga data på hela webbplatsen, samtidigt som information om tidigare skapade linser sparas så att de kan återställas om Fråga data återaktiveras.
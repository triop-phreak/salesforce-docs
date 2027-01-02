---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0cfa56fe47f3bdae6ae153a84726f851ae89bdf47a891203a903d9a2b6761566
title: Använda relationer för dataanalyser med flera tabeller
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/datasource_multitable_normalized.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/datasource_multitable_normalized.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 44401121eca7f15c3f953cc7b97360edc46ac6d97a3f012a014f87298dda3622
description: Use relationships to combine multiple tables for analysis without flattening them.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Använda relationer för dataanalyser med flera tabeller

Tabeller som du drar till arbetsytan på fliken Datakälla använder relationer. Relationer är ett flexibelt sätt att kombinera data för analys i Tableau.

En relation kan liknas vid ett kontrakt mellan två tabeller. När du skapar en visualisering med fält från de här tabellerna hämtar Tableau data med hjälp av det här kontraktet för att skapa en fråga med rätt kopplingar.

Vi rekommenderar att du i första hand använder relationer för att kombinera data eftersom det gör det enklare att förbereda och analysera data på ett mer intuitivt sätt. [Använd bara kopplingar när det är absolut nödvändigt](https://help.tableau.com/current/pro/desktop/sv-se/datasource_datamodel_faq.htm#can-i-use-joins-between-logical-tables). Läs mer om grunderna för att skapa relationer i den här 5 minuter långa videon.

**Obs!** Det gränssnitt för redigering av relationer som du ser i den här videon skiljer sig något från gränssnittet i den senaste versionen, men har samma funktioner.

Läs mer om hur relationer fungerar i följande artiklar på Tableaus blogg:

- [Relationer, del 1: Introduktion till den nya datamodelleringen i Tableau (på engelska)](https://www.tableau.com/sv-se/about/blog/2020/5/relationships-part-1-meet-new-tableau-data-model)
- [Relationer, del 2: Tips och trick (på engelska)](https://www.tableau.com/sv-se/about/blog/2020/5/relationships-part-2-tips-and-tricks)
- [Relationer, del 3: Köra frågor mot flera relaterade tabeller (på engelska)](https://www.tableau.com/sv-se/about/blog/2020/6/relationships-part-3-asking-questions-across-multiple-related-tables)

Du kan också titta på videopoddar om relationer från [Action Analytics](https://action-analytics.com/library/), t.ex. [Why did Tableau Invent Relationships?](https://action-analytics.com/ep-1-why-did-tableau-invent-relationships/) Klicka på ”Video Podcast” (Videopodd) under [Library](https://action-analytics.com/library/) (Bibliotek) om du vill veta mer.

I Tableau version 2024.2 och senare har Tableaus funktioner för datamodellering stöd för analys av flera faktatabeller och delade dimensioner med hjälp av relationer mellan faktatabeller. Mer information finns i [Om datamodeller för relationer mellan faktatabeller](https://help.tableau.com/current/pro/desktop/sv-se/datasource_mfr_multiple_base_tables.htm), [När ska en datamodell för relationer mellan faktatabeller användas?](https://help.tableau.com/current/pro/desktop/sv-se/datasource_mfr_when_to_use.htm) och [Bygga en datamodell för relationer mellan faktatabeller](https://help.tableau.com/current/pro/desktop/sv-se/datasource_mfr_build.htm).

Bygger du en ny datakälla och arbetsbok?

Dra en tabell till arbetsytan för sidan Datakälla för att börja bygga datakällan.

En datakälla kan bestå av en enstaka tabell som innehåller alla fält för dimensioner och mätvärden som du behöver för analys ...

![En datamodell med en analys med en tabell.](/tableau/current/sv-se/server-linux/sv-se/Img/data_model_singletableanalysis.gif)

Eller så kan du skapa en datakälla med flera tabeller genom att dra ut fler tabeller och definiera deras relationer ...

![Skapa en datarelation i rutan Datakälla.](/tableau/current/sv-se/server-linux/sv-se/Img/data_model_createrelationship.gif)

Titta på den här 1-minuters videon om att komma igång med att använda relationer.

**Obs!** Det gränssnitt för redigering av relationer som du ser i den här videon skiljer sig något från gränssnittet i den senaste versionen, men har samma funktioner.

Mer information om hur du använder relationer finns i [Relatera dina data](https://help.tableau.com/current/pro/desktop/sv-se/relate_tables.htm), [Skillnaden mellan relationer och kopplingar](https://help.tableau.com/current/server-linux/sv-se/datasource_relationships_learnmorepage.htm), [Tableaus datamodell](https://help.tableau.com/current/pro/desktop/sv-se/datasource_datamodel.htm) och [Skapa och definiera relationer](https://help.tableau.com/current/pro/desktop/sv-se/relate_tables.htm#create-and-define-relationships).

Du hittar mer information i [På vilket sätt har datakällor och analyser ändrats?](https://help.tableau.com/current/pro/desktop/sv-se/datasource_datamodel_whatschanged.htm) och [Frågor om relationer, datamodellen och datakällor](https://help.tableau.com/current/pro/desktop/sv-se/datasource_datamodel_faq.htm).

Öppnar du en äldre arbetsbok eller datakälla?

När du öppnar en arbetsbok eller datakälla från före 2020.2 i 2020.2 visas datakällan som en enda logisk tabell i arbetsytan med namnet ”Migrerade data” eller det ursprungliga tabellnamnet. Dina data bevaras och du kan fortsätta att använda arbetsboken som tidigare.

![Om din datakälla innehöll flera kopplade eller förenade tabeller så visas den enskilda logiska tabellen med namnet ”Migrerade data”.](/tableau/current/sv-se/server-linux/sv-se/Img/data_model_migrated_data.gif)

Om du vill visa de fysiska tabellerna bakom den enskilda logiska tabellen dubbelklickar du på den logiska tabellen för att öppna den i det fysiska lagret. De underliggande fysiska tabellerna visas, inklusive kopplingar och föreningar.

Du hittar mer information i [På vilket sätt har datakällor och analyser ändrats?](https://help.tableau.com/current/pro/desktop/sv-se/datasource_datamodel_whatschanged.htm) och [Frågor om relationer, datamodellen och datakällor](https://help.tableau.com/current/pro/desktop/sv-se/datasource_datamodel_faq.htm).

## Andra artiklar i det här avsnittet
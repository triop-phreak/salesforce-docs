---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7125047b1f5497ee4be646375f4a3c20bb0353d4602c5d85ac124691e7e03590
title: Användning av AI i Tableau
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/tableau/tableau_gai_usage.md
canonical_url: https://help.tableau.com/current/tableau/sv-se/tableau_gai_usage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cd24d3b33bac5296ab0f8e31aff0e9324d614a0feed6b9b7eb46050979f5429f
description: Explains how AI in Tableau uses Einstein credits, Audit Trail setup, and Data 360 consumption tracking.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Användning av AI i Tableau

> [!WARNING]
> 
> Data Cloud har bytt namn till Data 360 från och med den 14 oktober 2025. Under övergångstiden kan du se hänvisningar till Data Cloud i vårt program och i vår dokumentation. Även om namnet är nytt är funktionaliteten och innehållet oförändrat.

**Obs!** Från och med oktober 2025 förbrukar AI i Tableau inte längre krediter för Einstein-förfrågningar vid AI-användning. Andra tjänster, till exempel Data 360-tjänster, kan fortfarande förbruka andra typer av krediter. Mer information finns i [Vanliga frågor om Einstein-förfrågningar och uppdaterad prislista för Flex-krediter](https://help.salesforce.com/s/articleView?id=005197697&type=1) och [Att tänka på vad gäller fakturering för granskning och feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5) (på engelska).

AI i Tableau drivs av generativ AI med Einstein. För att dra full nytta av generativ AI i Tableau och få tillgång till Einstein Förtroendelager behöver du utföra flera steg både i Salesforce-organisation och på Tableau Cloud-platsen.

Under konfigurationen av Salesforce-organisationen kan du aktivera datainsamling och datalagring med Einstein (kallas även spårningslogg) för att lagra gransknings- och feedbackdata från Einsteins generativa AI i Data 360. Med den här valfria funktionen kan du spåra användningen av generativ AI på era Tableau-platser och i Salesforce-organisationen. Om du aktiverar den här funktionen förbrukas Data 360-krediter. Vilken typ av krediter och hur många som förbrukas beror på vilken licens din organisation har köpt.

## Data 360-krediter

Krediter för Data 360 förbrukas inte direkt genom när AI i Tableau-funktioner används. I stället förbrukas de av Einstein Förtroendelager, som AI i Tableau bygger på, via en funktion för granskning av data med hjälp av generativ AI (kallas även spårningslogg).

Med hjälp av spårningsloggen kan informationssäkerhetsteam övervaka funktioner i Einstein Förtroendelager, bland annat mönsterbaserad datamaskering och toxicitetsidentifiering. Den här funktionen använder Data 360-krediter (som tilldelas vid köp av AI i Tableau) för inhämtning, lagring och bearbetning av AI-användningsdata.

Spårningsloggen bidrar till att upprätthålla säkerheten och korrektheten hos de genererade AI-svaren. Den lagrar prompten och svaret för varje LLM API-anrop tillsammans med andra granskningsdata i Salesforce Data 360-instansen i upp till 30 dagar. Mer information om vilka typer av data som samlas in av gransknings- och feedbackfunktionen för generativ AI finns i [Gransknings- och feedbackdata för generativ AI](https://help.salesforce.com/s/articleView?id=sf.generative_ai_feedback_about.htm&type=5) (på engelska) i Salesforce-hjälpen.

Data Services-krediter förbrukas när spårningsloggen hämtar data under ett LLM API-anrop. Ett LLM API-anrop hämtar 24 rader med spårningsloggdata i Data 360 och använder användningstypen Batchdatapipeline.

**Obs!** Förbrukningen av Data 360-krediter dras också från en pool med tilldelade krediter. Om du till exempel genererar en rapport med gransknings- och feedbackdata med generativ AI med Einstein används användningstypen Datafrågor och Data 360-krediter förbrukas. Om du har andra Salesforce Cloud-funktioner som förbrukar Data 360-krediter kan det även påverka de tillgängliga krediterna i din pool. Mer information finns i [Användningstyper för fakturering i Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&type=5) och [Gå till rapporter och instrumentpaneler för Einstein Generativ AI-granskning och feedbackdata](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_install_report.htm&type=5) i Salesforce-hjälpen.

En uppskattning av antalet Data 360-krediter finns i [Multiplikatorer för Data Cloud](https://www.salesforce.com/data/rates/multipliers/) (på engelska). Mer information om användningstyper för granskning och feedback finns i [Att tänka på vad gäller fakturering för granskning och feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5) i Salesforce-hjälpen.

Du kan även använda Tableau för att skicka frågor till Data 360 och skapa visualiseringar om AI-genererade gransknings- och feedbackdata. Mer information finns i [Visa kreditförbrukning](https://help.tableau.com/current/tableau/sv-se/tableau_gai_usage_view.htm).

## Att tänka på vad gäller fakturering för AI i Tableau

**Obs!** Om du letar efter information om AI-användning i Tableau Next kan du läsa [Att tänka på när det gäller fakturering för Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_usage_types.htm&type=5) (på engelska) i Salesforces hjälpcenter.

AI i Tableau använder följande förbrukningstyper. Du kan få hjälp med att hålla reda på din användning med Digital Wallet, som är ett kostnadsfritt kontohanteringsverktyg i Salesforce Data 360 som tillhandahåller förbrukningsdata näst intill i realtid för aktiverade produkter.

Du kan visa det totala antalet förbrukade Data 360-krediter samt återstående saldo. Det kan också visas ett saldo för Einstein-förfrågningar i din digitala plånbok. Einstein-förfrågningar kommer emellertid inte längre att förbrukas av AI i Tableau-funktioner från och med oktober 2025.

Digital Wallet har även förbyggda instrumentpaneler som visar antalet användare, antalet förfrågningar och andra uppgifter. Du kan även ansluta till Digital Wallet-tabeller i Data 360 från Tableau och skapa visualiseringar för förbrukningsdata. Mer information finns i [Visa kreditförbrukning](https://help.tableau.com/current/tableau/sv-se/tableau_gai_usage_view.htm).

<table style="width: 100%;" class="table--plain"><colgroup><col><col><col><col></colgroup><tbody><tr><td><b>Digital Wallet-kort</b></td><td><b>Användningstyp </b></td><td><b>Beskrivning av användningstyp</b></td><td><b>Anmärkningar</b></td></tr><tr><td>Datatjänster</td><td>Batchdatapipeline</td><td><p>Användningen beräknas utifrån antalet rader batchdata som bearbetas av Data 360-dataströmmar över alla kopplingar, med undantag för strukturerade data som hämtas via den interna datapipelinen.</p><p>Mer information finns i <a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&amp;type=5" target="_blank">Att tänka på vad gäller fakturering för granskning och feedback</a> i Salesforce-hjälpen.</p></td><td><p>Gransknings- och feedbackdata hämtas i Data 360-dataströmmar och användningen baseras på mängden data som hämtas.</p><p>I genomsnitt resulterar varje tur och retur-resa till den stora språkmodellen (LLM) i att 24 poster hämtas till Data 360.</p><p>Mängden data som hämtas är den främsta orsaken till förbrukning av krediter bland de tre typerna av användning.</p></td></tr></tbody></table>

## Andra artiklar i det här avsnittet
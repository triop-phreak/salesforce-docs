---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 294a08a9047d779c1d9e9623332e1888c607668a677b905944c3923fe498796e
title: Resurser för utvecklare
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/dev_resources.md
canonical_url: https://help.tableau.com/current/online/sv-se/dev_resources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3648fad7b9959dc9738528cd919c23a4bc446676fc39c37b6cd780d65c369780
description: Overview of developer resources like the JavaScript API, REST API, and Developer Portal.
---
[Hoppa till huvudinnehåll](#main-content)

# Resurser för utvecklare

I [Tableaus utvecklarportal](https://www.tableau.com/sv-se/developer) hittar du allt som rör utbyggnad och automatisering av Tableau. Där kan du få tillgång till följande:

- **JavaScript API** – Integrera Tableau-vyer i dina egna webbprogram.
- **Tableau Cloud Manager REST API** – Administrera och konfigurera flera Tableau Cloud-platser och deras användare centralt hos klienten.
- **Tableau REST API** – Hantera provisionering, behörigheter och publicering i Tableau Server eller Tableau Cloud via HTTP. REST API:et ger dig åtkomst till funktionerna bakom datakällorna, projekten, arbetsböckerna, webbplatsanvändarna och webbplatserna. Du kan använda den här åtkomsten för att skapa anpassade program eller för att skapa skript som interagerar med serverresurser.
- **Tableau SDK** – Använd C, C + +, Java eller Python för att skapa extrakt från olika datatyper och därefter publicera extrakten.
- **Tableau Metadata API** – Med GraphQL kan du upptäcka och fråga Tableau-innehåll och relaterade externa resurser och metadata.
- **Webbdatakoppling** – Skapa en Tableau-anslutning i JavaScript till nästan alla data som är tillgängliga via HTTP. Detta kan omfatta interna webbtjänster, JSON-data, XML-data, REST-API:er och många andra källor.
- ODBC-koppling – Skapa en anslutning med ODBC (Open Database Connectivity), vilket är ett dataåtkomstprotokoll som stöds av en bred uppsättning datakällor. I Tableau Desktop kan du ansluta till valfri ODBC-kompatibel källa med den inbyggda ODBC-kopplingen.

Förutom dessa resurser kan du få fullständig dokumentation och exempel och samarbeta med Tableaus utvecklarcommunity.

### **Anteckningar för användare av Tableau Cloud**

- När du gör REST API-anrop till Tableau Cloud måste du använda URL:en för den instans där din webbplats ligger. Till exempel https://10ay.online.tableau.com/
    
    Mer information finns i **Ange resurser för Tableau Cloud** under [Använda URI:er för att ange resurser](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_concepts_fundamentals.htm#using_uris_for_resources).
- Alla metoder i Tableaus REST API är inte tillämpliga på Tableau Cloud. Mer information finns i listan över API:er, sorterade efter kategori, i [API-referensbladet](https://help.tableau.com/current/api/rest_api/sv-se/help.htm#REST/rest_api_ref.htm).

[Gå till utvecklarcommunityn](https://community.tableau.com/s/topic/0TO4T000000QF8eWAG/developers)
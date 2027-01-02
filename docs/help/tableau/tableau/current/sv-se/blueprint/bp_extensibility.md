---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 487dbf745bc41d48a4ea329332fe50999128ca67f0e325a54fa552b14df19b9b
title: Utbyggbarhet
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/blueprint/bp_extensibility.md
canonical_url: https://help.tableau.com/current/blueprint/sv-se/bp_extensibility.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 42b6c28feff798c04038af81e9d2132d84b170fd38f8a3d6fbf8a95f6e850ea9
description: "Blueprint overview of Tableau extensibility APIs: REST, Hyper, WDC, JavaScript, Extensions, and TSM."
---
[Hoppa till huvudinnehåll](#main-content)

# Utbyggbarhet

> [!TIP]
> 
> Det här innehållet är en del av Tableau Blueprint – ett ramverk med vilket ni kan zooma in och förbättra hur organisationen använder data för att få större genomslag. Sätt igång genom att göra vår [utvärdering](https://www.tableau.com/sv-se/learn/webinars/tableaus-blueprint-self-assessment).

Tableau har stöd för ett robust utbyggbart ramverk för djupgående och komplexa företagsintegrationer och inbäddade analyslösningar. Utbyggbarheten omfattar allt från administrativ uppgiftsautomatisering till fyllig visualiseringsintegration i stora företags portalprogram. Det tar fram data från alla källor i format som har stöd i Tableau och tillhandahåller systemautomatisering med ökande uppsättning standardbaserade API:er. Mer information finns i [IT-verktyg](https://www.tableau.com/sv-se/enterprise-it/tools) och [Tableaus utvecklarprogram](https://www.tableau.com/sv-se/developer).

## REST API

Med Tableaus [REST API](https://www.tableau.com/sv-se/developer/automation#reveal) kan du skapa, läsa, uppdatera, radera och hantera Tableau Server- och Tableau Cloud-enheter genom programmering via HTTP. API ger enkel åtkomst till funktionaliteten bakom datakällor, projekt, arbetsböcker, webbplatsanvändare och webbplatser på Tableau Server eller Tableau Cloud. Denna åtkomst kan användas för att skapa egna anpassade program eller för interaktionsskript med Tableau-resurser.

## Hyper API

Tableau Server ger direkt support och anslutning till många datakällor, men ibland kanske du vill förbearbeta eller komma åt och sammanställa data från andra program innan du arbetar med dem i Tableau. [Tableau Hyper API](https://help.tableau.com/current/api/hyper_api/sv-se/index.html) innehåller en uppsättning funktioner för att automatisera interaktioner med Tableau-extraktfiler (.hyper) för Tableau Server 10.5 och senare samt Tableau Cloud, inklusive följande:

- Skapa extraktfiler för datakällor som i nuläget inte stöds av Tableau.
- Automatisera ETL-processer (extrahera, omvandla och läs in) (exempelvis för att implementera rullande fönsteruppdateringar eller anpassa stegvisa uppdateringar).
- Hämta data från en extraktfil.

Förutom stöd för alla funktioner i föregående Extract API 2.0 för att skapa extraktfiler ger Hyper API åtkomst till nya funktioner. Du kan skapa, läsa, uppdatera och radera (CRUD)-data i .hyper-filer medan du drar nytta av fulla hastigheten i Hyper för att skapa och uppdatera extraktfiler. Du kan läsa in data direkt från CSV-filer utan att behöva skriva speciell kod. API tillhandahåller metoder för att köra egna SQL-kommandon på .hyper-filer eftersom SQL innebär att du kan interagera med data i dessa filer.

## Webbdatakoppling

Du kan använda Tableau [SDK för webbdatakopplingar](https://www.tableau.com/sv-se/developer/tools#reveal) för att skapa kopplingar till ytterligare datakällor med Javascript och HTML i Tableau Server och Tableau Cloud. Webbdatakopplingar (WDC:er) är webbsidor med en dataanslutning som kan nås via HTTP för datakällor som inte redan har en koppling i Tableau. Med webbdatakopplingar kan användare ansluta till nästan vilka data som helst som är tillgängliga över webben och skapa extrakt för sina arbetsböcker. Datakällor för en webbdatakoppling kan innefattar interna webbtjänster, JSON-data, REST API:er och andra källor som är tillgängliga över HTTP eller HTTPS. Användare kan skapa sin egen webbdatakoppling eller använda kopplingar som har skapats av andra användare. Mer information finns i [Så här använder du en webbdatakoppling i Tableau Server och Tableau Cloud](https://help.tableau.com/current/pro/desktop/sv-se/examples_web_data_connector.htm#how-to-use-a-web-data-connector-on-tableau-server-and-tableau-online). Mer information om communitykopplingar finns i [WDC-forum](https://community.tableau.com/community/developers/web-data-connectors).

## JavaScript API

Med Tableaus [JavaScript API](https://help.tableau.com/current/api/js_api/sv-se/JavaScriptAPI/js_api.htm) kan du integrera Tableau-visualiseringar helt i dina egna webbprogram. API har en händelsebaserad arkitektur som ger flexibilitet för returkontroll av användares åtgärder i Tableau visualiseringar och kontroll över dina användares interaktioner. Exempelvis kan ditt företag ha en webbportal för flera affärssegment samt dashboards. För att göra det enklare för användare kanske du föredrar att ha ett konsekvent gränssnitt för alla program. Med JavaScript API kan du skapa knappar och andra reglage i den stil du föredrar som styr element i en Tableau-instrumentpanel.

## Tilläggs-API

Med Tableaus [tilläggs-API](https://www.tableau.com/sv-se/developer/extensions) kan utvecklare skapa tillägg för dashboards så att kunderna kan integrera och interagera direkt med data från andra program i en Tableau-instrumentpanel, exempelvis genom svarsfunktionalitet, anpassade interaktiva gränssnitt och integrering med tredjepartsprodukter. Dashboard-tilläg körs i anpassade dashboard-zoner och kan interagera med resten av dashboarden tack vare [Tableau tilläggs-API](https://tableau.github.io/extensions-api). Tillgängliga tredjepartstillägg finns publicerade i [Tableau Exchange](https://extensiongallery.tableau.com/). Tillägg vara med på godkännandelistan innan de kan publiceras på Tableau Server ([Windows](https://help.tableau.com/current/server/sv-se/dashboard_extensions_server.htm) | [Linux](https://help.tableau.com/current/server-linux/sv-se/dashboard_extensions_server.htm)). Tableau Server-administratörer kan aktivera per-server eller per-webbplats baserat på kodgranskning och säkerhetsbedömning. För Tableau Cloud ska du gå till [Hantera tillägg för instrumentpaneler i Tableau Cloud](https://help.tableau.com/current/online/sv-se/dashboard_extensions_server.htm).

## Dokument-API

[Dokument-API:n](https://www.tableau.com/sv-se/developer/tools/document-api) tillhandahåller ett sätt att modifiera XML-strängar för Tableaus arbetsböcker och datakällor. Om du använder Python kan du skapa en mallarbetsbok i Tableau och enkelt driftsätta den på flera servrar, uppdatera datakällor och anslutningar samt utvärdera fält i en datakälla.

## TSM-API

Tableau Server innehåller en uppsättning administrativa tjänster som kallas för Tableau Services Manager (TSM). Denna uppsättning med dokumentation beskriver förhandsversionen av [TSM API (0.5 alpha)](https://help.tableau.com/v0.0/api/tsm_api/sv-se/index.htm) som kan användas för en mängd olika uppgifter, som att starta och stoppa Tableau Server, visa status för tjänster och noder, säkerhetskopiera och återställa Tableau Server, göra ändringar i konfiguration och topologi, ändra porttilldelning för tjänster och skapa arkiv för loggfiler.

## Metadata-API

Det går att ställa frågor om tabeller, datakällor, arbetsböcker och kalkylark i Tableau Server och Tableau Cloud via [Tableaus metadata-API](https://help.tableau.com/current/api/metadata_api/sv-se/index.html). API:n är snabb och flexibel och innehåller vanliga attribut som namn, värdnamn och URI. Den innehåller även typspecifik information som fältdatatyper och certifiering. Med API kan du också ställa frågor om anslutna objekt (som tabeller och kolumner som används av en specifik datakälla). Förutom metadata-API är metadatametoder tillgängliga i Tableaus REST API som finns i ämnet [Metadatametoder](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref_metadata.htm).

## Mobile App Bootstrap

Utveckla anpassade mobilappar med Mobile App Bootstrap (MAB). MAB är en exempelmobilapp med öppen källkod som visar hur du ansluter till och förblir inloggad på Tableau Server, bäddar in Tableau-innehåll och använder Tableau JavaScript API för att bädda in det Tableau-innehåll som du alltid är bra att ha till hands. Mer information finns om du går till [Mobile App Bootstrap – React Native](https://github.com/tableau/mobile-app-bootstrap-react-native), [Mobile App B](https://github.com/tableau/mobile-app-bootstrap-cordova)ootstrap – Cordova eller [Mobile App Bootstrap – Objective-C](https://github.com/tableau/mobile-app-bootstrap-objc).

## Webhooks-API

Webhookar är ett vanligt sätt att lösa ut automatiserade arbetsflöden som reagerar på händelser i din driftsättning av Tableau. Du kan börja skapa arbetsflöden med Tableau Server 2019.4 och senare samt Tableau Cloud. Mer information finns under [Webhooks-dokumentation och exempel](https://github.com/tableau/rest-api-samples/tree/master/postman).
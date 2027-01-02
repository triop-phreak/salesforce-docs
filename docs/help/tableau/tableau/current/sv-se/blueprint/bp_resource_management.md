---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4aff74ef5bd54cc75d0cdcaaf4d6ce80ed8c5214bb3fab7d05133a8f34b099c8
title: Resurshantering
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/blueprint/bp_resource_management.md
canonical_url: https://help.tableau.com/current/blueprint/sv-se/bp_resource_management.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2e97ac8e6f6645e536c86b24dd6fc8e75d51fe87d5c4607ea54d5f7a073ad642
description: Blueprint guidance on resource management through stale content, size, and load-time audits.
---
[Hoppa till huvudinnehåll](#main-content)

# Resurshantering

> [!TIP]
> 
> Det här innehållet är en del av Tableau Blueprint – ett ramverk med vilket ni kan zooma in och förbättra hur organisationen använder data för att få större genomslag. Sätt igång genom att göra vår [utvärdering](https://www.tableau.com/sv-se/learn/webinars/tableaus-blueprint-self-assessment).

Obs! Detta ämne gäller enbart Tableau Server.

Platsadministratörerna bör upprätthålla färskt och relevant innehåll på sina webbplatser enligt vad som beskrivs i [Mätning av Tableau-användarnas engagemang och acceptans](https://help.tableau.com/current/blueprint/sv-se/bp_measure_user_engagement.htm). Serveradministratörerna har översikt över hela servern och hur serverresurserna används, vilket framgår av [Övervakning i Tableau](https://help.tableau.com/current/blueprint/sv-se/bp_monitoring.htm). De standarder som du definierar bör dokumenteras och publiceras på [Tableau Enablement Intranet (Tableaus intranät för engagemang)](https://help.tableau.com/current/blueprint/sv-se/bp_enablement_intranet.htm) vilket beskrivs i [Tableau-kommunikation](https://help.tableau.com/current/blueprint/sv-se/bp_communications.htm). Kom ihåg att systemets prestanda är ett gemensamt ansvar.

## Granskning av inaktuellt innehåll

Om innehåll publiceras med en schemalagd uppdatering men inte visas förbrukar det systemresurser och kan göra det svårare för användarna att hitta mer relevant innehåll i Tableau Server. Oanvänt innehåll förlänger också tiden för säkerhetskopiering och återställning i Tableau Server. Inaktuellt innehåll bör tas bort två till fyra gånger per år. Mer information finns i [Inaktuellt innehåll](https://help.tableau.com/current/server/sv-se/adminview-stale-content.htm).

## Storleksgranskning

Övervaka innehållet genom att fastställa riktlinjer för arbetsböcker och storlek på datakällor. Ställ in [datadrivna aviseringar](https://help.tableau.com/current/pro/desktop/sv-se/data_alerts.htm) i vyn Statistik för utrymmesanvändning för att identifiera vilka arbetsböcker och datakällor som överskrider den förväntade storleksgränsen. Använd arbetsboksversionen för standardvyer för administration som du laddade ner och publicerade med extraherade datakällor. Om du till exempel fastställer en standard som innebär att extraktstorlekar ska vara mindre än 1 GB, varnar du för allt som är större.

## Granskning av inläsningstider

Övervaka innehåll genom att fastställa riktlinjer kring inläsningstider för arbetsböcker. Ställ in [datadrivna aviseringar](https://help.tableau.com/current/pro/desktop/sv-se/data_alerts.htm) om långa inläsningstider för vyer med hjälp av arbetsboksversionen för standardvyer för administration som du laddade ner och publicerade med extraherade datakällor. Använd [Tableau Desktops](https://help.tableau.com/current/pro/desktop/sv-se/perf_record_create_desktop.htm) eller [Tableau Servers](https://help.tableau.com/current/server/sv-se/perf_record_create_server.htm) prestandaövervakare för arbetsböcker med långa inläsningstider och dyk djupare ner i händelserna och tiderna.
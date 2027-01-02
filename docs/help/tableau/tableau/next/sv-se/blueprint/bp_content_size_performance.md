---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: be340fb91c58afdad0f9db679910135529aceec1f9e24ce7c0a6d2eee6470e99
title: Innehållsstorlek och -prestanda
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/blueprint/bp_content_size_performance.md
canonical_url: https://help.tableau.com/v0.0/blueprint/sv-se/bp_content_size_performance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b1e78e2a352a0d981c443b9e90158b3f0859b64994820383aa840c2d0a7f2de5
description: Blueprint guidance on managing workbook and data source size to protect Tableau performance.
---
[Hoppa till huvudinnehåll](#main-content)

# Innehållsstorlek och -prestanda

> [!TIP]
> 
> Det här innehållet är en del av Tableau Blueprint – ett ramverk med vilket ni kan zooma in och förbättra hur organisationen använder data för att få större genomslag. Sätt igång genom att göra vår [utvärdering](https://www.tableau.com/sv-se/learn/webinars/tableaus-blueprint-self-assessment).

Tableau Server och Tableau Cloud delar på ansvaret för prestandan eftersom den sammanlagda effekten av långsamma dashboards och långvariga extraktuppdateringar kan påverka hela systemet. Du bör samarbeta med användarna för att förbättra prestanda enligt de av dig fördefinierade gränsvärdena för prestanda. De dashboards som visas nedan finns i de [administrativa standardvyerna](https://help.tableau.com/current/blueprint/sv-se/bp_administrative_views.htm#default-administrative-views) i Tableau Server och Tableau Cloud. För att få åtkomst till administratörsvyer i Tableau Server eller Tableau Cloud [måste din platsroll](https://help.tableau.com/current/server/sv-se/users_site_roles.htm) vara inställd på serveradministratör eller platsadministratör – Creator.  

1. Hur fördelas storleken på arbetsboken och datakällan? (Veckovis)

![https://help.tableau.com/current/server/sv-se/Img/adminview\_space.png](/tableau/next/sv-se/blueprint/sv-se/Img/bp_content_size_performance.png)

1. Endast Tableau Server: Hur lång tid tar det att läsa in vyerna? (Veckovis) – Har du ställt in förväntad tid för att kunna identifiera om en arbetsbok läses in för långsamt? Har du fastställt ett förfarande för undantag?

![https://help.tableau.com/current/server/sv-se/Img/adminview\_loadtime.png](/tableau/next/sv-se/blueprint/sv-se/Img/bp_content_size_performance_1.png)

1. Hur fungerar extrakt? (Veckovis) – Se lyckade och misslyckade extrakt för att fastställa om extraktuppdateringar tar för lång tid.

![https://help.tableau.com/current/server/sv-se/Img/adminview\_extract.png](/tableau/next/sv-se/blueprint/sv-se/Img/bp_content_size_performance_2.png)

1. Endast Tableau Cloud: Hur presterar Bridge-klienter? (Veckovis)

![https://help.tableau.com/current/online/sv-se/Img/adminview\_bridge\_extracts.png](/tableau/next/sv-se/blueprint/sv-se/Img/adminview_bridge_extracts.png)

1. Levereras prenumerationer i tid? (Veckovis)

![https://help.tableau.com/current/server/sv-se/Img/adminview\_nonextract.png](/tableau/next/sv-se/blueprint/sv-se/Img/bp_content_size_performance_3.png)

## Tableau-acceleratorer

[Tableau-acceleratorer](https://help.tableau.com/current/pro/desktop/sv-se/accelerators.htm) är färdiga dashboards som har utformats för att hjälpa dig att få fart på din dataanalys. Vår samling med acceleratorer innehåller två dashboards som administratörer kan använda för att förbättra laddningstiderna för instrumentpaneler i stor skala. Läs [mer på Tableau-bloggen](https://www.tableau.com/sv-se/blog/how-improve-dashboard-load-times-people-and-processes).  
  
Få tillgång till hela uppsättningen acceleratorer på [Tableau Exchange](https://exchange.tableau.com/) och på Tableau Desktop. Dessutom kan du använda utvalda acceleratorer när du skapar en arbetsbok i Tableau Cloud.
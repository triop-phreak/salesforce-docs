---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c0c5ab2c6408bfb2fc63b37fdffb8397988e23fa2d0fb2187d0e0ea34f796531
title: Tableau-användarengagemang
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/blueprint/bp_user_engagement.md
canonical_url: https://help.tableau.com/current/blueprint/sv-se/bp_user_engagement.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b0feeeb5a3a6cd4d1d6ed4c748ae0e367b823685796bd86bc70b537ec860e7f7
description: Blueprint guidance on measuring direct and indirect user engagement such as logins and subscriptions.
---
[Hoppa till huvudinnehåll](#main-content)

# Tableau-användarengagemang

> [!TIP]
> 
> Det här innehållet är en del av Tableau Blueprint – ett ramverk med vilket ni kan zooma in och förbättra hur organisationen använder data för att få större genomslag. Sätt igång genom att göra vår [utvärdering](https://www.tableau.com/sv-se/learn/webinars/tableaus-blueprint-self-assessment).

Engagemang är ett mått på användarnas beteende, både direkt och indirekt. Direkt engagemang omfattar visning och interaktion med instrumentpaneler, anslutning till datakällor och webbredigering. Indirekt engagemang omfattar prenumerationer och aviseringar som levereras till en användare. Tableau Server-driftsättningar använder Tableau Servers lagringsplats för att [skapa anpassade vyer](https://help.tableau.com/current/server/sv-se/adminview_postgres.htm) med [Tableau Server Insights](https://github.com/tableau/community-tableau-server-insights). Tableau Cloud-platsadministratörer har tillgång till kuraterade datakällor som kallas [Admin Insights](https://help.tableau.com/current/online/sv-se/adminview_insights.htm).

### Inloggningsfrekvens

Hur många gånger har användarna loggat in? (Månadsvis) – För att mäta användarnas engagemang bör du börja med att mäta antalet inloggningar, användare som loggar in en gång men inte återvänder och användare som aldrig loggar in. Om tolv användare har loggat in en gång och inte återvänt bör du ta reda på orsaken. Använd TS Events (Händelser i Tableau Server) både i Tableau Server Insights och Tableau Cloud Admin Insights.

![Ett stapeldiagram som visar frekvensen av inloggningar, där majoriteten av användarna loggar in en gång.](/tableau/current/sv-se/blueprint/sv-se/Img/bp_user_engagement.png)

### Antal dagar sedan senaste inloggning

Börjar användningen av innehåll bli en vana? (Månadsvis) – En bra indikator på om användarna finns i Tableau är att mäta antalet dagar sedan den senaste inloggningen. Om 4 065 användare till exempel loggar in i Tableau från 0 till 49 dagar är användningen av Tableau hög. Det kan vara särskilt användbart om HR-data sammanförs för att visa engagemanget inom en avdelning eller ett team. Använd TS Users (Tableau Server-användare) i både Tableau Server Insights och Tableau Cloud Admin Insights.

![Ett stapeldiagram som visar frekvensen av inloggningar över tid, med en anmärkningsvärd koncentration inom de första 50 dagarna.](/tableau/current/sv-se/blueprint/sv-se/Img/bp_user_engagement_1.png)

### Prenumerationer och aviseringar

Skickas prenumerationer och aviseringar till användarna? (Månadsvis) – Det är viktigt att ta hänsyn till direkt (publicera, visa och interagera) och indirekt (prenumerationer och varningar) aktivitet på Tableau. Även om användarna inte interagerar direkt med innehållet kan de ta emot e-postmeddelanden från prenumerationer och aviseringar, och detta kan mätas genom att filtrera på händelserna Send Subscription... (Skicka prenumeration) och Send Data Driven Alert... (Skicka datadriven avisering). Använd TS Events (Händelser i Tableau Server) både i Tableau Server Insights och Tableau Cloud Admin Insights.

![Ett vågrätt stapeldiagram som visar antalet prenumerationer och aviseringar som en lista med användare prenumererar på.](/tableau/current/sv-se/blueprint/sv-se/Img/bp_user_engagement_3.png)

### Communityengagemang

Får användarna den support de behöver? Genom att mäta data om användarengagemang från ditt interna Tableau-community kan du identifiera återkommande frågor och övergripande problem med användaracceptans. I det här exemplet kommer vi att visa hur du kan mäta effekten av ett Datadoktor-program inom ett internt community.

Populära mätvärden inkluderar antalet Datadoktor-besök under en viss tidsperiod och andelen kollegor som återvänder och ställer frågor, vilket tillsammans ger en baslinje för kvantiteten och inriktningen på användarnas frågor. Andra mätvärden kan vara tillväxten av Datadoktor- eller Tableau-mästarteamen eller antalet deltagare på Tableau-dagen.

![Mätvärden för communityengagemang](/tableau/current/sv-se/blueprint/sv-se/Img/bp_community_engagement_metrics.jpg)
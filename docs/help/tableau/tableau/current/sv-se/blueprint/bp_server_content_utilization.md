---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0b26ce68b8899c74e143acfbcbe989048a48b1bbfb88e1b053f83b18ae49c6dd
title: Utnyttjande av innehåll i Tableau
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/blueprint/bp_server_content_utilization.md
canonical_url: https://help.tableau.com/current/blueprint/sv-se/bp_server_content_utilization.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e86bccdd2a22659d8b86f84a69c9f4cbb75f548e634c510dcf174cd034ca9bf8
description: Blueprint guidance on interpreting content utilization beyond traffic to views for business decisions.
---
[Hoppa till huvudinnehåll](#main-content)

# Utnyttjande av innehåll i Tableau

> [!TIP]
> 
> Det här innehållet är en del av Tableau Blueprint – ett ramverk med vilket ni kan zooma in och förbättra hur organisationen använder data för att få större genomslag. Sätt igång genom att göra vår [utvärdering](https://www.tableau.com/sv-se/learn/webinars/tableaus-blueprint-self-assessment).

Utnyttjande är effektiv användning av datavisualiseringar för affärsbeslut, men det går inte att ge en fullständig bild enbart med hjälp av Traffic to Views (Trafik till vyer). När du tittar på den här informationen ska du sätta den i relation till förväntad storlek på målgruppen som dokumenterades på fliken Use Cases (Användningsfall) i [Tableau Blueprint Planner (Tableau Blueprint-planeraren)](https://mkt.tableau.com/TableauBlueprintPlanner.xlsx). Tableau Server-driftsättningar använder Tableau Servers lagringsplats för att [skapa anpassade vyer](https://help.tableau.com/current/server/sv-se/adminview_postgres.htm) med [Tableau Server Insights](https://github.com/tableau/community-tableau-server-insights). Tableau Cloud-platsadministratörer har tillgång till kuraterade datakällor som kallas [Admin Insights](https://help.tableau.com/current/online/sv-se/adminview_insights.htm).

Om en publicerad datakälla till exempel har en målgrupp på 500 användare som använder den minst en gång om dagen, kan vi förvänta oss att instrumentpanelen Traffic to Views (Trafik till vyer) visar cirka 10 000 vyer under en månad (20 arbetsdagar \* 500 användare). Om däremot 250 personer tittar på instrumentpanelen två gånger om dagen är engagemanget 50 % och det är din signal för att förstå om informationen är relevant, om det finns kompetensbrist eller om halva målgruppen inte ens inser att det finns en sån instrumentpanel som hjälper dem att utföra sitt arbete.

För innehåll som publiceras på Tableau Server kan enskilda innehållsskapare se utnyttjandet av sitt innehåll i sparkline-verktygstipset genom att hålla muspekaren över arbetsbokens miniatyr eller välja vyn Who Has Seen This /Vem har sett det här) från menyn. I Tableau Cloud kan du förstå vem som har haft tillgång till en visualisering genom att använda datakällan TS Events Admin Insights (Händelser i Tableau Server Admin Insights). Mer information om Tableau Cloud Admin Insights finns i [Utforska datakällorna](https://help.tableau.com/current/online/sv-se/adminview_insights.htm#explore-the-data-sources).

![Ett verktygstips som visar innehållsanvändning.](/tableau/current/sv-se/blueprint/sv-se/Img/bp_server_content_utilization_272x170.png) ![Menyalternativet Vem har sett den här vyn? för visning av innehållsanvändning.](/tableau/current/sv-se/blueprint/sv-se/Img/bp_server_content_utilization_1_257x164.png)

Innehållsanvändning

1. Hur ser trafiken för vyerna ut inom en plats eller ett projekt? (Månadsvis) – Genom att förstå nyttjandetrenden för en plats och ett projekt kan du förstå tillväxten eller om ytterligare communityaktiviteter kan ge användarna kunskap om det tillgängliga innehållet. Nedan kan du se att den rödmarkerade trafiken i projektet har minskat dramatiskt, medan de övriga färgerna längst ner är oförändrade. Använd TS Events (Händelser i Tableau Server) både i Tableau Server Insights och Tableau Cloud Admin Insights.

![Ett linjediagram som visar vytrafik per projekt under en period på sex månader.](/tableau/current/sv-se/blueprint/sv-se/Img/bp_server_content_utilization_2.png)

1. Hur ser trafiken för vyerna ut under de senaste 180 dagarna respektive 30 dagarna? (Månadsvis) – Vyer med låg trafik bör granskas och arkiveras baserat på aktivitetströskeln inom en viss tidsperiod. Om innehåll publiceras men inte visas förbrukar det systemresurser och kan göra det svårare för användarna att hitta mer relevant innehåll. I exemplet nedan har endast tre instrumentpaneler (orange) använts under de senaste 30 dagarna. Använd TS Content i Tableau Server Insights. Obs! Tableau Cloud Admin Insights inkluderar 90 dagars data. För Tableau Cloud bör du mäta Views Accessed (Vyer som använts) under de senaste 90 respektive 30 dagarna med TS Events (Händelser i Tableau Server).

![Ett vågrätt stapeldiagram som visar antalet vyer under de senaste 180 och 30 dagarna.](/tableau/current/sv-se/blueprint/sv-se/Img/bp_server_content_utilization_3.png)

1. Vad är en arbetsboks målgruppsstorlek i relation till åtkomsthändelser? (Månadsvis) – När du identifierar användningsfall för nytt innehåll bör du uppskatta målgruppens storlek för en viss arbetsbok. Genom att jämföra olika antal konsumenter mot antalet åtkomsthändelser får du en uppfattning om innehållets inverkan. Innehållet i det nedre vänstra fältet (liten målgrupp/låg trafik) bör ses över och tas bort om det inte längre är användbart. Använd TS Events (Händelser i Tableau Server) både i Tableau Server Insights och Tableau Cloud Admin Insights.

![Ett bubbeldiagram som visar relationen mellan publik och vyer.](/tableau/current/sv-se/blueprint/sv-se/Img/bp_server_content_utilization_4_318x255.png)

1. Vad är en datakällas målgruppsstorlek i relation till åtkomsthändelser? (Månadsvis) – I likhet med tidigare exempel bör du uppskatta målgruppens storlek för en viss datakälla när du identifierar användningsfall för nytt innehåll. Genom att jämföra olika antal konsumenter mot antalet åtkomsthändelser får du en uppfattning om innehållets inverkan. Innehållet i det nedre vänstra fältet (liten målgrupp/låg trafik) bör ses över och tas bort om det inte längre är användbart. Använd TS Events (Händelser i Tableau Server) både i Tableau Server Insights och Tableau Cloud Admin Insights.

![Ett bubbeldiagram som visar sambandet mellan publik och datakällsåtkomst.](/tableau/current/sv-se/blueprint/sv-se/Img/bp_server_content_utilization_5_304x284.png)

1. Vem skapar/äger innehåll? (Månadsvis) – Användare som skapar och delar innehåll tillämpar organisationens vision om modern analys i praktiken. För att få en uppfattning om vem som publicerar till Tableau kan du granska projekt, arbetsböcker och ägare av certifierade och ocertifierade datakällor. Använd TS Users (Tableau Server-användare) i både Tableau Server Insights och Tableau Cloud Admin Insights.

![Ett stapeldiagram som visar antalet ägda projekt, arbetsböcker, certifierade datakällor och datakällor för varje användare.](/tableau/current/sv-se/blueprint/sv-se/Img/bp_server_content_utilization_6.png)
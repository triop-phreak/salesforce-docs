---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 22da56c7559f4b5930517871c12ca93e3b186a187532b41fc8b3eceffb4219db
title: Administratörsvyer för mätning
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/blueprint/bp_tableau_admin_views.md
canonical_url: https://help.tableau.com/current/blueprint/sv-se/bp_tableau_admin_views.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6768d28130a6805085059610fc330cd8005d9e678837165e5c33ea4c8ec182ed
description: Blueprint guidance on using default and custom administrative views to measure Tableau usage.
---
[Hoppa till huvudinnehåll](#main-content)

# Administratörsvyer för mätning

> [!TIP]
> 
> Det här innehållet är en del av Tableau Blueprint – ett ramverk med vilket ni kan zooma in och förbättra hur organisationen använder data för att få större genomslag. Sätt igång genom att göra vår [utvärdering](https://www.tableau.com/sv-se/learn/webinars/tableaus-blueprint-self-assessment).

Data från Tableau Server-lagringsplatsen eller Tableau Cloud Admin Insights analyseras med hjälp av administrativa standardvyer och anpassade administrativa vyer. Administrativa vyer är instrumentpaneler som ingår i Tableau Server eller Tableau Cloud och som hjälper dig att förstå hur användarna interagerar med innehållet. Platsadministratörer har tillgång till standardmässiga [admininstrationsvyer](https://help.tableau.com/current/server/sv-se/adminview.htm). Du navigerar till admininstrationsvyerna på serverns eller platsens statussida som visas nedan.

<table style="width: 100%;"><tbody><tr><td>Serverstatus</td><td>Platsstatus</td></tr><tr><td><img src="https://help.tableau.com/current/blueprint/sv-se/Img/nav_status_multi_site_serveradmin.png" alt="En meny med alternativen Hem, Utforska, Favoriter, Senaste, Användare, Grupper, Scheman, Uppgifter, Serverstatus och Inställningar."></td><td><img src="https://help.tableau.com/current/blueprint/sv-se/Img/nav_status_multi_site_serveradmin01.png" alt="En meny med alternativen Hem, Utforska, Favoriter, Senaste, Användare, Grupper, Scheman, Uppgifter, Serverstatus och Inställningar."></td></tr></tbody></table>

Nedan följer en kort beskrivning av platsens administrativa standardvyer. Platsadministratörer bör granska dessa varje vecka för att förstå användarnas beteende.

- Trafik till vyer – användning och användare för publicerade vyer. Jämför trafiken med förväntad målgruppsstorlek. ([Tableau Server](https://help.tableau.com/current/server/sv-se/adminview_serveract.htm))
- Trafik till datakällor – användning och användare för publicerade datakällor. Jämför trafiken med förväntad målgruppsstorlek. ([Tableau Server](https://help.tableau.com/current/server/sv-se/adminview_datasources.htm))
- Trafik till Bridge-anslutna datakällor – ([Tableau Cloud](https://help.tableau.com/current/online/sv-se/adminview_bridge_datasources.htm))
- Åtgärder av alla användare – åtgärder vidtagna av alla användare för att se platsaktivitet. ([Tableau Server](https://help.tableau.com/current/server/sv-se/adminview_users_all.htm))
- Åtgärder av specifik användare – åtgärder vidtagna av en specifik användare inklusive använda objekt. ([Tableau Server](https://help.tableau.com/current/server/sv-se/adminview_user.htm))
- Åtgärder av senaste användare – senaste åtgärder av användare, med senaste åtgärdstid och passiv tid. ([Tableau Server](https://help.tableau.com/current/server/sv-se/adminview_users_recent.htm))
- Bakgrundsaktiviteter för extrakt – information om slutförda, väntande och misslyckade extraktaktiviteter med fullständig information om varför felet inträffade. ([Tableau Server](https://help.tableau.com/current/server/sv-se/adminview_backgrnd.htm) | [Tableau Cloud](https://help.tableau.com/current/online/sv-se/adminview_backgrnd.htm))
- Bridge-extrakt – ([Tableau Cloud](https://help.tableau.com/current/online/sv-se/adminview_bridge_extract.htm))
- Bakgrundsaktiviteter för icke-extrakt – information om slutförda, väntande och misslyckade bakgrundsaktiviteter för icke-extrakt med fullständig information om varför felet inträffade. ([Tableau Server](https://help.tableau.com/current/server/sv-se/adminview_backgrnd_nonextract.htm) | [Tableau Cloud](https://help.tableau.com/current/online/sv-se/adminview_backgrnd_nonextract.htm))
- Statistik för inläsningstider – laddningstider och prestandahistorik för vyer. ([Tableau Server](https://help.tableau.com/current/server/sv-se/adminview_stats_load_time.htm))
- Statistik för utrymmesanvändning – utrymme som används av publicerade arbetsböcker och datakällor, inklusive extrakt och liveanslutningar. ([Tableau Server](https://help.tableau.com/current/server/sv-se/adminview_space.htm) | [Tableau Cloud](https://help.tableau.com/current/online/sv-se/adminview_space.htm))
- Inaktuellt innehåll – ([Tableau Server](https://help.tableau.com/current/server/sv-se/adminview-stale-content.htm) | [Tableau Cloud](https://help.tableau.com/current/online/sv-se/adminview-stale-content.htm))

Anpassade administrationsvyer är praktiska för djupare analys av användarbeteende och organisationsspecifika KPI:er som har identifierats. Tableau Server-administratören extraherar och publicerar standardarbetsboken för administratörsvyerna och dess datakällor så att andra kan få en bättre förståelse för data, innehåll och användarbeteende.

Användare och projektledare som hanterar innehåll (men som inte är fullfjädrade administratörer) ska kunna se och mäta konsumtionen. När standardarbetsboken för administratörsvyer har publicerats kan [datadrivna aviseringar](https://help.tableau.com/current/pro/desktop/sv-se/data_alerts.htm) konfigureras för Tableau Server- och platsadministratörer, till exempel för långa inläsningstider för vyer eller för att identifiera vilka arbetsböcker och datakällor som överskrider den förväntade storleksgränsen. Det betyder att om du fastställer en standard som innebär att extraktstorlekar ska vara mindre än 1 GB, så varnar du för allt som är 1 GB eller större i vyn Statistik för utrymmesanvändning. Dessutom finns det communitystödda datakällor, så kallade [Tableau Server Insights](https://github.com/tableau/community-tableau-server-insights), tillgängliga för nedladdning från GitHub.

Tableau Server Insights datakällor visas nedan:

- TS Background Tasks (Bakgrundsaktiviteter i Tableau Server) – primärt för att analysera extraktuppdaterings- och prenumerationsaktiviteter som körs i bakgrundsprocesser.
- TS Content (Innehåll i Tableau Server) – sammanfattning av data på övergripande nivå för alla vyer, arbetsböcker och publicerade datakällor på Tableau Server.
- TS Data Connections (Dataanslutningar i Tableau Server) – mappar både arbetsböcker och publicerade datakällor till underliggande dataanslutningar. Användbart för att besvara frågor om vilka arbetsböcker som ansluter till vilken datakälla, som i sin tur ansluter till vilka databaser?
- TS Events (Händelser i Tableau Server) – primär datakälla för granskning som visar händelser som har inträffat på Tableau Server; användare som har loggat in, kommit åt vyer, publicerat innehåll osv.
- TS Users (Tableau Server-användare) – aggregerad information om användaraktivitet.
- TS Web Requests (Webbförfrågningar i Tableau Server) – förfrågningar som har gjorts via Tableau Servers webbserverkomponent. Används för att förstå användares interaktion med visualiseringar samt övervakning av prestanda.

Platsadministratörer för Tableau Cloud skapar Admin Insights-projekt och -datakällor. I början är detta projekt och innehåll enbart synligt för platsadministratörer. Platsadministratörer för Tableau Cloud bör överväga vilka som kan ha nytta av dessa data och bevilja behörighet till dem utifrån det. Tableau Cloud Admin Insights-datakällor visas nedan:

- TS Events (Händelser i Tableau Server) – primär datakälla för granskning som visar händelser, till exempel användare som har loggat in, kommit åt vyer, publicerat innehåll osv.
- TS Users (Tableau Server-användare) – aggregerad information om användaraktivitet.
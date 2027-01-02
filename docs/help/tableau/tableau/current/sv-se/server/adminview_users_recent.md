---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 52b601da48e5542cf0dc1242acb8935379dabbf492040546b6c071ee01919edb
title: Åtgärder av senaste användare
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/adminview_users_recent.md
canonical_url: https://help.tableau.com/current/server/sv-se/adminview_users_recent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b031956a176d593d3ee928a44b9323eddb54d94c7e4cc8a0e386f74f1b73dce2
description: Use the Actions by Recent Users view to see which signed-in users were active in the past 24 hours.
---
[Hoppa till huvudinnehåll](#main-content)

# Åtgärder av senaste användare

Vyn Åtgärder av senaste användare visar dig vilka inloggade användare som har varit aktiva på Tableau Server under de senaste 24 timmarna. Det kan vara användbart om du behöver utföra underhållsaktiviteter och vill veta hur många och vilka användare som det kommer att påverka samt vad de gör på Tableau Server.

Vyn Aktiva, Nyligen aktiva och Inaktiva användare som för tillfället är inloggade på Tableau Server. I den här vyn är en aktiv användare en som utfört en åtgärd under de senaste 5 minuterna, en nyligen aktiv användare är en som utfört en åtgärd under de senaste 30 minuterna och en inaktiv användare är en som senast utförde en åtgärd för mer än 30 minuter sedan. Dessa ågärder visas i den nedre delen av vyn.

![En tabell med två delar. I den första delen visas en lista över användare, associerade platsnamn och tidpunkten för deras senaste aktivitet. I den andra delen visas ett punktdiagram över användaråtgärder över tid.](/tableau/current/sv-se/server/sv-se/Img/adminview_recentuser.png)

Välj en användare om du bara vill visa de åtgärder den användaren nyligen har utfört. Hovra över en åtgärd om du vill visa mer information om den.

![Verktygstips som visar vilken typ av åtgärd som en användare senast utförde och när den utfördes.](/tableau/current/sv-se/server/sv-se/Img/adminview_user_recent01.png)
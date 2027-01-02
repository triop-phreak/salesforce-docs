---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4224797f5d4c9eb0525a23484b9acdff6869cef4af5fd465d35ade096a621703
title: Åtgärder av senaste användare
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/adminview_users_recent.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/adminview_users_recent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 79da0fb0dea174f4c7711363ca9478d685fb160d113249c2b5b6a343f03dd977
description: Use the Actions by Recent Users view to see which signed-in users were active in the past 24 hours.
---
[Hoppa till huvudinnehåll](#main-content)

# Åtgärder av senaste användare

Vyn Åtgärder av senaste användare visar dig vilka inloggade användare som har varit aktiva på Tableau Server under de senaste 24 timmarna. Det kan vara användbart om du behöver utföra underhållsaktiviteter och vill veta hur många och vilka användare som det kommer att påverka samt vad de gör på Tableau Server.

Vyn Aktiva, Nyligen aktiva och Inaktiva användare som för tillfället är inloggade på Tableau Server. I den här vyn är en aktiv användare en som utfört en åtgärd under de senaste 5 minuterna, en nyligen aktiv användare är en som utfört en åtgärd under de senaste 30 minuterna och en inaktiv användare är en som senast utförde en åtgärd för mer än 30 minuter sedan. Dessa ågärder visas i den nedre delen av vyn.

![En tabell med två delar. I den första delen visas en lista över användare, associerade platsnamn och tidpunkten för deras senaste aktivitet. I den andra delen visas ett punktdiagram över användaråtgärder över tid.](/tableau/current/sv-se/server-linux/sv-se/Img/adminview_recentuser.png)

Välj en användare om du bara vill visa de åtgärder den användaren nyligen har utfört. Hovra över en åtgärd om du vill visa mer information om den.

![Verktygstips som visar vilken typ av åtgärd som en användare senast utförde och när den utfördes.](/tableau/current/sv-se/server-linux/sv-se/Img/adminview_user_recent01.png)
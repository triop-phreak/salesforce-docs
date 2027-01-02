---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bab86cd896b7c0421e0b2d02cfd51840b1a79659d3c9ed9624466af6525cc1c9
title: Åtgärder av senaste användare
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/adminview_users_recent.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/adminview_users_recent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1ec359a9ebe29fbcf9deaa3f89f42d8892feb6c1c23ea38d84a539ae2469d6d1
description: Use the Actions by Recent Users view to see which signed-in users were active in the past 24 hours.
---
[Hoppa till huvudinnehåll](#main-content)

# Åtgärder av senaste användare

Vyn Åtgärder av senaste användare visar dig vilka inloggade användare som har varit aktiva på Tableau Server under de senaste 24 timmarna. Det kan vara användbart om du behöver utföra underhållsaktiviteter och vill veta hur många och vilka användare som det kommer att påverka samt vad de gör på Tableau Server.

Vyn Aktiva, Nyligen aktiva och Inaktiva användare som för tillfället är inloggade på Tableau Server. I den här vyn är en aktiv användare en som utfört en åtgärd under de senaste 5 minuterna, en nyligen aktiv användare är en som utfört en åtgärd under de senaste 30 minuterna och en inaktiv användare är en som senast utförde en åtgärd för mer än 30 minuter sedan. Dessa ågärder visas i den nedre delen av vyn.

![En tabell med två delar. I den första delen visas en lista över användare, associerade platsnamn och tidpunkten för deras senaste aktivitet. I den andra delen visas ett punktdiagram över användaråtgärder över tid.](/tableau/next/sv-se/server-linux/sv-se/Img/adminview_recentuser.png)

Välj en användare om du bara vill visa de åtgärder den användaren nyligen har utfört. Hovra över en åtgärd om du vill visa mer information om den.

![Verktygstips som visar vilken typ av åtgärd som en användare senast utförde och när den utfördes.](/tableau/next/sv-se/server-linux/sv-se/Img/adminview_user_recent01.png)
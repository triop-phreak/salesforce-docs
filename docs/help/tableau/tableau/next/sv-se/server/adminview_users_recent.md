---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d8e0cc8bd57618ad75682943f7969820c413066ee9caf60329c59d1a062cd827
title: Åtgärder av senaste användare
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/adminview_users_recent.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/adminview_users_recent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 60e7ddb79062e05340e66cbe9cc294f32333d57e1feee3ff23b52a0eba143946
description: Use the Actions by Recent Users view to see which signed-in users were active in the past 24 hours.
---
[Hoppa till huvudinnehåll](#main-content)

# Åtgärder av senaste användare

Vyn Åtgärder av senaste användare visar dig vilka inloggade användare som har varit aktiva på Tableau Server under de senaste 24 timmarna. Det kan vara användbart om du behöver utföra underhållsaktiviteter och vill veta hur många och vilka användare som det kommer att påverka samt vad de gör på Tableau Server.

Vyn Aktiva, Nyligen aktiva och Inaktiva användare som för tillfället är inloggade på Tableau Server. I den här vyn är en aktiv användare en som utfört en åtgärd under de senaste 5 minuterna, en nyligen aktiv användare är en som utfört en åtgärd under de senaste 30 minuterna och en inaktiv användare är en som senast utförde en åtgärd för mer än 30 minuter sedan. Dessa ågärder visas i den nedre delen av vyn.

![En tabell med två delar. I den första delen visas en lista över användare, associerade platsnamn och tidpunkten för deras senaste aktivitet. I den andra delen visas ett punktdiagram över användaråtgärder över tid.](/tableau/next/sv-se/server/sv-se/Img/adminview_recentuser.png)

Välj en användare om du bara vill visa de åtgärder den användaren nyligen har utfört. Hovra över en åtgärd om du vill visa mer information om den.

![Verktygstips som visar vilken typ av åtgärd som en användare senast utförde och när den utfördes.](/tableau/next/sv-se/server/sv-se/Img/adminview_user_recent01.png)
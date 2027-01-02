---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e226e6c1ca00fcc0cf64818e4f11f8fc295f47a44a250305083cc7380c76e9f9
title: Åtgärder av alla användare
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/adminview_users_all.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/adminview_users_all.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 942a28a036b6cd3478195144d9a87b17260da91f54da614463ecd1dcfa611c39
description: Use the Actions by All Users view to see overall usage and active user counts on Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Åtgärder av alla användare

Vyn Åtgärder av alla användare ger dig insikt i hur din Tableau Server installation används. Du kan filtrera vyn efter åtgärder och tidsintervall. Serveradministratörer kan filtrera efter plats. Det totala antalet användare visar antalet användare som har utfört en åtgärd. Det här värdet påverkas inte av filtrering. Antalet aktiva användare visar antalet aktiva användare som har utfört en av de valda åtgärderna.

![Ett linjediagram som visar de åtgärder som har vidtagits av användarna på en server under en period på sju dagar.](/tableau/current/sv-se/server-linux/sv-se/Img/adminview_user_access.png)

Tidslinjer i upp till tre separata grupper visar hur användarna använder Tableau Server under ett tidsintervall som du anger (standard är de senaste 7 dagarna). Om inga åtgärder har valts för en viss grupp visas inte den gruppen. Möjliga grupper:

- Åtkomst och interaktioner – Detta visar inloggningsaktivitet, visningsåtkomst och användning av datakällor.
- Publicera och ladda ner – Detta visar publicering och nerladdning av flöden, arbetsböcker och datakällor.
- Prenumerationer – Detta visar antalet prenumerationsmejl som skickats för arbetsböcker och vyer. Det visar även antalet flödeskörningar.

Använd förklaringen längst ner för att visa en delmängd av åtgärderna som visas. Klicka på en åtgärd om du vill markera raden för den eller **Ctrl-klicka** på flera åtgärder om du vill markera fler än en. Om du vill rensa markeringen och visa alla valda åtgärder klickar du på valfri åtgärd i förklaringen.
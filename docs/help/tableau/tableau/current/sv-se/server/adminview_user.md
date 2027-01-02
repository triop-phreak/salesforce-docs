---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fe8f7e96db27f12417a77f3d0366925990a26b5e5b481e7d5893a2b095da59ca
title: Åtgärder av specifik användare
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/adminview_user.md
canonical_url: https://help.tableau.com/current/server/sv-se/adminview_user.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c014db340d6e36adbd81dd3ac547f0bcab788946395c8d0046b835d12c020e89
description: Use the Actions by Specific User view to see how an individual user works in Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Åtgärder av specifik användare

Med vyn Åtgärder av specifik användare får du insikter i hur enskilda användare fungerar i din Tableau Server\-installation. Du kan filtrera vyn efter användarnamn, åtgärder och tidsintervall. Serveradministratörer på installationer med flera platser kan filtrera efter plats.

![En visualisering som visar en användares serveråtgärder under den senaste veckan, med distinkta rader för varje typ av åtgärd, inklusive åtkomst, interaktioner, publiceringar, nedladdningar och prenumerationer.](/tableau/current/sv-se/server/sv-se/Img/adminview_user_specific.png)

Upp till tre olika grupper med tidslinjer visar dig hur en markerad användare använder Tableau Server över ett tidsintervall du anger (standard är de senaste 7 dagarna). Om inga åtgärder markeras för en viss grupp, eller om inga åtgärder vidtagits så visas inte den gruppen. Möjliga grupper:

- Åtkomst och interaktioner – Detta visar inloggningsaktivitet, visningsåtkomst och användning av datakällor. Det innebär att alla interaktioner med en datakälla av den valda användaren, inklusive extraktuppdateringar schemalagda av den användaren, eller den användare som öppnar en arbetsbok som är associerad med den datakällan.
- Publicera och ladda ner – Detta visar publicering och nerladdning av flöden, arbetsböcker och datakällor.
- Prenumerationer – Detta visar antalet prenumerationsmejl som skickats för arbetsböcker och vyer. Det visar även antalet flödeskörningar.

Ett stapeldiagram nederst i vyn visar vilka objekt den valda användaren använder.

Använd förklaringen längst ner för att visa en delmängd av åtgärderna som visas. Klicka på en åtgärd om du vill markera raden för den eller **Ctrl-klicka** på flera åtgärder om du vill markera fler än en. Om du vill rensa markeringen och visa alla valda åtgärder klickar du på valfri åtgärd i förklaringen.
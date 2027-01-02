---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2f1832fb4a8dbe434525960fedd996536fe8a0696844f61f70581a0cf5d6855b
title: Bakgrundsaktiviteter för extrakt
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/adminview_backgrnd.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/adminview_backgrnd.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d5178c5aab7ad42063d1bacfb89920e996822f9599ef03c0960ee7261d65705e
description: Use the Background Tasks for Extracts admin view to monitor extract refresh task status and errors.
---
[Hoppa till huvudinnehåll](#main-content)

# Bakgrundsaktiviteter för extrakt

Vyn bakgrundsaktiviteter för extrakt visar extraktspecifika uppgifter som körs på servern.

![Ett tidsseriediagram som visar antalet extrakt som har körts på servern under de senaste sju dagarna och ett stapeldiagram som visar det dagliga antalet lyckade och misslyckade extrakt.](/tableau/current/sv-se/server-linux/sv-se/Img/adminview_extract.png)

## Så här fungerar den här vyn

För att bättre förstå denna förbyggda administrativa vy bör du känna till följande:

- Tabellen ”Vilka extrakt kördes på den här servern?” visar de extrakt som kördes under den tidsperiod som anges i Tidslinjen.
- Klicka på Slutförd eller Fel för att filtrera tabellen baserat på status.
- Du kan också klicka på en specifik uppgift för att uppdatera diagrammet ”Hur lång tid tog extrakten?” för den valda uppgiften.
- Tabellen ”Hur många extrakt slutfördes eller misslyckades” uppdateras för aktivitetens status (slutförd eller fel) men antalet extrakt som slutfördes eller misslyckades ändras inte.

### Status

Uppgifter kan ha statusen Klart eller Fel.

<table class="table--plain"><thead><tr class="Head-Header1"><th>Ikon</th><th>Beskrivning</th></tr></thead><tbody><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/server-linux/sv-se/Img/icon_adminview_error.png" alt="Ikonen för fel i administratörsvyn."></td><td><b>Fel</b> – Servern kunde inte slutföra uppgiften.</td></tr><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/server-linux/sv-se/Img/icon_adminview_success.png" alt="Ikonen för en slutförd uppgift i administratörsvyn."></td><td><b>Klart </b>– Servern har slutfört uppgiften.</td></tr></tbody></table>

### Se information om en uppgift

Om du vill ha mer information om aktiviteten håller du muspekaren över ikonen för slutförd eller fel.

![Information om dataextraktets status.](/tableau/current/sv-se/server-linux/sv-se/Img/adminview_extract_details.png)
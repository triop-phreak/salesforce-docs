---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5314b503fd52ee21e4fcc67f3615411e324c0572ca953624df24ae90c928f9b3
title: Bakgrundsaktiviteter för extrakt
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/adminview_backgrnd.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/adminview_backgrnd.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d007728267e18afe7fdd9acc973b666a31ebbcea781c00b3295eab079e6213e2
description: Use the Background Tasks for Extracts admin view to monitor extract refresh task status and errors.
---
[Hoppa till huvudinnehåll](#main-content)

# Bakgrundsaktiviteter för extrakt

Vyn bakgrundsaktiviteter för extrakt visar extraktspecifika uppgifter som körs på servern.

![Ett tidsseriediagram som visar antalet extrakt som har körts på servern under de senaste sju dagarna och ett stapeldiagram som visar det dagliga antalet lyckade och misslyckade extrakt.](/tableau/next/sv-se/server-linux/sv-se/Img/adminview_extract.png)

## Så här fungerar den här vyn

För att bättre förstå denna förbyggda administrativa vy bör du känna till följande:

- Tabellen ”Vilka extrakt kördes på den här servern?” visar de extrakt som kördes under den tidsperiod som anges i Tidslinjen.
- Klicka på Slutförd eller Fel för att filtrera tabellen baserat på status.
- Du kan också klicka på en specifik uppgift för att uppdatera diagrammet ”Hur lång tid tog extrakten?” för den valda uppgiften.
- Tabellen ”Hur många extrakt slutfördes eller misslyckades” uppdateras för aktivitetens status (slutförd eller fel) men antalet extrakt som slutfördes eller misslyckades ändras inte.

### Status

Uppgifter kan ha statusen Klart eller Fel.

<table class="table--plain"><thead><tr class="Head-Header1"><th>Ikon</th><th>Beskrivning</th></tr></thead><tbody><tr class="Body-Body1"><td><img src="https://help.tableau.com/v0.0/server-linux/sv-se/Img/icon_adminview_error.png" alt="Ikonen för fel i administratörsvyn."></td><td><b>Fel</b> – Servern kunde inte slutföra uppgiften.</td></tr><tr class="Body-Body1"><td><img src="https://help.tableau.com/v0.0/server-linux/sv-se/Img/icon_adminview_success.png" alt="Ikonen för en slutförd uppgift i administratörsvyn."></td><td><b>Klart </b>– Servern har slutfört uppgiften.</td></tr></tbody></table>

### Se information om en uppgift

Om du vill ha mer information om aktiviteten håller du muspekaren över ikonen för slutförd eller fel.

![Information om dataextraktets status.](/tableau/next/sv-se/server-linux/sv-se/Img/adminview_extract_details.png)
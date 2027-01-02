---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ccd31815d541a5940eeaa275713e4c2567c7c5a87b8f1ba135fcd9cec616dd3e
title: Bakgrundsaktiviteter för icke-extrakt
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/adminview_backgrnd_nonextract.md
canonical_url: https://help.tableau.com/current/server/sv-se/adminview_backgrnd_nonextract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4ec82f1d89cc08397ca3131fc3453d4b5b9d71c977f351b05a85c7d9e95800df
description: Use the Background Tasks for Non-Extracts admin view to monitor server jobs that are not related to standard extract refreshes.
---
[Hoppa till huvudinnehåll](#main-content)

# Bakgrundsaktiviteter för icke-extrakt

Vyn Bakgrundsaktiviteter för icke-extrakt visar aktivieter som servern kör som inte är relaterade till -extraktuppdateringar. redigerade OAuth-anslutningar, prenumerationsaviseringar och så vidare.

![Ett tidsseriediagram som visar sammanställningen av utförda och avbrutna bakgrundsuppgifter under de senaste 24 timmarna och en omfattande tabell som visar varje uppgift och hur ofta den utförs.](/tableau/current/sv-se/server/sv-se/Img/adminview_nonextract.png)

En tabell listar de uppgifter som kördes under det angivna tidsintervallet. Klicka på Lyckades eller Fel för att filtrera tabellen baserat på status. Välj en specifik uppgift i tabellen Hur många uppgifter har lyckats eller misslyckats på den här platsen för att uppdatera diagrammet Vilka bakgrundsaktiviteter kördes på den här platsen för den valda uppgiften.

Uppgifter kan ha statusen Klart eller Fel. För muspekaren över Klart- eller Fel-ikonen för att få information om uppgiften.

<table class="table--plain"><thead><tr class="Head-Header1"><th>Ikon</th><th>Beskrivning</th></tr></thead><tbody><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/server/sv-se/Img/icon_adminview_error.png" alt="Ikonen för fel i administratörsvyn."></td><td><b>Fel</b> – Servern kunde inte slutföra uppgiften.</td></tr><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/server/sv-se/Img/icon_adminview_success.png" alt="Ikonen för en slutförd uppgift i administratörsvyn."></td><td><b>Klart </b>– Servern har slutfört uppgiften.</td></tr></tbody></table>

Information som du kan se om uppgiften är dess ID, status, prioritet, när den skapades, startades och slutfördes. Du kan även se dess körningstid: total körningstid för bakgrundsjobbet, vilket inkluderar körningstid för jobbet plus bakgrundsjobb som initiering och rensning. Du kan även se vilken backgrounder som jobbet körs på.

## Andra artiklar i det här avsnittet
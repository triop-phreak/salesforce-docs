---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f10563df4276f2fa3bd3164904e4fcff0879c75c528f4560756bbab64406a6ae
title: Bakgrundsaktiviteter för icke-extrakt
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/online/adminview_backgrnd_nonextract.md
canonical_url: https://help.tableau.com/v0.0/online/sv-se/adminview_backgrnd_nonextract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c05b55f380f93c905f20e9acde5ecf9405857882e26ddb56886f4eaa383c96ae
description: Use the Background Tasks for Non-Extracts admin view to monitor server jobs that are not related to standard extract refreshes.
---
[Hoppa till huvudinnehåll](#main-content)

# Bakgrundsaktiviteter för icke-extrakt

Vyn Bakgrundsaktiviteter för icke-extrakt visar aktivieter som servern kör som inte är relaterade till standard online-extraktuppdateringar. Bridge-uppdateringsjobb, redigerade OAuth-anslutningar, prenumerationsaviseringar och så vidare. I den här vyn får du en ögonblicksbild av Tableau Cloud\-aktiviteten under de senaste 30 dagarna.

En tabell listar de uppgifter som kördes under det angivna tidsintervallet. Klicka på Lyckades eller Fel för att filtrera tabellen baserat på status. Välj en specifik uppgift i tabellen Hur många uppgifter har lyckats eller misslyckats på den här platsen för att uppdatera diagrammet Vilka bakgrundsaktiviteter kördes på den här platsen för den valda uppgiften.

Uppgifter kan ha statusen Klart eller Fel. För muspekaren över Klart- eller Fel-ikonen för att få information om uppgiften.

<table class="table--plain"><thead><tr class="Head-Header1"><th>Ikon</th><th>Beskrivning</th></tr></thead><tbody><tr class="Body-Body1"><td><img src="https://help.tableau.com/v0.0/online/sv-se/Img/icon_adminview_error.png" alt="Ikonen för fel i administratörsvyn."></td><td><b>Fel</b> – Servern kunde inte slutföra uppgiften.</td></tr><tr class="Body-Body1"><td><img src="https://help.tableau.com/v0.0/online/sv-se/Img/icon_adminview_success.png" alt="Ikonen för en slutförd uppgift i administratörsvyn."></td><td><b>Klart </b>– Servern har slutfört uppgiften.</td></tr></tbody></table>

Information som du kan se om uppgiften är dess ID, status, prioritet, när den skapades, startades och slutfördes. Du kan även se dess körningstid: total körningstid för bakgrundsjobbet, vilket inkluderar körningstid för jobbet plus bakgrundsjobb som initiering och rensning. Du kan även se vilken backgrounder som jobbet körs på.
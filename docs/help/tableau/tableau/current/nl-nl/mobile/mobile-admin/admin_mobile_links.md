---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0885a74fe007ad6532a81b711e317da2662b09ff75fb9eb12b87bd281f848146
title: Deep Linking voor Tableau Mobile aansturen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/mobile/mobile-admin/admin_mobile_links.md
canonical_url: https://help.tableau.com/current/mobile/mobile-admin/nl-nl/admin_mobile_links.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1435d47e8687ee0b4ede247b2ecc0e46324c28e855f8661267693dedda13a9e7
description: Als Deep Linking is ingeschakeld, worden links naar weergaven en statistieken in Tableau Mobile geopend
---
[Doorgaan naar hoofdinhoud](#main-content)

# Deep Linking voor Tableau Mobile aansturen

Als Deep Linking is ingeschakeld, worden links naar weergaven en statistieken in Tableau Mobile geopend. Wanneer gebruikers links naar dit soort inhoud selecteren, worden de links rechtstreeks in de app geopend, of in een webbrowser geopend en automatisch naar de app doorgestuurd.

Houd er rekening mee dat links naar weergaven (de afzonderlijke dashboards of bladen in een werkmap) in Tableau Mobile wel worden geopend, maar dat links naar volledige werkmappen of projecten in de app niet worden geopend. Zie [Rondleiding door uw Tableau-site](https://help.tableau.com/current/pro/desktop/nl-nl/navigating.htm) voor een overzicht van inhoudstypen in Tableau.

## Deep Linking naar Tableau Mobile uitschakelen

Deep Linking is standaard ingeschakeld. Als u Deep Linking uitschakelt, worden links geopend in een webbrowser in plaats van in Tableau Mobile.

Als u Deep Linking wilt uitschakelen, typt u het volgende in de opdrachtregelinterface van Tableau Services Manager:

`tsm configuration set -k mobile.deep_linking.on_prem.enabled -v false`:

Zie [tsm configuration set-opties](https://help.tableau.com/current/server/nl-nl/cli_configuration-set_tsm.htm#mobile_link) voor meer informatie.

## Verschillen in gedrag van Deep Linking

Wanneer een gebruiker een link naar een weergave of statistiek in Tableau Mobile probeert te openen, is het gedrag afhankelijk van het volgende:

- De versie van Tableau waarnaar wordt gelinkt
- Het type mobiel apparaat dat u gebruikt
- De bron van de link:

- gekopieerd uit de adresbalk van de browser  
    of
- gegenereerd door abonnementen, waarschuwingen of het dialoogvenster voor delen. Zie [Een abonnement voor een weergave of werkmap maken](https://help.tableau.com/current/pro/desktop/nl-nl/subscribe_user.htm), [Datagestuurde meldingen verzenden](https://help.tableau.com/current/pro/desktop/nl-nl/data_alerts.htm) of [Webinhoud delen](https://help.tableau.com/current/pro/desktop/nl-nl/shareworkbooks.htm) voor meer informatie over deze functies.

**Opmerking:** links naar andere inhoud dan weergaven en statistieken worden geopend in de browser, niet in Tableau Mobile.

<table class="table--plain"><thead><tr><th>Tableau-versie</th><th>Apparaat</th><th>Gedrag</th></tr></thead><tbody><tr><td rowspan="2">Tableau Cloud</td><td>Android</td><td>Links naar weergaven die zijn verzonden door abonnementen of waarschuwingen, of links die zijn gekopieerd of verzonden vanuit het dialoogvenster voor delen, worden rechtstreeks in de app geopend.<p>Links naar weergaven die zijn gekopieerd uit de adresbalk, worden geopend in de browser en worden omgeleid naar de app.</p><p>Links naar statistieken uit elke bron worden in de app geopend.</p></td></tr><tr><td>iOS</td><td>Links van abonnementen, waarschuwingen of delen worden rechtstreeks in de app geopend.<p>Links die zijn gekopieerd uit de adresbalk, worden rechtstreeks geopend in de app voor iOS 13 en hoger. Voor iOS 12 en eerder worden links in de browser geopend en omgeleid naar de app.</p></td></tr><tr><td>Tableau Server</td><td>Android en iOS</td><td>Links van abonnementen, waarschuwingen of delen en links die zijn gekopieerd uit de adresbalk, worden zowel in de browser geopend als omgeleid naar de app.</td></tr></tbody></table>
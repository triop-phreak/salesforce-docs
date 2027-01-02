---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9c59737bd8c705f010cd8264452e1d88a0ff01ddeb52df990e2fce3854298a3e
title: Achtergrondtaken voor extracten
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/adminview_backgrnd.md
canonical_url: https://help.tableau.com/current/server/nl-nl/adminview_backgrnd.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 17ed9f36bdacefb31264478fd4f2d2de4e95f5cc8e71b596e513da9dbed09ff3
description: Use the Background Tasks for Extracts admin view to monitor extract refresh task status and errors.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Achtergrondtaken voor extracten

In de weergave Achtergrondtaken voor extracten worden extractspecifieke taken weergegeven die op de server worden uitgevoerd.

![In de tijdreeksgrafiek wordt het aantal extracten weergegeven dat de afgelopen zeven dagen op de server is uitgevoerd, terwijl het staafdiagram het dagelijkse aantal geslaagde en mislukte extracten weergeeft.](/tableau/current/nl-nl/server/nl-nl/Img/adminview_extract.png)

## Deze weergave begrijpen

Om deze vooraf gebouwde beheerweergave beter te begrijpen, moet u rekening houden met het volgende:

- De tabel Welke extracten zijn op deze server uitgevoerd? geeft een overzicht van de extracten die zijn uitgevoerd in de in Tijdlijn opgegeven tijdsperiode.
- U kunt op Gelukt of Fout klikken om de tabel te filteren op basis van status.
- U kunt ook op een specifieke taak klikken om de grafiek Hoeveel tijd namen extracten in beslag? voor de geselecteerde taak bij te werken.
- De tabel Hoeveel extracten zijn gelukt of mislukt? wordt bijgewerkt voor de status (geslaagd of mislukt) van de taak, maar het aantal geslaagde of mislukte extracten verandert niet.

### Status

Taken kunnen de status Gelukt of Fout hebben.

<table class="table--plain"><thead><tr class="Head-Header1"><th>Pictogram</th><th>Beschrijving</th></tr></thead><tbody><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/server/nl-nl/Img/icon_adminview_error.png" alt="Foutpictogram in de beheerdersweergave."></td><td><b>Fout</b> - De server kon de taak niet voltooien.</td></tr><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/server/nl-nl/Img/icon_adminview_success.png" alt="Succespictogram in de beheerdersweergave."></td><td><b>Gelukt</b> - De server heeft de taak voltooid.</td></tr></tbody></table>

### Details bekijken over een taak

Gebruik de muis om over het pictogram Gelukt of Fout te bewegen voor meer informatie over de taak.

![Informatie over de status van het data-extract.](/tableau/current/nl-nl/server/nl-nl/Img/adminview_extract_details.png)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a8788ab34406a6609f9ddaee98c36a638eba7c0736e13d3cb6abd43f2c3b6b05
title: Uploadtijden verkorten
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/pro/desktop/perf_reduce_upload_times.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/nl-nl/perf_reduce_upload_times.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cd4f55b19ea9561135a1855ba3d098b50414fb11045b2d61906107fc0b0f4a25
description: Reduce upload times when publishing workbooks to Tableau Server.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Uploadtijden naar Tableau Server verkorten

U hebt uw werkmap gemaakt en de prestatieregistratie ervan geanalyseerd om er zeker van te zijn dat deze is geoptimaliseerd voor snelheid. Nu bent u klaar om de werkmap te publiceren naar Tableau Server. Het is niet altijd mogelijk om de uploadtijden naar Tableau Server te verkorten, maar hier zijn enkele overwegingen om in gedachten te houden.

### Vermijd het publiceren van werkmappakketten

Het is een goede gewoonte om werkmappen (.twb-bestanden) en databronnen afzonderlijk te publiceren, in plaats van ze samen te publiceren als een werkmappakket (.twbx-bestanden). Hierdoor worden de eerste uploads van werkmappen en databronnen mogelijk niet sneller dan wanneer u ze samen publiceert, maar het zorgt er wel voor dat u werkmappen sneller opnieuw kunt publiceren (als u de databronnen niet ook opnieuw hoeft te publiceren) en dat databronnen online beschikbaar worden voor nieuwe werkmappen. Voor databronnen die extracten zijn, kunt u ook automatische vernieuwingen plannen.

### Maak extracten kleiner

Voor Tableau-extracten kunt u het uploadproces versnellen door uw extract kleiner te maken. Overweeg het volgende bij het maken van extracten:

- Ongebruikte velden uit extracten verwijderen.
- Extracten kleiner maken door steekproeven en filters.
- Data aggregeren voor zichtbare dimensies.

### Zie ook

[Uw data extraheren](https://help.tableau.com/v0.0/pro/desktop/nl-nl/extracting_data.htm)

[Een databron publiceren](https://help.tableau.com/v0.0/pro/desktop/nl-nl/publish_datasources.htm)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 610c277f829b96e295b36f05bf9b35caf46c739c48a7ed9b5ca96d14c636160f
title: Minska uppladdningstider
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/pro/desktop/perf_reduce_upload_times.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/sv-se/perf_reduce_upload_times.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aadfd5bdf324563b0f8ab9c9d214837b564c7939faa555c50cf5a645993b2c9f
description: Reduce upload times when publishing workbooks to Tableau Server.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Minska uppladdningstider till Tableau Server

Du har skapat din arbetsbok och analyserat dess prestandaregistrering för att se till att den är hastighetsoptimerad. Nu är du redo att publicera arbetsboken till Tableau Server. Det går inte alltid att minska uppladdningstider till Tableau Server men det finns vissa överväganden att ha i åtanke.

### Undvik att publicerade förpackade arbetsböcker

Bästa praxis är att publicera arbetsböcker (.twb-filer) och datakällor separat i stället för att publicera dem tillsammans som en förpackad arbetsbok (.twbx-filer). Det kanske inte gör dina inledande uppladdningar av arbetsböcker och datakällor än att publicera dem tillsammans men det gör återpublicering av arbetsböcker snabbare (om du inte även behöver återpublicera datakällor) och det kan göra datakällor tillgängliga för nya arbetsböcker. För datakällor som är extrakt låter det dig även schemalägga automatiserade uppdateringar.

### Gör extrakt mindre

För Tableau-extrakt kan du hjälpa att skynda på uppladdningarna genom att göra dina extrakt mindre. När du skapar extrakt ska du överväga:

- Att ta bort oanvända fält för extrakt.
- Att göra extrakt mindre med provtagning och filtrering.
- Att aggregera data för synliga dimensioner.

### Se även

[Extrahera data](https://help.tableau.com/v0.0/pro/desktop/sv-se/extracting_data.htm)

[Publicera en datakälla](https://help.tableau.com/v0.0/pro/desktop/sv-se/publish_datasources.htm)
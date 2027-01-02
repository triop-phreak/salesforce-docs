---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9d5ee6b52317d313d073b1b0f38789663e5f4bf98262a9960d8a42fea9d4026b
title: Minska uppladdningstider
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/perf_reduce_upload_times.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/perf_reduce_upload_times.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cfbb4983eeb63b6585f17bb99602ac1aafa98bdca6b00a6b17df369690366e27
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

[Extrahera data](https://help.tableau.com/current/pro/desktop/sv-se/extracting_data.htm)

[Publicera en datakälla](https://help.tableau.com/current/pro/desktop/sv-se/publish_datasources.htm)
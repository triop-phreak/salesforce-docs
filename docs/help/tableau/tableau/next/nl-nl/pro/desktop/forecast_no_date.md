---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3d7fb65e8ca94b36646ed928f0c61ed823ffaff36d7ded4e94af9e0fac713efa
title: Prognoses maken wanneer de weergave geen data bevat
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/pro/desktop/forecast_no_date.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/nl-nl/forecast_no_date.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 648133e902caddc39fc9bc001dd6bf882a99a7f8e82af3d8ff64d0016771f842
description: Understand how Tableau forecasts when no date dimension is in the view.
products:
  - Tableau Desktop
  - Tableau Public
---
[Doorgaan naar hoofdinhoud](#main-content)

# Prognoses maken wanneer de weergave geen data bevat

Als er geen geldige datum in de weergave staat, zoekt Tableau naar een dimensie in de weergave die gehele getallen bevat. Als een dergelijke dimensie wordt gevonden, wordt deze gebruikt om een prognose te maken voor aanvullende waarden voor meetwaarden in de weergave. Net als bij een datum wordt een dimensie met een geheel getal niet meer gebruikt om de data op te delen als deze wordt geselecteerd om de meetwaarden waarvoor een prognose wordt gemaakt te ordenen. Als er meer dan één dimensie met een geheel getal is, hanteert Tableau deze volgorde:

- Een dimensie met een geheel getal in de container Kolommen. Als er meer dan één dergelijke dimensie is, wordt de eerste gebruikt (de meest linkse in de container).
- Een dimensie met een geheel getal in de container Rijen.
- Een dimensie met een geheel getal in de container Pagina's.
- Een dimensie met een geheel getal op de kaart Markeringen.

Wanneer Tableau een geheel getal als dimensie gebruikt om een prognose te maken, wordt in de dialoogvensters Prognose-opties en Prognosebeschrijvingen automatisch aangegeven dat de prognose wordt geaggregeerd per periode:

![Een dialoogvenster met opties om de prognoseduur, aggregatie van brondata en het prognosemodel in te stellen.](/tableau/next/nl-nl/pro/desktop/nl-nl/Img/forecast_integer1.png)
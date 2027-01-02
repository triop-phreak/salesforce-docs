---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2f9f1eec8ad491f9b884ff4a56506959175e3ef91d24258dd34d481d2f7c020d
title: Prognoses maken wanneer de weergave geen data bevat
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/forecast_no_date.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/forecast_no_date.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9f1d51d274b9bba80bcfab142182e441db93389ec504bb48fd62f79b927ddc5c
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

![Een dialoogvenster met opties om de prognoseduur, aggregatie van brondata en het prognosemodel in te stellen.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/forecast_integer1.png)
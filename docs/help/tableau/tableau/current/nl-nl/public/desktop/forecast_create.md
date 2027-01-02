---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0b463b2904fc98791e7d859a0936f3c75a986aa289522e301126bdaedc50057d
title: Een prognose maken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/forecast_create.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/forecast_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cd7c72da5fc869d48345aa0f6c3628fbc3b12cfcc7cd2b89707244fb0195f82f
description: Create a forecast in a view using a date dimension and a measure.
products:
  - Tableau Desktop
  - Tableau Public
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een prognose maken

Om een prognose te kunnen maken, moet uw weergave minimaal één datumdimensie en één meetwaarde gebruiken.

Om het maken van prognoses in te schakelen, klikt u met de rechtermuisknop (control-klik op Mac) op de visualisatie en kiest u Prognose >Prognose tonen, of kies Analyse >Prognose >Prognose tonen.

Elk van de volgende voorbeelden geeft de structuur weer die het maken van een prognose ondersteunt.

- Het veld waarvoor u een prognose wilt maken, bevindt zich in de container Rijen en het veld continue datum staat in de container Kolommen.
- Het veld waarvoor u een prognose wilt maken, bevindt zich in de container Kolommen en het veld continue datum staat in de container Rijen.
- Het veld waarvoor u een prognose wilt maken, bevindt zich in de container Rijen of Kolommen en de discrete datums staan in de container Rijen of Kolommen. Minimaal een van de opgenomen datumniveaus moet Jaar zijn.
- Het veld waarvoor u een prognose wilt maken, staat op de kaart Markeringen en er staat een continue datum of discrete datumset voor Rijen, Kolommen of Markeringen.

**Opmerking**: U kunt ook een prognose maken als er geen datumdimensie aanwezig is, maar er wel een dimensie in de weergave aanwezig is met gehele getallen. Zie [Prognoses maken wanneer de weergave geen data bevat](https://help.tableau.com/current/public/desktop/nl-nl/forecast_no_date.htm).

Als de prognosefunctie is ingeschakeld, visualiseert Tableau naast de werkelijke historische waarden ook de geschatte toekomstige waarden van de meetwaarde. De geschatte waarden worden standaard weergegeven in een lichtere tint van de kleur die voor de historische data wordt gebruikt:

![Een lijndiagram met de verkooptrends van 2011 tot en met 2016.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/forecast.png)

## Voorspellingsintervallen

Het gearceerde gebied in de afbeelding hierboven geeft het voorspellingsinterval van 95% voor de prognose weer. Dat wil zeggen dat het model heeft bepaald dat er een waarschijnlijkheid van 95% is, dat de waarde van de verkopen binnen het gearceerde gebied voor de prognoseperiode zal vallen. U kunt het betrouwbaarheidsniveaupercentiel voor de voorspellingsbanden configureren en of voorspellingsbanden in de prognose worden opgenomen met behulp van de instelling Voorspellingsintervallen tonen in het dialoogvenster Prognose-opties:

![Een vervolgkeuzemenu met opties voor voorspellingsintervallen: 90%, 95% en 99%.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/forecast_prediction_intervals.png)

Schakel het selectievakje uit als u geen voorspellingsbanden in prognoses wilt weergeven. Om het voorspellingsinterval in te stellen, selecteert u een van de waarden of voert u een aangepaste waarde in. Hoe lager het percentiel dat u instelt voor het betrouwbaarheidsniveau, hoe smaller de voorspellingsbanden zullen zijn.

Hoe uw voorspellingsintervallen worden weergegeven, hangt af van het markeringstype van de voorspelde markeringen:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Markeringstype prognose</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Voorspellingsintervallen weergegeven met gebruik van</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Lijn</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Banden</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Vorm, vierkant, cirkel, staaf of taart</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Whiskers</td></tr></tbody></table>

In het volgende voorbeeld worden de prognosedata aangegeven door lichter gearceerde cirkels en worden de voorspellingsintervallen aangegeven door lijnen die eindigen in whiskers:

![Een spreidingsdiagram dat de winst per omzet weergeeft voor de boekjaren 2010 tot en met 2015.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/forecast_scatterplot.png)

## Prognoses verbeteren

Voor elke prognosewaarde kunt u overwegen om de kwaliteit of precisie van uw prognose te verifiëren door een ander exemplaar van de prognosemeetwaarde van het deelvenster Data naar de container Detail op de kaart Markeringen te slepen en vervolgens met de rechtermuisknop te klikken op het veld om het inhoudsmenu te openen. Kies een van de beschikbare opties:

![Een vervolgkeuzemenu met opties voor het bewerken van de prognoseformule, het bekijken van prognoseresultaten en het beheren van de knopinfo.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/ForecastEnhance2.png)

Voor beschrijvingen van deze opties, zie [Prognoses maken van veldresultaten](https://help.tableau.com/current/public/desktop/nl-nl/forecast_field_results.htm).

U kunt het proces herhalen om extra resultaattypen toe te voegen voor elke prognosewaarde. Zie het type 'Het prognoseresultaat wijzigen' in [Prognoses maken van veldresultaten](https://help.tableau.com/current/public/desktop/nl-nl/forecast_field_results.htm) voor informatie over het wijzigen van het resultaattype.

Door dergelijke resultaattypen toe te voegen aan de container Details, voegt u informatie over de prognose toe aan de knopinfo voor alle markeringen die zijn gebaseerd op prognosedata.

![Knopinfo met prognose voor april 2015 laat een omzet zien van $ 54.753.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/ForecastEnhance.png)
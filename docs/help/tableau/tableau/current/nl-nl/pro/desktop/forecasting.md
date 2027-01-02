---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5d979fb604faf2d0f46e32d67db774560dd24e164fa20e7f305d1dc53d51f537
title: Prognoses maken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/forecasting.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/forecasting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1002798fabdfcb6fad6bfef12602c7f31fed8252ca6aa7913b1574a2a217d0ab
description: Overview of adding a forecast to a view using a date dimension and measure.
products:
  - Tableau Desktop
  - Tableau Public
---
[Doorgaan naar hoofdinhoud](#main-content)

# Prognoses maken

U kunt een prognose aan een weergave toevoegen als er ten minste één datumdimensie en één meetwaarde in de weergave aanwezig zijn. Als u geïnteresseerd bent in prognosemodellering, dat ook beschikbaar is in Tableau, zie [Hoe functies voor prognosemodellering werken in Tableau](https://help.tableau.com/current/pro/desktop/nl-nl/predictions_overview.htm) voor meer informatie.

Om het maken van prognoses in te schakelen, klikt u met de rechtermuisknop (control-klik op Mac) op de visualisatie en kiest u Prognose >Prognose tonen, of kies Analyse >Prognose >Prognose tonen.

Als er geen datumdimensie aanwezig is, kunt u een prognose toevoegen als er een dimensieveld in de weergave aanwezig is met gehele waarden. Zie [Prognoses maken wanneer de weergave geen data bevat](https://help.tableau.com/current/pro/desktop/nl-nl/forecast_no_date.htm) voor meer informatie.

U kunt in Tableau Desktop een prognose maken voor kwantitatieve tijdreeksdata met gebruik van modellen voor exponentieel vloeiend maken. Bij exponentieel vloeiend maken wordt aan recente observaties relatief meer gewicht toegekend dan aan oudere observaties. Deze modellen leggen de veranderende trend of seizoensgebondenheid van uw data vast en extrapoleren deze naar de toekomst. De prognoses zijn volledig automatisch, maar toch configureerbaar. Veel prognoseresultaten kunnen velden in uw visualisaties worden.

Wanneer er een prognose wordt weergegeven, worden de toekomstige waarden voor de meetwaarde naast de werkelijke waarden weergegeven.

## Beperkingen bij het maken van prognoses

Prognoses worden niet ondersteund voor multidimensionale databronnen. In Tableau Desktop worden multidimensionale databronnen alleen ondersteund in Windows.

U kunt een weergave publiceren die een prognose bevat en de prognose bekijken wanneer u de weergave op internet bekijkt of bewerkt. U kunt een prognose echter niet wijzigen of toevoegen wanneer u een weergave op internet bewerkt.

Bovendien kunt u geen prognose aan een weergave toevoegen als deze een van de volgende items bevat:

- Tabelberekeningen
- Gedesaggregeerde meetwaarden
- Percentageberekeningen
- Eindtotalen of subtotalen
- Datumwaarden met aggregatie ingesteld op Exacte datum

## Andere artikelen in deze sectie
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1e1558d34707c7d745a58309ac50c48c353ae28b54a4b801e01259d97b729cc1
title: Prognoses maken van veldresultaten
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/public/desktop/forecast_field_results.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/nl-nl/forecast_field_results.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b6511e8af2886c3d5896835149f6364e4ede84bbbc6fca552ed79f873dc93947
description: Understand the forecast result types you can display in a view.
products:
  - Tableau Desktop
  - Tableau Public
---
[Doorgaan naar hoofdinhoud](#main-content)

# Prognoses maken van veldresultaten

Tableau biedt verschillende typen prognoseresultaten. Om deze resultaattypen in de weergave te bekijken, klikt u met de rechtermuisknop (control-klik op Mac) op het veld van de meetwaarde, kiest u **Prognoseresultaat** en kies vervolgens een van de opties.

De opties zijn:

- Werkelijk & prognose – toont de werkelijke data, uitgebreid met prognosedata.
- Trend – toont de prognosewaarde waarbij het seizoenscomponent is verwijderd.
- Precisie – toont de voorspellingsintervalafstand vanaf de prognosewaarde voor het geconfigureerde betrouwbaarheidsniveau.
- Precisie % – toont de nauwkeurigheid als een percentage van de prognosewaarde.
- Kwaliteit – toont de kwaliteit van de prognose op een schaal van 0 (slechtste) tot 100 (beste). Deze statistiek is geschaalde MASE, gebaseerd op de MASE (gemiddelde absolute geschaalde fout) van de prognose. Dit is de verhouding tussen de prognosefout en de fouten van een naïeve prognose die ervan uitgaat dat de waarde van de huidige periode gelijk zal zijn aan de waarde van de volgende periode. De werkelijke vergelijking die voor kwaliteit wordt gebruikt, is:
    
    100 \* MAX(1 - MASE, 0)
    
    De kwaliteit van een naïeve prognose zou 0 zijn. Het voordeel van de MASE-statistiek ten opzichte van de meer gangbare MAPE is dat MASE is gedefinieerd voor tijdreeksen die nul bevatten, terwijl MAPE dat niet is. Bovendien weegt MASE fouten even zwaar, terwijl MAPE positieve en/of extreme fouten zwaarder weegt.
- Bovenste voorspellingsinterval: geeft een betrouwbaarheidsniveau van 90, 95 of 99 weer boven de voorspellingswaarde (dat wil zeggen, als het betrouwbaarheidsniveau 90 is, zal de werkelijke toekomstige waarde 10% van de tijd boven het bovenste voorspellingsinterval liggen), ervan uitgaande dat er sprake is van een model van hoge kwaliteit. Het betrouwbaarheidspercentage wordt bepaald door de instelling Voorspellingsinterval in het dialoogvenster Prognose-opties. Zie [Prognoseopties configureren](https://help.tableau.com/v0.0/public/desktop/nl-nl/forecast_options.htm).
- Onderste voorspellingsinterval –toont een betrouwbaarheidsniveau van 90, 95 of 99 dat lager is dan de prognosewaarde. Het werkelijke interval wordt aangestuurd door de instelling Voorspellingsinterval in het dialoogvenster Prognose-opties.
- Indicator – toont de tekenreeks **Werkelijk** voor rijen die al op het werkblad stonden toen de prognose inactief was en geeft een **Schatting** voor rijen die zijn toegevoegd toen de prognose werd geactiveerd.
- Geen – toont geen prognosedata voor deze meetwaarde.

De informatie van de prognosebeschrijving is ook opgenomen in de beschrijving van het werkblad. Zie [Details ophalen over velden en bladen in een werkmap](https://help.tableau.com/v0.0/public/desktop/nl-nl/inspectdata_describe.htm).

## Prognose maken voor een nieuwe meetwaarde

Wanneer u een nieuwe meetwaarde toevoegt aan een visualisatie waarvoor prognoses al zijn ingeschakeld, probeert Tableau een prognose te maken voor toekomstige waarden.

## Het prognoseresultaattype wijzigen

Om het prognoseresultaattype voor een meetwaarde te wijzigen, klikt u met de rechtermuisknop (control-klik op Mac) op het meetwaardeveld, selecteert u Prognoseresultaat en kiest u vervolgens een resultaattype.

![Een vervolgkeuzemenu met opties om het type prognoseresultaat te bewerken.](/tableau/next/nl-nl/public/desktop/nl-nl/Img/forecast_results_type.png)
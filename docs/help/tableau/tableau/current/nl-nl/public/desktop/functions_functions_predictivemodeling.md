---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 063e9677c8d48c7e88e820ad32182b0f116e7a2e44be4925541742eee1d90a93
title: Functies van prognosemodellering
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/functions_functions_predictivemodeling.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/functions_functions_predictivemodeling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8b587b554a8f24eeb018933122a1ec506abb90f9684dcae6ae21862c4bbcbe18
description: Reference for predictive modeling functions MODEL_PERCENTILE and MODEL_QUANTILE.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Functies van prognosemodellering

Dit artikel introduceert functies voor prognosemodellering en hun gebruik in Tableau. Er wordt ook aan de hand van een voorbeeld gedemonstreerd hoe u tabelberekeningen kunt maken met gebruik van de functies van prognosemodellering.

## Waarom functies van prognosemodellering gebruiken

Met functies van prognosemodellering kunt u snel prognoses genereren die kunnen worden gemanipuleerd, gevisualiseerd en geëxporteerd als data met gebruik van [tabelberekeningen](https://help.tableau.com/current/pro/desktop/nl-nl/calculations_tablecalculations.htm).

Voorheen moest u Tableau wellicht integreren met R en Python om geavanceerde statistische berekeningen uit te voeren en deze in Tableau te visualiseren. U kunt nu doelen en voorspellingen selecteren door de variabelen bij te werken en meerdere modellen met verschillende combinaties van voorspellingen te visualiseren. De data kunnen op alle detailniveaus worden gefilterd, samengevoegd en getransformeerd. Hierbij worden de invoer en voorspellingen automatisch opnieuw berekend, zodat ze overeenkomen met de data in de weergave.

Zie [Hoe functies voor prognosemodellering werken in Tableau](https://help.tableau.com/current/public/desktop/nl-nl/predictions_overview.htm) voor meer informatie over functies van prognosemodellering in Tableau

## Functies voor prognosemodellering in Tableau

### MODEL\_PERCENTILE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>MODEL_PERCENTILE(
							<br>model_specification (optional),
							<br>target_expression,
						<br>predictor_expression(s))</code></td></tr><tr><td>Definitie</td><td>Retourneert de waarschijnlijkheid (tussen 0 en 1) dat de verwachte waarde minder is dan of gelijk is aan de waargenomen markering, gedefinieerd door de doelexpressie en andere predictors. Dit is de posterieure voorspellende distributiefunctie, ook wel bekend als de cumulatieve distributiefunctie (CDF).</td></tr><tr><td>Voorbeeld</td><td><pre>MODEL_PERCENTILE( SUM([Sales]),COUNT([Orders]))</pre></td></tr></tbody></table>

### MODEL\_QUANTILE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>MODEL_QUANTILE(
						<br>model_specification (optional), 
						<br>quantile, 
					    <br>target_expression,
						<br>predictor_expression(s))</code></td></tr><tr><td>Definitie</td><td>Retourneert een numerieke doelwaarde binnen het waarschijnlijkheidsbereik dat is gedefinieerd door de doelexpressie en andere predictors bij een opgegeven kwantiel. Dit is het posterieure voorspellende kwantiel.</td></tr><tr><td>Voorbeeld</td><td><pre>MODEL_QUANTILE(0.5, SUM([Sales]), COUNT([Orders]))</pre></td></tr></tbody></table>

## Een voorspellingsberekening maken

Volg de onderstaande stappen om te leren hoe u een eenvoudige voorspellingsberekening maakt met de functie MODEL\_QUANTILE. Zie [Voorbeeld – De levensverwachting van vrouwen verkennen met functies voor prognosemodellering](https://help.tableau.com/current/public/desktop/nl-nl/predictions_example.htm) voor een meer gedetailleerd voorbeeld

### Stap 1: een visualisatie maken

1. Maak in Tableau Desktop verbinding met de opgeslagen databron **Voorbeeld - Superstore**, die bij Tableau wordt geleverd.
2. Navigeer naar een werkblad.
3. Sleep in het deelvenster **Data** de dimensie Besteldatum naar de container Kolommen.
4. Open het contextmenu van de meetwaarde om het lijstniveau te wijzigen naar Maand en Jaar:
    
    ![Een vervolgkeuzemenu met verschillende opties voor datumnotatie.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/predict-pill-list-level.png)
5. Sleep Verkoop naar de container Rijen.

### Stap 2: het berekende veld maken

1. Klik om het menu Analyse bovenaan te openen en selecteer vervolgens Berekend veld maken.
2. Doe het volgende in de berekeningseditor:

- Geef de berekening de naam: **Predict Median Sales (voorspel mediaanverkoop).**
- Voer de volgende formule in:
    
    MODEL\_QUANTILE(0.5, SUM(\[Sales\]),ATTR(DATETRUNC('month', \[Order Date\])))
    
    Let op: de functie MODEL\_QUANTILE neemt een opgegeven kwantiel en voorspelt waarden op basis van de door u ingevoerde voorspellingen.
    
    Laten we dit eens nader bekijken:
    
    - In dit geval is het kwantiel = 0,5, wat de mediaan voorspelt.
    - We willen de verkoop voorspellen, dus de doelexpressie is SUM(\[Sales\]).
    - Omdat we de voorspelling willen baseren op prestaties uit het verleden, gebruiken we de datum als voorspeller. Dit is het laatste argument in de berekening.

4. Klik op OK als u klaar bent.

De voorspellingsberekening wordt nu toegevoegd als een berekend veld in het deelvenster Data.

### Stap 3: de voorspellingsberekening toevoegen aan de weergave

1. Sleep de voorspellingsberekening naar de container Rijen, rechts van SUM(Sales).
2. Klik met de rechtermuisknop (Control-klik op Mac) op de meetwaarde en selecteer Dubbele as.
3. Om de twee assen in een diagram met twee assen uit te lijnen zodat dezelfde schaal wordt gebruikt, klikt u met de rechtermuisknop (Control-klik op Mac) op de secundaire as, in dit geval Predict Median Sales (Voorspel mediane verkoop). Selecteer nu As synchroniseren. Hierdoor wordt de schaalgrootte van de twee assen afgestemd.

![Een lijndiagram waarin de verwachte mediane omzet wordt vergeleken met de werkelijke omzet van 2017 tot en met 2021.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/viz-with-prediction.png)

Dat is alles. Zie [Functies voor prognosemodellering in tijdreeksvisualisaties](https://help.tableau.com/current/public/desktop/nl-nl/predictions_future.htm) om erachter te komen hoe u een datumas kunt verlengen en de toekomst kunt voorspellen.

## Regels voor voorspellingsberekeningen

- U kunt geaggregeerde en niet-geaggregeerde argumenten niet mengen. Als de doelexpressie een aggregaat is, moet de voorspelling dat ook zijn.
- De functies worden het best gebruikt om waarden voor individuele records te voorspellen in visualisaties waarin elke markering een discrete entiteit vertegenwoordigt, zoals een persoon, een product, een verkoop, enz.
- De functies kunnen het beste worden gebruikt om waarden voor geaggregeerde doelexpressies te voorspellen met behulp van SUM en COUNT.
- Het wordt niet aanbevolen om de functies te gebruiken om waarden te voorspellen voor geaggregeerde doelexpressies met gebruik van AVG, MEDIAN, MIN of MAX.
- De functies moeten voorspellingen gebruiken die hetzelfde detailniveau hebben als of hoger zijn dan de visualisatie.
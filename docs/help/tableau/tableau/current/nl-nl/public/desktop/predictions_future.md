---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3d95bcfc56c68b540b8167513dd2dbaee9055cadd00d89efc636e1497b334739
title: Functies voor prognosemodellering in tijdreeksvisualisaties
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/predictions_future.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/predictions_future.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 82f5658b61f5140fddf49db56480879d51f2a8107c838b1c1513936187c06c7b
description: Use predictive modeling functions to make predictions for future dates in time series.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Functies voor prognosemodellering in tijdreeksvisualisaties

In dit document worden de stappen beschreven die nodig zijn om een tijdas naar de toekomst te verleggen, zodat u met behulp van functies voor prognosemodellering voorspellingen kunt doen voor toekomstige datums.

Volg het onderstaande voorbeeld om te zien hoe u dit doet.

## Stap 1: een visualisatie maken

1. Maak in Tableau Desktop verbinding met de opgeslagen databron Voorbeeld - Superstore, die bij Tableau wordt geleverd.
2. Navigeer naar het werkblad Blad 1.
3. Sleep in het deelvenster Data de dimensie Besteldatum naar de container Kolommen.
4. Open het contextmenu van de meetwaarde om het lijstniveau te wijzigen naar Maand en Jaar:
    
    ![Contextmenu meetwaarde](/tableau/current/nl-nl/public/desktop/nl-nl/Img/predict-pill-list-level.png)
5. Sleep Winst naar de container Rijen.

## Stap 2: een voorspellingsberekening maken

1. Klik om het menu Analyse bovenaan te openen en selecteer vervolgens Berekend veld maken.
2. Doe het volgende in de berekeningseditor:
    
    - Geef de berekening de naam: **Kwantiel Predict Median Profit (Voorspel mediane winst).**
    - Voer de volgende formule in:
    
    `MODEL_QUANTILE(0.5, SUM([Profit]),ATTR(DATETRUNC('month', [Order Date])))`
    
    De functie MODEL\_QUANTILE neemt een opgegeven kwantiel en voorspelt waarden op basis van de door u ingevoerde voorspellingen. In dit geval is het kwantiel = 0,5, wat de mediaan voorspelt. We willen de winst voorspellen, dus de doelexpressie is SUM(\[Winst\]). En omdat we de voorspelling willen baseren op prestaties uit het verleden, moeten we de datum als predictor gebruiken.
    
    **Opmerking**: met functies voor prognosemodellering kunt u geen geaggregeerde en niet-geaggregeerde argumenten mengen. Aangezien de doelexpressie een aggregaat is, moet de predictor dat ook zijn. In dit geval hebben we ATTR(DATETRUNC('maand', \[Besteldatum\])) gebruikt. Zie [De Attribute (ATTR)-functie gebruiken](https://kb.tableau.com/articles/howto/when-to-use-the-attribute-attr-function?lang=nl-nl) (in het Engels) voor meer informatie over het gebruik van de ATTR-functies.
3. Klik op OK als u klaar bent.
    
    De voorspellingsberekening wordt nu toegevoegd als een berekend veld in het deelvenster Data.

## Stap 3: de voorspellingsberekening toevoegen aan de weergave

1. Sleep de voorspellingsberekening naar de container Rijen, rechts van SUM(Winst).
2. Klik met de rechtermuisknop (Control-klik op Mac) op de meetwaarde en selecteer Dubbele as.
3. Om de twee assen in een diagram met twee assen uit te lijnen zodat dezelfde schaal wordt gebruikt, klikt u met de rechtermuisknop (Control-klik op Mac) op de secundaire as, in dit geval **Kwantiel Predict Median Profit (Voorspel mediane winst)**. Selecteer nu As synchroniseren. Hierdoor wordt de schaalgrootte van de twee assen afgestemd.
    
    ![Lijndiagram met winstlijn en voorspellingscurve](/tableau/current/nl-nl/public/desktop/nl-nl/Img/predict-future-rev1.png)

## Stap 4: breid het datumbereik uit en verdicht de data

De laatste stap is het verleggen van de horizontale as naar de toekomst, zodat u markeringen kunt toevoegen die buiten het huidige datumbereik vallen.

1. Om dit te doen, opent u het contextmenu van het veld MAAND(besteldatum) en selecteert u Datumbereik uitbreiden.
2. In het dialoogvenster Datumbereik uitbreiden verlengen we de as met 16 maanden:
    
    ![Venster Datumbereik uitbreiden](/tableau/current/nl-nl/public/desktop/nl-nl/Img/predict-future-rev2.png)
    
    Tableau heeft de weergave automatisch bijgewerkt door de horizontale as uit te breiden en voorspellingen voor de volgende toekomstige datums op te nemen:
    
    ![Lijndiagram met datum-as verlegd naar de toekomst](/tableau/current/nl-nl/public/desktop/nl-nl/Img/predict-future-rev3.png)
    
    De blauwe Winstlijn reikt niet tot het einde van de grafiek. De oranje lijn die de voorspellingsberekening weergeeft, Kwantiel Predict Mean Profit (Voorspel mediane winst), _loopt_ door tot het einde van de grafiek. Het berekenen van de voorspelde winst op toekomstige data is een voorbeeld van dataverdichting, wat optreedt wanneer Tableau extra markeringen in de weergave aanbrengt om te compenseren voor [ontbrekende waarden](https://help.tableau.com/current/pro/desktop/nl-nl/missing_values.htm). Er worden geen data toegevoegd aan de onderliggende databron. Er worden alleen markeringen gegenereerd en aan de weergave toegevoegd.

**Opmerking:** Wanneer u een datumbereik in de toekomst verlegd, schakelt Tableau automatisch de optie Eigenschappen van ontbrekende waarden afleiden in het menu Analyse. Zo weet u zeker dat uw voorspellingsberekening met de ontbrekende waarden werkt. Zie [Prognosemodellering met gegenereerde markeringen](https://help.tableau.com/current/public/desktop/nl-nl/predictions_generated_marks.htm) voor meer informatie over deze menuoptie.  
  
Zie deze [post over dataverdichting](https://www.dataplusscience.com/DataDensification.html) (in het Engels) van [Data Plus Science](https://www.dataplusscience.com/index.html) voor meer informatie over dataverdichting.
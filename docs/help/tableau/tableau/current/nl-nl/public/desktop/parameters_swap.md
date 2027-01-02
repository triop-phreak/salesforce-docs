---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 91e72d601f45dd750371657b4117708b2dc85192ebd7fd55ac44cdec884e71af
title: "Voorbeeld: Meetwaarden verwisselen met behulp van parameters"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/parameters_swap.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/parameters_swap.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6c08fefa4122da5b4359cf810dc5c5dd4081409c1991296289a9a6c7a160b9d8
description: "example: swap measures in a view using parameters and calculated fields."
products:
  - Tableau Desktop
  - Tableau Public
---
[Doorgaan naar hoofdinhoud](#main-content)

# Voorbeeld: Meetwaarden verwisselen met behulp van parameters

U wilt misschien een weergave maken waarin u kunt zien hoe de waarden van twee metingen zich tot elkaar verhouden. Maar stel dat u ook wilt kunnen kiezen welke maatregelen worden vergeleken, of nog beter, dat u een besturingselement aan de weergave wilt toevoegen waarmee elke gebruiker de te vergelijken maatregelen kan selecteren. Zo'n weergave kunt u maken met behulp van parameters en berekende velden. De berekende velden vervangen de metingen in de weergave en kunnen interactief door de gebruiker worden ingesteld met parameterbesturingselementen of parameteracties. Door meetwaarden te verwisselen kunt u ook [Dynamische astitels](https://help.tableau.com/current/online/nl-nl/dynamic_axis_titles.htm) gebruiken.

## Algemene stappen

1. Maak de parameters.
2. Maak berekende velden om de metingen in de weergave te wijzigen.
3. De weergave instellen.

Dit artikel bevat een extra sectie die u als alternatief voor stap 2 kunt gebruiken:

- Berekende velden maken om metingen te wijzigen en aggregaties te specificeren

In de volgende secties worden deze procedures onderverdeeld in specifieke instructies.

Het scenario maakt gebruik van de databron Voorbeeld - Superstore die bij Tableau Desktop wordt geleverd.

## De parameters maken

Volg deze stappen.

1. Klik in het deelvenster Data op de vervolgkeuzepijl in de rechterbovenhoek en selecteer Parameter maken.
2. In het dialoogvenster Parameter maken, doet u het volgende:
    
    1. Noem de parameter Selectiemethode voor tijdelijke aanduiding 1.
    2. Stel het Datatype in op Tekenreeks.
    3. Ga naar beneden naar het veld Toegestane waarden en kies Lijst.
    4. Typ individuele maatregelnamen in het gebied Lijst met waarden: Korting, Winst, Hoeveelheid en Verkoop.
        
        Het dialoogvenster Parameter maken moet er nu als volgt uitzien:
        
        ![Het dialoogvenster Parameter maken](/tableau/current/nl-nl/public/desktop/nl-nl/Img/DPVparameters_swap.png)
    5. Klik op OK om het dialoogvenster Parameter bewerken te sluiten.
3. Maak een tweede parameter, Selectiemethode voor tijdelijke aanduiding 2, met exact dezelfde configuratie.
    
    Dit kunt u op verschillende manieren doen. De gemakkelijkste manier is om te klikken op Selectiemethode voor tijdelijke aanduiding 1 in het deelvenster Data, de optie Dupliceren te kiezen en vervolgens de naam van de gedupliceerde parameter te wijzigen in Selectiemethode voor tijdelijke aanduiding 2.

## Berekende velden maken om de metingen in de weergave te wijzigen

Volg deze stappen.

1. Kies Analyse > Berekend veld maken om de berekeningseditor te openen. Geef de berekening de naam Tijdelijke aanduiding 1 en typ of plak het volgende in het formulegebied:
    
    ```
    CASE [Placeholder 1 Selector]WHEN "Discount" THEN [Discount]WHEN "Profit" THEN [Profit]WHEN "Quantity" THEN [Quantity]WHEN "Sales" THEN [Sales]END
    ```
    
    **Opmerking**: het berekende veld moet verwijzen naar de vermelding Waarde voor een bepaalde rij, en niet de waarde Weergeven als.
2. Klik op OK om de editor berekeningen af te sluiten.
3. Maak een tweede berekend veld, Tijdelijke aanduiding 2, met dezelfde definitie. Wederom is de gemakkelijkste manier om dit te doen door te klikken op Tijdelijke aanduiding 1 in het deelvenster Data de optie Dupliceren te kiezen en vervolgens de naam van het gedupliceerde veld te wijzigen in Tijdelijke aanduiding 2. Vervang vervolgens de selectiemethode **Tijdelijke aanduiding 1** door **Tijdelijke aanduiding 2**.

## De weergave instellen

Volg deze stappen.

1. Sleep Tijdelijke aanduiding 2 naar Kolommen en Tijdelijke aanduiding 1 naar Rijen.
    
    Omdat u metingen naar beide containers hebt gesleept, is de standaardweergave een spreidingsdiagram. Voor meer informatie over waarom Tableau dit doet, raadpleegt u [Voorbeeld: spreidingsdiagrammen, aggregatie en granulariteit](https://help.tableau.com/current/public/desktop/nl-nl/calculations_aggregation.htm#ExampleScatter).
2. Sleep Klantnaam naar Detail en Regio naar Kleur.
3. Klik in het gebied Parameters van het deelvenster Data op elke Selectiemethode voor tijdelijke aanduiding 1 en kies Parametercontrole weergeven. Doe vervolgens hetzelfde voor Selectiemethode voor tijdelijke aanduiding 2.
4. Tableau geeft de parameterbesturingselementen standaard weer aan de rechterkant van de weergave. Sleep ze naar de linkerkant, zodat uw gebruikers ze beter kunnen zien.

De weergave is nu compleet. Met de parameterbesturingselementen kunnen gebruikers de metingen selecteren die op de X- en Y-as moeten worden gebruikt. De onderstaande weergave linksonder toont bijvoorbeeld Hoeveelheid versus Korting, terwijl in de weergave rechts de parameterbesturingselementen zijn gebruikt om Winst versus Verkoop te tonen.

![Een spreidingsdiagram met twee parameters toegepast voor Hoeveelheid en Korting.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/parameters_swap2.png)

## Berekende velden maken om metingen te wijzigen en aggregaties te specificeren

Als alternatief voor de bovenstaande sectie Berekende velden maken om de metingen in de weergave te wijzigen, kunt u overwegen om berekende velden te maken die aggregaties voor afzonderlijke metingen specificeren. Zoals hierboven beschreven specificeren de berekende velden geen aggregaties. U ziet op de bovenstaande afbeelding dat Tableau automatisch een aggregatie (SOM) toewijst aan de velden Tijdelijke aanduiding 1 en Tijdelijke aanduiding 2. Maar u kent uw data en u wilt wellicht bepalen welke aggregatie Tableau voor uw metingen gebruikt. In plaats van de hierboven genoemde definitie van het berekende veld kunt u beter de volgende definitie overwegen:

```
CASE [Placeholder 1 Selector]WHEN "Discount" THEN SUM([Discount])WHEN "Profit" THEN AVG([Profit])WHEN "Quantity" THEN SUM([Quantity])WHEN "Sales" THEN AVG([Sales])END
```

U kunt zelf beslissen of u de metingen in uw velddefinities expliciet wilt aggregeren. Het enige wat u niet kunt doen, is mixen en matchen: u kunt dus niet aggregaties wel definiëren voor bepaalde metingen, maar niet voor andere.

Dit is hoe het spreidingsdiagram Winst versus Verkoop verandert wanneer u AVG opgeeft als de aggregatie voor deze velden, in tegenstelling tot het niet opgeven van een aggregatie en Tableau standaard SUM te laten uitvoeren voor

<table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">Winst</span> versus <span class="uicontrol">Verkoop</span> met standaardaggregatie</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Winst</span> versus <span class="uicontrol">Verkoop</span> met expliciete aggregatie</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/parameters_swap3.png" alt="Een spreidingsdiagram met twee parameters toegepast voor Winst en Omzet."></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/parameters_swap4.png" alt="Een spreidingsdiagram met twee parameters toegepast voor Winst en Omzet."></td></tr></tbody></table>

Het lijkt op elkaar, maar het is toch anders.
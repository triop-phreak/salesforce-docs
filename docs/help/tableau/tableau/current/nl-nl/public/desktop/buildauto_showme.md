---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fbe54415c7e23cd570cfa4b92d5d5559b9d1edcfb8753d8108caca476f66145e
title: Laten zien gebruiken om met een weergave te beginnen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/buildauto_showme.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/buildauto_showme.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d23a523e09b63b0c1fb4dfc1b78e28aa9446523e76f777c92c8fa06624459f48
description: Use Show Me to automatically create a chart type from the fields you select in the Data pane.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Laten zien gebruiken om met een weergave te beginnen

Met Laten zien maakt u een weergave op basis van de velden die al in de weergave worden gebruikt en alle velden die u in het deelvenster Data hebt geselecteerd. Open Laten zien door te klikken op Laten zien op de werkbalk ![De knop Laten zien op de werkbalk.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/environ_showmebutton.png).

## Een weergave starten op basis van de velden die u selecteert

Als u de functie Laten zien wilt gebruiken, selecteert u de velden die u wilt analyseren in het deelvenster Data en selecteert u vervolgens het visualisatietype dat u wilt maken in het deelvenster Laten zien. Tableau evalueert automatisch de geselecteerde velden en geeft u de keuze uit verschillende soorten weergaven die geschikt zijn voor die velden.

1. In het deelvenster Data selecteert u de velden die u wilt analyseren. Houd de Ctrl-toets (Command-toets op een Mac) ingedrukt om meerdere selecties te maken.
    
    ![Het deelvenster Data met een lijst met dimensies en meetwaarden.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/showme1_10.0.png)
2. Klik op Laten zien op de werkbalk en selecteer vervolgens het type weergave dat u wilt maken.
    
    ![Het menu Laten zien met verschillende grafiektypen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/showme3.png)
    
    Wanneer u met de muis over een type visualisatie beweegt, ziet u een beschrijving met de minimale vereisten voor elk type visualisatie. In dit voorbeeld hebben we gestapelde balken geselecteerd.
3. Tableau maakt automatisch een weergave van de data.
    
    ![Gestapelde staafdiagrammen die de verkoop en winst per regio van 2011 tot en met 2014 illustreren.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/showme2.png)

## Een weergave starten op basis van de velden van uw databron

Vanaf versie 25.2 kunt u met Tableau uw visualisaties maken met behulp van velden uit uw databron, zelfs als uw werkblad weinig tot geen data bevat. Zorg dat uw databron is geselecteerd in het deelvenster Data.

Selecteer het visualisatietype dat u wilt maken en selecteer vervolgens Voor mij kiezen.  
  
![](/tableau/current/nl-nl/public/desktop/nl-nl/Img/showme_chooseforme.png)

Tableau maakt automatisch een visualisatie met de velden uit uw databron. U kunt velden naar de visualisatie slepen om de weergave verder te verfijnen.

## Een lijndiagram maken met Laten zien

In dit voorbeeld gebruikt u Laten zien om een lijndiagram te maken dat de winst weergeeft als een functie van de tijd.

1. Selecteer in het deelvenster Data **\[Besteldatum\]** en **Winst**. Houd de Ctrl-toets (Command-toets op een Mac) ingedrukt terwijl u de velden selecteert.
2. Klik op Laten zien op de werkbalk om de kaart Laten zien weer te geven als deze nog niet wordt weergegeven.
3. In het deelvenster Laten zien geeft een oranje omtrek aan welk type weergave Tableau voorstelt.
    
    ![Het deelvenster Laten zien met het type Lijndiagram geselecteerd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/example6c.png)
    
    Omdat er een datumdimensie en een meetwaarde zijn geselecteerd, stelt Tableau voor dat u een lijnweergave maakt. Een lijn is vaak de optimale manier om te kijken hoe meetwaarden in de loop van de tijd veranderen.

De onderstaande weergave toont het resulterende diagram. Elk punt op de lijn vertegenwoordigt de som van de winst voor het overeenkomstige jaar.

![Een lijndiagram dat de stijging van de winst in de loop van de tijd weergeeft.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/example6d_10.0.png)

U kunt de punten gemakkelijker bekijken door op de knop Markeringslabels tonen op de werkbalk te klikken.

![Een lijndiagram dat de winstgroei in de loop van de tijd weergeeft, met datapunten die zijn gelabeld met winsten in dollars.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/example6e_10.0.png)

## Een spreidingsdiagram maken met Laten zien

In dit voorbeeld gebruikt u Laten zien om een spreidingsdiagram te maken om de verkoop versus de winst voor elk product en elke klant weer te geven.

1. In het deelvenster Data selecteert u de dimensievelden **Klantnaam** en **Productnaam** en de meetwaardevelden **Winst** en **Verkoop**. Om meerdere velden te selecteren, houdt u de Ctrl-toets (Command-toets op een Mac) ingedrukt terwijl u op velden klikt.
2. Klik op Laten zien op de werkbalk.
3. Selecteer het diagramtype Spreidingsdiagram in Laten zien.
    
    ![Het deelvenster Laten zien met het type Spreidingsdiagram geselecteerd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/example7c.png)

Tableau maakt een spreidingsdiagram met behulp van de velden die u hebt geselecteerd. U kunt velden naar de visualisatie slepen om de weergave verder te verfijnen.

![Een spreidingsdiagram dat de correlatie tussen winst en verkoop illustreert.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/example7d_10.0.png)
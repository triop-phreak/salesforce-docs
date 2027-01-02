---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c978187fa2e9681236285fab31db054f5daf86b884ba13b421e7f1d1eadd9ae8
title: Een teksttabel maken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/buildexamples_text.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/buildexamples_text.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 566efa57ee3c335f2a1f28f9215fccd271f61ea40b555682ec4aecceb60683ef
description: Build a text table (cross-tab) by placing dimensions on shelves and a measure on Text.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een teksttabel maken

In Tableau maakt u doorgaans teksttabellen (ook wel kruistabellen of draaitabellen genoemd) door één dimensie op de container Rijen en een andere dimensie op de container Kolommen te plaatsen. Vervolgens maakt u de weergave compleet door een of meer meetwaarden naar Tekst te slepen op de kaart Markeringen.

Een teksttabel gebruikt het markeringstype Tekst. Tableau gebruikt dit markeringstype automatisch als de weergave alleen met dimensies is opgebouwd (ervan uitgaande dat het markeringstype is ingesteld op Automatisch). Zie [Tekstmarkering](https://help.tableau.com/current/public/desktop/nl-nl/viewparts_marks_marktypes.htm#TextMark) voor meer informatie over het markeringstype Tekst.

## Een teksttabel maken met onbewerkte waarden

Volg deze stappen om een teksttabel te maken waarin de verkooptotalen per jaar en categorie worden weergegeven:

1. Maak verbinding met de databron **Voorbeeld - Superstore** (indien nodig kunt u deze downloaden van de [Tableau Public-pagina met steekproefdata](https://public.tableau.com/app/learn/sample-data)).
2. Sleep de dimensie Besteldatum naar Kolommen.
    
    Tableau aggregeert de datum per jaar en maakt kolomkopteksten.
3. Sleep de dimensie Subcategorie naar Rijen.
    
    Tableau maakt rijkopteksten. Kolommen met kopteksten plus rijen met kopteksten betekent dat er nu een geldige tabelstructuur bestaat. Zie [Tabelstructuur definiëren](https://help.tableau.com/current/public/desktop/nl-nl/formatting_tableoptions.htm) voor meer informatie over het wijzigen van de lay-out van rij- en kolomkopteksten.
    
    Nu kunt u een meetwaarde aan de weergave toevoegen om de werkelijke data te bekijken.
4. Sleep de meetwaarde Verkoop naar Tekst op de kaart Markeringen.
    
    Tableau aggregeert de meetwaarde als een som.
    
    ![Een tabel met de verkoop per subcategorie van 2011 tot en met 2014.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/text_3.png)
    
    Tableau gebruikt tekst als het markeringstype. Elke cel in de tabel toont de som van de verkoop voor een bepaald jaar en een bepaalde subcategorie. We kunnen zien dat de subcategorieën voor stoelen en telefoons elk jaar de hoogste omzet behaalden.
5. Sleep de dimensie Regio naar Rijen en zet het neer aan de linkerkant van Subcategorie. Er verschijnt een kleine driehoek om aan te geven dat het nieuwe veld links van het bestaande veld wordt ingevoegd.
    
    ![Tabel die de verkoop per subcategorie voor 2011 en 2012 illustreert.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/text_8.png)
    
    In de weergave wordt de verkoop nu uitgesplitst per regio, naast jaar en subcategorie. Regio's worden alfabetisch weergegeven.
    
    ![Een tabel met verkoopdata per regio en subcategorie van 2011 tot en met 2014.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/text_9.png)
    
    U kunt Regio naar de rechterkant van Subcategorie slepen om de weergave eerst op subcategorie en vervolgens op regio te ordenen.
    
    ![Tabel met de verkoop van kantoorbenodigdheden per subcategorie en regio van 2011 tot en met 2014.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/text_12.png)

## Waarden veranderen in percentages

1. Om een tabelberekening te maken om percentages weer te geven, klikt u met de rechtermuisknop (Control-klik op een Mac) op het veld SOM(Verkoop) op de kaart Markeringen en selecteert u vervolgens Tabelberekening toevoegen.
    
    ![Een vervolgkeuzemenu met opties om een tabelberekening op te maken, te filteren of te bewerken.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/text_11.png)
2. Stel in het dialoogvenster Tabelberekening Berekeningstype in op Percentage van totaal.
    
    De opties in het dialoogvenster veranderen afhankelijk van het type berekening dat u kiest. Zie [Waarden transformeren met tabelberekeningen](https://help.tableau.com/current/public/desktop/nl-nl/calculations_tablecalculations.htm) voor meer informatie over het gebruik van tabelberekeningen.
    
    ![Een menu met tabelberekeningen voor het berekenen van het percentage van de totale verkoop.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/text_13.png)
3. Selecteer voor de berekeningsdefinitie Deelvenster (omlaag) en sluit vervolgens het dialoogvenster Tabelberekening.
    
    Nu zien we percentages berekend in elke regio, per jaar in elke subcategorie. Het totaal van de percentages in elk deelvenster (het gemarkeerde gebied) is 100%.
    
    ![Een tabel die de som van de verkoop per subcategorie weergeeft voor elk jaar van 2020 tot en met 2022.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/text_14.png)
    
    Deelvenster (omlaag) is de juiste keuze omdat u zo opgeeft dat de berekening verticaal binnen elk deelvenster van de tabel of per jaar moet worden uitgevoerd.
    
    De tabel heeft twee verticale dimensies, dus Tabel (omlaag) zou het percentage van het totaal van boven naar beneden voor de hele tabel hebben berekend, waarbij de dimensie Subcategorie wordt genegeerd.
    
    ![](/tableau/current/nl-nl/public/desktop/nl-nl/Img/text_14_tabledown.png "Een tabelberekening ter illustratie van Tabel (Omlaag)")
    
    Deelvenster zou een berekening uitvoeren voor het hele deelvenster, over de jaren heen:
    
    ![](/tableau/current/nl-nl/public/desktop/nl-nl/Img/text_14_pane.png "Een tabelberekening die Deelvenster weergeeft")
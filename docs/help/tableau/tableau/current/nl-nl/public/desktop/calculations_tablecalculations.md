---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d4082badfe73c3cb22bbaaab6fcf45ede2565768c73527e86363675c27144a8d
title: Waarden transformeren met tabelberekeningen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/calculations_tablecalculations.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/calculations_tablecalculations.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 21c0df5d30313bef43bf7f389cee388c5ba6cfcb0c09a720cba58c435dced42d
description: Transform values with table calculations using addressing and partitioning across the view.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Waarden transformeren met tabelberekeningen

In dit artikel worden de basisbeginselen van tabelberekeningen uitgelegd en hoe u deze in Tableau kunt maken.

## Wat is een tabelberekening?

  

Een tabelberekening is een transformatie die u toepast op de waarden in een visualisatie. Tabelberekeningen zijn een speciaal type berekend veld met berekeningen op basis van de lokale data in Tableau. Ze worden berekend op basis van wat er momenteel in de visualisatie staat en houden geen rekening met meetwaarden of dimensies die uit de visualisatie zijn gefilterd.

U kunt tabelberekeningen voor verschillende doeleinden gebruiken, waaronder:

- Waarden transformeren naar ranglijsten
- Waarden transformeren om lopende totalen weer te geven
- Waarden transformeren om het percentage van het totaal weer te geven

Voor elke Tableau-visualisatie is er een virtuele tabel die wordt bepaald door de dimensies in de weergave. Deze tabel is niet hetzelfde als de tabellen in de databron. Concreet wordt de virtuele tabel bepaald door de dimensies binnen het detailniveau, oftewel de dimensies van een van de volgende containers of kaarten in een Tableau-werkblad:

![Secties met containers en visualisatie die betrekking hebben op LOD-expressies, worden gehighlight in een leeg Tableau-dashboard. Gemarkeerde gebieden zijn pagina's, kolommen, rijen, werkbladoppervlak en de volgende markeringen op de kaart Markeringen: kleur, grootte, label, detail en pad.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/calculations_lod_shelves.png)

## De basis: adressering en partitionering

Wanneer u een tabelberekening toevoegt, moet u alle dimensies op detailniveau gebruiken voor partitionering (scoping), of voor adressering (richting).

De dimensies die bepalen hoe de berekening moet worden gegroepeerd (het bereik van de data waarop de berekening wordt uitgevoerd), worden **partitioneringsvelden** genoemd. De tabelberekening wordt binnen elke partitie afzonderlijk uitgevoerd.

De resterende dimensies waarop de tabelberekening wordt uitgevoerd, worden **adresseringsvelden** genoemd, en die bepalen de richting van de berekening.

Partitioneringsvelden verdelen de weergave in meerdere subweergaven (of subtabellen), en vervolgens wordt de tabelberekening toegepast op de markeringen binnen elke partitie. De richting waarin de berekening gaat (bijvoorbeeld bij het berekenen van een lopende som of het berekenen van het verschil tussen waarden) wordt bepaald door de adresseringsvelden. Wanneer u in het dialoogvenster Tabelberekening de velden in de sectie Specifieke dimensies van boven naar beneden ordent, geeft u daarmee de richting aan waarin de berekening door de verschillende markeringen in de partitie gaat.

Wanneer u een tabelberekening toevoegt met behulp van de opties voor Berekenen met, identificeert Tableau sommige dimensies automatisch voor adressering en andere voor partitionering, op basis van uw selecties. Maar als u Specifieke dimensies gebruikt, is het aan u om te bepalen welke dimensies voor adressering en welke voor partitionering zijn bedoeld.

### Tabel (opzij)

Berekent opzij over de hele lengte van de tabel en start na elke partitie opnieuw.

Voorbeeld: in de volgende tabel wordt de berekening opzij berekend over de kolommen (JAAR(Besteldatum)) voor elke rij (MAAND(Besteldatum)).

![](/tableau/current/nl-nl/public/desktop/nl-nl/Img/table_calculations1.png)

### Tabel (omlaag)

Berekent omlaag over de hele lengte van de tabel en start na elke partitie opnieuw.

Voorbeeld: in de volgende tabel wordt de berekening omlaag berekend over de rijen (MAAND(Besteldatum)) voor elke kolom (JAAR(Besteldatum)).

![](/tableau/current/nl-nl/public/desktop/nl-nl/Img/table_calculations2.png)

### Tabel (opzij en dan omlaag)

Berekent opzij over de lengte van de tabel en vervolgens omlaag over de lengte van de tabel.

Voorbeeld: in de volgende tabel wordt de berekening voor de hele tabel als volgt berekend: opzij over de kolommen (JAAR(Besteldatum)), omlaag over een rij (MAAND(Besteldatum)) en vervolgens weer opzij over de kolommen.

![](/tableau/current/nl-nl/public/desktop/nl-nl/Img/table_calculations3.png)

### Tabel (omlaag en dan opzij)

Berekent omlaag over de lengte van de tabel en vervolgens opzij over de lengte van de tabel.

Voorbeeld: in de volgende tabel wordt de berekening omlaag berekend over de rijen (MAAND(Besteldatum)), opzij over een kolom (JAAR(Besteldatum)) en vervolgens weer omlaag over de rijen.

![](/tableau/current/nl-nl/public/desktop/nl-nl/Img/table_calculations4.png)

### Deelvenster (omlaag)

Berekent omlaag voor een volledig deelvenster.

Voorbeeld: in de volgende tabel wordt de berekening omlaag berekend over de rijen (MAAND(Besteldatum)) voor één deelvenster.

![](/tableau/current/nl-nl/public/desktop/nl-nl/Img/table_calculations5.png)

### Deelvenster (opzij en dan omlaag)

Berekent opzij over een volledig deelvenster en vervolgens omlaag over het volledige deelvenster.

Voorbeeld: in de volgende tabel wordt de berekening opzij berekend over de kolommen (JAAR(Besteldatum)) voor de lengte van het deelvenster, omlaag over een rij (MAAND(Besteldatum)) en vervolgens weer opzij over de kolommen voor de lengte van het deelvenster.

![](/tableau/current/nl-nl/public/desktop/nl-nl/Img/table_calculations6.png)

### Deelvenster (omlaag en dan opzij)

Berekent omlaag over een volledig deelvenster en vervolgens opzij over het volledige deelvenster.

Voorbeeld: in de volgende tabel wordt de berekening omlaag berekend over de rijen (MAAND(Besteldatum)) voor de lengte van het deelvenster, opzij over een kolom (JAAR(Besteldatum)) en vervolgens weer omlaag over de lengte van het deelvenster.

![](/tableau/current/nl-nl/public/desktop/nl-nl/Img/table_calculations7.png)

### Cel

Berekent binnen één cel.

![](/tableau/current/nl-nl/public/desktop/nl-nl/Img/table_calculations8.png)

### Specifieke dimensies

Berekent alleen binnen de dimensies die u opgeeft.

Voorbeeld: in de volgende visualisatie zijn de dimensies Maand van besteldatum en Kwartaal van besteldatum de adresseringsvelden (aangezien ze zijn geselecteerd), en is Jaar van besteldatum het partitieveld (aangezien dit niet is geselecteerd). De berekening transformeert dus het verschil van elke maand over alle kwartalen binnen een jaar. De berekening begint opnieuw voor ieder jaar.

Houd er rekening mee dat als alle dimensies zijn geselecteerd, de hele tabel binnen de scope valt.

![](/tableau/current/nl-nl/public/desktop/nl-nl/Img/table_calculations11.png)

#### Op het niveau

De optie Op het niveau is alleen beschikbaar als u Specifieke dimensies selecteert in het dialoogvenster Tabelberekeningen, en wanneer er meer dan één dimensie is geselecteerd in het veld direct onder de opties Berekenen met, oftewel wanneer meer dan één dimensie is gedefinieerd als adresseringsveld.

Deze optie is niet beschikbaar als u een tabelberekening definieert met Berekenen met, omdat deze waarden partities op basis van positie vaststellen. Maar bij Specifieke dimensies is de optie Op het niveau, waarmee u uw berekening kunt verfijnen, wel beschikbaar, omdat de visuele structuur en de tabelberekening niet noodzakelijkerwijs op één lijn liggen.

Gebruik deze instelling om een pauze in te stellen (dat wil zeggen, de berekening opnieuw te starten) in de weergave, op basis van een bepaalde dimensie. Hoe verschilt dit van het alleen gebruiken van die dimensie voor partitionering? In feite is het partitionering, maar partitionering op basis van positie in plaats van waarde, en dat is hoe partitionering wordt gedefinieerd met de opties Berekenen met.

In het bovenstaande voorbeeld zijn de beschikbare keuzes in de vervolgkeuzelijst Op het niveau:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">Diepst</span></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Specificeert dat de berekening moet worden uitgevoerd op het niveau van de fijnste granulariteit. Dit is de standaardoptie.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">Kwartaal van besteldatum</span></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Specificeert dat de berekening op kwartaalniveau moet worden uitgevoerd.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><span class="uicontrol">Maand van besteldatum</span></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Geeft aan dat de berekening op maandniveau moet worden uitgevoerd.</p><p>&nbsp;</p></td></tr></tbody></table>

## Een tabelberekening maken

Om te leren hoe u een tabelberekening maakt, volgt u de stappen in het onderstaande voorbeeld. Zie [Snelle tabelberekeningen](https://help.tableau.com/current/public/desktop/nl-nl/calculations_tablecalculations_quick.htm) voor meer informatie over het maken van snelle tabelberekeningen.

### Stap 1: Bouw de visualisatie

1. Open Tableau en maak verbinding met de opgeslagen databron **Voorbeeld - Superstore**.
2. Navigeer naar een nieuw werkblad.
3. Sleep Besteldatum van het deelvenster**Data** naar de container Rijen. De dimensie wordt bijgewerkt naar **JAAR(Besteldatum)**.
4. Klik in de container Rijen met de rechtermuisknop op JAAR(Besteldatum) en selecteer Kwartaal.
5. Klik in de container Rijen op het +\-pictogram voor KWARTAAL(Besteldatum). **MAAND(Besteldatum)** wordt aan de container toegevoegd.
6. Sleep Besteldatum van het venster**Data** onder Dimensies naar de container Kolommen. De dimensie wordt weer bijgewerkt naar **JAAR(Besteldatum)**.
7. Sleep Verkoop vanuit het deelvenster **Data** naar Tekst op de kaart Markeringen.

![](/tableau/current/nl-nl/public/desktop/nl-nl/Img/table_calculations10.png)

### Stap 2: Voeg de tabelberekening toe

1. Klik op de kaart Markeringen met de rechtermuisknop op SUM(Verkoop) en selecteer Tabelberekening toevoegen.
2. In het dialoogvenster Tabelberekening dat wordt geopend, doet u het volgende:

- Bij **Berekeningstype**: selecteert uVerschil van.  
    Zie [Typen tabelberekening](https://help.tableau.com/current/public/desktop/nl-nl/calculations_tablecalculations_definebasic_runningtotal.htm) voor meer informatie over de soorten tabelberekeningen die u in Tableau kunt gebruiken, en hoe u deze kunt configureren.
- Bij **Berekenen met** selecteert u Tabel (opzij). Wanneer u selecteert hoe u de berekening wilt berekenen, wordt de visualisatie bijgewerkt met visuele indicatoren om u te begeleiden.  
    Zie [De basis: adressering en partitionering](#Basics) voor meer informatie over deze opties.
- Klik als u klaar bent op X in de bovenhoek van het dialoogvenster Tabelberekening om het te sluiten.

De berekening wordt toegepast op de waarden in de visualisatie.

#### Controleer uw werk.

![](/tableau/current/nl-nl/public/desktop/nl-nl/Img/table_calculations9.gif)

## Een tabelberekening bewerken

Een tabelberekening bewerken:

1. Klik met de rechtermuisknop op de meetwaarde in de weergave waarop de tabelberekening is toegepast en selecteer Tabelberekening bewerken.
2. Breng de gewenste wijzigingen aan in het dialoogvenster Tabelberekening dat verschijnt.
3. Klik als u klaar bent op X in de bovenhoek van het dialoogvenster Tabelberekening om het te sluiten.

## Een tabelberekening verwijderen

Een tabelberekening verwijderen:

- Klik met de rechtermuisknop op de meetwaarde in de weergave waarop de tabelberekening is toegepast en selecteer Tabelberekening wissen. De tabelberekening wordt uit de meetwaarde verwijderd en de visualisatie wordt bijgewerkt naar de oorspronkelijke waarden.

## Zie ook

[Tabelberekeningen](https://help.tableau.com/current/public/desktop/nl-nl/calculations_calculatedfields_understand_types.htm#Table)

[Snelle tabelberekeningen](https://help.tableau.com/current/public/desktop/nl-nl/calculations_tablecalculations_quick.htm)

[Typen tabelberekening](https://help.tableau.com/current/public/desktop/nl-nl/calculations_tablecalculations_definebasic_runningtotal.htm)

## Andere artikelen in deze sectie
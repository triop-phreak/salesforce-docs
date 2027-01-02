---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c97843f4bf7f8deefade9035dc477bd9dc9952c1b3de9e151c0bfaec3452e9c0
title: Een meetwaarde omzetten in een dimensie
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/datafields_typesandroles_convertdimtomeas.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/datafields_typesandroles_convertdimtomeas.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 307753e6b394483c119b0095fe6c96c59070d65f0684c5abee10b43f7fc97f4d
description: Convert a measure to a dimension in the view or across the workbook in the Data pane.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een meetwaarde omzetten in een dimensie

In de huidige weergave kunt u een veld van een meetwaarde in een dimensie omzetten. Als u wilt dat de wijziging van invloed is op al het toekomstige gebruik van het veld in de werkmap, kunt u een veld in het deelvenster Data omzetten van een meetwaarde in een dimensie. Zie [Dimensies en meetwaarden, blauw en groen](https://help.tableau.com/current/public/desktop/nl-nl/datafields_typesandroles.htm) voor meer informatie over dimensies en meetwaarden.

U kunt ook [Velden converteren van discreet naar continu en omgekeerd](https://help.tableau.com/current/public/desktop/nl-nl/datafields_typesandroles_convertdisctocont.htm).

## Een meetwaarde in de weergave omzetten in een discrete dimensie

U kunt een meetwaardeveld uit het deelvenster Data slepen, maar het vervolgens als dimensie in de weergave gebruiken. Stel dat u bijvoorbeeld de geaggregeerde verkooptotalen voor elk mogelijk kortingspercentage wilt weten. De weergave die u wilt, ziet er als volgt uit:

![Een staafdiagram dat de verkoop per korting weergeeft.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/fieldTypes3.png)

Het veld Korting bevat numerieke data. Dus wanneer u verbinding maakt met de databron, wijst Tableau deze toe aan het gebied Meetwaarden in het deelvenster Data. In de databron Voorbeeld: Superstore, die wordt meegeleverd met Tableau Desktop, variëren de waarden voor Korting van 0% tot 80%.

Hier zijn de stappen om de hierboven weergegeven weergave te maken:

1. Sleep Verkoop naar Rijen en Korting naar Kolommen. Tableau toont u een spreidingsdiagram: dit is het standaard diagramtype wanneer u één meetwaarde plaatst in Rijen en een andere meetwaarde in Kolommen.
    
    ![Een spreidingsdiagram dat een enkel datapunt illustreert met verhoogde verkoop- en kortingsniveaus.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/fieldTypes1.png)
    
    Tableau aggregeert Korting als AVG (gemiddelde), en verkoop als SOM. De velden zijn beide continu. Daarom worden in Tableau langs de onder- en linkerkant van de weergave assen weergegeven (en geen kolom- of rijkoppen).
2. Om Korting te behandelen als dimensie, klikt u op de vervolgkeuzepijl in het veld (in de container Kolommen) en selecteert u Dimensie vanuit het contextmenu. Tableau aggregeert de waarden voor Korting niet langer. Daarom ziet u nu een lijn. Maar de waarden voor Korting zijn nog steeds continu en daarom toont Tableau nog steeds continue assen voor beide velden:
    
    ![Een lijndiagram dat de omgekeerde relatie tussen korting en verkoop illustreert.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/fieldTypes2.png)
3. Om het proces te voltooien, klikt u nogmaals op de vervolgkeuzepijl in Korting en selecteert u Discreet vanuit het contextmenu. De transformatie van Korting is nu voltooid. U ziet nu het staafdiagram zoals in de eerste afbeelding aan het begin van dit onderwerp. Onderaan ziet u nu kolomkoppen (0%, 10%, 20%, enz.) in plaats van een as.
    
    Laten we eens kijken hoe we op dit punt zijn gekomen:
    
    <table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Actie</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Resultaat</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">Korting</span> omzetten van een meetwaarde in een dimensie ...</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Verkoopwaarden worden niet langer geaggregeerd op basis van het kortingspercentage. Dit resulteert in een lijndiagram in plaats van een spreidingsdiagram.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><span class="uicontrol">Korting</span> omzetten van continu in discreet ...</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Tableau toont kopteksten onder aan de weergave in plaats van een continue as.</td></tr></tbody></table>
    
    Het enige wat u nog hoeft te doen is Verkoop naar Label slepen en de labels vervolgens opmaken voor leesbaarheid.

Het resulterende diagram is enigszins nuttig omdat er slechts 12 unieke waarden zijn voor Korting in de databron. Als er voor elke rij een unieke waarde was geweest, wat niet ongebruikelijk is voor een numeriek veld, zou het aantal individuele staven in de resulterende weergave gelijk zijn geweest aan het aantal rijen in de databron. Dit zou waarschijnlijk niet resulteren in een nuttige visualisatie.

## Een meetwaarde in het deelvenster Data omzetten in een dimensie

Wanneer u voor het eerst verbinding maakt met een databron, wijst Tableau de meeste velden toe die kwantitatieve, numerieke informatie bevatten (d.w.z. velden waarvan de waarden getallen zijn) als meetwaardevelden in het deelvenster Data. De uitzondering geldt voor velden waarvan de naam het datatype suggereert, zoals Jaar of Maand (die Tableau zou identificeren als Datumdimensies) of velden die woorden als 'ID' en 'Sleutel' bevatten. Deze zou Tableau als dimensies indelen, zelfs als ze numeriek zijn.

U zou echter kunnen besluiten dat sommige van deze velden die Tableau als meetwaarden heeft ingedeeld, eigenlijk dimensies moeten zijn. Postcodes zijn een klassiek voorbeeld: ze bestaan vaak volledig uit cijfers, maar de informatie is categorisch en niet continu. U zou postcodes nooit willen aggregeren door ze op te tellen of er een gemiddelde voor te bepalen. Op dezelfde manier kan een veld met leeftijden van personen in Tableau standaard als meetwaarde worden ingedeeld omdat het numerieke data bevat. In sommige gevallen wilt u misschien leeftijden optellen of er een gemiddelde van bepalen. Maar misschien wilt u ook elke afzonderlijke leeftijd bekijken als bin of categorie. In dat geval wilt u dat Tableau kopteksten voor dit veld maakt in plaats van een as. Als u leeftijd op deze manier in uw weergave wilt gebruiken, kunt u het veld naar een dimensie converteren.

Als u een meetwaarde wilt omzetten in een dimensie in het deelvenster Data, voert u een van de volgende handelingen uit.

- Klik en sleep het veld vanuit een meetwaardegebied in het deelvenster Data en zet het neer in een dimensiegebied (boven de lijn).
    
    ![Sleep een meetwaardeveld naar het dimensiegebied om er een dimensie van te maken.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/data_model_datapane_intro.gif)
- Klik met de rechtermuisknop (Control + klik op een Mac) op een meetwaarde in het deelvenster Data en selecteer Converteren naar dimensie.

Als u een veld in een container plaatst dat u van een meetwaarde in een dimensie hebt geconverteerd, worden er nu kopteksten geproduceerd in plaats van een as.

![Een veld dat is omgezet van een meetwaarde naar een dimensie, wordt nu weergegeven als een koptekst in plaats van een as.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/schema_convert7.png)

## Het dialoogvenster Veld neerzetten gebruiken

In sommige gevallen kunt u sneller met de rechtermuisknop klikken en een veld uit het deelvenster Data naar de weergave slepen (Option indrukken en slepen op een Mac). Hiermee opent u het dialoogvenster Veld neerzetten met verschillende vormen van het veld. De beschikbare opties zijn afhankelijk van het datatype van het veld dat wordt gesleept. Het primaire doel van dit dialoogvenster is het kiezen van de aggregatie, maar het bevat wellicht ook opties voor het wijzigen van een dimensie in een meetwaarde of voor het kiezen tussen doorlopend en discreet.

![](/tableau/current/nl-nl/public/desktop/nl-nl/Img/dropfield_string.png "Het dialoogvenster Veld neerzetten voor een tekenreeksdimensie")

Selecteer de optie die u wilt gebruiken en klik op OK om de sleepbewerking te voltooien.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a40d5734d2ecb259360fa0a0c060fa0785b440ed09a6c885fbb1d52ec8949f5d
title: Kaarten waarop visuele dataclusters naar voren worden gebracht maken in Tableau
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/maps_howto_pointdistribution.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/maps_howto_pointdistribution.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0eee7359ec0f7e06df9bb65656b86195b992c61f8349b560d16765bad34bbd15
description: Create point distribution maps that highlight visual clusters of data points.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Kaarten waarop visuele dataclusters naar voren worden gebracht maken in Tableau

U kunt in Tableau Desktop kaarten maken waarmee u visuele clusters kunt herkennen, vergelijkbaar met het onderstaande voorbeeld. Dergelijke kaarten worden puntenverdelingskaarten genoemd.

Puntenverdelingskaarten zijn ideaal om te laten zien hoe de locaties van uw datapunten gedistribueerd zijn.

In dit onderwerp wordt aan de hand van een voorbeeld uitgelegd hoe u een puntenverdelingskaart maakt. Volg het voorbeeld in dit onderwerp om te leren hoe u uw databron instelt en de weergave voor een puntenverdelingskaart maakt.

![Een kaart met datapunten geclusterd in het oosten van de Verenigde Staten.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/pointdistribution_maps1.png)

## Uw databron

Om een puntenverdelingskaart te maken, moet uw databron de volgende soorten informatie bevatten:

- Breedtegraad- en lengtegraadcoördinaten voor al uw locaties

De volgende tabel is bijvoorbeeld een fragment van de databron Hagel, die is opgenomen in de [Voorbeeldwerkmap Puntenverdelingskaarten maken in Tableau](https://public.tableau.com/nl-nl/profile/tableau.docs.team#!/vizhome/CreatePointDistributionMapsinTableauExampleWorkbook/Hailstormmap) op Tableau Public. Deze bevat kolommen met de breedtegraad- en lengtegraadcoördinaten van hagelbuien in de Verenigde Staten van 1955 tot en met 2013.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Breedtegraad</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Lengtegraad</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">32,2000</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-101,5000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">38,5800</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-92,5800</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">41,2000</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-89,6800</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">39,2800</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-87,4000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">41,7800</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-87,7800</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">39,5000</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">-90,0800</td></tr></tbody></table>

## Bouwstenen voor een basiskaart

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>Container Kolommen</b>:</td><td><i>Lengtegraad</i> (continue dimensie, geografische rol voor lengtegraad toegewezen)</td></tr><tr><td><b>Container Rijen</b>:</td><td><i>Breedtegraad</i> (continue dimensie, geografische rol voor breedtegraad toegewezen)</td></tr><tr><td><b>Markeringstype</b>:</td><td><i>Automatisch</i></td></tr></tbody></table>

## De kaartweergave maken

Om dit voorbeeld te volgen, downloadt u de [Voorbeeldwerkmap Puntenverdelingskaarten maken in Tableau](https://public.tableau.com/nl-nl/profile/tableau.docs.team#!/vizhome/CreatePointDistributionMapsinTableauExampleWorkbook/Hailstormmap) vanuit Tableau Public en opent u deze in Tableau Desktop.

1. Open een nieuw werkblad.
2. Zorg ervoor dat de geografische rol **Breedtegraad** is toegewezen aan uw breedtegraadveld en dat de geografische rol **Lengtegraad** is toegewezen aan uw lengtegraadveld.
    
    Zie [Een geografische rol toewijzen aan een veld](https://help.tableau.com/current/public/desktop/nl-nl/maps_geographicroles.htm#AssignRole) voor meer informatie.
3. Dubbelklik in het deelvenster Data op **Breedtegraad** en **Lengtegraad** om deze toe te voegen aan de weergave.
    
    De velden Breedtegraad en Lengtegraad worden toegevoegd aan de containers Kolommen en Rijen en er wordt een kaartweergave met één datapunt gemaakt.
    
    ![Een kaart van de Verenigde Staten met een blauwe stip die Missouri markeert.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/pointdistribution_maps2.png)
4. Klik in de container Kolommen met de rechtermuisknop op **Lengtegraad** en selecteer Dimensie.
    
    ![Een vervolgkeuzemenu met opties om de gemiddelde lengtegraad te filteren, op te maken en de dimensie ervan te wijzigen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/pointdistribution_maps3.png)
5. Klik in de container Rijen met de rechtermuisknop op **Breedtegraad** en selecteer Dimensie.
    
    De kaartweergave wordt bijgewerkt met elke locatie in uw databron.
    
    **Opmerking**: Mogelijk moet u enkele datapunten uit de weergave filteren.
6. Klik op de kaart Markeringen op Formaat en verplaats de schuifregelaar vervolgens naar links.
    
    ![Schuifregelaar voor de grootte van de kaart Markeringen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/pointdistribution_maps4.png)

Uw puntenverdelingskaart is nu compleet. Voor elke locatie in uw databron wordt nu een datapunt op de kaart geplot (behalve de datapunten die u uit de weergave hebt gefilterd). Zoals u nu kunt zien, vinden de meeste hagelbuien plaats in het oostelijke deel van de Verenigde Staten.

![Een kaart van de Verenigde Staten met blauwe markeringen die de datapunten aangeven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/pointdistribution_maps5.png)

## Zie ook:

[Concepten voor het maken van kaarten in Tableau](https://help.tableau.com/current/public/desktop/nl-nl/maps_build.htm)

[Kaarten met kwantitatieve waarden maken in Tableau](https://help.tableau.com/current/public/desktop/nl-nl/maps_howto_symbol.htm)
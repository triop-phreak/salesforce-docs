---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1ca0d14441656bc31faf4aae3a60920d8b794347de4eed3b2f711925df808145
title: Kaarten met een pad in de loop van de tijd maken in Tableau
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/maps_howto_flow.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/maps_howto_flow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bc37ae95455400b2e13540c3c466b4b2e5ec63e841839396aede35b1a010c57f
description: Create flow (path) maps that show movement over time, such as a storm path.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Kaarten met een pad in de loop van de tijd maken in Tableau

U kunt in Tableau Desktop kaarten maken die een pad in de loop van de tijd tonen, vergelijkbaar met het onderstaande voorbeeld. Dergelijke kaarten worden flowkaarten of padkaarten genoemd.

Flowkaarten zijn ideaal als u wilt laten zien waar iets in de loop van de tijd naartoe is gegaan, bijvoorbeeld het pad van een storm.

In dit onderwerp wordt aan de hand van een voorbeeld uitgelegd hoe u een flowkaart maakt. Volg het onderstaande voorbeeld om te leren hoe u uw databron instelt en de weergave voor een flowkaart maakt.

![flowkaart Tableau](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/flow_maps1.png)

## Uw databron

**Opmerking**: Vanaf Tableau versie 10.4 kunt u verbinding maken met ruimtelijke bestanden die lineaire geometrieën bevatten. Als u ruimtelijke data met lineaire geometrieën hebt, hoeft u de onderstaande stappen mogelijk niet uit te voeren. Zie [Tableau-kaarten maken op basis van bestanden met ruimtelijke data](https://help.tableau.com/current/pro/desktop/nl-nl/maps_shapefiles.htm) voor meer informatie over het maken van een kaart met behulp van ruimtelijke data met lineaire geometrieën

Om een flowkaart te maken, moet uw databron de volgende soorten informatie bevatten:

- Breedtegraad- en lengtegraadcoördinaten voor elk datapunt in een pad
- Een kolom om de volgorde te definiëren waarin de punten met elkaar verbonden moeten worden (dit kan datuminformatie zijn of handmatig ingevoerde getallen, zoals 1, 2, 3, 4, 5)
- Een unieke ID voor elk pad
- Genoeg datapunten om elk pad in een lijn te vormen

De volgende tabel is bijvoorbeeld een fragment van de databron Storm, die is opgenomen in de [Voorbeeldwerkmap Flowkaarten maken in Tableau](https://public.tableau.com/nl-nl/profile/tableau.docs.team#!/vizhome/CreateFlowMapsinTableauExampleWorkbook/StormMapSheet) op Tableau Public. Deze bevat data over de paden van stormen en heeft kolommen voor **Breedtegraad** en **Lengtegraad**, **Datum** en **Stormnaam**. In dit voorbeeld wordt de kolom Datum gebruikt als volgorde om de datapunten te verbinden en wordt de kolom Stormnaam gebruikt als unieke ID voor elk pad.

Hoewel er in dit voorbeeld slechts enkele datapunten voor de storm PAKHAR worden getoond, bevat de daadwerkelijke databron voldoende items om een gedetailleerd pad te bieden voor elke storm die in 2012 is geregistreerd.

Houd er rekening mee dat de tabel ook twee optionele kolommen bevat: Bekken en Windsnelheid. Met deze velden kunt u snel filteren en visuele details aan de weergave toevoegen. In de sectie [De kaartweergave maken](#Build) ziet u hoe u dit moet doen.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Stormnaam</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Datum</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Breedtegraad</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Lengtegraad</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Bekken</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Windsnelheid (kt)</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">26-3-2012, 00:00:00 uur</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9,5000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">115,700</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Stille Oceaan</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">26-3-2012, 06:00:00 uur</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9,5000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">115,400</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Stille Oceaan</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">26-3-2012, 12:00:00 uur</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9,5000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">115,100</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Stille Oceaan</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">26-3-2012, 18:00:00 uur</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9,4000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">114,800</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Stille Oceaan</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">27-3-2012, 00:00:00 uur</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9,4000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">114,500</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Stille Oceaan</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">27-3-2012, 06:00:00 uur</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">9,4000</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">114,300</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Stille Oceaan</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">35</td></tr></tbody></table>

## Fundamentele bouwstenen voor kaart:

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>Container Kolommen</b>:</td><td><i>Lengtegraad</i> (continue meetwaarde, geografische rol voor lengtegraad toegewezen)</td></tr><tr><td><b>Container Rijen</b>:</td><td><i>Breedtegraad</i> (continue meetwaarde, geografische rol voor breedtegraad toegewezen)</td></tr><tr><td><b>Detail</b>:</td><td><i>Dimensie</i> (unieke ID voor elk pad)</td></tr><tr><td><b>Pad</b>:</td><td><i>Datumveld</i> of <i>volgordeveld</i> om de volgorde te definiëren voor het verbinden van de datapunten</td></tr><tr><td><b>Markeringstype</b>:</td><td><i>Lijn</i></td></tr></tbody></table>

## De kaartweergave maken

Om dit voorbeeld te volgen, downloadt u de [Voorbeeldwerkmap Flowkaarten maken in Tableau](https://public.tableau.com/nl-nl/profile/tableau.docs.team#!/vizhome/CreateFlowMapsinTableauExampleWorkbook/StormMapSheet) vanuit Tableau Public en opent u deze in Tableau Desktop.

1. Open een nieuw werkblad.
2. Dubbelklik in het deelvenster **Data**, onder Meetwaarden, op **Breedtegraad** en **Lengtegraad**.
    
    De velden Breedtegraad en Lengtegraad worden toegevoegd aan de containers Kolommen en Rijen en er wordt een kaartweergave met één datapunt gemaakt.
3. Sleep vanuit Dimensies **Stormnaam** naar Detail op de kaart Markeringen.
    
    De kaartweergave wordt bijgewerkt met een datapunt voor elke storm in de databron. In de volgende stappen beperkt u de stormen tot alleen die welke in 2012 in de Stille Oceaan voorkwamen.
4. Sleep vanuit Dimensies **Datum** naar de container Filters.
5. Selecteer in het dialoogvenster Veld filteren \[Datum\] dat verschijnt de optie Jaar en klik vervolgens op Volgende.
6. Klik in het dialoogvenster Filter \[Jaar van datum\] dat verschijnt op 2012 en klik vervolgens op OK.
    
    De kaartweergave wordt bijgewerkt en toont nu alleen de stormen die in 2012 plaatsvonden.
7. Sleep vanuit Dimensies Bekken naar de container Filters.
8. Selecteer in het dialoogvenster Veld filteren \[Basis\] dat verschijnt de optie **Stille Oceaan** en klik vervolgens op OK.
    
    De kaartweergave wordt bijgewerkt en toont nu alleen stormen die in het westelijke deel van de Stille Oceaan hebben plaatsgevonden.
    
    ![Een kaart met blauwe cirkels verspreid over de westelijke Stille Oceaan die de locaties van stormen aangeven.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/flow_maps2.png)
9. Klik op de kaart Markeringen op de vervolgkeuzelijst Markeringstype en selecteer Lijn.
    
    ![Het vervolgkeuzemenu in de kaart Markeringen is uitgebreid en toont verschillende grafiektypen, met een geselecteerd lijndiagram.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/flow_maps3.png)
    
    Er verschijnt een knop Pad op de kaart Markeringen en de kaartweergave wordt bijgewerkt met een lijn die elk datapunt verbindt.
    
    ![Een kaart van de stormpaden in Oost-Azië in 2012.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/flow_maps4.png)
10. Sleep vanuit Dimensies **Datum** naar Pad op de kaart Markeringen.
    
    De lijn verdwijnt. Dit komt doordat het veld Datum is ingesteld op discrete jaren. Omdat het datumveld in de databron Storm informatie over dag, maand, jaar en tijd bevat, is dit niet het juiste detailniveau voor dit veld.
11. Klik op de kaart Markeringen met de rechtermuisknop op het veld **YEAR(Datum)** en selecteer Exacte datum.
    
    De kaartweergave wordt nu bijgewerkt met een datapunt voor elke geregistreerde datum en tijd. U kunt nu de individuele paden van elke storm zien.
    
    ![Een kaart van de stormpaden in Oost-Azië in 2012.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/flow_maps5.png)
12. Sleep vanuit Meetwaarden **Windsnelheid** naar Formaat op de kaart Markeringen.
    
    De kaartweergave wordt bijgewerkt en toont de verschillende windsnelheden langs elk stormpad.
13. Klik op de kaart Markeringen met de rechtermuisknop op het veld **SUM(Windsnelheid)** en selecteer Meetwaarde \> Gemiddeld.
14. Sleep vanuit Dimensies **Stormnaam** naar Kleur op de kaart Markeringen.
    
    Aan elk stormpad is een kleur toegewezen en de flowkaart is nu compleet.

U kunt nu de paden zien van elke geregistreerde storm die in 2012 in het bekken van de Stille Oceaan heeft plaatsgevonden. U kunt ook zien op welk punt van hun pad de windsnelheden het sterkst waait.

![Een kaart van de stormpaden in Oost-Azië in 2012.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/flow_maps6.png)

## Zie ook:

[Concepten voor het maken van kaarten in Tableau](https://help.tableau.com/current/pro/desktop/nl-nl/maps_build.htm)

[Kaarten met paden tussen oorsprong en bestemming maken in Tableau](https://help.tableau.com/current/pro/desktop/nl-nl/maps_howto_origin_destination.htm)

Bericht van de Tableau-community: [Oorsprong-bestemmingskaarten (of flowkaarten)](https://community.tableau.com/nl-nl/people/sarah.battersby.0/blog/2018/01/12/origin-destination-maps-or-flow-maps)
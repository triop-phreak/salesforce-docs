---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b13f581dde06b6510c626483bc56bb0e52751aef9be999105e358712819fb2d9
title: Kaarten met kwantitatieve waarden maken in Tableau
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/maps_howto_symbol.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/maps_howto_symbol.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fcf37a771be1cc59241edb0c7d63675af71bb9e619905c6c2688d11d46c509af
description: Create proportional symbol maps that show quantitative values for locations.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Kaarten met kwantitatieve waarden maken in Tableau

U kunt in Tableau Desktop kaarten maken die kwantitatieve waarden weergeven. Dergelijke kaarten worden proportionele symboolkaarten genoemd.

Proportionele symboolkaarten zijn ideaal voor het weergeven van kwantitatieve waarden voor individuele locaties. Ze kunnen één of twee kwantitatieve waarden per locatie weergeven: één waarde gecodeerd met grootte en, indien nodig, een andere gecodeerd met kleur. U kunt bijvoorbeeld aardbevingen die tussen 1981 en 2014 over de hele wereld zijn geregistreerd, in kaart brengen en de omvang ervan bepalen. U kunt de datapunten ook op grootte kleuren voor extra visuele details.

![Een kaart waarop het epicentrum van aardbevingen en plaatgrenzen worden weergegeven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_symbol6.png)

In dit onderwerp wordt aan de hand van een voorbeeld uitgelegd hoe u een proportionele symboolkaart maakt. Volg het voorbeeld om te leren hoe u uw databron instelt en de weergave voor een proportionele symboolkaart bouwt.

## Uw databron

Om een proportionele symboolkaart te maken, moet uw databron de volgende typen informatie bevatten:

- Kwantitatieve waarden
- Breedte- en lengtegraadcoördinaten of locatienamen (indien herkend door Tableau)

Het is ook aan te raden dat uw data een grote variatie aan waarden bevatten. Anders worden uw symbolen in de weergave ongeveer even groot weergegeven.

De volgende tabel is een fragment van de databron Earthquake. Deze is opgenomen in de [voorbeeldwerkmap Proportionele symboolkaarten maken in Tableau](https://public.tableau.nl/profile/tableau.docs.team#!/vizhome/CreateProportionalSymbolMapsinTableauExampleWorkbook/Map) in Tableau Public. Deze map bevat kolommen voor de sterkte van de aardbeving en de sterkte tot de tiende macht, en kolommen voor de breedte- en lengtegraadwaarden. De map bevat ook een kolom voor de datum en aardbevings-ID voor extra duidelijkheid en organisatie.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Aardbeving Datum Tijd</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>ID</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Sterkte</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Sterkte^10</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Breedtegraad</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Lengtegraad</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1-1-1973</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">centennial19730101114235</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">6.00000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">17488747.04</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">-35.570</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-15.427</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2-1-1973</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">pde19730102005320300_66</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5.50000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">25329516.21</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">-9.854</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">117.427</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3-1-1973</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">pde19730103022942800_33</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4.80000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">6492506.21</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1.548</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">126.305</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4-1-1973</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">pde19730104003142000_33</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4.50000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3405062.89</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">41.305</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-29.272</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5-1-1973</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">pde19730105003948200_36</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4.70000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5259913.22</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">0.683</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-80.018</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">6-1-1973</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">pde19730106061852300_83</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">4.90000</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">7979226.63</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">-22.354</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">-69.310</td></tr></tbody></table>

## Fundamentele bouwstenen voor kaart:

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>Container Kolommen</b>:</td><td><i>Lengtegraad</i> (continue meetwaarde, geografische rol voor lengtegraad toegewezen)</td></tr><tr><td><b>Container Rijen</b>:</td><td><i>Breedtegraad</i> (continue meetwaarde, geografische rol voor breedtegraad toegewezen)</td></tr><tr><td><b>Detail</b>:</td><td>Eén of meer dimensievelden</td></tr><tr><td><b>Formaat</b>:</td><td>Een meetwaardeveld (geaggregeerd)</td></tr><tr><td><b>Markeringstype</b>:</td><td><i>Automatisch</i></td></tr></tbody></table>

## De kaartweergave maken

Om dit voorbeeld te volgen, downloadt u de [voorbeeldwerkmap Proportionele symboolkaarten maken in Tableau-](https://public.tableau.nl/profile/tableau.docs.team#!/vizhome/CreateProportionalSymbolMapsinTableauExampleWorkbook/Map) vanuit Tableau Public en opent u deze in Tableau Desktop.

1. Open een nieuw werkblad.
2. Dubbelklik in het deelvenster Data op **Lengtegraad** en **Breedtegraad**.
    
    De breedtegraad wordt toegevoegd aan de container Rijen en de lengtegraad wordt toegevoegd aan de container Kolommen. Er wordt een kaartweergave met één datapunt gemaakt.
3. Sleep **ID** vanuit het deelvenster Data naar Detail op de kaart Markeringen. Als het dialoogvenster Waarschuwing wordt getoond, klikt u op Alle leden toevoegen.
    
    Er wordt een lager detailniveau aan de weergave toegevoegd.
    
    ![Een wereldkaart waarop de locaties van aardbevingen worden weergegeven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_symbol1.png)
4. Sleep **Sterkte^10** vanuit het deelvenster Data naar Formaat op de kaart Markeringen.
    
    Het veld Sterkte^10 wordt gebruikt om de grootte te coderen in plaats van het veld Sterkte. Dit komt doordat Sterkte^10 een breder bereik aan waarden bevat, waardoor de verschillen tussen waarden visueel zichtbaar zijn.
    
    ![Een puntenkaart van de Verenigde Staten.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_symbol4.png)
    
    U hebt nu een proportionele symboolkaart. De grotere datapunten vertegenwoordigen aardbevingen met een hogere sterkte, en de kleinere datapunten vertegenwoordigen aardbevingen met een lagere sterkte.
    
    In de meeste gevallen hoeft u niet verder te gaan om kwantitatieve waarden voor afzonderlijke locaties weer te geven. In dit geval zijn er echter zoveel datapunten in de weergave nodig dat er meer visuele details nodig zijn om onderscheid te kunnen maken tussen de aardbevingssterktes en om eventuele trends te kunnen ontdekken.
5. Sleep **Sterkte** vanuit het deelvenster Data naar Kleur op de kaart Markeringen.
6. Klik op de kaart Markeringen op Kleur \> Kleuren bewerken.
7. In het dialoogvenster Kleuren bewerken doet u het volgende:

- Klik op de vervolgkeuzelijst met kleuren en selecteer het palet Oranje-blauw uiteenlopend uit de lijst.
- Selecteer Kleurgradatie en voer dan 8 in.
    
    Hierdoor ontstaan acht kleuren: vier tinten oranje en vier tinten blauw.
- Selecteer Omgekeerd.
    
    Hierdoor wordt het kleurenpalet omgedraaid, zodat oranje een hogere sterkte vertegenwoordigt dan blauw.
- Klik op Geavanceerd en selecteer Centreren en voer dan **7** in.
    
    Hierdoor verandert het kleurenpalet en wordt ervoor gezorgd dat aardbevingen met een kracht van meer dan 7,0 op de schaal van Richter oranje van kleur zijn, en aardbevingen met een kracht van minder dan 7,0 op de schaal van Richter blauw.
- Klik op OK.

9. Klik op de kaart Markeringen nogmaals op Kleur en voer vervolgens het volgende uit.

- Voer voor **Opaciteit** **70%** in.
- Klik onder Effecten op het vervolgkeuzemenu **Rand** en selecteer een donkerblauwe randkleur.

De kaart worden bijgewerkt met nieuwe kleuren. De donkeroranje datapunten geven aardbevingen met een hogere sterktes weer, terwijl de donkerblauwe datapunten aardbevingen met een lagere sterkte weergeven. De dekking van de markeringen is 70%, zodat u kunt zien waar de datapunten elkaar overlappen.

![Een wereldkaart met markeringen met grootte en kleur die de omvang van aardbevingen aangeven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_symbol2.png)

13. Klik op de kaart Markeringen met de rechtermuisknop op het veld **ID** en selecteer Sorteren.
14. In het dialoogvenster Sorteren doet u het volgende:

- Selecteer voor Sorteren op Veld, en klik vervolgens op de vervolgkeuzelijst en selecteer **Sterkte**.
- Selecteer voor Sorteervolgorde Aflopend.
- Klik op OK.

Hiermee worden de datapunten in de weergave zodanig gesorteerd dat grotere waarden bovenaan worden weergegeven.

Uw proportionele symboolkaart is nu compleet.

![Een wereldkaart met markeringen met grootte en kleur die de omvang van aardbevingen aangeven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_symbol3.png)

## Puntlocatie en betekenis van kenmerken

Symbolen op een kaart kunnen soms verkeerd worden geïnterpreteerd alsof ze het werkelijke oppervlak weergeven. Als u bijvoorbeeld een kaartweergave hebt waarop de inslagkraters in Noord-Amerika zijn afgebeeld en de grootte van elk symbool wordt bepaald aan de hand van de diameter (in kilometers) van het inslaggebied, ziet de kaart er mogelijk als volgt uit:

![Een puntenkaart van de Verenigde Staten, met markeringen die op grootte zijn gecodeerd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_symbol5.png)

In dit specifieke geval kan het heel gemakkelijk zijn om de grootte van deze datapunten te interpreteren als een weergave van het werkelijke grondoppervlak van de kraters. Uw publiek zou kunnen aannemen dat het grootste deel van het zuidwesten van Montana, een staat in de VS, door een krater is verwoest. Maar dat is niet waar. In werkelijkheid was de krater in Montana gewoon een van de grotere kraters in de databron en is de omvang daarvan aangepast.

Om misverstanden te voorkomen, kan het handig zijn om aantekeningen of uitleg toe te voegen over wat de grootte daadwerkelijk voorstelt. Ook al lijkt het voor de hand liggend.

## Zie ook:

[Concepten voor het maken van kaarten in Tableau](https://help.tableau.com/current/public/desktop/nl-nl/maps_build.htm)

[Geografische rollen toewijzen](https://help.tableau.com/current/public/desktop/nl-nl/maps_geographicroles.htm)
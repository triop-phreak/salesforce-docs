---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b671c7eb55f91b6d754d4f587dbb536bec2ba447e303e125026a118684ffa7c3
title: Best practices voor het vertellen van geweldige verhalen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/story_best_practices.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/story_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6b0fcbf70cc59fffa9cb0702ce3fe56890016328a2be364cbc46960652fd390c
description: Best practices for telling great data stories in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Best practices voor het vertellen van geweldige verhalen

Een goed dataverhaal brengt data en feiten tot leven. Gebruik dit artikel voor tips over best practices voor het gebruik van de functie Story Point (Verhaalpunt) van Tableau.

## Wat is het doel van uw verhaal?

Voordat u begint met het maken van uw verhaal, moet u even nadenken over het doel van uw verhaal en wat u wilt dat de kijkerservaring zal zijn. Is het een oproep tot actie, een eenvoudig verhaal of presenteert u een casus?

Als u een casus presenteert, moet u beslissen of u datapunten wilt presenteren die aan het eind tot een conclusie leiden, of dat u wilt beginnen met een conclusie en vervolgens de ondersteunende datapunten wilt tonen. De laatste aanpak werkt goed bij een drukke doelgroep.

Ten slotte kunt u door uw verhaal eerst op papier of op een whiteboard te schetsen om problemen met uw verhaalreeks snel te identificeren.

## De zeven soorten dataverhalen

Wanneer u de verhaalfunctie gebruikt, bouwt u een reeks punten op. Elk punt kan een weergave, een dashboard of zelfs alleen tekst bevatten. In sommige verhalen wordt gedurende het hele verhaal hetzelfde standpunt ingenomen, met tekstuele aantekeningen en verschillende filters die op verschillende punten worden toegepast om de verhaallijn te ondersteunen.

In de onderstaande tabel worden zeven verschillende benaderingen voor dataverhalen beschreven die u kunt gebruiken. Voor elke benadering wordt een voorbeeld gegeven. Elk type dataverhaal wordt ook geïllustreerd in de [Werkmap met voorbeelden van dataverhalen](http://public.tableau.com/nl-nl/profile/ben.jones#!/vizhome/WorldPopulationDay/1_ChangeOverTime?:embed=y&:display_count=yes) in Tableau Public. Een enkel verhaal kan ook meer dan één benadering gebruiken. Zie [Voorbeeld: een verhaal dat een trend onderzoekt](https://help.tableau.com/current/pro/desktop/nl-nl/story_example.htm).

<table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><b>Type dataverhaal</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Beschrijving</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/nl-nl/Img/story_best_practices_changeovertime.png" alt="Een type dataverhaal dat in de loop van de tijd verandert."></p><p style="text-align: center;">Wijzigen in de loop van de tijd</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>Wat het doet</b>: gebruikt een chronologie om een trend te illustreren.</p><p><b>Discussies die worden gestart</b>: waarom is dit gebeurd, of waarom gebeurt dit steeds weer? Wat kunnen we doen om dit te voorkomen of te bewerkstelligen?</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/nl-nl/Img/story_best_practices_drilldown.png" alt="Een type dataverhaal met meer details."></p><p style="text-align: center;">Meer details weergeven</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>Wat het doet</b>: hiermee wordt de context gecreëerd, zodat uw doelgroep beter begrijpt wat er in een bepaalde categorie gebeurt.</p><p><b>Discussies starten</b>: waarom is deze persoon, plaats of zaak anders? Hoe verhoudt de prestatie van deze persoon, plaats of zaak zich tot die van anderen?</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/nl-nl/Img/story_best_practices_zoomout.png" alt="Een type dataverhaal waarbij u kunt uitzoomen."></p><p style="text-align: center;">Uitzoomen</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>Wat het doet</b>: beschrijft hoe iets waar uw doelgroep om geeft, zich verhoudt tot het grotere geheel.</p><p><b>Discussie die wordt gestart</b>: hoe verhoudt iets waar u om geeft zich tot het grotere geheel? Welk effect heeft één gebied op het grotere geheel?</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/nl-nl/Img/story_best_practices_contrast.png" alt="Een type dataverhaal dat het contrast tussen twee onderwerpen laat zien."></p><p style="text-align: center;">Contrast</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>Wat het doet</b>: geeft aan hoe twee of meer onderwerpen verschillen.</p><p><b>Discussies die worden gestart</b>: waarom zijn deze zaken anders? Hoe kunnen we ervoor zorgen dat A hetzelfde presteert als B? Op welk gebied moeten we ons concentreren en op welk gebied presteren we goed?</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/nl-nl/Img/story_best_practices_intersections.png" alt="Een type dataverhaal met kruispunten."></p><p style="text-align: center;">Kruispunten</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>Wat het doet</b>: markeert belangrijke verschuivingen wanneer de ene categorie de andere inhaalt.</p><p><b>Discussies die worden gestart</b>: wat veroorzaakt deze verschuivingen? Zijn deze veranderingen goed of slecht? Hoe beïnvloeden deze verschuivingen andere aspecten van ons plan?</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/nl-nl/Img/story_best_practices_factors.png" alt="Een type dataverhaal met factoren."></p><p style="text-align: center;">Factoren</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>Wat het doet</b>: legt een onderwerp uit door het in typen of categorieën te verdelen.</p><p><b>Discussies die worden gestart</b>: is er een bepaalde categorie waarop we ons meer moeten richten? In hoeverre beïnvloeden deze punten de statistieken die voor ons van belang zijn?</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/nl-nl/Img/story_best_practices_outliers.png" alt="Een type dataverhaal met uitschieters."></p><p style="text-align: center;">Uitschieters</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p><b>Wat het doet</b>: geeft afwijkingen aan of situaties waarin dingen uitzonderlijk anders zijn.</p><p><b>Discussies die worden gestart</b>: waarom is deze zaak anders?</p></td></tr></tbody></table>

## Houd het simpel

Een veelgemaakte fout is dat men te veel weergaven en dashboards in één verhaal probeert te proppen. Het resultaat is dat uw kijkers te veel punten moeten verwerken.

Het is ook belangrijk dat elk verhaalpunt duidelijk is. Neem even een stapje terug en bekijk uw verhaal vanuit het perspectief van iemand die het nog nooit heeft gezien. Elk element moet een doel dienen. Als bijschriften, titels, legenda's of rasterlijnen niet nodig zijn, verwijder ze dan!

<table class="table--plain"><tbody><tr><th style="text-align: center;">Voor</th><th style="text-align: center;">Na</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/nl-nl/Img/story_best_practices_declutter_before.png" alt="Een rommelig dataverhaal."></td><td><img src="https://help.tableau.com/current/pro/desktop/nl-nl/Img/story_best_practices_declutter_after.png" alt="Een overzichtelijk dataverhaal."></td></tr></tbody></table>

## Gebruik 'Passend maken voor' in uw dashboards

Dashboards zijn een veelvoorkomend ingrediënt in Tableau-verhalen. Voor dashboards die u in uw verhaal wilt opnemen, kunt u de optie Passend maken voor onder Formaat in het deelvenster Dashboard. Hierdoor wordt de grootte van uw dashboard aangepast, zodat deze geschikt is voor het verhaal dat u maakt.

![Een vervolgkeuzemenu met vaste weergaveformaten voor uw dashboard.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/story_fit_to_story.png)

## Plan snelle laadtijden

Het mooiste verhaal ter wereld zal niet veel impact hebben als het te lang duurt om te laden nadat het is gepubliceerd. Mensen vinden lange wachttijden frustrerend.

Filteren is een veelvoorkomende oorzaak van langzame laadtijden. Hoewel filters effectief zijn bij het beperken van de hoeveelheid te analyseren data, hebben ze ook invloed op de queryprestaties. Filters voor Uitsluiten zijn bijvoorbeeld doorgaans langzamer dan filters voor Alleen deze behouden. Dit komt omdat filters voor Uitsluiten alle data voor een dimensie laden in plaats van alleen de data die u wilt behouden. [De volgorde van bewerkingen in Tableau](https://help.tableau.com/current/pro/desktop/nl-nl/order_of_operations.htm) kennen kan uw laadtijden ook verkorten.

Een aantal van de belangrijkste prestatiebeslissingen die u als auteur neemt, vinden plaats nog voordat u uw eerste weergave of verhaal maakt: in de fase van de datavoorbereiding. Neem even de tijd om vertrouwd te raken met de data waarmee u werkt. Zie [Ken uw data op databaseniveau](https://help.tableau.com/current/pro/desktop/nl-nl/perf_data.htm) en [Uw data testen en extracten gebruiken](https://help.tableau.com/current/pro/desktop/nl-nl/perf_extracts.htm) in de online Help bij Tableau Desktop voor tips over waar u op moet letten en slimme manieren om met uw data te werken.
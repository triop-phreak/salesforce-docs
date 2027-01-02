---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b08ad1012987c08aeb5a6f4a4abd7aece6e9d72f5300e3dcf5e116e842be5746
title: Formaat en opmaak van uw dashboard bepalen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/dashboards_organize_floatingandtiled.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/dashboards_organize_floatingandtiled.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 421f16b56ff3ca254dc1365d4560be869efcf08981c23efd4e026291457316dc
description: Size and lay out a dashboard using fixed sizing and floating or tiled layout containers.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Formaat en opmaak van uw dashboard bepalen

Nadat u een dashboard hebt gemaakt, kunt u het formaat wijzigen en het reorganiseren zodat het beter werkt voor uw gebruikers.

Zie [Dashboardobjecten opmaken](https://help.tableau.com/current/pro/desktop/nl-nl/Formatting_Dashboard_Objects.htm) voor meer informatie over de opmaakopties voor uw dashboardobjecten.

## Het algemene dashboardformaat beheren

Een best practice is om te beginnen met het instellen van het formaat, zodat al het lay-outwerk op het juiste formaat begint.

### Dashboardformaatopties

<table><colgroup><col style="width: 20%;"><col style="width: 80%;"></colgroup><tbody><tr><td style="text-align: center;vertical-align: middle;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;"><img src="https://help.tableau.com/current/pro/desktop/nl-nl/Img/dashboard_sizing_fixedsize.jpg" alt="Dashboardinstelling om de containergrootte te bepalen."></td><td style="text-align: center;"><p style="text-align: left; vertical-align: middle"><strong>Vast formaat (standaard)</strong>: Het dashboard blijft hetzelfde formaat, ongeacht het formaat van het venster waarin het wordt weergegeven. Als het dashboard groter is dan het venster, wordt het scrolbaar. U kunt kiezen uit een vooraf ingesteld formaat of zelf een aangepast formaat opgeven.</p><p style="text-align: left;">Met dashboards met een vast formaat kunt u de exacte locatie en positie van de inhoud op het dashboard opgeven, wat handig kan zijn als er zwevende objecten zijn.</p><p style="text-align: left;">Gepubliceerde dashboards die een vast formaat gebruiken, kunnen sneller worden geladen omdat de kans groter is dat ze een in de cache opgeslagen versie op de server gebruiken. Zie <a href="https://help.tableau.com/current/pro/desktop/nl-nl/performance_tips.htm" class="xref">Werkmapprestaties optimaliseren</a> voor overige prestatietips.</p></td></tr><tr><td style="text-align: center;vertical-align: middle;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;"><img src="https://help.tableau.com/current/pro/desktop/nl-nl/Img/dashboard_sizing_range.jpg" alt="Formaatbereik voor dashboardcontainer."></td><td style="vertical-align: middle"><p><strong>Bereik</strong>: Het dashboard schaalt tussen het minimale en maximale formaat dat u opgeeft. Als het venster waarin het dashboard wordt weergegeven kleiner is dan het minimumformaat, worden scrolbalken weergegeven. Als het groter is dan het maximale formaat, wordt witruimte weergegeven.</p><p>Gebruik deze instelling wanneer u ontwerpt voor twee verschillende weergaveformaten met dezelfde inhoud en vergelijkbare vormen hebben, zoals kleine en middelgrote browservensters. Bereik werkt ook goed voor mobiele dashboards met verticale lay-outs. (De breedte mag veranderen voor verschillende breedtes van mobiele apparaten, maar de hoogte is vast voor verticaal scrollen.)</p></td></tr><tr><td style="text-align: center;vertical-align: middle;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;"><img src="https://help.tableau.com/current/pro/desktop/nl-nl/Img/dashboard_sizing_automatic_115x112.jpg" style="width: 115;height: 112;" alt="Dashboardinstelling om het formaat automatisch aan te passen aan de grootte van het venster."></td><td style="vertical-align: middle"><p><strong>Automatisch</strong>: Het formaat van het dashboard wordt automatisch aangepast om het venster te vullen dat wordt gebruikt voor weergave.</p><p>Gebruik deze instelling als u wilt dat Tableau eventuele wijzigingen in het formaat regelt. Voor de beste resultaten gebruikt u een "Naast elkaar"-dashboardlay-out (in plaats van zwevend).&nbsp;Automatische dimensionering kan leiden tot onvoorspelbare resultaten op verschillende schermen. Wees dus voorzichtig met deze instelling als u niet weet waar het dashboard zal worden gebruikt.</p><p>Dashboards met variabele formaten moeten voor elk browserverzoek opnieuw worden gerenderd, wat invloed kan hebben op de prestaties.</p></td></tr></tbody></table>

**Tip:** zie [Dashboardlay-outs maken voor verschillende apparaattypen](https://help.tableau.com/current/pro/desktop/nl-nl/dashboards_dsd_create.htm) als u Tableau Desktop gebruikt, om unieke lay-outs te maken die zijn geoptimaliseerd voor desktopcomputers, tablets en telefoons. Naast aanpassing aan verschillende schermformaten, kan elke apparaatlay-out verschillende items bevatten.

### Het algemene dashboardformaat instellen

- Selecteer onder Formaat in het deelvenster Dashboard de dimensies van het dashboard (zoals Desktopbrowser) of de dimensionering ervan (zoals Vast formaat).
    
    ![Opties om de breedte en hoogte van uw desktopbrowser aan te passen.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/dashboard_resize1.png)

## Items groeperen met indelingscontainers

Met indelingscontainers kunt u gerelateerde dashboarditems groeperen, zodat u ze snel kunt positioneren. Wanneer u het formaat en de plaatsing van items in een container wijzigt, worden andere containeritems automatisch aangepast. Indelingscontainers kunnen ook worden gebruikt voor opmaak.

### Indelingscontainertypen

Een horizontale indelingscontainer wijzigt de breedte van de weergaven en objecten die erin staan, en een verticale indelingscontainer past de hoogte aan.

<table><colgroup><col style="width: 50%;"><col></colgroup><tbody><tr><td><p><b>Horizontale indelingscontainer</b></p><p>De twee weergaven zijn gerangschikt in een horizontale indelingscontainer. <br><img src="https://help.tableau.com/current/pro/desktop/nl-nl/Img/dashboard_layout_containers_horizontal.jpg" alt="Horizontale indelingscontainer voor dashboard."></p></td><td><p><b>Verticale indelingscontainer</b></p><p>De drie weergaven zijn gestapeld in een verticale indelingscontainer. <br><img src="https://help.tableau.com/current/pro/desktop/nl-nl/Img/dashboard_layout_containers_vertical.jpg" alt="Verticale indelingscontainer"></p></td></tr></tbody></table>

### Een indelingscontainer toevoegen

1. Onder Objecten in het deelvenster Dashboard selecteert u Horizontaal of Verticaal.
2. Sleep de container naar het dashboard.
    
    ![Het gedeelte Objecten van het Dashboard-deelvenster met de horizontale en verticale opties gehighlight.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/layout_container1.png)
3. Voeg weergaven en objecten toe aan de indelingscontainer.
    
    ![Objecten die naar een indelingscontainer worden gesleept in een visualisatie.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/layout_container2_494x662.png)

### De items van een indelingscontainer evenredig distribueren

1. Selecteer de indelingscontainer. Als u problemen ondervindt bij het maken van de selectie, selecteert u een afzonderlijk item in de container en kiest u Container selecteren vanuit het snelkoppelingenmenu.
2. Nadat u de indelingscontainer hebt geselecteerd, kiest u Evenredig distribueren vanuit het snelkoppelingenmenu:
    
    ![Een contextmenu voor de dashboardcontainer met de optie om de highlighting gelijkmatig te verdelen.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/dashboards_layout_container_evendistr.png)
    
    Items die zich al in de indelingscontainer bevinden, worden evenredig gedistribueerd. Dat geldt ook voor alle items die u nog toevoegt.

### Het formaat van bladen in indelingscontainers automatisch aanpassen

Als u meerdere bladen met gerelateerde data aan een indelingscontainer toevoegt, kunt u, telkens wanneer er markeringen in één blad worden geselecteerd, het formaat van gerelateerde bladen automatisch wijzigen.

Wanneer in dit voorbeeld een markering op de kaart wordt geselecteerd, wordt het staafdiagram bijgewerkt om de winst en omzet voor die markering weer te geven. Als er geen markeringen op de kaart zijn geselecteerd, wordt deze automatisch vergroot om de indelingscontainer te vullen.

<table><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td style="font-weight: bold;">Met selectie van markering</td><td style="font-weight: bold;">Zonder selectie</td></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/nl-nl/Img/layout_container_qs4.png" alt="Geselecteerd merk op een kaart en een staafdiagram dat de winst en omzet voor de geselecteerde markering weergeeft."></td><td><img src="https://help.tableau.com/current/pro/desktop/nl-nl/Img/layout_container_qs5.png" alt="Een kaart zonder geselecteerde markeringen vult automatisch de indelingscontainer."></td></tr></tbody></table>

1. Voeg meerdere bladen met gerelateerde data toe aan een indelingscontainer.
2. Kies Gebruiken als filter uit het vervolgkeuzemenu van het blad dat u wilt uitvouwen.
    
    ![Contextmenu voor een werkblad met de optie 'Gebruiken als filter' geselecteerd.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/layout_container_qs3.png)
3. Kies Dashboard > Acties en dubbelklik op het gegenereerde filter dat u hebt gemaakt.
4. In de Doelbladen in het dialoogvenster Filteractie bewerken selecteert u de andere bladen in de indelingscontainer.
5. Als u wilt bepalen hoe het formaat van doelbladen wordt gewijzigd als er geen markeringen zijn geselecteerd op het bronblad, selecteert u een van de volgende opties:
    
    - Alle waarden tonen zet doelbladen terug in hun oorspronkelijke formaat en toont alle data;
    - Alle waarden uitsluiten vouwt doelbladen in onder de bijbehorende titels en verbergt alle data.

### Een indelingscontainer verwijderen om de items die deze bevat apart te bewerken

1. Selecteer de container op het dashboard of in het Itemhiërarchie\-gebied van het lay-outvenster.
2. Selecteer Container verwijderen in het vervolgkeuzemenu bovenaan de container.

## Dashboarditems naast elkaar plaatsen of laten zweven

### Naast elkaar- vs. zwevende indelingen

Elk object, elke indelingscontainer en elke weergave die u op een dashboard plaatst, is naast elkaar geplaatst (standaard) of zwevend.

<table><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td><b>Indeling Naast elkaar</b></td><td><b>Zwevende indeling</b></td></tr><tr><td>Naast elkaar geplaatste items overlappen elkaar niet; ze worden onderdeel van een enkellaags raster waarvan het formaat wordt aangepast op basis van het algemene dashboardformaat.</td><td>Zwevende items kunnen boven op andere objecten worden geplaatst. In het onderstaande voorbeeld zweeft een kaart boven naast elkaar geplaatste weergaven.</td></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/nl-nl/Img/dashboard_layout_tiled.jpg" alt="Indelingscontainers voor objecten naast elkaar op het dashboard."></td><td><img src="https://help.tableau.com/current/pro/desktop/nl-nl/Img/dashboard_layout_floating.jpg" alt="Indelingscontainers voor zwevemde objecten op het dashboard."></td></tr><tr><td>&nbsp;</td><td>Voor de beste resultaten geeft u zwevende objecten en weergaven een vast formaat en een vaste positie op een dashboard met een vast formaat.</td></tr></tbody></table>

### Een nieuw item laten zweven of naast elkaar plaatsen

1. Onder Objecten in het deelvenster Dashboard klikt u op de lay-outoptie die u wilt gebruiken: Zwevend of Naast elkaar.
    
    ![Menuopties voor lay-outopties Zwevend of Naast elkaar.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/dashboards_organize_switch2.png)
2. Sleep de weergave of het object naar het dashboard aan de rechterkant.

**Tip**: U kunt ook een zwevende lay-out aan een item toewijzen door **Shift** ingedrukt te houden op uw toetsenbord terwijl u het naar het dashboard sleept.

### Een bestaand item van naast elkaar in zwevend veranderen

1. Selecteer het item in het dashboard.
2. Selecteer Zwevend in het snelkoppelingenmenu van het item:
    
    ![Een vervolgkeuzemenu met de optie Zwevend.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/dashboards_organize_switch1.png)

## Formaat, positie, herschikking en hernoeming van individuele dashboarditems

### Het formaat en de positie van een item instellen

Als u een hoge mate van controle over de plaatsing wilt, kiest u voor Vast formaat en stelt u vervolgens het formaat en positie van elk item in via het lay-outvenster.

1. Selecteer het dashboarditem dat u wilt positioneren en waarvan u het formaat wilt aanpassen. In het lay-outvenster verschijnt de naam van het item onder Geselecteerd item.
    
    ![Dialoogvenster Lay-out om de positie van een geselecteerd item in te stellen.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/dashboards_organize_position.png)
    
    **Tip:** Als u snel wilt schakelen tussen de deelvensters Dashboard en Lay-out, drukt u op de T-toets.
2. Definieer de posities **x** en **y** van het item in pixels als een offset vanaf de linkerbovenhoek van het dashboard. Als u bijvoorbeeld een object in de linkerbovenhoek van het dashboard wilt plaatsen, geeft u x = 0 en y = 0 op.
    
    De waarden die u invoert, kunnen positief of negatief zijn, maar moeten hele getallen zijn.
3. Om het formaat van een item te wijzigen, klikt u erop en sleept u het naar het dashboard. U kunt ook de instellingen onder Formaat gebruiken.
4. Om de titel van het item dat u hebt geselecteerd te verbergen, wist u het selectievakje Titel tonen. (Het soortgelijke selectievakje Dashboardtitel tonen in het deelvenster Dashboard bepaalt de algemene dashboardtitel.)

**Tip:** Om zwevende items snel te positioneren, drukt u op de pijltoetsen om 1 pixel te verplaatsen, of op de pijltoetsen terwijl u Shift ingedrukt houdt om 10 pixels te verplaatsen. Als u het formaat van items snel wilt wijzigen, houdt u Alt (Windows) of Option (macOS) ingedrukt terwijl deze snelkoppelingen gebruikt.

### Items uitlijnen met een raster

Om een visueel consistent ontwerp te presenteren, rangschikt u dashboarditems en past u het formaat aan in een raster.

![Dashboardinstellingen om items uit te lijnen met een raster.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/dashboard_grid.png)

1. Kies Dashboard > Raster weergeven.
2. Om de rastergrootte te wijzigen, kiest u Dashboard > Rasteropties.

**Tip:** Om het rooster snel aan en uit te zetten, druk u op de G-toets.

### Objecten opnieuw rangschikken

In het gebied Itemhiërarchie in het lay-outvenster kunt u snel wijzigen hoe objecten op uw dashboard worden gelaagd en gegroepeerd. Items bovenaan de lijst verschijnen vooraan, terwijl items onderaan achteraan verschijnen.

#### Objecten opnieuw rangschikken in Tableau Cloud of Tableau Server

In Tableau Cloud en Tableau Server kunt u zowel naast elkaar geplaatste als zwevende objecten in de hiërarchie opnieuw rangschikken. U kunt items ook zowel binnen hun huidige containers als naar andere containers op elk niveau slepen. Hierdoor kunt u items met meer flexibiliteit nesten dan door te bewerken op het canvas, waardoor u de objecten in de binnenste container kunt plaatsen.

![Naast elkaar geplaatste objecten en zwevende objecten in de hiërarchie opnieuw rangschikken.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/dashboard_drag_hierarchy.gif)

#### Zwevende objecten opnieuw ordenen in Tableau Desktop

In Tableau Desktop kunt u zwevende items naar het hoogste niveau van de hiërarchie slepen om te wijzigen hoe ze over elkaar heen worden geplaatst.

![Er verschijnt een vervolgkeuzemenu met de optie om de lay-out Naast elkaar te selecteren.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/dashboards_organize_layout.png)

### Naam van items wijzigen

Om een beter onderscheid te maken tussen dashboarditems, kunt u de naam ervan wijzigen.

In het gebied Itemhiërarchie van het lay-outvenster klikt u met de rechtermuisknop op een item en kiest u Dashboarditems hernoemen. Op het dashboard zelf is deze opdracht ook beschikbaar via het vervolgkeuzemenu voor elk object.

![Contextmenu voor de optie om een dashboardcontainer te highlighten en een dashboarditem te hernoemen.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/dashboard_rename_item.png)

## Elementen visueel integreren met transparantie

Transparante elementen zorgen voor een naadloze visuele look voor uw dashboards, waardoor onderliggende objecten en afbeeldingen zichtbaar worden.

**Tip:** Als u een achtergrondafbeelding wilt maken die zichtbaar is door zwevende transparante elementen, voegt u een afbeeldingsobject toe als het enige naast elkaar geplaatste item. [Dashboards met een vast formaat](#Dashboard_Size_Options) zorgen ervoor dat de zwevende elementen een consistente visuele relatie met het beeld behouden, ongeacht het schermformaat.

![Een achtergrondafbeelding voor het dashboard die wordt weergegeven door zwevende transparante elementen,](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/dashboard_transparent_sheet.png)

### Werkbladachtergronden transparant maken

1. Selecteer het blad in uw dashboard.
2. Kies Formaat > Arcering, klik op het menu Werkblad en kies Geen voor de achtergrondkleur.
    
    Als het blad ondoorzichtig lijkt, wijzigt u de achtergrondkleur in Geen voor het onderliggende dashboard, object of de indelingscontainer. Deze items kunt u snel aanpassen op het tabblad Lay-out van het dashboard.
3. Om het transparante blad soepel te integreren met andere dashboarditems, kiest u Formaat > Randen en Formaat > Lijnen, en verwijdert u de randen en lijnen of verandert u de kleur ervan.

#### Meer stappen voor transparante kaarten

1. Kies Formaat > Arcering, klik op het menu Venster en kies Geen voor de kleur.
2. Kies Kaart > Kaartlagen en deselecteer de ondoorzichtige laag Basis. Om transparante kaarten duidelijker te maken wanneer ze zijn uitgezoomd, selecteert u vervolgens de laag Kust.
    
    Afhankelijk van de kaartstijl moet u mogelijk ook experimenteren met het in- of uitschakelen van andere lagen.

#### Een blad gedeeltelijk transparant maken

1. In het venster Lay-out van het dashboard selecteert u het blad.
2. Klik op de Achtergrondkleur en stel de kleur en opaciteit in.

### Transparante legenda's, filters, highlights en parameters laten zweven

Als u filters, parameters en highlights visueel wilt verbinden met gerelateerde data, laat u deze items, die standaard transparant zijn, zweven. Tekst blijft altijd volledig ondoorzichtig, waardoor de leesbaarheid behouden blijft.

![Een filtervak met een transparante achtergrond.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/format_transparent_example.png)

Als een zwevend object een kleur blijft weergeven, controleer dan deze instellingen op object- en werkbladniveau:

- Selecteer het object en op klik in het tabblad Lay-out op de Achtergrondkleur, en kies Geen.
- Klik op het menu Formaat en kies vervolgens Legenda's, Filters, Highlighters of Parameters. Kies vervolgens in het deelvenster Opmaak aan de linkerkant Arcering > Geen.
    
    ![Opmaakopties voor achtergrondkleur.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/format_transparent_shading.png)

Zie [Opmaken op werkbladniveau](https://help.tableau.com/current/pro/desktop/nl-nl/formatting_worksheet.htm) voor meer informatie.

## Andere artikelen in deze sectie
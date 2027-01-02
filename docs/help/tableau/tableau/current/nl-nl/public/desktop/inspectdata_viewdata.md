---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 76625b24d98d20bb591c2036092efd9d9f5481008061bde4da024c8b208d9c9c
title: Onderliggende data weergeven
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/inspectdata_viewdata.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/inspectdata_viewdata.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 46c7b93da1070e8273ab34bcb77b74fefc17fba28c72c3664ab4c51978d54c40
description: Use the View Data window to see the underlying data behind marks and views.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Onderliggende data weergeven

Wanneer u een Tableau-visualisatie bekijkt, vraagt u zich dan af welke data elke markering of zelfs de gehele visualisatie vertegenwoordigt?Een typische visualisatie bevat geaggregeerde meetwaarden op basis van de structuur van de dimensies in de weergave.Elke markering die u in een visualisatie ziet, heeft onderliggende kolom- en rijdata.In het venster Data weergeven worden deze data in tabelvorm weergegeven, afgestemd op de huidige selectie of de huidige weergave.

Als u over de vereiste machtigingen beschikt, kunt u onderliggende data bekijken in een werkblad, bladen in een dashboard of op de pagina Databron.In het werkblad kunt u het venster Data weergeven [aanpassen](#CustomizeView) en die aangepaste weergave in csv-indeling [downloaden](#DownloadAll).

**Opmerking**: aangepaste sorteerresultaten worden niet opgenomen in de gedownloade data.

Standaard worden in het venster Data weergeven maximaal 10.000 rijen met data weergegeven bij Tableau Desktop en maximaal 200 rijen met data bij Tableau Cloud en Tableau Server.

**Opmerking**: Kolommen worden mogelijk anders weergegeven in het venster Data weergeven en de volgorde van de kolommen kan anders zijn wanneer u deze exporteert naar de csv-indeling.In Tableau versie 2022.1 en hoger kunt u de kolomvolgorde handmatig aanpassen voordat u de data exporteert.  
  
Deze wijziging in de manier waarop de kolomvolgorde wordt afgehandeld in het venster Data weergeven is nodig om relaties en logische tabellen te ondersteunen.Als u scripts gebruikt die afhankelijk zijn van een aangepaste kolomvolgorde, raden we u aan de Uitbreidingen-API van Tableau voor Data weergeven te gebruiken om onderliggende data te downloaden in de csv-indeling.

## Waar u het venster Data weergeven kunt openen

Welke data u in het venster Data weergeven ziet, is afhankelijk van de context waarin u het venster opent.

<table class="table--plain"><colgroup><col style="width: 33%;"><col style="width: 33%;"><col style="width: 280px;"></colgroup><thead><tr><th>Context</th><th>Scope</th><th>Hoe</th></tr></thead><tbody><tr><td><p><b>Werkblad: geselecteerde markering of markeringen</b></p><p>Tableau Cloud, Tableau Server, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></p></td><td><p>Als u in een werkblad een of meer markeringen selecteert en vervolgens Data weergeven selecteert in het knopinfomenu, worden onderliggende data weergegeven die betrekking hebben op de afzonderlijke markering of een groep markeringen.</p><p><b>Opmerking</b>: de optie <span class="uicontrol">Opdrachtknoppen opnemen</span> moet zijn geselecteerd om de knopinfotips voor de knop Data weergeven beschikbaar te maken.</p><p>Deze weergave kan worden aangepast en gedownload.</p></td><td><p>Selecteer een of meer markeringen in de weergave en selecteer vervolgens <span class="uicontrol">Data weergeven</span> in het knopinfomenu.</p><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/viewdata_commandbutton.png" alt="Een markering op een visualisatie wordt geselecteerd, waardoor een menu wordt geopend.Het pictogram voor Data weergeven (een tabel) is gehighlight."></p></td></tr><tr><td><p><b>De pagina Databron: per tabel</b></p><p>Tableau Cloud, Tableau Server, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></p></td><td><p>Op de pagina databron kunt u Data weergeven openen voor elke tabel die in de databron staat (linkerdeelvenster).</p><p>In deze weergave kunt u kolommen verplaatsen en sorteren, maar u kunt de data niet downloaden.</p></td><td><p>Selecteer Data weergeven naast een tabel in het linkerdeelvenster van de pagina Databron.</p><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/viewdata_datasource.png" alt="Boek is geselecteerd, het pictogram Data weergeven (een tabel) is gehighlight."></p><p>U kunt het venster Data weergeven voor aangepaste SQL ook weergeven door te klikken op <span class="uicontrol">Voorbeeld van resultaten</span> in het dialoogvenster Aangepaste SQL.</p></td></tr><tr><td><p><b>Werkblad: de knop Downloaden op de werkbalk</b></p><p>Tableau Cloud en Tableau Server</p></td><td><p>Als u in een werkblad (weergave- of bewerkingsmodus) data selecteert in het menu van de knop Downloaden, worden alle onderliggende data weergegeven die in een werkblad zijn gebruikt.</p><p>In een dashboard kunt u de onderliggende data bekijken op basis van het geselecteerde werkblad.Selecteer een werkblad in het dashboard voordat u op de knop Downloaden klikt om de optie Data beschikbaar te maken.</p><p>Deze weergave kan worden aangepast en gedownload.</p></td><td><p>Selecteer in het menu van de knop Downloaden de optie <span class="uicontrol">Data</span>.</p><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/viewdata_open_web.png" alt="'Data' in het vervolgkeuzemenu Downloaden is geselecteerd met een cursor."></p></td></tr><tr><td><p><b>Werkblad: het deelvenster Data</b></p><p>Alleen <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></p></td><td><p>Als u in een werkblad Data weergeven boven aan het deelvenster Data selecteert, worden tabeldata voor elk veld in de databron weergegeven, gesorteerd per tabel.</p><p>Deze weergave kan worden aangepast en gedownload.</p></td><td><p>Klik in het deelvenster Data op de knop Data weergeven naast het veld Zoeken.</p><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/viewdata_datapane_open.png" alt="Het pictogram Data weergeven (een tabel) naast de zoekbalk en het filterpictogram."></p></td></tr><tr><td><p><b>Werkblad: het menu Analyse</b></p><p>Alleen <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></p></td><td><p>In een werkblad worden alle onderliggende data weergegeven die in een visualisatie worden gebruikt door Data weergeven te selecteren in het menu Analyse. De bijbehorende tabel of tabellen voor meetwaarden die in de visualisatie worden gebruikt, worden weergegeven in het deelvenster Tabbladen.</p><p>Deze weergave kan worden aangepast en gedownload.</p></td><td><p>Selecteer <span class="uicontrol">Data weergeven</span> in het menu Analyse.</p><p>In visualisaties die geen teksttabellen zijn, kunt u ook met de rechtermuisknop op de weergave klikken en vervolgens <span class="uicontrol">Data weergeven</span> selecteren.</p><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/viewdata_rtclk.png" alt="In het menu Analyse is Data weergeven gehighlight."></p></td></tr><tr><td><b>Dashboard: het menu Analyse</b><p>Alleen <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></p></td><td><p>Als u op een dashboard Data weergeven selecteert in het menu Analyse, worden alle onderliggende data weergegeven die in het geselecteerde werkblad worden gebruikt.Als er geen werkblad actief is, worden de data van het standaardwerkblad weergegeven.Het deelvenster Tabbladen toont de bijbehorende tabel of tabellen voor de meetwaarden die in de visualisatie worden gebruikt.</p><p>Deze weergave kan worden aangepast en gedownload.</p></td><td><p>Selecteer <span class="uicontrol">Data weergeven</span> in het menu Analyse.</p><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/viewdata_dashboard.png" alt="Het dialoogvenster Data weergeven dat een dashboard overlapt, het geselecteerde werkblad is gebaseerd op de data die in het dialoogvenster worden weergegeven"></p><p>Let op de donkere rand rond het blad <b>Bestelgegevens</b>. Dit geeft aan dat dit is geselecteerd in het dashboard. Het dialoogvenster Data weergeven toont dit voor <b>Bestelgegevens</b>.</p></td></tr></tbody></table>

## 'Data weergeven' openen in een werkblad

Wanneer u Data weergeven in een werkblad opent, kunt u de weergave van het venster Data weergeven aanpassen en die aangepaste weergave downloaden.

In het venster Data weergeven worden aan de linkerkant meerdere tabbladen weergegeven.Hoeveel tabbladen en welke typen tabbladen worden weergegeven, is afhankelijk van het huidige bereik.

- Op het tabblad Samenvatting worden de dimensies weergegeven die de weergave definiëren, evenals de meetwaarden of geaggregeerde meetwaarden die de markering vertegenwoordigen.  
    Wanneer er in een weergave meer dan één continu datumveld wordt gebruikt, worden de rijen voor veldwaarden niet samengevoegd in de samenvattingsdata.Dit gedrag is over het algemeen van toepassing op continue dimensies, maar komt het vaakst voor bij datumvelden.
- Een tabblad voor elke tabel met een meetwaarde in de weergave, met alle velden uit die tabel.Het tabblad Volledige data wordt weergegeven voor databronnen met één tabel.  
    Als u alle velden wilt weergeven, selecteert u (Alles) onder Velden weergeven.Wanneer (Alles) is geselecteerd, worden op elk tabblad alle dimensies weergegeven die de weergave definiëren, ongeacht uit welke tabel deze afkomstig zijn.
- Veldnamen worden weergegeven als kolomkoppen.Beweeg de muis over de bovenkant van een kolom om het vervolgkeuzemenu en de knop Sorteren weer te geven.U kunt ook ergens in een kolomkop klikken om het vervolgkeuzemenu weer te geven.
- Sommige berekeningen die in de weergave worden gebruikt, kunnen ook op tabbladen worden weergegeven:
    - Berekeningen die niet bij een tabel in het deelvenster Data horen, zoals samengevoegde berekeningen of berekeningen die meerdere tabellen beslaan.
    - LOD-berekeningen (`FIXED` of `INCLUDE` (alleen), zelfs als deze zich in een tabel in het deelvenster Data bevinden.Ad-hoc LOD-berekeningen worden niet weergegeven in Data weergeven.
    - Alle relevante velden die in de berekening zijn gebruikt, worden weergegeven, ongeacht de oorspronkelijke tabel, evenals de waarde van de berekening zelf.

### Open Data weergeven in een visualisatie voor een of meer markeringen

Klik op een markering om de bijbehorende knopinfo weer te geven.Klik in het knopinfomenu op het pictogram Data weergeven ![Het pictogram Data weergeven (een vereenvoudigde weergave van een tabel).](/tableau/current/nl-nl/public/desktop/nl-nl/Img/viewdata_icon_solo.png).U kunt ook meerdere markeringen tegelijk selecteren en vervolgens op Data weergeven in het knopinfomenu klikken om de gecombineerde resultaten van Data weergeven te bekijken.

![Een markering op een visualisatie wordt geselecteerd, waardoor een menu wordt geopend.Het pictogram voor Data weergeven (een tabel) is gehighlight.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/viewdata_commandbutton.png)

**Opmerking**: de optie Opdrachtknoppen opnemen moet worden geselecteerd voor knopinfo in de visualisatie om de knop Data weergeven beschikbaar te maken.

### Open Data weergeven voor de volledige weergave

#### Tableau Cloud en Tableau Server

Als u de onderliggende data voor de volledige weergave te zien, klikt u in de weergave- of bewerkingsmodus op de knop Downloaden op de werkbalk en selecteert u vervolgens Data.Zorg ervoor dat er geen markeringen in de weergave zijn geselecteerd, anders worden de data beperkt tot uw selectie.

In een dashboard kunt u de onderliggende data bekijken op basis van het geselecteerde werkblad.Selecteer een werkblad in het dashboard voordat u op de knop Downloaden klikt om de optie Data beschikbaar te maken.

!['Data' in het vervolgkeuzemenu Downloaden is geselecteerd met een cursor.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/viewdata_open_web.png)

#### Tableau Desktop

Als u de onderliggende data voor het volledige overzicht wilt zien, selecteert u in het menu Analyse de optie Data weergeven.Het venster Data weergeven wordt weergegeven met soortgelijke resultaten als voor het bekijken van data voor een markering. In plaats daarvan worden echter alle data weergegeven die in de weergave worden gebruikt.

### Open Data weergeven voor het deelvenster Data

Als u de onderliggende data voor elk veld in de databron wilt bekijken, gerangschikt per tabel, klikt u op het pictogram Data weergeven ![Het pictogram Data weergeven (een vereenvoudigde weergave van een tabel).](/tableau/current/nl-nl/public/desktop/nl-nl/Img/viewdata_icon_solo.png) bovenaan in het deelvenster Data, naast het veld Zoeken.

![Het pictogram Data weergeven (een tabel) naast de zoekbalk en het filterpictogram.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/viewdata_datapane_open.png)

U kunt de optie Data weergeven voor het deelvenster Data alleen openen in Tableau Desktop.

## Open Data weergeven op de pagina Databron

Het venster Data weergeven kan per tabel voor de databron worden geopend.Het kan nuttig zijn om data voor de databron vóór of tijdens de analyse te bekijken. Zo krijgt u een idee van het bereik van elke tabel, de velden en de waarden ervan, en een algemene indruk van de data.

Wanneer u Data weergeven opent op de pagina Databron, kunt u de veldkolommen in het venster Data weergeven verplaatsen en sorteren, maar u kunt de data niet downloaden.

Beweeg op de pagina Databron over een tabel of werkblad in het linkerdeelvenster om het pictogram Data weergeven weer te geven ![Het pictogram Data weergeven (een vereenvoudigde weergave van een tabel).](/tableau/current/nl-nl/public/desktop/nl-nl/Img/viewdata_icon_solo.png) en klik vervolgens op het pictogram.

![Boek is geselecteerd, het pictogram Data weergeven (een tabel) is gehighlight.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/viewdata_datasource.png)

In het venster Data weergeven worden de data voor die tabel weergegeven.

## Het deelvenster Data weergeven aanpassen

Alle aanpassingsopties zijn beschikbaar wanneer u Data weergeven opent in een werkblad en ingestelde aanpassingsopties worden gebruikt voor gedownloade data.

De aanpassingen die u maakt, blijven van kracht tot u het venster Data weergeven sluit.Wanneer u het venster Data weergeven sluit, worden alle aanpassingen verwijderd.

**Opmerking**: voor de pagina Databron zijn Sorteren en Verplaatsen de enige beschikbare opties voor Data weergeven.

<table class="table--plain"><colgroup><col style="width: 20%;"><col style="width: 40%;"><col style="width: 40%;"></colgroup><thead><tr><th>Optie</th><th>Hoe</th><th>Waar</th></tr></thead><tbody><tr><td><p><b>Veldkolommen weergeven of verbergen</b></p></td><td><p>Klik op <span class="uicontrol">Velden weergeven</span> en schakel een veldnaam in of uit.Als u alle velden wilt weergeven, selecteert u <span class="uicontrol">(Alles)</span>.</p><p>Velden worden rechts van de op dat moment weergegeven velden toegevoegd.</p></td><td><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/viewdata_showfields.png" alt="De knop Velden weergeven is geselecteerd en de waarden worden weergegeven.Sommige velden zijn aangevinkt."></p></td></tr><tr><td><p><b>Veldkolommen verplaatsen</b></p></td><td><p>Selecteer een of meerdere veldkolommen en klik vervolgens op de pijltjes naar rechts of links boven in het venster.Of selecteer het vervolgkeuzemenu en klik op <span class="uicontrol">Naar rechts verplaatsen</span> of <span class="uicontrol">Naar links verplaatsen</span>.</p><p class="note"><b>Tip</b>: als u niet-aangrenzende kolommen wilt groeperen, drukt u op Ctrl terwijl u de kolommen selecteert. Vervolgens verplaatst u de geselecteerde kolommen naar links of rechts.</p></td><td><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/viewdata_move.png" alt="Er is een tabelkolom geselecteerd.Een vervolgkeuzemenupijl is gehighlight, samen met pictogrammen voor het verplaatsen van kolommen.Er is ook een tekstmenu met opties voor het verplaatsen van kolommen."></p></td></tr><tr><td><p><b>Veldkolommen verwijderen</b></p></td><td><p>Selecteer een veldkolom en selecteer vervolgens <span class="uicontrol">Verwijderen</span> in het vervolgkeuzemenu.Of klik op <span class="uicontrol">Velden weergeven</span> en schakel het veld uit om de kolom ervan te verwijderen.</p></td><td><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/viewdata_remove.png" alt="Er is een kolom geselecteerd en het vervolgkeuzemenu wordt gehighlight.De optie Verwijderen is gehighlight."></p></td></tr><tr><td><p><b>Data sorteren</b></p></td><td><p>Beweeg de muis over de bovenkant van een kolom om de knop Sorteren weer te geven.Klik op de knop Sorteren om de sortering te wijzigen.</p><p>Klik eventueel op het vervolgkeuzemenu en selecteer <span class="uicontrol">Oplopend sorteren</span> of <span class="uicontrol">Aflopend sorteren</span></p><p class="note"><b>Opmerking</b>: aangepaste sorteerresultaten worden niet opgenomen in de gedownloade data.</p></td><td><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/viewdata_sort.png" alt="Er wordt een tabel met auteursdata weergegeven.Bovenaan de kolom Geboortedatum auteur is het sorteerpictogram gehighlight."></p></td></tr><tr><td><p><b>Het maximum aantal rijen bewerken dat u wilt weergeven</b></p></td><td><p>Standaard worden in het venster Data weergeven van <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> maximaal de eerste 10.000 rijen met data weergegeven en in Tableau Cloud en Tableau Server worden maximaal de eerste 200 rijen met data weergegeven.</p><p>U kunt het maximale aantal rijen dat in het venster Data weergeven wordt weergegeven, vergroten of verkleinen.Deze instelling heeft geen gevolgen voor het aantal rijen dat wordt geëxporteerd wanneer u op de knop <span class="uicontrol">Downloaden</span> klikt.</p><p>Klik in het veld 'Aantal rijen' om het te bewerken.Klik op de pijlknop of druk op Enter op uw toetsenbord om de wijziging toe te passen.</p></td><td><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/viewdata_numrows.png" alt="Het veld voor het bewerken van het maximale aantal rijen toont een waarde van 12.000."></p></td></tr><tr><td><p><b>Aliassen tonen</b></p></td><td><p>Klik op de knop <span class="uicontrol">Instellingen</span> om aliassen voor alle veldnamen weer te geven of te verbergen.</p></td><td><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/viewdata_aliases.png" alt="Er is een cursor op een tandwielpictogram geplaatst.Aliassen tonen is aangevinkt."></p></td></tr></tbody></table>

## Data downloaden in het venster Data weergeven

Als u alle data voor het geselecteerde tabblad wilt exporteren, klikt u op knop Downloaden rechtsboven in het venster.

De data worden met de huidige configuratie van het venster Data weergeven naar een csv-bestand geëxporteerd. Deze configuratie is niet beperkt tot het aantal rijen dat op dat moment wordt weergegeven in het venster Data weergeven.

Null-waarden worden gedownload als lege tekenreeksen.Aangepaste sorteerresultaten worden niet opgenomen in de gedownloade data.

![De optie Data weergeven voor Boekwinkel wordt getoond.De knop Downloaden is gehighlight.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/viewdata_download_all.png)

> [!TIP]
> 
> Als u een werkmapauteur bent en ervoor wilt zorgen dat uw publiek de onderliggende data niet kan kopiëren of downloaden, overweeg dan om [de opdrachtknoppen in de knopinfo uit te schakelen](https://help.tableau.com/current/pro/desktop/nl-nl/view_parts.htm#disable-tooltip-commands) of [machtigingen](https://help.tableau.com/current/server/nl-nl/permissions.htm#capabilities) voor werkmappen uit te schakelen die het downloaden van de samenvatting of volledige data toestaan.

### Downloadinstellingen configureren

Als u de instellingen voor de gedownloade data wilt configureren, klikt u op het tandwielpictogram naast de downloadknop.In het keuzemenu kunt u kiezen of u aliassen wilt weergeven, en welk lijstscheidingsteken en welke codering u wilt gebruiken.

![Menu met downloadinstellingen met secties voor aliassen, lijstscheidingstekens en codering](/tableau/current/nl-nl/public/desktop/nl-nl/Img/viewdata_download_settings.png)

**Aliassen**

Als u 'Aliassen tonen' aanvinkt, worden de waarden uit de visualisatie gedownload, in plaats van de onderliggende data.Als u deze optie uitschakelt, blijven de waarden in de oorspronkelijke data behouden en kunnen de resultaten afwijken van wat u in de visualisatie ziet.

Zie [Aliassen maken om de naam van leden in de weergave aan te passen](https://help.tableau.com/current/public/desktop/nl-nl/datafields_fieldproperties_aliases_ex1editing.htm) voor meer informatie.

**Lijstscheidingsteken voor downloaden**

Het lijstscheidingsteken scheidt waarden die tot verschillende velden behoren.Als de data het lijstscheidingsteken bevatten, wordt de tekenreeks tussen aanhalingstekens geplaatst.Bijvoorbeeld:

TH143, "Elephant House, The", nonfiction, Palimpsest Printing, "Spanogle, John W.", hardcover

Opties voor lijstscheidingstekens voor het downloaden zijn onder andere komma's (`,`), puntkomma's (`;`), spaties (), tabtekens (`⇥`) en verticale balken (`|`).

Welk lijstscheidingsteken standaard wordt gebruikt, hangt af van de landinstellingen en de computerinstellingen.Hoewel komma's het meest gebruikt worden, gebruiken sommige besturingssystemen de tab als standaard scheidingsteken.In het Duits worden komma's bijvoorbeeld gebruikt als decimaal scheidingsteken, dus bij het downloaden wordt een puntkomma gebruikt als lijstscheidingsteken.

Raadpleeg de onderstaande bronnen voor informatie over taal- en landinstellingen:

- Tableau Desktop: [Taal en landinstellingen](https://help.tableau.com/current/pro/desktop/nl-nl/workbook_language.htm#set-a-locale)
- Tableau Cloud: [Taal en landinstellingen wijzigen](https://help.tableau.com/current/pro/desktop/nl-nl/useracct.htm#change-lingual-and-locale)
- Tableau Server: [Taal en landinstellingen](https://help.tableau.com/current/server/nl-nl/lang_intro.htm)

**Codering**

De Unicode-codering definieert hoe tekens naar het bestand worden geschreven.Tableau exporteert naar UTF-8 en UTF-16LE (Little Endian).

### Data kopiëren in het venster Data weergeven

U kunt onderdelen van de data in het venster Data weergeven kopiëren en in een spreadsheet of een andere Tableau-werkmap gebruiken (eigenlijk overal waar u tekst kunt plakken).Null-waarden worden gekopieerd als lege tekenreeksen.

- Selecteer de gewenste cellen en druk op Ctrl C (Windows) of Command C (Mac). Plak de data vervolgens in een spreadsheet, een andere Tableau-werkmap of een andere bestemming naar keuze.

**Opmerking**: als u alle waarden in de onderliggende data wilt downloaden, klikt u op de knop Downloaden.Wanneer u een kolom selecteert en kopieert, worden alleen de waarden gekopieerd die op dat moment in het venster Data weergeven zijn geladen. Dit zijn mogelijk niet alle waarden in de onderliggende data.

## Waarom kan ik het pictogram Data weergeven niet zien? 

Als u het pictogram Data weergeven voor een markering niet kunt vinden, controleer dan of de knopinfo en de opdrachtknoppen in het knopinfomenu zijn ingeschakeld.Om precies te zijn, moeten Knopinfo weergeven en Opdrachtknoppen opnemen zijn ingeschakeld voor knopinfo in de visualisatie om de knop Data weergeven beschikbaar te maken in knopinfo.U kunt ook met de rechtermuisknop op een markering klikken en Data weergeven selecteren in het vervolgkeuzemenu.Deze methode werkt wanneer knopinfo of opdrachtknoppen niet zijn ingeschakeld.

Er zijn verschillende redenen waarom het pictogram Data weergeven voor een markering mogelijk niet wordt weergegeven in een gepubliceerde visualisatie:

- Knopinfo is niet ingeschakeld.
- Opdrachtknoppen voor knopinfo zijn uitgeschakeld.
- U hebt mogelijk niet de vereiste machtigingen om data weer te geven.
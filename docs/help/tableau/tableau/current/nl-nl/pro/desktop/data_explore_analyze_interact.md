---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7a0d97f839d1c2e094784deda2b637c85c187d58413f1a299953d00eebd0f3c1
title: Data in een weergave verkennen en inspecteren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/data_explore_analyze_interact.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/data_explore_analyze_interact.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 19ac9ad6996a64bfecd2c2944de26ab563d840426d5656bcf1db1dbc53f7accd
description: Explore and inspect data in a view using mark selection, tooltips, and analytics objects.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Data in een weergave verkennen en inspecteren

Wanneer u klaar bent om uw weergave te verkennen en te analyseren, biedt Tableau een selectie dynamische data-inspectietools waarmee u de relevante data kunt isoleren. Als u bijvoorbeeld een compacte dataweergave hebt, kunt u zich op een bepaalde regio richten, een groep uitschieters selecteren en voor elke markering de onderliggende databronrijen bekijken.

## Markeringen selecteren om datapunten in de weergave te highlighten

De eenvoudigste manier om highlights aan een weergave toe te voegen, is door de markeringen te selecteren die u wilt highlighten. Wanneer u handmatig een markering in de weergave selecteert, worden alle andere markeringen grijs weergegeven om de aandacht op de selectie te vestigen. Uw selectie wordt samen met de werkmap opgeslagen.

Zie [Markeringen selecteren](https://help.tableau.com/current/pro/desktop/nl-nl/inspectdata_pan_zoom.htm#Select) voor meer informatie over het gebruik van selectietools. Zie ook [Highlights voor legenda's](https://help.tableau.com/current/pro/desktop/nl-nl/actions_highlight_colorlegend.htm), [Datapunten in context highlighten](https://help.tableau.com/current/pro/desktop/nl-nl/actions_highlight_highlighter.htm), [Werkbalkknop Highlighten](https://help.tableau.com/current/pro/desktop/nl-nl/actions_highlight_toolbar.htm) en [Highlightacties](https://help.tableau.com/current/pro/desktop/nl-nl/actions_highlight.htm).

U kunt meerdere markeringen selecteren door de Ctrl-toets op uw toetsenbord (Command-toets op Mac) ingedrukt te houden terwijl u elke markering selecteert. U kunt ook een van de geavanceerde selectietools gebruiken om markeringen binnen een specifieke vorm te selecteren.

![Voorbeeld van het selecteren van meerdere markeringen in een weergave](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/select_marks_highlight.gif)

U kunt ook markeringen en kopteksten selecteren om te filteren wat er in de weergave wordt weergegeven. Zie [Selecteren of u datapunten in uw weergave wilt behouden of uitsluiten](https://help.tableau.com/current/pro/desktop/nl-nl/filtering.htm#SelectData) en [Kopteksten selecteren om data te filteren](https://help.tableau.com/current/pro/desktop/nl-nl/filtering.htm#SelectHeaders) voor meer details.

## Geselecteerde markeringen analyseren met behulp van knopinfo

Wanneer u een of meerdere markeringen in een weergave selecteert en vervolgens op dezelfde plek blijft zweven, zijn er verschillende opties voor het inspecteren van uw data beschikbaar in de knopinfo.

<table><tbody><tr><td><b><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>-versie</b></td><td><b>Webversie</b></td></tr><tr><td><p><img src="https://help.tableau.com/current/pro/desktop/nl-nl/Img/inspectdata_select_marks1.png" alt="Voorbeeld knopinfo voor Tableau Desktop"></p></td><td><p><img src="https://help.tableau.com/current/pro/desktop/nl-nl/Img/inspectdata_select_marks_web.png" alt="Voorbeeld knopinfo voor webauthoring"></p></td></tr></tbody></table>

Knopinfo biedt aanvullende informatie over de markeringen in uw weergave en biedt de volgende opties voor data-analyse:

- Behoud alleen de geselecteerde markeringen in de weergave. ![Alleen deze behouden](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/inspectdata_select_marks5.png)
    
    Zie [Selecteren of u datapunten in uw weergave wilt behouden of uitsluiten](https://help.tableau.com/current/pro/desktop/nl-nl/filtering.htm#SelectData) voor meer informatie.
- Sluit de geselecteerde markeringen uit van de weergave. ![Uitsluiten](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/inspectdata_select_marks6.png)
    
    Zie [Selecteren of u datapunten in uw weergave wilt behouden of uitsluiten](https://help.tableau.com/current/pro/desktop/nl-nl/filtering.htm#SelectData) voor meer informatie.
- Maak een groep op basis van de geselecteerde markeringen. ![Paperclip-pictogram](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/inspectdata_select_marks7.png) Zie [Fouten in data corrigeren of dimensieleden combineren door uw data te groeperen](https://help.tableau.com/current/pro/desktop/nl-nl/sortgroup_groups.htm) voor meer informatie.
- Maak een set die de geselecteerde markeringen bevat (alleen Tableau Desktop). ![Sets-pictogram](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/inspectdata_select_marks8.png) Zie [Sets maken](https://help.tableau.com/current/pro/desktop/nl-nl/sortgroup_sets_create.htm) voor meer informatie.
- Bekijk de onderliggende data van de geselecteerde markeringen.![Onderliggende data weergeven-pictogram](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/inspectdata_select_marks9.png) Zie [Onderliggende data weergeven](https://help.tableau.com/current/pro/desktop/nl-nl/inspectdata_viewdata.htm) voor meer informatie.

Zie [Knopinfo](https://help.tableau.com/current/pro/desktop/nl-nl/view_parts.htm#Tooltips) voor gerelateerde informatie over knopinfo.

Zie [Zoomen en pannen in weergaven, en markeringen selecteren](https://help.tableau.com/current/pro/desktop/nl-nl/inspectdata_pan_zoom.htm), [Ongedaan maken en opnieuw uitvoeren](https://help.tableau.com/current/pro/desktop/nl-nl/inspectdata_undo.htm), en [Loodlijnen](https://help.tableau.com/current/pro/desktop/nl-nl/inspectdata_droplines.htm).

## Data highlighten per categorie in knopinfo

Als u discrete (categorische) dimensies of meetwaarden in uw knopinfo opneemt, kunt u deze gebruiken om markeringen in de weergave te selecteren die dezelfde waarden hebben. Als Knopinfo-selectie is ingeschakeld voor uw werkblad, worden deze velden getoond als onderstreepte tekst wanneer u ze aanwijst met de muis. Als u op de knopinfo klikt, worden alle markeringen in de weergave geselecteerd die dezelfde waarde hebben.

Wanneer u in het onderstaande voorbeeld op Bill Shonely (de waarde voor Klantnaam) in de knopinfo klikt, wordt elke markering in de weergave geselecteerd die ook Bill Shonely als klant bevat en worden alle andere markeringen grijs weergegeven.

![Voorbeeld van knopinfo filteren](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/tooltipselection2.png)

Om deze functionaliteit in of uit te schakelen, selecteert u het selectievakje Selectie op categorie toestaan in het dialoogvenster Knopinfo bewerken. Zie [Knopinfo toevoegen aan markeringen](https://help.tableau.com/current/pro/desktop/nl-nl/viewparts_marks_markproperties.htm#TooltipProp) voor meer informatie over het instellen van de eigenschappen van knopinfo.

## Data op kaarten verkennen

Met Tableau-kaarten kunt u snel locaties vinden en data wereldwijd analyseren. Er zijn veel manieren waarop u kaartweergaven kunt verkennen en ermee kunt werken. U kunt in- en uitzoomen, pannen en markeringen selecteren met de weergavewerkbalk, en zelfs wereldwijd naar locaties zoeken met kaartzoeken.

![Voorbeeld Tableau-kaarten](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/zoom_pan_maps_srvr.png)

Zie [Data op kaarten verkennen](https://help.tableau.com/current/pro/desktop/nl-nl/maps_explore.htm), [Zoeken naar locaties op uw kaart](https://help.tableau.com/current/pro/desktop/nl-nl/maps_mapsearch.htm) en [Afstanden tussen datapunten en locaties op een kaart meten](https://help.tableau.com/current/pro/desktop/nl-nl/maps_measure_distance.htm) voor meer details.

## Analyseobjecten toevoegen aan de weergave (trendlijnen, prognoses, referentielijnen en banden)

Sleep referentielijnen, boxplots, trendlijnprognoses en andere items naar uw weergave vanuit het deelvenster Analyse dat aan de linkerkant van de werkruimte verschijnt. Schakel tussen het deelvenster Data en het deelvenster Analyse door op de tabbladen bovenaan de zijbalk te klikken. Zie [Geavanceerde analyse toepassen op een weergave (deelvenster Analyse)](https://help.tableau.com/current/pro/desktop/nl-nl/environ_workspace_analytics_pane.htm) voor meer details.

![Deelvenster Analyse](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/environ_analytics_pane.png)

Deelvenster Tableau Desktop\-analyse

In Tableau Desktop zijn de opties voor het toevoegen van analyseobjecten aan de weergave beschikbaar in het deelvenster of menu Analyse, of in context in de weergave. Referentielijnen en -banden zijn bijvoorbeeld beschikbaar wanneer u een as bewerkt, en trendlijnen en prognoses zijn beschikbaar via het menu Analyse.

Het deelvenster Analyse biedt toegang via drag-and-drop voor de verschillende opties.

Op het web zijn de meeste analyseobjecten beschikbaar via het deelvenster Analyse.

## Data van markeringen vergelijken met herberekende lijnen

Als er een analyseobject in uw weergave aanwezig is, zoals een gemiddelde lijn, constante lijn, trendlijn, referentielijn of distributielijn of band, kunt u door één of meerdere markeringen in de weergave te selecteren direct de analytische data voor de geselecteerde markeringen vergelijken met alle data in de weergave.

Als u bijvoorbeeld markeringen selecteert in een weergave die een trendlijn bevat, wordt er een tweede, herberekende trendlijn gemaakt, waarvan de waarde uitsluitend wordt bepaald door de geselecteerde markeringen, zodat u die trend kunt vergelijken met de algehele trend.

![Vergelijking van twee weergaven met een herberekende trendlijn](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/inspectdata_select_marks2.png)

Herberekende lijnen worden standaard weergegeven wanneer u markeringen selecteert in een weergave die al analyseobjecten bevat. Als u niet wilt dat er herberekende lijnen worden gemaakt in Tableau Desktop, kunt u deze uitschakelen.

**Herberekende lijnen uitschakelen (alleen Tableau Desktop):**

1. Selecteer een analyseobject in de weergave, zoals een trendlijn, en klik op Bewerken.
2. In het dialoogvenster **Bewerken**, wis Herberekende lijn voor gehighlighte of geselecteerde datapunten tonen.
    
    ![Selectie dialoogvenster Bewerken](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/inspectdata_select_marks3.png)

U kunt ook met de rechtermuisknop (Control + klik op Mac) op een analyseobject in de weergave klikken en Herberekende lijn tonen wissen.

Wanneer u terugkeert naar de weergave en markeringen selecteert of een highlight geeft, verschijnen er geen herberekende lijnen. Zie [Highlightacties](https://help.tableau.com/current/pro/desktop/nl-nl/actions_highlight.htm) voor meer informatie.

### Herberekende lijnen en highlightacties

Herberekende lijnen werken ook met highlightacties, zowel in werkbladen als op dashboards.

Als u bijvoorbeeld een highlightactie in een dashboard maakt en markeringen selecteert op het ene blad, dan worden de markeringen op de andere bladen in het dashboard gehighlight. Als die andere werkbladen trendlijnen, referentielijnen of andere analyseobjecten bevatten, verschijnen herberekende lijnen zodra de weergaven worden bijgewerkt.

![Voorbeeld herberekende lijnen en highlightacties](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/inspectdata_select_marks4.png)

## Datadetails gebruiken om visualisatie-informatie te bekijken

Vanaf 2019.3 is Tableau Catalog beschikbaar als onderdeel van het Databeheer\-aanbod voor Tableau Server en Tableau Cloud. Wanneer Tableau Catalog in uw omgeving is ingeschakeld, kunt u het deelvenster Datadetails gebruiken om visualisatie-informatie te bekijken. Zie 'Over Tableau Catalog' in de Help van [Tableau Server](https://help.tableau.com/current/server/nl-nl/dm_catalog_overview.htm) of [Tableau Cloud](https://help.tableau.com/current/online/nl-nl/dm_catalog_overview.htm) voor meer informatie over Tableau Catalog.

Wanneer u een gepubliceerde weergave bekijkt en Tableau Catalog is ingeschakeld in uw omgeving, kunt u informatie bekijken over de data die in de weergave worden gebruikt door Datadetails te selecteren in de werkbalk boven de weergave in werkmappen en dashboards. Details omvatten:

- Een sparkline die het aantal keren toont dat een blad of dashboard in de afgelopen 12 weken is bekeken.
- Informatie over de werkmap (naam, project, auteur, datum van wijziging, datakwaliteitswaarschuwing).
- De databronnen die in het blad of dashboard worden gebruikt.
- Een lijst met de velden die in gebruik zijn. Selecteer een veld om de metadata van het veld te bekijken, zoals een beschrijving of berekening.

![Voorbeeld deelvenster Datadetails](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/dm_data_details_sparkline.png)

De links in het deelvenster Datadetails brengen u naar dat item, dat in een apart venster wordt geopend.

Als er een datakwaliteitswaarschuwing is in de herkomst van de data die in een weergave, werkmap of dashboard worden gebruikt, toont het tabblad Datadetails een blauwe cirkel met een wit uitroepteken. Klik op het tabblad Datadetails en klik vervolgens op de datakwaliteitswaarschuwing om de details van de waarschuwing te bekijken.

![Zie Details van datakwaliteitswaarschuwing](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/dm_data_details_dqw.png)

### Datakwaliteitswaarschuwingen met hoge zichtbaarheid

Wanneer een datakwaliteitswaarschuwing als belangrijk wordt aangemerkt door bijvoorbeeld de eigenaar van het data-item of een beheerder:

- Verschijnt er een melding wanneer iemand een gepubliceerde weergave opent waarin de betrokken data worden gebruikt, met een link naar het deelvenster Datadetails:  
      
    ![Informatiebericht over datakwaliteitswaarschuwing verschijnt in de weergave](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/dm_dqw_hv_alert.png)
- In het deelvenster Datadetails (en elders in Tableau) wordt de zichtbaarheid van de waarschuwing vergroot door een geel waarschuwingssymbool te gebruiken:  
      
    ![Datakwaliteitswaarschuwing met hoge zichtbaarheid in het deelvenster Datadetails](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/dm_dqw_hv_datadet.png)

### Velden kunnen upstream-beschrijvingen tonen

Als een veld dat in een weergave wordt gebruikt geen beschrijving in de werkmap heeft, kan Catalog de beschrijving van het veld of de kolom upstream daarvan opzoeken en weergeven, als die bestaat. Als een gepubliceerde databron zich upstream bevindt en een beschrijving voor dit veld heeft, wordt in het deelvenster Datadetails die veldbeschrijving weergegeven. Als dit niet het geval is, toont dit veld de beschrijving van de kolom waarnaar het veld verwijst in de upstream-tabel.

Wanneer een veld de beschrijving krijgt van een upstream-bron, verschijnt er een informatiepictogram naast Beschrijving, waarin wordt aangegeven waar de beschrijving vandaan kwam.

![De tekst van het informatiepictogram beschrijft waar de beschrijving vandaan komt](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/dm_data_details_description.png)

Sommige velden, zoals een berekend veld, groepsveld of ingesteld veld, bieden geen ondersteuning voor het tonen van een beschrijving van een upstream-bron. Bovendien bieden werkmappen en databronnen geen ondersteuning voor het weergeven van beschrijvingen van upstream-velden of kolommen.

Zie "Beschrijvingen toevoegen of bewerken" in [Webinhoud beheren](https://help.tableau.com/current/pro/desktop/nl-nl/qs_content_page.htm#add-or-edit-descriptions) voor informatie over het toevoegen van beschrijvingen.

## Andere artikelen in deze sectie
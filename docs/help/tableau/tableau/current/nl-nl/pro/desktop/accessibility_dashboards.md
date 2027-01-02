---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ed38107fea850907a2b3da61b6b89599cb23fca8c305365f34d0bfe1318c0364
title: Dashboards voor toegankelijkheid maken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/accessibility_dashboards.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/accessibility_dashboards.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 37eb9a0535d5f0fd300c66fd6cd865b46d9775df6e7a08e10bfa559cc212ac01
description: Build WCAG 2.2 AA-compliant dashboards with keyboard navigation, focus order, and accessible formatting.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Toegankelijke dashboards maken

Met Tableau kunt u dashboards maken die voldoen aan de richtlijnen voor toegankelijkheid van webinhoud (WCAG 2.2 AA). Dit is nuttig als u uw dashboards voor zoveel mogelijk mensen toegankelijk wilt maken of als uw werk moet voldoen aan de vereisten van [US Section 508](https://www.section508.gov/) of andere wet- en regelgeving met betrekking tot toegankelijkheid.

Een toegankelijk dashboard maken:

1. Maak een dashboard in Tableau Desktop of in webauthoring op Tableau Server of Tableau Cloud
2. Publiceer en integreer dat dashboard op een webpagina die voldoet aan de richtlijnen voor toegankelijkheid van webinhoud (WCAG 2.2 AA)

In dit onderwerp komt het volgende aan bod: hoe schermlezers gebruikers kunnen helpen bij het navigeren door dashboards, de volgorde waarin objecten of weergaven in een dashboard worden gelezen, welke items toegankelijk zijn en hoe een bestaand dashboard toegankelijker kan worden gemaakt.

## Dashboardnavigatie via het toetsenbord en de focusvolgorde

Tableau beschikt over sneltoetsen waarmee gebruikers kunnen navigeren met alleen een toetsenbord. Zie, [Toetsenbordtoegankelijkheid voor Tableau op het web](https://help.tableau.com/current/pro/desktop/nl-nl/access_keyboard_navigation.htm) voor meer informatie.

Houd er bij het maken van een dashboard rekening mee dat schermlezers weergaven of objecten in een dashboard lezen in de volgorde waarin deze zijn toegevoegd. Als uw dashboard bijvoorbeeld een tekstobject bevat met verklarende informatie over het dashboard, voegt u dit object eerst aan uw dashboard toe.

U kunt de dashboardhiërarchie ook rechtstreeks in de XML bewerken. Zie het Tableau-communitybericht [Hoe kan ik de focusvolgorde van de weergaven en objecten in een dashboard instellen?](https://community.tableau.com/nl-nl/s/question/0D54T00000C6USYSA3/how-can-i-set-the-focus-order-of-the-views-and-objects-in-a-dashboard) voor meer informatie.

## Toegankelijke dashboards maken

Veel items en objecten in de Tableau-werkruimte ondersteunen toetsenbordnavigatie en zijn compatibel met ondersteunende technologieën zoals schermleessoftware. U kunt de volgende items gebruiken op een dashboard dat u toegankelijk wilt maken:

- [Voeg dashboardobjecten toe en stel de bijbehorende opties in](https://help.tableau.com/current/pro/desktop/nl-nl/dashboards_create.htm#Add_objects)
    
    - Tekstobjecten
    - Webpaginaobjecten
    - Knopobjecten
    - Afbeeldingsobjecten
- Werkbalk
- Dashboardtitels
- Weergaven, en wel specifiek:
    - Titel
    - Tabbladen van werkmappen
    - Venster Data weergeven
    - Bijschriften (indien zichtbaar)
    - Categorische legenda's
    - Filters met één en meerdere waarden
        
        ![Verschillende elementen van Tableau waar toegankelijkheidsprincipes kunnen worden toegepast, aangeduid door nummer 1-8.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/accessibility_callout1.png)

Zie [Dataweergaven maken voor toegankelijkheid](https://help.tableau.com/current/pro/desktop/nl-nl/accessibility_overview.htm) voor meer informatie over weergaven

**Opmerking**: interactiviteit in een weergave (selectie markeren, knopinfo, enz.) is niet toegankelijk.

## Walk-through: bestaande dashboards toegankelijker maken

Hier beginnen we met een voltooide werkmap en werken we terug om deze toegankelijker te maken.

![Een staafdiagram met een tijdreeks geeft de verkoop van de superstore weer op productcategorie en regio, met interactieve selectievakjes voor het filteren op categorie en jaar.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/access_dashboard1.png)

Teneinde deze werkmap toegankelijker te maken, gaan we:

1. [Toegankelijkheid instellen op dashboard- en werkmapniveau](#Format)
2. [Markeringen aggregeren en reduceren](#Aggregat)
3. [Overbodige informatie elimineren](#Eliminat)
4. [Kleur en vorm gebruiken om markeringen te onderscheiden](#Use)
5. [Filters gebruiken om het aantal markeringen in een weergave te verminderen](#Use2)
6. [Bijschriften en legenda's toevoegen](#Add)

Dit dashboard is ontworpen om de totale verkoop voor elke verkoopregio en elk producttype weer te geven. Het lijndiagram onderaan het dashboard toont de maandelijkse verkopen per producttype. De auteur van dit dashboard wilde kleur gebruiken om het dashboard te stylen in de kenmerkende kleuren groen en grijs van het bedrijf Superstore.

Helaas leveren verschillende functies van dit dashboard toegankelijkheidsproblemen op voor gebruikers, waaronder het schema van de bedrijfskleuren. De volgende stappen illustreren enkele manieren om dit dashboard toegankelijker te maken.

### Toegankelijkheid instellen op dashboard- en werkmapniveau

De groene tekst op een grijze achtergrond heeft niet voldoende contrast voor gebruikers die visueel contrast niet goed waarnemen. We gaan de achtergrond wit maken en de tekstkleuren in het diagram veranderen in zwart om het contrast zo hoog mogelijk te maken.

Werk de kleur van de dashboardarcering bij door Dashboardarcering in het menu **Opmaak>Dashboard** te wijzigen in **Geen**.

![Het dialoogvenster Dashboard opmaken bevat een reeks opties waarmee u de weergave van het dashboard kunt aanpassen, zoals onder andere arcering, lettertype en uitlijning.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/access_dashboard2.png)

Voor wijzigingen in de tekstopmaak kunnen we de opmaak op elk werkblad handmatig wijzigen. Maar dat kost veel tijd. Dit dashboard heeft slechts twee weergaven, maar vaak bevatten dashboards er meer.

Selecteer **Opmaak>Werkmap** en wijzig **Lettertypen>Alles** in **Zwart** om de tekst op het dashboard in te stellen op zwart

![Een dialoogvenster met een bereik lettertypekleuren in het palet Tableau Light.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/access_dashboard3.png)

Hierdoor wordt de lettertypekleur op elk blad van deze werkmap gewijzigd in zwart. Dat wordt vervolgens ook toegepast op de weergaven in het dashboard. Zie [Kleurcontrast en waarom u dit zou moeten heroverwegen](https://www.smashingmagazine.com/2014/10/color-contrast-tips-and-tools-for-accessibility/) voor informatie van derden over kleurcontrast.

<table style="width: 100%;"><colgroup><col style="width: 491px;"><col></colgroup><tbody><tr><td>Minder toegankelijk - laag contrast</td><td>Toegankelijker - hoger contrast</td></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/nl-nl/Img/access_dashboard_color2.png" alt="Een staafdiagram met een tijdreeks illustreert de verkoop van de superstore voor verschillende productcategorieën en regio's, met een kleurcode voor elk product."></td><td><img src="https://help.tableau.com/current/pro/desktop/nl-nl/Img/access_dashboard_color.png" alt="Een lijndiagram met een tijdreeks geeft de maandelijkse verkoop van tien producten gedurende een periode van vier jaar weer, terwijl een staafdiagram een uitgebreid overzicht biedt van de verkoop per productcategorie en regio."></td></tr></tbody></table>

Zie [Opvulling, randen en achtergrondkleuren rond items toevoegen](https://help.tableau.com/current/pro/desktop/nl-nl/dashboards_organize_floatingandtiled.htm#Add) voor meer informatie over het toevoegen van achtergrondkleuren rond items.

### Markeringen aggregeren en reduceren

Het kan zijn dat u veel informatie wilt communiceren via uw dashboard of weergave. Een volgepakte weergave met veel markeringen, zoals het staafdiagram bovenaan onze weergave, kan echter moeilijk te begrijpen zijn met een schermlezer of toetsenbord.

In de hoofdweergave van ons dashboard worden meer dan 5000 markeringen getoond, omdat elke staaf in het diagram de naam van elk product in die categorie bevat. Als in een weergave meer dan 1000 markeringen worden gebruikt, wordt de weergave gerenderd op de server in plaats van in de browser. Op de server gerenderde weergaven bieden geen ondersteuning voor WCAG-conformiteit. Beperk het aantal markeringen en gebruik alleen de markeringen die de belangrijkste datapunten benadrukken.

U kunt deze weergave toegankelijker maken door van het gestapelde staafdiagram een staafdiagram te maken. Dat doet u door het veld **Productnaam** te verwijderen uit **Details**. Hierdoor wordt het aantal markeringen in de weergave teruggebracht van ruim 5000 naar 68.

<table><tbody><tr><th style="text-align: left;">Minder toegankelijk - te veel markeringen</th><th style="text-align: left;">Toegankelijker - geaggregeerde weergave</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/nl-nl/Img/access_dashboard4.png" alt="Een horizontaal gestapeld staafdiagram met verkoopdata per regio en productcategorie, met kleurcodes voor de verkoop van elk product."><p>&nbsp;</p></td><td><img src="https://help.tableau.com/current/pro/desktop/nl-nl/Img/access_dashboard5.png" alt="Een horizontaal gestapeld staafdiagram met verkoopdata per regio en productcategorie, met kleurcodes voor de verkoop van elk product."></td></tr></tbody></table>

In het venster Data weergeven (standaard ingeschakeld) ziet u ook de onderliggende data voor de markeringen. U kunt de data van die pagina downloaden naar een toegankelijke toepassing en ze zo weergeven.

Om de cognitieve overbelasting te verminderen en het aantal markeringen in het veld nog verder terug te dringen, kunnen we groepen met verwante leden in een veld maken. Een groep vergelijkbare producten maken:

1. Klik met de rechtermuisknop op het veld en selecteer **Maken** \> **Groep**.  
    ![Een veld in het deelvenster Data met een contextmenu waarin wordt aangegeven waar velden kunnen worden gegroepeerd of een berekend veld kan worden gemaakt.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ad-hoc4.png)
2. Selecteer in het dialoogvenster Groep maken de verschillende leden die u wilt groeperen en klik op **Groeperen**.

Zie [Uw data groeperen](https://help.tableau.com/current/pro/desktop/nl-nl/sortgroup_groups_creating.htm)voor meer informatie over groeperen. De weergave vóór het groeperen en aggregeren (links) en daarna (rechts):

<table><tbody><tr><th style="text-align: left;">Minder toegankelijk - te veel markeringen</th><th style="text-align: left;">Toegankelijker - geaggregeerde en gegroepeerde weergave</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/nl-nl/Img/access_dashboard4.png" alt="Een horizontaal gestapeld staafdiagram met verkoopdata per regio en productcategorie, met kleurcodes voor de verkoop van elk product."></td><td><img src="https://help.tableau.com/current/pro/desktop/nl-nl/Img/access_dashboard6.png" alt="Een horizontaal gestapeld staafdiagram met verkoopdata per regio en productcategorie, met segmenten met een kleurcode voor elk product."></td></tr></tbody></table>

Zie [Houd het simpel](https://help.tableau.com/current/pro/desktop/nl-nl/accessibility_create_view.htm#SimpleAggregated) in [Weergaven voor toegankelijkheid maken](https://help.tableau.com/current/pro/desktop/nl-nl/accessibility_create_view.htm) voor voorbeelden en informatie over hoe u dit type weergave kunt maken.

### Overbodige informatie elimineren

Het geaggregeerde en gegroepeerde staafdiagram vermindert de cognitieve overbelasting voor gebruikers, maar gebruikt nog steeds kleur om betekenis over te brengen waar kleur niet nodig is. Omdat de grootte van elke staaf al de verkoopcijfers vertegenwoordigt, hoeft het verkoopveld niet in kleur te worden weergegeven op de kaart Markeringen. Als u kleur verwijdert, wordt ook de kleurlegenda verwijderd die de schermlezer leest.

<table><tbody><tr><th style="text-align: left;">Minder toegankelijk - onnodige markeringen</th><th style="text-align: left;">Toegankelijker - onnodige markeringen verwijderd</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/nl-nl/Img/access_dashboard6.png" alt="Een horizontaal gestapeld staafdiagram met verkoopdata per regio en productcategorie, met segmenten met een kleurcode voor elk product."></td><td><img src="https://help.tableau.com/current/pro/desktop/nl-nl/Img/accessible_dashboard7.png" alt="Een horizontaal staafdiagram illustreert de verkoop per productcategorie in vier regio's."></td></tr></tbody></table>

### Kleur en vorm gebruiken om markeringen te onderscheiden

Het lijndiagram in dit dashboard bevat markeringen die alleen op kleur te onderscheiden zijn, waardoor mensen met kleurenblindheid deze niet goed van elkaar kunnen onderscheiden. Het lijnpad biedt nuttige informatie over de positie, maar de kleuren maken geen duidelijk onderscheid tussen de lijnmarkeringen.

![Met een lijndiagram kunt u de maandelijkse verkoop van verschillende producttypen weergeven.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/access_dashboard7.png)

Maak dit lijndiagram toegankelijker door het palet **Kleurenblind** toe te passen en vormen toe te voegen om de betekenis van de boodschap van de kleuren te versterken.

Het palet Kleurenblind toepassen:

1. Selecteer **Kleur** op de kaart **Markeringen**.
2. Selecteer **Kleurenblind** in het menu **Kleurenpalet**.
    
    ![Een dialoogvenster voor het bewerken van kleuren met het kleurenpalet Kleurenblind geselecteerd, waarin u een data-item en een kleur kunt kiezen die op het geselecteerde data-item moeten worden toegepast.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/access_dashboard8.png)
3. Selecteer **Palet toewijzen** en **Toepassen** om het op de weergave toe te passen.

Als u naast kleur ook vormen aan uw lijndiagram wilt toevoegen, maakt u een combinatiediagram of diagram met dubbele assen:

1. Houd Control (Command op een Mac) ingedrukt en sleep het veld in de container **Rijen** om het te kopiëren en rechts van het eerste veld te plaatsen. Er worden nu twee tabbladen op uw kaart Markeringen gemaakt, één voor elk veld op de container Rijen.
2. Selecteer op de kaart Markeringen het onderste tabblad, getiteld **\[Veldnaam (2)\]**. Selecteer **Vorm** in het vervolgkeuzemenu op de kaart Markeringen.  
    ![Vervolgkeuzemenu van de kaart Markeringen met opties voor het markeringstype, waaronder vorm, staaf, lijn, gebied, vierkant, cirkel, tekst, kaart, taart, Gantt-staaf, veelhoek en dichtheid.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/access_dashboard10.png)
3. Selecteer de markering Kleur rechts van de veldnaam en selecteer Vorm.
4. ![De coderingsopties voor de kaart Markeringen, waaronder vorm, kleur, grootte, label, details en knopinfo.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/access_dashboard11.png)

Hierdoor worden afzonderlijke vormen gemaakt voor elk van de markeringen in het veld. Er zijn nu twee verschillende grafieken: een lijndiagram met kleuren en een spreidingsdiagram met vormen.

Als u deze twee diagrammen wilt samenvoegen tot een diagram met dubbele assen, selecteert u in de container Rijen eerst het veld aan de rechterkant en vervolgens **Dubbele as**. Zie [Een combinatiediagram maken](https://help.tableau.com/current/pro/desktop/nl-nl/qs_combo_charts.htm) voor meer informatie over combinatiediagrammen.

<table><tbody><tr><th style="text-align: left;">Niet goed toegankelijk</th><th style="text-align: left;">Toegankelijker - palet Kleurenblind en vormen</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/nl-nl/Img/access_dashboard13.png" alt="Lijndiagram met de maandelijkse verkoop per productcategorie."></td><td><img src="https://help.tableau.com/current/pro/desktop/nl-nl/Img/access_dashboard14.png" alt="Lijndiagram met de maandelijkse verkoop per producttype, met afzonderlijke lijnen voor elke productcategorie."></td></tr></tbody></table>

Het diagram is verbeterd, maar de lijnkleuren en -vormen beginnen zich te herhalen nadat de tiende markering is aangebracht. Daardoor wordt de weergave onoverzichtelijk en moeilijk te begrijpen, wat leidt tot cognitieve overbelasting. Laten we dit oplossen door filters en legenda's toe te voegen.

### Filters gebruiken om het aantal markeringen in een weergave te verminderen

Met filters kunt u het aantal markeringen in de weergave beperken, zodat gebruikers alleen zien wat u wilt dat ze zien.

U kunt de volgende filtermodi tonen, zodat gebruikers kunnen bepalen welke data in de weergave worden weergegeven. Tableau ondersteunt momenteel de volgende filtermodi voor WCAG-conformiteit:

- **Eén waarde (lijst)**: een filter met keuzerondjes. Er kan slechts één item tegelijk worden geselecteerd. Gebruikers filters met één waarde geven, is een uitstekende manier om het aantal markeringen in de weergave te verminderen.
- **Meerdere waarden (lijst)**: een filter met een lijst met items (met selectievakjes) die tegelijkertijd kunnen worden geselecteerd. Met filters met meerdere waarden kunnen meer markeringen tegelijkertijd worden weergegeven.
    
    ![Twee vervolgkeuzemenu's: de eerste is een lijst met één waarde voor de productcategorie en de tweede is een lijst met meerdere waarden voor de besteldatum van het product.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/access_filters_list.png)
- **Eén waarde (vervolgkeuzelijst)**: een filter met een vervolgkeuzelijst met items. Er kan slechts één item tegelijk worden geselecteerd. Gebruikers filters met één waarde geven, is een uitstekende manier om het aantal markeringen in de weergave te verminderen.
- **Meerdere waarden (vervolgkeuzelijst)**: een filter met een vervolgkeuzelijst met items die tegelijkertijd kunnen worden geselecteerd. Met filters met meerdere waarden kunnen meer markeringen tegelijkertijd worden weergegeven.
    
    ![Twee vervolgkeuzemenu's, de ene Eén waarde (vervolgkeuzelijst) voor de productcategorie en de andere Meerdere waarden (vervolgkeuzelijst) voor het jaar van de besteldatum.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/access_filters_dropdown.png)

Klik met de rechtermuisknop op het veld dat u als filter wilt gebruiken en selecteer vervolgens Filter tonen om een filter weer te geven.

![Contextmenu voor een veld in het deelvenster Data met Toevoegen aan blad geselecteerd.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/access_showfilter_date.png)

Als u de filtermodus wilt selecteren, selecteert u in het vervolgkeuzemenu Filter Eén waarde (lijst), Eén waarde (vervolgkeuzelijst), Meerdere waarden (lijst) of Meerdere waarden (vervolgkeuzelijst).

![Contextmenu Filter met een lijst met filteropties, waaronder één waarde, meerdere waarden, alleen relevante waarden, alle waarden in de database, waarden opnemen en waarden uitsluiten.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/access_selectfiltertype.png)

Aangezien het lijndiagram een lijst met enkelvoudige waarden is, kunnen we de optie Alle uit het filter verwijderen. Selecteer in het vervolgkeuzemenu voor het filter Aanpassen en schakel de optie Waarde van Alle tonen uit.

![Een contextmenu Filter met de optie Waarde 'Alle' tonen geselecteerd.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/access_hideshowall.png)

Het aantal markeringen in de weergave wordt verlaagd om cognitieve overbelasting voor dashboardklanten te voorkomen.

<table><tbody><tr><th style="text-align: left;">Minder toegankelijk - te veel markeringen</th><th style="text-align: left;">Toegankelijker - minder markeringen in de weergave</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/nl-nl/Img/access_dashboard14.png" alt="Lijndiagram met de maandelijkse verkoop per producttype, met afzonderlijke lijnen voor elke productcategorie."></td><td><img src="https://help.tableau.com/current/pro/desktop/nl-nl/Img/access_dashboard15.png" alt="Lijndiagram met de maandelijkse verkooptrends per productcategorie, met afzonderlijke lijnen voor Accessoires, Kopieerapparaten, Machines, Telefoons en Technologie."></td></tr></tbody></table>

Zie [Filters gebruiken om het aantal markeringen in een weergave te verminderen](https://help.tableau.com/current/pro/desktop/nl-nl/accessibility_create_view.htm#UseFiltersInViews) voor meer informatie.

U kunt de visualisatie ook als volgt overzichtelijker maken

### Bijschriften en legenda's toevoegen

Ten behoeve van de duidelijkheid voor gebruikers kunnen we een **Tekstobject** met een beschrijving van het dashboard en instructies over het omgaan met interacties toevoegen. We kunnen dan ook het gebruik uitleggen van de filters en de legenda's. Een tekstobject toevoegen:

1. Pak Tekst uit het menu Objecten en sleep deze naar het dashboard.  
    ![Verschillende dashboardobjecten, waaronder tekst, afbeeldingen, webpagina's, knoppen en extensies.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/access_dashboard16.png)
2. Gebruik het venster **Tekst bewerken** om tekst toe te voegen die het doel van het dashboard aangeeft en uitlegt hoe u het kunt gebruiken.

U kunt ook diagrambijschriften aan het dashboard toevoegen. De standaard bijschrifttekst geeft een samenvatting van de weergave, maar u kunt deze tekst naar wens aanpassen om een betere context te bieden. Daartoe klikt u op een diagram in het dashboard en selecteert u **Bijschrift** in het vervolgkeuzemenu **Meer opties**.

![Een uitgebreide lijst met acties die in een dashboard op een werkblad kunnen worden uitgevoerd, zoals naar het werkblad navigeren, het werkblad dupliceren, de weergave ervan aanpassen, titels, legenda's, filters of highlighters toevoegen, het paginabesturingselement of de weergavewerkbalk weergeven, het werkblad gebruiken als filter, acties negeren, het werkblad configureren als zwevend, de indelingscontainer selecteren of het werkblad verwijderen van het dashboard.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/access_dashboard18.png)

Ten slotte kunnen we de legendatitels bijwerken zodat ze verwijzen naar de bijbehorende diagrammen. Ook kunnen we de hoeveelheid overtollige tekst verminderen die schermlezers consumeren. Dubbelklik daartoe op de titel van de legenda of klik met de rechtermuisknop en selecteer **Titel bewerken** om tekst toe te voegen of te bewerken in het venster **Filtertitel bewerken**.

Het resultaat is een dashboard dat een uitleg van het dashboard en de diagrambijschriften bevat zonder overbodige tekst voor gebruikers.

![Een staafdiagram en een lijndiagram geven respectievelijk de verkoop van de superstore per productcategorie en regio en de maandelijkse verkoop per producttype weer.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/access_dashboardafter.png)

## Het dashboard publiceren en insluiten

Nadat u uw weergaven hebt gemaakt, gaat u als volgt te werk om ze WCAG-conform te maken:

- Publiceer weergaven naar Tableau Server of Tableau Cloud en sluit de weergave vervolgens in op een WCAG-compatibele webpagina. Zie [Uitgebreide stappen voor het publiceren van een werkmap](https://help.tableau.com/current/pro/desktop/nl-nl/publish_workbooks_howto.htm) voor meer informatie over het publiceren van een weergave.
- Webbewerking wordt niet ondersteund in WCAG-conforme weergaven, dus de machtigingen voor webbewerking moeten worden uitgeschakeld in de gepubliceerde werkmap.
- Verberg in de ingesloten weergaven de knoppen Aangepaste weergaven, Abonnementen en Waarschuwingen op de werkbalk.
- Zorg ervoor dat gebruikers toegangsrechten hebben tot de ingesloten weergaven en dat ze de onderliggende data kunnen bekijken in het venster Data weergeven.

Zie [De weergave publiceren en insluiten](https://help.tableau.com/current/pro/desktop/nl-nl/accessibility_create_view.htm#Publish) in Weergaven voor toegankelijkheid maken voor meer informatie over elk van deze stappen.
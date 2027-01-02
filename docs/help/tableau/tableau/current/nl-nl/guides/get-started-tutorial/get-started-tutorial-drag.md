---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2ee8ce955dfa7b97b386e247f67863811d3ffd6f0d8f2ffa82b2dd1b3b6e17f8
title: "Stap 2: slepen en neerzetten voor een eerste indruk"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/guides/get-started-tutorial/get-started-tutorial-drag.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/nl-nl/get-started-tutorial-drag.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d708779b40dfccbba6fca314ce0757b2a1286db999fe1756b400933e37f0eb61
description: "Tutorial step 2: drag and drop fields to build visualizations and take a first look at your data."
---
[Doorgaan naar hoofdinhoud](#main-content)

# Stap 2: slepen en neerzetten voor een eerste indruk

## Een weergave maken

U wilt gaan bepalen wat de belangrijkste verbeterpunten zijn, maar waar moet u beginnen?Met vier jaar aan data besluit u om in te zoomen op de data voor totale verkopen om te zien wat u vindt.Begin met het maken van een eenvoudig diagram.

Zie [Navigeren door de werkruimte in Tableau Desktop](https://www.tableau.com/nl-nl/learn/tutorials/on-demand/navigating-workspace-tableau-desktop?playlist=509089) voor gerelateerde bronnen en video's.

Meer informatie: begrippen in deze sectie

<table class="table--plain"><colgroup><col style="width: 194px;"><col style="width: 677px;"></colgroup><tbody><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><b>Begrip</b></td><td class="BodyD-Column1-Body1"><b>Beschrijving</b></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Aggregatie versus granulariteit</td><td class="BodyD-Column1-Body2"><p>Aggregatie is hoe data op rijniveau worden samengevoegd tot een hogere categorie, zoals de <i>som</i> van de verkopen of de <i>gemiddelde</i> winst.Tableau doet dit automatisch, zodat u data kunt opsplitsen tot het detailniveau waarmee u wilt werken.</p><p>Granulariteit geeft aan hoe gedetailleerd de data zijn. Datums kunnen bijvoorbeeld een granulariteit hebben van dagen, maanden, jaren, enzovoort.</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Dimensie versus meetwaarde</td><td class="BodyD-Column1-Body1"><p>Dimensies zijn kwalitatieve data, zoals een naam of datum.Standaard classificeert Tableau data die kwalitatieve of categorische informatie bevatten automatisch als een dimensie, bijvoorbeeld elk veld met tekst of Booleaanse waarden (True/False).Deze velden worden doorgaans weergegeven als kolomkoppen voor rijen met data, zoals Klantnaam of Besteldatum, en bepalen ook het detailniveau dat in de weergave wordt getoond.</p><p>Meetwaarden zijn kwantitatieve numerieke data.Standaard behandelt Tableau elk veld dat dit soort data bevat als een meetwaarde, bijvoorbeeld verkooptransacties of winst.Data die als een meetwaarde worden geclassificeerd, kunnen worden geaggregeerd op basis van een bepaalde dimensie, bijvoorbeeld: <i>totale verkoop per regio</i>, met<i>verkoop</i> als meetwaarde, <i>totaal</i> (of som) als aggregatie, en <i>regio</i> als dimensie.</p></td></tr><tr class="Body-Body2"><td class="BodyB-Column1-Body2">Continu versus discreet</td><td class="BodyA-Column1-Body2"><p>Continue velden kunnen een oneindig aantal waarden bevatten.Dit kunnen een reeks waarden, zoals verkopen binnen een bepaald datumbereik of hoeveelheden zijn.Continue velden zijn groen gekleurd in Tableau.</p><p>Discrete velden bevatten een eindig aantal waarden, zoals land, staat of klantnaam.Discrete velden zijn blauw gekleurd in Tableau.</p></td></tr></tbody></table>

**Meer over dimensies en meetwaarden** in de [leerbibliotheek](https://help.tableau.com/current/guides/get-started-tutorial/nl-nl/get-started-tutorial-next.htm).

Meer informatie: bedieningselementen en onderdelen van de Tableau-werkruimte

In dit gedeelte sleept u velden naar de containers Kolommen en Rijen. Ook werkt u met de kaart Markeringen.In de onderstaande afbeelding ziet u een aantal besturingselementen en onderdelen van de werkruimte die u zult gebruiken.

![Een overzicht van werkruimteonderdelen](/tableau/current/nl-nl/guides/get-started-tutorial/nl-nl/Img/gs_Drag28.png)

<table class="table--plain"><colgroup><col style="width: 306px;"><col></colgroup><tbody><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><b>Onderdeel</b></td><td class="BodyD-Column1-Body1"><b>Beschrijving</b></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2"><p style="font-weight: normal;"><b>A</b>Ongedaan maken</p></td><td class="BodyD-Column1-Body2"><p>In Tableau kunt u vrijelijk experimenteren met uw data.U kunt altijd teruggaan naar waar u begon met de knop <span class="uicontrol">Ongedaan maken</span>.Met deze knop kunt u de laatste actie die u hebt uitgevoerd in uw werkmap ongedaan maken.</p><p>U kunt de actie Ongedaan maken een onbeperkt aantal keren uitvoeren, tot aan de laatste keer dat u een werkmap hebt geopend, zelfs nadat u deze hebt opgeslagen.<br></p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><p><b>B</b>Het deelvenster Data</p></td><td class="BodyD-Column1-Body1"><p>Toont de naam van de databron die in de weergave is opgenomen, samen met de beschikbare velden.Velden kunnen worden gegroepeerd op basis van hun brontabel of op basis van de map.</p><p><b>Meer over het deelvenster Data</b> in de <a href="https://help.tableau.com/current/guides/get-started-tutorial/nl-nl/get-started-tutorial-next.htm">leerbibliotheek</a>.</p></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2"><p><b>C</b> and <b>D</b>Kaarten en containers</p></td><td class="BodyD-Column1-Body2"><p>Kaarten zijn containers voor de verschillende besturingselementen die beschikbaar zijn in Tableau.Containers zijn een soort kaartbeheer.Wanneer u velden vanuit het deelvenster <b>Data</b> naar de containers Kolommen of Rijen sleept, worden de data toegevoegd als een kolom of rij op de assen in uw weergave.</p><p>Wanneer u velden vanuit het deelvenster <b>Data</b> naar de kaart Markeringen sleept, kunt u visuele eigenschappen zoals type, kleur, grootte en vorm beheren.Alleen de markeringen in uw weergave worden hierdoor beïnvloed, de assen veranderen niet.</p><p><b>Meer over kaarten en containers</b> in de <a href="https://help.tableau.com/current/guides/get-started-tutorial/nl-nl/get-started-tutorial-next.htm">leerbibliotheek</a>.</p></td></tr><tr class="Body-Body1"><td class="BodyB-Column1-Body1"><p><b>E</b>Kaarten tonen/verbergen</p></td><td class="BodyA-Column1-Body1"><p>Hebt u per ongeluk een kaart verborgen die u nu nodig hebt?Geen probleem.Vrijwel alles in de Tableau-werkruimte kan worden in- of uitgeschakeld, zodat u over een maximale ruimte beschikt om uw visualisaties te maken.</p><p>Als u kaarten als <span class="uicontrol">Pagina's</span>, <span class="uicontrol">Filters</span> of <span class="uicontrol">Legenda's</span> wilt tonen of verbergen, klikt u op de vervolgkeuzepijl op de knop <span class="uicontrol">Kaarten tonen/verbergen</span><img src="https://help.tableau.com/current/guides/get-started-tutorial/nl-nl/Img/gs_Drag30.png" alt="Het pictogram Kaarten tonen/verbergen"> op de werkbalk en schakelt u het vinkje voor de kaart in of uit.</p><p>U kunt het deelvenster <b>Data en analyses</b> zelfs samenvouwen naar de linkeronderhoek van de werkruimte door op de knop <span class="uicontrol">Minimaliseren</span><img src="https://help.tableau.com/current/guides/get-started-tutorial/nl-nl/Img/gs_Drag29.png" alt="Het deelvenster Data en analyses minimaliseren"> in de rechterbovenhoek van het deelvenster te klikken.Klik nogmaals op de knop om het deelvenster te herstellen zoals het was.</p></td></tr></tbody></table>

1. Sleep **Besteldatum** vanuit het deelvenster **Data** naar de container **Kolommen**.
    
    **Opmerking:** als u Besteldatum naar de container **Kolommen** sleept, maakt Tableau voor elk jaar in uw dataset een kolom.Onder elke kolom staat een indicator met Abc.Dit betekent dat u tekst of numerieke gegevens hierheen kunt slepen, net als in een Excel-spreadsheet.Als u Verkoop naar dit gebied sleept, maakt Tableau een kruistabel (zoals een spreadsheet) en geeft het de verkooptotalen voor elk jaar weer.
2. Sleep **Verkoop** vanuit het deelvenster **Data** naar de container **Rijen**.
    
    Tableau genereert het volgende diagram met de verkopen samengevoegd tot een som (geaggregeerd).U kunt de totale geaggregeerde verkopen per jaar bekijken, gesorteerd op besteldatum.

![Lijndiagram dat Besteldatum gebruikt voor de container Kolommen en SUM(Verkoop) voor de container Rijen](/tableau/current/nl-nl/guides/get-started-tutorial/nl-nl/Img/gs_Drag1.png)

_Wanneer u voor het eerst een weergave maakt die een tijdwaarde bevat (in dit geval besteldatum), genereert Tableau automatisch een lijndiagram._

Uit dit lijndiagram blijkt dat de verkoopcijfers er goed uitzien en dat ze in de loop van de tijd lijken te stijgen.Dat is weliswaar goed nieuws, maar u weet nog niet echt welke producten het meest verkopen en of er producten zijn die beter presteren dan andere.Omdat u nog maar net bent begonnen, besluit u om verder te kijken en te zien wat u nog meer kunt ontdekken.

Meer informatie: uw opties bekijken

Als u snel van diagramtype wilt wijzigen, selecteert u het vervolgkeuzemenu op de kaart **Markeringen**.

Voor een vlakdiagram kunt u bijvoorbeeld **Vlak** selecteren.

![Diagramtypen die worden vermeld in het menu Markeringen](/tableau/current/nl-nl/guides/get-started-tutorial/nl-nl/Img/gs_Drag2.png)

Tableau ondersteunt veel verschillende diagramtypen, ook wel markeringstypen genoemd.Zie **Meer over markeringstypen** in de [leerbibliotheek](https://help.tableau.com/current/guides/get-started-tutorial/nl-nl/get-started-tutorial-next.htm) voor meer informatie.

**Opmerking:** voordat u verdergaat met de zelfstudie, moet u ervoor zorgen dat uw diagramtype weer is ingesteld op **Automatisch**.

Controleer uw werk. Bekijk 'Een weergave maken' in actie

_Klik op de afbeelding om de animatie opnieuw af te spelen_  

**Opmerking**: Details in deze gif komen mogelijk niet exact overeen met wat u op uw scherm ziet.

## Uw weergave verfijnen

Om meer inzicht te krijgen in welke producten de totale verkopen genereren, kunt u proberen meer data toe te voegen.Begin met het toevoegen van productcategorieën om op een andere manier naar de verkooptotalen te kijken.

1. Sleep **Categorie** vanuit het deelvenster **Data** naar de container **Kolommen** en plaats het rechts van YEAR(Besteldatum).Mogelijk moet u de hiërarchie Product uitvouwen om het veld Categorie weer te geven.

Uw weergave wordt bijgewerkt naar een staafdiagram.Door een tweede, discrete dimensie aan de weergave toe te voegen, kunt u uw data in discrete delen categoriseren in plaats van ze continu in de loop van de tijd te bekijken.Hiermee maakt u een staafdiagram waarin u de totale verkopen per productcategorie per jaar kunt bekijken.

![Een staafdiagram met Year(Besteldatum) en Categorie in de container Kolommen en SUM(Verkoop) in de container Rijen](/tableau/current/nl-nl/guides/get-started-tutorial/nl-nl/Img/gs_Drag4.png)

Meer informatie: van perspectief veranderen

Als u het staafdiagram horizontaal in plaats van verticaal wilt weergeven, klikt u op de werkbalk op **Rijen en kolommen omwisselen**.

**Opmerking:** maak deze actie ongedaan voordat u verdergaat met de zelfstudie 'Aan de slag'.

![Een staafdiagram met een highlight voor het pictogram Rijen en kolommen omwisselen](/tableau/current/nl-nl/guides/get-started-tutorial/nl-nl/Img/gs_Drag7.png)

Meer informatie: laat me de cijfers zien

U kunt datapuntgegevens bekijken of toevoegen aan uw weergave.In dit voorbeeld geven deze data de exacte verkooptotalen per categorie weer.

Als u gegevens over elk datapunt (of markering) in uw weergave wilt bekijken, beweegt u de cursor over een van de staven om een tooltip weer te geven.De tooltip geeft de totale verkopen voor die categorie weer.Hier ziet u de tooltip voor de categorie Kantoorartikelen voor 2025:

![Een tooltip die de verkopen voor kantoorartikelen in 2021 weergeeft](/tableau/current/nl-nl/guides/get-started-tutorial/nl-nl/Img/gs_Drag5.png)

Als u datapuntgegevens als labels aan uw weergave wilt toevoegen, klikt u op **Markeringslabels tonen** op de werkbalk.Hieronder ziet u de totale verkopen per categorie en per jaar.

**Opmerking:** maak deze actie ongedaan voordat u verdergaat met de zelfstudie 'Aan de slag'.

![Een staafdiagram met een highlight voor het pictogram Markeringslabels tonen](/tableau/current/nl-nl/guides/get-started-tutorial/nl-nl/Img/gs_Drag6.png)

Uw weergave geeft goed de verkopen weer per categorie: meubilair, kantoorartikelen en technologie.Het levert een interessant inzicht op.

Op basis van deze weergave kunt u concluderen dat de verkopen van meubilair sneller groeien dan de verkopen van kantoorartikelen, ook al hebben de kantoorartikelen in 2025 een heel goed jaar gehad.Misschien kunt u uw bedrijf adviseren om de verkoopactiviteiten te richten op meubilair in plaats van op kantoorartikelen?Uw bedrijf verkoopt veel verschillende producten in die categorieën. U hebt dus meer informatie nodig voordat u advies geeft.

Om antwoord te krijgen op die vraag, besluit u om producten per subcategorie te bekijken om te zien welke artikelen het meest worden verkocht.U wilt bijvoorbeeld voor de categorie Meubels details zien over boekenkasten, stoelen, meubilair en tafels.Als u deze data bekijkt, kunt u inzicht krijgen in de verkopen en later in de algehele winstgevendheid. Voeg daarom subcategorieën toe aan uw staafdiagram.

1. Dubbelklik op **Subcategorie** of sleep het naar de container **Kolommen**.

**Opmerking:** u kunt een veld verslepen en neerzetten of erop dubbelklikken om het aan uw weergave toe te voegen, maar wees voorzichtig.Tableau doet aannames over de locatie waar de data moeten worden toegevoegd. Het kan echter zijn dat de data niet op de verwachte plek worden geplaatst.U kunt altijd op Ongedaan maken klikken om het veld te verwijderen, of het wegslepen uit het gebied waar Tableau het heeft geplaatst om opnieuw te beginnen.

Subcategorie is een ander discreet veld.Hiermee wordt een extra koptekst onderaan het scherm gemaakt en er wordt een staaf weergegeven voor elke subcategorie (68 markeringen), uitgesplitst per categorie en jaar.

![Een staafdiagram met Besteldatum, Categorie en Subcategorie in de container Kolommen en SUM(Verkoop) in de container Rijen](/tableau/current/nl-nl/guides/get-started-tutorial/nl-nl/Img/gs_Drag9.png)

Het begint er nu op te lijken, maar het zijn wel heel veel data om te bekijken.In het volgende gedeelte leert u hoe u onder andere kleur en filters toevoegt om de nadruk te leggen op specifieke resultaten.

Meer informatie: een andere weergave gebruiken om productverkopen te vergelijken

Als u wilt bekijken hoe uw producten bijdragen aan de totale verkopen per categorie, biedt Tableau u een andere optie.

Als u **Subcategorie** naar **Kleur** op de kaart Markeringen sleept, maakt u een gestapeld staafdiagram met extra markeringen voor elke subcategorie, die worden aangegeven met een unieke kleur.Tableau geeft aan de rechterkant automatisch een legendakaart weer voor de waarden van de subcategorieën.

**Opmerking:** maak deze actie ongedaan voordat u verdergaat met de zelfstudie 'Aan de slag'.

![Een staafdiagram met Besteldatum en Categorie in de container Kolommen, SUM(Verkoop) in de container Rijen en Subcategorie op Kleur op de kaart Markeringen](/tableau/current/nl-nl/guides/get-started-tutorial/nl-nl/Img/gs_Drag8.png)

Zo ziet u snel hoeveel verkopen elk product bijdraagt aan het totaal voor elke categorie en elk jaar. Ook ziet u in één oogopslag welke subcategorieën een grote en welke een kleine bijdrage leveren.

Subcategorieën worden weergegeven als gestapelde staven in de volgorde waarop ze in de legenda worden vermeld, niet op basis van hun positie op de as Verkoop.

Zo wordt de categorie Boekenkasten in de afbeelding bovenaan elke balk met meubilair weergegeven omdat de categorie Boekenkasten in de legenda boven de categorieën Stoelen, Stoffering en Tafels staat vermeld.De subcategorieën worden in de legenda weergegeven, zodat u ze kunt verplaatsen en uw data op een voor u zinvolle manier kunt bekijken.

Of een gestapeld staafdiagram wel of niet het juiste diagram voor u is, hangt af van het soort analyse dat u wilt uitvoeren.

Controleer uw werk. Bekijk 'Uw weergave verfijnen' in actie

_Klik op de afbeelding om de animatie opnieuw af te spelen_  

**Opmerking**: Details in deze gif komen mogelijk niet exact overeen met wat u op uw scherm ziet.

## Samenvatting van de stap

Deze stap was erop gericht om de data te leren kennen en vragen te stellen over de data om inzichten te verwerven.U hebt het volgende geleerd:

- In een weergave een diagram maken waarmee u graag werkt.
- Velden toevoegen om het juiste detailniveau in uw weergave te realiseren.

Nu bent u klaar om u op de resultaten te richten en specifiekere aandachtsgebieden te bepalen.In het volgende gedeelte leert u hoe u filters en kleuren kunt gebruiken, zodat u de data beter kunt onderzoeken.

Ga verder met [Stap 3: De resultaten focussen](https://help.tableau.com/current/guides/get-started-tutorial/nl-nl/get-started-tutorial-focus.htm).
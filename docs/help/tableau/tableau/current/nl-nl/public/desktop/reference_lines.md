---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: db0f896d1994ce9332247d420765a7f6bc6e69634ad421c3353f955f2b0a927a
title: Referentielijnen, -banden, -distributies en -vakken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/reference_lines.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/reference_lines.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a4d2bd6797dfd96a96513cec00adeb50ccfae177073c3d4fc36551fa4006ccf2
description: Add reference lines, bands, distributions, and box plots to a continuous axis.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Referentielijnen, -banden, -distributies en -vakken

U kunt een referentielijn, -band, -distributie of -boxplot toevoegen om een specifieke waarde, regio of bereik op een continue as te identificeren.Als u bijvoorbeeld de maandelijkse verkoopcijfers van verschillende producten analyseert, voeg dan een referentielijn toe voor de gemiddelde verkoopcijfers ter vergelijking.

Met Tableau kunt u zoveel referentielijnen, -banden, -distributies en -boxplots aan een weergave toevoegen als u nodig hebt.

## Typen referentielijnen, -banden, -distributies en -vakken

U kunt referentielijnen, -banden, -distributies of (in Tableau Desktop, maar niet op internet) -boxplots toevoegen aan elke continue as in de weergave.

- **Referentielijnen** - Voeg een referentielijn toe met een constante of berekende waarde op de as.Berekende waarden kunnen gebaseerd zijn op een opgegeven veld.U kunt ook betrouwbaarheidsintervallen met een referentielijn opnemen.
    
    ![Een staafdiagram dat de verkopen voor drie verschillende segmenten weergeeft met een referentielijn.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/reflines1.png)
- **Referentiebanden** - Referentiebanden arceren een gebied achter de markeringen in de weergave tussen twee constante of berekende waarden op de as.
    
    ![Een staafdiagram dat de verkopen voor drie verschillende segmenten weergeeft met een referentielijn.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/reflines2.png)
- **Referentiedistributies** - Referentiedistributies voegen een kleurovergang toe aan de arcering om de distributie van waarden langs de as aan te geven.De distributie kan worden gedefinieerd met behulp van percentages, percentielen, kwantielen (zoals in deze afbeelding) of standaardafwijking.
    
    ![Een staafdiagram dat de verkopen voor drie verschillende segmenten weergeeft met een referentielijn.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/reflines3.png)
    
    Referentiedistributies kunnen ook worden gebruikt om puntengrafieken te maken.Zie [Een puntengrafiek toevoegen](#Add_Bullet_Graphs) verderop in dit artikel voor meer informatie.
- Boxplots - Boxplots (ook wel box-and-whisker-diagrammen genoemd) zijn gestandaardiseerde grafieken waarmee de distributie van waarden langs een as wordt beschreven.Boxplots tonen kwartielen (ook wel hinges genoemd) en whiskers.Tableau biedt verschillende stijlen voor boxplots, met configuratieopties voor de locatie van de whiskers en andere details.
    
    ![Een boxplot waarin twee datasets worden vergeleken.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/refline_boxplot_modern.png)

## Een referentielijn toevoegen

U kunt een referentielijn toevoegen aan elke continue as in de weergave.

**Een referentielijn toevoegen:**

1. Sleep Referentielijn van het deelvenster Analyse naar de weergave.Tableau toont de mogelijke bestemmingen.De keuzemogelijkheden variëren afhankelijk van het type item en de huidige weergave.
    
    In een eenvoudig geval biedt het doelgebied voor neerzetten drie opties:
    
    ![Versleep een referentieband.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/reference_bands_simple_drop_web.png)
    
    Deze weergave is afkomstig van een webbewerkingssessie.In Tableau Desktop is het proces hetzelfde, maar ziet de gebruikersinterface er iets anders uit.De termen Tabel, Deelvenster en Cel definiëren het bereik voor het item:
    
    ![Drie staafdiagrammen waarin de verkopen voor drie regio's in 2009 en 2010 worden vergeleken. De gemiddelde verkopen voor de hele tabel, per venster en per cel worden weergegeven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/reflines_scope1.png)
    
    Bij ingewikkeldere weergaven, bijvoorbeeld een weergave met dubbele assen, toont Tableau u een uitgebreid doelgebied voor neerzetten:
    
    ![Voeg een referentiebandoptie toe met de typen Tabel, Deelvenster en Cel.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/reference_lines_notsimple_drop_web.png)
    
    Als u het item in een van de drie grotere vakken in de koptekst plaatst, wordt voor elk continu veld in de weergave een aparte referentielijn toegevoegd:
    
    ![Een lijndiagram van winst en omzet in de loop van de tijd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/reference_lines_we2.png)
    
    Als u het item in een lager vak neerzet dat is uitgelijnd met een specifiek continu veld, wordt de lijn met het opgegeven bereik toegevoegd aan die as.
    
    Wanneer u de lijn in het doelgebied neerzet, toont Tableau een dialoogvenster:
    
    <table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td><b><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>-versie</b></td><td><b>Webversie</b></td></tr><tr><td><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/addline2.png" style="text-align: center;" alt="Een dialoogvenster met opties voor het bewerken van referentielijnen, banden of vakken."></p></td><td><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/reference_lines_web3.png" alt="Dialoogvenster Lijn bewerken voor een lijn, band of distributielijn."></p></td></tr></tbody></table>
2. De optie Lijn is geselecteerd bovenaan het dialoogvenster.
3. Selecteer een continu veld uit het veld Waarde dat u als basis voor uw referentielijn wilt gebruiken.U kunt ook een parameter selecteren.
    
    U kunt geen continu veld selecteren dat niet in de weergave staat als basis voor uw referentielijn.Als u een dergelijk continu veld wilt gebruiken, doet u het volgende:
    
    1. Sleep het continue veld uit het deelvenster Data naar het doel Details op de kaart Markeringen.
    2. Wijzig indien nodig de aggregatie van het continue veld.
        
        Hierdoor verandert de weergave niet, maar kunt u dat continue veld wel gebruiken als basis voor uw referentieband.
    3. Klik op de referentielijn in de weergave en selecteer Bewerken om het dialoogvenster Lijn bewerken opnieuw te openen.
4. Selecteer een aggregatie.Welke aggregaties worden weergegeven, is afhankelijk van het door u geselecteerde continue veld:
    
    - **Totaal** - Plaatst een lijn bij de aggregatie van alle waarden in de cel, het deelvenster of de volledige weergave.Deze optie is vooral handig als u een gewogen gemiddelde berekent in plaats van een gemiddelde van gemiddelden.Deze optie is ook handig als u werkt met een berekening met een aangepaste aggregatie.Het totaal wordt berekend met behulp van de onderliggende data en gedraagt zich hetzelfde als het selecteren van een van de opties voor Totalen in het menu Analyse.
    - **Som -** Plaatst een lijn op de SUM van alle waarden in de cel, het deelvenster of de volledige weergave.
    - **Constante -** Plaatst een lijn op de opgegeven waarde op de as.
    - **Minimum -** Plaatst een lijn op de minimumwaarde.
    - **Maximum -** Plaatst een lijn op de maximumwaarde.
    - **Gemiddeld -** Plaatst een lijn op de gemiddelde waarde langs de as.
    - **Mediaan -** Plaatst een lijn op de mediaanwaarde.
5. Selecteer hoe u de lijn wilt labelen:
    
    - **Geen -** Selecteer deze optie om geen label voor de referentielijn te tonen.
    - **Waarde -** Selecteer deze optie om een label te tonen dat overeenkomt met de waarde van de lijn op de as.
    - **Berekening -** Selecteer deze optie om de naam te tonen van het veld waarop de referentielijn en eventuele uitgevoerde berekeningen zijn gebaseerd.
    - **Aangepast -** Selecteer deze optie om een aangepast label in het tekstvak te maken.U kunt het menu rechts van het tekstvak gebruiken om waarden in te voeren, zoals de berekening of de waarde.U kunt ook rechtstreeks tekst in het vak typen, zodat u een waarde kunt maken zoals `<Field Name> = <Value>`.
6. Selecteer hoe u de knopinfo wilt laten zien.
    - **Geen -** Selecteer deze optie om geen knopinfo voor de referentielijn te tonen.
    - **Automatisch -** Selecteer deze optie om de standaard knopinfo voor de referentielijn te tonen.
    - **Aangepast -** Selecteer deze optie om een aangepast label in de knopinfo te maken.U kunt het menu rechts van het tekstvak gebruiken om waarden in te voeren, zoals de berekening of de waarde.U kunt ook rechtstreeks tekst in het vak typen, zodat u een waarde kunt maken zoals `<Field Name> = <Value>`.
7. Geef aan of u de lijn wilt tonen met een betrouwbaarheidsinterval, alleen de lijn of alleen het betrouwbaarheidsinterval.
    
    Betrouwbaarheidsinterval-distributiebanden arceren de regio waarin het gemiddelde van de bevolking _n%_ van de tijd zal dalen, waarbij _n_ de waarde is die u selecteert in de vervolgkeuzelijst aan de rechterkant.U kunt een van de vermelde numerieke waarden kiezen of een parameter selecteren:
    
    ![Een keuzemenu met verschillende opties voor het gemiddelde, waaronder 95.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/reference_lines_web4.png)
    
    Hoe hoger de waarde die u selecteert, hoe breder de banden zullen zijn.
8. In Tableau Desktop kunt u ook opmaakopties voor de lijn opgeven.
    
    ![Een dialoogvenster met opties voor het opmaken van een lijn, waaronder lijntype, kleur en dikte.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/addline5.png)
9. Voeg eventueel een opvulkleur toe boven en onder de lijn.
    
    ![Het dialoogvenster Lijnen opmaken toont opties waarmee u de boven- en onderkant van de lijnen kunt opvullen met een kleurenpalet van 18 tinten, van diepzwart tot lichtblauw.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/addline6.png)
    
    Wanneer u een lijn en een betrouwbaarheidsinterval toont, is de arcering donkerder binnen het betrouwbaarheidsinterval en lichter daarbuiten:
    
    ![Boxplot met het mediane internetgebruik per regio en toegevoegde lijnen op betrouwbaarheidsniveaus.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/addline8.png)
    
    Als u een betrouwbaarheidsinterval zonder lijn weergeeft, worden de opvulkleuren genegeerd.Uw instellingen worden toegepast als u later besluit een lijn weer te geven.
10. Geef op of u Herberekende lijn voor gemarkeerde of geselecteerde datapunten tonen wilt gebruiken.Zie [Data van markeringen vergelijken met herberekende lijnen](https://help.tableau.com/current/public/desktop/nl-nl/data_explore_analyze_interact.htm#RecalcLines) voor meer informatie.

## Referentiebanden toevoegen

Referentiebanden zijn gearceerde gebieden achter de markeringen in de weergave tussen twee constante of berekende waarden op de as.U kunt referentiebanden toevoegen aan elke continue as in de weergave.

**Een referentieband toevoegen:**

1. Sleep Referentieband van het deelvenster Analyse naar de weergave.Tableau toont de mogelijke bestemmingen.De keuzemogelijkheden variëren afhankelijk van het type item en de huidige weergave.
    
    In een eenvoudig geval biedt het doelgebied voor neerzetten slechts drie opties:
    
    ![Versleep een referentieband.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/reference_bands_simple_drop_web.png)
    
    De termen Tabel, Deelvenster en Cel definiëren het bereik voor het item:
    
    ![Drie staafdiagrammen waarin de verkopen voor drie regio's in 2009 en 2010 worden vergeleken. De gemiddelde verkopen voor de hele tabel, per venster en per cel worden weergegeven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/reflines_scope1.png)
    
    Voor een ingewikkeldere weergave (bijvoorbeeld een weergave met dubbele assen) toont Tableau u een uitgebreid doelgebied voor neerzetten dat er als volgt uitziet:
    
    ![Voeg een referentiebandoptie toe met de typen Tabel, Deelvenster en Cel.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/reference_bands_notsimple_drop_web.png)
    
    Als u het item in een van de drie grotere vakken in de koptekst plaatst, wordt voor elk continu veld in de weergave een aparte set banden toegevoegd:
    
    ![Verkoopprognose voor consumenten, bedrijven en thuiskantoren per maand.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/reference_bands_web2.png)
    
    Maar als u het item in een van de lagere vakken neerzet die zijn uitgelijnd met een specifiek veld, wordt de band toegevoegd met het opgegeven bereik toegevoegd aan de as.
    
    Wanneer u de band in het doelgebied neerzet, toont Tableau een dialoogvenster:
    
    <table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td><b><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>-versie</b></td><td><b>Webversie</b></td></tr><tr><td><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/addband2.png" style="text-align: center;" alt="Een dialoogvenster voor het bewerken van referentielijnen, banden of vakken in een grafiek."></p></td><td><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/reference_bands_web3.png" alt="Een formulier voor het bewerken van een band, met opties voor minimum- en maximumwaarden en de mogelijkheid om de band opnieuw te berekenen voor geselecteerde data."></p></td></tr></tbody></table>
2. Het gebied Band is al geselecteerd bovenaan het dialoogvenster.
3. Selecteer twee continue velden die u als basis voor uw referentieband wilt gebruiken, één in elk veld Waarde.U kunt ook een parameter selecteren uit de vervolgkeuzelijsten.Selecteer niet hetzelfde continue veld en dezelfde aggregatie in beide gebieden.
    
    U kunt geen continu veld selecteren dat niet in de weergave staat als basis voor uw referentieband.Als u een dergelijk continu veld wilt gebruiken, doet u het volgende:
    
    1. Sleep het continue veld uit het deelvenster Data naar het doel Details op de kaart Markeringen.
    2. Wijzig indien nodig de aggregatie van het continue veld.
        
        Hierdoor verandert de weergave niet, maar kunt u dat continue veld wel gebruiken als basis voor uw referentieband.
    3. Klik op de referentieband in de weergave en selecteer Bewerken om het dialoogvenster Band bewerken opnieuw te openen en selecteer het continue veld in het gebied Waarde (van) en één in het gebied Waarde (tot).
4. Selecteer een berekening voor elke waarde.Welke aggregaties worden weergegeven, is afhankelijk van het door u geselecteerde continue veld:
    
    - **Totaal -** Breidt de band uit naar een waarde die de aggregatie is van alle waarden in de cel, het deelvenster of de volledige weergave.Deze optie is vooral handig als u een gewogen gemiddelde berekent in plaats van een gemiddelde van gemiddelden.Deze optie is ook handig als u werkt met een berekening met een aangepaste aggregatie.Het totaal wordt berekend met behulp van de onderliggende data en gedraagt zich hetzelfde als het selecteren van een van de opties voor Totalen in het menu Analyse.
    - **Som -** Breidt de band uit naar een waarde die de SUM is van alle waarden in de cel, het deelvenster of de volledige weergave.
    - **Constante -** Breidt de band uit naar een waarde die op de opgegeven waarde op de as ligt.
    - **Minimum -** Breidt de band uit naar een waarde die op de minimumwaarde ligt.
    - **Maximum -** Breidt de band uit naar een waarde die op de maximumwaarde ligt.
    - **Gemiddeld -** Breidt de band uit naar een waarde die op de gemiddelde waarde langs de as ligt.
    - **Mediaan -** Breidt de band uit naar een waarde die op de mediaanwaarde ligt.
5. Selecteer hoe u de banden wilt labelen:
    
    - **Geen -** Selecteer deze optie om geen label voor de referentieband te tonen.
    - **Waarde -** Selecteer deze optie om een label te tonen dat overeenkomt met de waarde van de band op de as.
    - **Berekening -** Selecteer deze optie om de naam te tonen van het continue veld dat de basis vormt voor uw referentieband en eventuele uitgevoerde berekeningen.
    - **Aangepast -** Selecteer deze optie om een aangepast label in het tekstvak te maken.U kunt het menu rechts van het tekstvak gebruiken om waarden in te voeren, zoals de berekening of de waarde.U kunt ook rechtstreeks tekst in het vak typen, zodat u een waarde kunt maken zoals `<Field Name> = <Value>`.
6. Selecteer hoe u de knopinfo wilt laten zien.
    
    - **Geen -** Selecteer deze optie om geen knopinfo voor de referentieband te tonen.
    - **Automatisch -** Selecteer deze optie om de standaard knopinfo voor de referentieband te tonen.
    - **Aangepast -** Selecteer deze optie om een aangepast label in de knopinfo te maken.U kunt het menu rechts van het tekstvak gebruiken om waarden in te voeren, zoals de berekening of de waarde.U kunt ook rechtstreeks tekst in het vak typen, zodat u een waarde kunt maken zoals `<Field Name> = <Value>`.

1. In Tableau Desktop kunt u ook opmaakopties voor de banden opgeven.U kunt de twee waarden met een lijn markeren of een arceringskleur voor de band selecteren.
    
    ![Een dialoogvenster om banden te bewerken met lijn- en achtergrondkleuropties.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/addband8.png)
2. Geef op of u Herberekende lijn voor gemarkeerde of geselecteerde datapunten tonen wilt gebruiken.Zie [Data van markeringen vergelijken met herberekende lijnen](https://help.tableau.com/current/public/desktop/nl-nl/data_explore_analyze_interact.htm#RecalcLines) voor meer informatie.

## Referentiedistributies toevoegen

Wanneer u een referentiedistributie toevoegt, geeft u één, twee of meer waarden op.Bij één waarde is het resultaat een lijn; bij twee of meer waarden is het resultaat een set van één, twee of meer banden.

**Een referentiedistributie toevoegen:**

1. Sleep Distributieband van het deelvenster Analyse naar de weergave.Tableau toont de mogelijke bestemmingen.De keuzemogelijkheden variëren afhankelijk van het type item en de huidige weergave.
2. Selecteer een bereik voor de distributie.De termen Tabel, Deelvenster en Cel definiëren het bereik voor het item:
    
    ![Drie staafdiagrammen waarin de verkopen voor drie regio's in 2009 en 2010 worden vergeleken. De gemiddelde verkopen voor de hele tabel, per venster en per cel worden weergegeven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/reflines_scope1.png)
3. Selecteer de berekening die wordt gebruikt om de distributie te maken:
    
    - **Percentages -** Arceert het interval tussen de opgegeven percentagewaarden.Gebruik een komma om twee of meer percentagewaarden te scheiden (bijvoorbeeld `60, 80`) en geef vervolgens aan welke meetwaarde en aggregatie u voor de percentages wilt gebruiken.
        
        ![Een dialoogvenster met berekeningspercentages van 60%, 80%](/tableau/current/nl-nl/public/desktop/nl-nl/Img/distribution6.png)
    - **Percentielen -** Arceert intervallen op de opgegeven percentielen.Selecteer _Voer een waarde in_ uit de vervolgkeuzelijst Waarde en voer vervolgens twee of meer numerieke waarden in, gescheiden door komma's (bijvoorbeeld `60,80` of `25, 50, 75`).
    - **Kwantielen -** Verdeelt de weergave in het opgegeven aantal tegels met behulp van arcering en lijnen.Wanneer u deze berekening selecteert, moet u ook het aantal tegels opgeven (van 3 tot en met 10).Als u bijvoorbeeld 3 selecteert, berekent Tableau de grenzen tussen het eerste, tweede en derde tertiel door de algemene kwantielfunctie op te roepen en te vragen om de kwantielen 33,33 en 66,66.Vervolgens worden de drie tertielen verschillend gearceerd.
        
        Tableau gebruikt schattingstype 7 in de R-standaard om kwantielen en percentielen te berekenen.
    - **Standaardafwijking -** Plaatst lijnen en arceringen om het opgegeven aantal standaardafwijkingen boven en onder het gemiddelde aan te geven.Wanneer u deze optie selecteert, moet u de factor opgeven, dit is het aantal standaardafwijkingen, en of de berekening op een steekproef of op de bevolking is gebaseerd.
4. Geef aan hoe u de distributiebanden wilt labelen:
    
    - **Geen -** Selecteer deze optie om geen label voor de distributiebanden te tonen.
    - **Waarde -** Selecteer deze optie om een label te tonen dat overeenkomt met de waarde van elke distributieband op de as.
    - **Berekening -** Selecteer deze optie om de naam te tonen van het continue veld dat de basis vormt voor uw distributiebanden en eventuele uitgevoerde berekeningen.
    - **Aangepast -** Selecteer deze optie om een aangepast label in het tekstvak te maken.U kunt het menu rechts van het tekstvak gebruiken om waarden in te voeren, zoals de berekening of de waarde.U kunt ook rechtstreeks tekst in het vak typen, zodat u een waarde kunt maken zoals `<Field Name> = <Value>`.
5. Geef op of u Herberekende band voor gemarkeerde of geselecteerde datapunten tonen wilt gebruiken.Zie [Data van markeringen vergelijken met herberekende lijnen](https://help.tableau.com/current/public/desktop/nl-nl/data_explore_analyze_interact.htm#RecalcLines) in de online hulpsectie van Tableau Desktop voor meer informatie.

## Een puntengrafiek toevoegen

Referentiedistributies kunnen ook worden gebruikt om puntengrafieken te maken.Een puntengrafiek is een variant op een staafdiagram die is ontwikkeld om meetinstrumenten en meters op het dashboard te vervangen.De puntengrafiek wordt over het algemeen gebruikt om een primaire meetwaarde te vergelijken met een of meer andere meetwaarden in de context van kwalitatieve prestatiebereiken, zoals slecht, bevredigend en goed.U kunt een puntengrafiek maken door een distributie toe te voegen om de kwalitatieve prestatiebereiken aan te geven en een lijn om het doel aan te geven.De volgende procedure maakt gebruik van Laten zien om dit proces eenvoudiger te maken.

1. Selecteer een of meer dimensies en twee meetwaarden in het deelvenster Data.Met de puntengrafiek worden de meetwaarden vergeleken.Bijvoorbeeld budget versus daadwerkelijk, daadwerkelijk versus doel, enz. Selecteer meerdere velden in het deelvenster Data door de Ctrl-toets ingedrukt te houden terwijl u op de velden klikt.Als u de voorbeeldwerkmap Superstore gebruikt, kunt u de onderstaande velden selecteren:
    
    ![Een lijst met dimensies en metingen uit de Superstore-dataset, met geselecteerde productcategorie en subcategorie, evenals winst- en verkoopmetingen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/bulletgraph1web.png)
2. Klik op de knop **Laten zien** op de werkbalk.
    
    ![Datavenster met de dimensies Besteldatum en Winstmeting gehighlight.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/example6b_10.0.png)
3. Selecteer **Puntengrafiek** in het deelvenster Laten zien.
    
    ![Deelvenster 'Laten zien' met verschillende beschikbare opties voor visualisatietypen.Puntengrafieken zijn geselecteerd met de tekst: 'Voor puntengrafieken probeert u 0 of meer dimensies, of 2 meetwaarden'.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/bulletgraph3_10.0.png)

Tableau voegt een referentiedistributie toe die is gedefinieerd op 60% en 80% van het gemiddelde van de meetwaarde in Detail.Er wordt ook een referentielijn toegevoegd die het gemiddelde van diezelfde meetwaarde markeert.De andere meetwaarde wordt in de container Rijen geplaatst.

![Een puntengrafiek die de winst per categorie en subcategorie weergeeft.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/bulletgraph4.png)

U kunt deze bewerken om de definitie te wijzigen.U kunt bijvoorbeeld 100% toevoegen aan de set distributiebandwaarden of een lijn trekken bij een constante waarde.Klik op de buitenrand of een distributieband, of op de lijn, en selecteer Bewerken.

## Een boxplot toevoegen

In Tableau Desktop, maar niet op internet, kunt u boxplots toevoegen aan een continue as.

Gebruik boxplots, ook wel box-en-whiskerplots genoemd, om de distributie van waarden langs een as weer te geven.

Boxes (kaders) geven de middelste 50 procent van de data aan (dat wil zeggen, de middelste twee kwartielen van de distributie van de data). U kunt lijnen configureren, _whiskers_ genoemd, om alle punten binnen 1,5 keer het interkwartielbereik weer te geven (met andere woorden, alle punten binnen 1,5 keer de breedte van de aangrenzende box), of alle punten met de maximale omvang van de data, zoals getoond in de volgende afbeelding:

![Een boxplot die het gemiddelde gewicht per geslacht weergeeft.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/boxplot1.png)

Boxplots zijn ook beschikbaar in het deelvenster Laten zien wanneer u ten minste één meetwaarde in de weergave hebt:

![Laten zien-raster met grafiekopties, waarbij de optie voor het maken van een boxplot is geselecteerd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/boxplot2.png)

Zie [Laten zien gebruiken om met een weergave te beginnen](https://help.tableau.com/current/public/desktop/nl-nl/buildauto_showme.htm) voor informatie over Laten zien.

**Een boxplot toevoegen:**

1. Klik met de rechtermuisknop (Control+Klik op een Mac) op een kwantitatieve as en selecteer Referentielijn toevoegen.
    
    ![Contextmenu voor een grafiekas, met opties om het asbereik te bewerken, markeringen te selecteren, de as te synchroniseren, de as op te maken, de koptekst weer te geven en een referentielijn toe te voegen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/addline1.png)
2. Selecteer in het dialoogvenster Referentielijn, -band of -vak toevoegen de optie Boxplot.
    
    ![Een dialoogvenster met opties om een lijn-, band-, distributie- of boxplot toe te voegen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/boxplot3.png)
3. Geef onder Plot-opties de plaatsing van de whiskers op:
    
    - Data binnen 1,5 keer de IQR - Plaatst whiskers op een locatie die 1,5 keer de interkwartielafstand is, dat wil zeggen 1,5 keer verder weg dan de breedte van het aangrenzende vak.Dit wordt ook wel een schematische boxplot genoemd.
    - Maximale omvang van de data - Plaatst whiskers op het verste datapunt (markering) in de distributie.Dit wordt ook wel een skeletachtige boxplot genoemd.
4. Geef aan of u Onderliggende markeringen verbergen (behalve uitschieters) wilt gebruiken. Dat wil zeggen of alle markeringen behalve die voorbij de whiskers verborgen moeten worden.
5. Configureer het uiterlijk van de plot door een Stijl, Vullen, Rand en Whiskers te selecteren.

### Alternatieven voor boxplots: Laten zien versus Referentielijn, -band of -vak toevoegen

Het verschil tussen het toevoegen van een boxplot met behulp van Laten zien en het toevoegen van een boxplot met behulp van Referentielijn toevoegen, is dat bij Laten zien de boxplot uw visualisatie is, terwijl u met Referentielijn, -band of -vak toevoegen een boxplot toevoegt aan een bestaande visualisatie.Maak bijvoorbeeld de volgende weergave door een cirkelweergave te selecteren in Laten zien en vervolgens een boxplot toe te voegen via Referentielijn toevoegen:

![Een boxplot met oranje cirkels.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/boxplot4.png)

## Bestaande referentielijnen, -banden en -distributies bewerken

U kunt bestaande lijnen, banden of distributies bewerken.Om dit te doen, klikt u op een lijn of op de buitenrand van een band en selecteert u Bewerken om het dialoogvenster Bewerken voor dat object opnieuw te openen.

![Een lijndiagram van prognoses voor consumentenverkopen, met een keuzemenu voor het aanpassen of verwijderen van de maximumwaarde.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/reference_lines_web5.png)

## Referentielijnen, -banden of -distributies verwijderen

Om een referentielijn, -band of -distributie te verwijderen, klikt u op een lijn of op de buitenrand van een band en selecteert u Verwijderen.U kunt een lijn of band ook uit de weergave slepen.
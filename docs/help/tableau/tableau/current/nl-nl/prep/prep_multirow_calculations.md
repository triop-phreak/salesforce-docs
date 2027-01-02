---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: de0d6a20aae283d6d8379fd1184c92c8c43d0c4c2326b3e6ea100df1a9a777c5
title: Waarden in meerdere rijen berekenen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/prep/prep_multirow_calculations.md
canonical_url: https://help.tableau.com/current/prep/nl-nl/prep_multirow_calculations.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d1ea86cca575d73b5db7beaf915208bb747de9d116b5e4dbb79c2f843e1469fd
description: Create multi-row calculations such as moving average and running totals in Tableau Prep.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Waarden in meerdere rijen berekenen

**Opmerking**: met ingang van versie 2020.4.1 kunt u flows maken en bewerken in Tableau Server en Tableau Cloud. De inhoud van dit onderwerp is van toepassing op alle platforms, tenzij anders aangegeven. Zie **Tableau Prep op het web** in de Help van [Tableau Server](https://help.tableau.com/current/server/nl-nl/prep_web_auth.htm) en [Tableau Cloud](https://help.tableau.com/current/online/nl-nl/prep_web_auth.htm) voor meer informatie over het maken van flows op het web.

Met berekeningen op meerdere rijen kunt u waarden berekenen tussen meerdere datarijen in uw flow. Berekeningen op meerdere rijen zijn vergelijkbaar met tabelberekeningen in Tableau maar worden toegepast op uw volledige dataset wanneer u uw flow uitvoert. U kunt de resultaten ook verder uitwerken met andere soorten berekeningen.

**Opmerking**: wanneer u een berekend veld maakt, mag u niet de gereserveerde naam 'Aantal records' gebruiken. Als u deze gereserveerde naam gebruikt, ontstaat er een machtigingsfout.

In Tableau zijn tabelberekeningen alleen van toepassing op waarden in uw visualisatie. U kunt op het resultaat voortbouwen, maar daarvoor moet u een andere tabelberekening gebruiken. Zie [Waarden transformeren met tabelberekeningen](https://help.tableau.com/current/pro/desktop/nl-nl/calculations_tablecalculations.htm) (in het Engels) in Tableau Help voor meer informatie over het gebruik van tabelberekeningen in Tableau.

Het uitvoeren van tabelberekeningen tijdens de datavoorbereiding kan zorgen voor meer flexibiliteit bij het analyseren van data in Tableau. U kunt de berekening eenvoudig opnieuw gebruiken bij het maken van uw weergave. De onderliggende berekening wordt niet beïnvloed door het filteren. In het geval van grote datasets worden werkmappen mogelijk sneller geladen, omdat de tabel niet opnieuw wordt berekend nadat de query is uitgevoerd.

Tableau Prep ondersteunt momenteel de volgende berekeningen op meerdere rijen:

- Verschil van: berekent het verschil tussen de huidige rijwaarde en een andere waarde.
- Procentueel verschil van: berekent het verschil tussen de huidige rijwaarde en een andere waarde als percentage.
- Voortschrijdende berekeningen: retourneert de som of het gemiddelde van een numeriek veld in een flexibele set rijen.
- Omlaag invullen-berekeningen: berekent ontbrekende data op basis van de rijen erboven en vult deze in.
- Lopende berekeningen: berekent de som of het gemiddelde van de waarden in een kolom.

Gebruik de visuele berekeningseditor om de berekening snel te genereren of schrijf uw eigen aangepaste berekening in de berekeningseditor.

## 'Verschil van' berekenen

_Ondersteund in Tableau Prep Builder 2023.2 en later en op het web in Tableau Cloud. Ook ondersteund In Tableau Server 2023.3 en later._

Een Verschil van\-berekening berekent het verschil tussen de huidige waarde en een opgegeven aantal rijen vóór of na de huidige rij.

#### Visuele berekeningseditor

Selecteer velden uit een lijst en Tableau Prep maakt de berekening voor u terwijl u uw selecties maakt. In het linkerdeelvenster wordt een voorbeeld van de nieuwe veldresultaten weergegeven. Helemaal rechts in het deelvenster kunt u de berekeningsresultaten bekijken.

1. Klik in een profielkaart of resultatenvenster op het menu Meer opties![Het menu Meer opties wordt weergegeven door 3 puntjes.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_moreoptions_icon.png) en selecteer Berekend veld maken > Verschil van.
    
    ![In een flowstap op een profielkaart ziet u het submenu Berekend veld maken waarin het menu-item Verschil van is voorzien van een highlight.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_calc_diff_from_menu2.png)
2. Selecteer in de sectie Groeperen op de velden met rijen die u in de berekening wilt opnemen. Hierdoor wordt uw tabel gepartitioneerd tijdens het uitvoeren van de berekening. Om de berekening op alle rijen in de tabel toe te passen, accepteert u de standaardwaarde Volledige tabel.
    
    Nadat u uw eerste veld hebt geselecteerd, klikt u op het pluspictogram ![Een knop met een plusteken.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_addicon.png) om meer Groeperen op\-velden aan uw partitie toe te voegen. Om velden opnieuw te ordenen of te verwijderen, klikt u met de rechtermuisknop of (in MacOS) met Ctrl ingedrukt en selecteert u een actie in het menu.
    
    ![Met het menu Opnieuw ordenen in het dialoogvenster Verschil van kunt u de volgorde van geselecteerde velden wijzigen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_calc_diff_from_reorder_menu.png)
3. Selecteer in de sectie Ordenen op de velden die u als sorteervolgorde wilt gebruiken. Dit veld wordt gebruikt om aan te geven hoe de `LOOKUP`\-functie de rijen in uw tabel rangschikt.
    
    Als het veld waar u de menuoptie Berekend veld maken > Verschil van hebt geselecteerd een datum- of tijdveld is, wordt dit veld standaard toegevoegd. U kunt dit echter wijzigen.
    
    Klik op het pluspictogram ![Een knop met een plusteken.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_addicon.png) om meer Ordenen op\-velden aan uw berekening toe te voegen. Klik op het sorteerpictogram ![Het pictogram Sorteren. Hiermee wordt de veldvolgorde Ordenen op gewijzigd van oplopend (ASC) in aflopend (DESC).](/tableau/current/nl-nl/prep/nl-nl/Img/prep_calc_diff_from_sort.png) om de volgorde te veranderen van oplopend (ASC) in aflopend (DESC). U kunt ook met de rechtermuisknop of (in MacOS) met Ctrl ingedrukt klikken en een actie in het menu Velden selecteren om velden opnieuw te ordenen of te verwijderen.
4. Selecteer in de sectie Berekenen met het veld met de waarden die u wilt gebruiken om uw resultaten te berekenen.
5. Selecteer in de sectie Verschil van de rijen die u wilt gebruiken om het verschil te berekenen. Selecteer bijvoorbeeld Vorige waarde, 2 om het verschil te berekenen tussen de huidige waarde en een waarde 2 rijen vóór die waarde. Annotaties highlighten de rijen die zijn gebruikt om de berekening uit te voeren.
    
    Standaard wordt in het berekeningsvoorbeeld de eerste niet-null-rij weergegeven. U kunt echter op een willekeurige rij in de resultatentabel klikken en een bijgewerkt voorbeeld van de geselecteerde waarde bekijken.
    
    ![Het dialoogvenster Verschil van met een voorbeeld van de berekeningsresultaten.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_calc_diff_from.png)
    
    Als de berekening niet kan worden uitgevoerd met de huidige instellingen, wordt de annotatie Niet genoeg waarden weergegeven. Om dit probleem op te lossen, selecteert u een andere huidige waarde of wijzigt u de configuratie in de sectie Verschil van.
    
    ![Het dialoogvenster Verschil van toont de knopinfo 'Niet genoeg waarden' wanneer er onvoldoende waarden beschikbaar zijn om het verschil tussen rijen te berekenen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_calc_diff_from_no_values.png)
6. Dubbelklik in het linkerdeelvenster op de veldkop en voer een naam in voor uw berekening.
7. Klik op Gereed om uw nieuwe berekende veld toe te voegen. In het deelvenster Wijzigingen ziet u de berekening die door Tableau Prep is gegenereerd. Klik op Bewerken om de visuele berekeningseditor te openen en wijzigingen aan te brengen.
    
    ![Het deelvenster Wijzigingen in een flow illustreert de formule voor een Verschil van-berekening die is gegenereerd door Tableau Prep.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_calc_diff_from_changes_pane.png)

#### Editor berekeningen

Als u uw eigen berekening wilt schrijven om het verschil tussen twee waarden te berekenen, gebruikt u de functie `LOOKUP` in de editor berekeningen.

1. Klik in de werkbalk van het deelvenster Profiel op Berekend veld maken, of klik in een profielkaart of dataraster op het menu Meer opties![Het menu Meer opties wordt weergegeven door 3 puntjes.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_moreoptions_icon.png) en selecteer Berekend veld maken > Aangepaste berekening.
    
    ![In een flowstap op een profielkaart ziet u het submenu Berekend veld maken waarin het menu-item Aangepaste berekening is voorzien van een highlight.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_calc_diff_from_custom.png)
2. Voer de expressie in in de editor berekeningen. Als u bijvoorbeeld het verschil wilt berekenen tussen de huidige verkoopcijfers en de verkoopcijfers van de vorige dag per regio, maakt u een berekening zoals hieronder.
    
    {PARTITION \[Region\]:{ ORDERBY \[Order Date\]ASC:LOOKUP(\[Sales\],0)}}
    -
    { PARTITION \[Region\]:{ ORDERBY \[Order Date\]ASC:LOOKUP(\[Sales\],1)}}
    
    ![De editor berekeningen illustreert de syntaxis voor het berekenen van het verschil in dagelijkse verkopen tussen regio's.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_calc_diff_from_syntax.png)
3. Voer een naam voor uw berekening in en klik op Opslaan.

## 'Procentueel verschil van' berekenen

_Ondersteund in Tableau Prep Builder 2023.2 en later en op het web in Tableau Cloud. Ook ondersteund In Tableau Server 2023.3 en later._

Een berekening van het type Procentueel verschil van berekent het procentuele verschil tussen de huidige waarde en een opgegeven aantal rijen vóór of na de huidige rij. Bijvoorbeeld `Value1-Value2/Value2`.

#### Visuele berekeningseditor

Selecteer velden uit een lijst en Tableau Prep maakt de berekening voor u terwijl u uw selecties maakt. In het linkerdeelvenster wordt een voorbeeld van de nieuwe veldresultaten weergegeven. Helemaal rechts in het deelvenster kunt u de berekeningsresultaten bekijken.

1. Klik in een profielkaart of resultatenvenster op het menu Meer opties![Het menu Meer opties wordt weergegeven door 3 puntjes.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_moreoptions_icon.png) en selecteer Berekend veld maken > Procentueel verschil van.
    
    ![In een flowstap op een profielkaart ziet u het submenu Berekend veld maken waarin het menu-item Procentueel verschil van is voorzien van een highlight.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_calc_pct_diff_from_menu.png)
2. Selecteer in de sectie Groeperen op de velden met rijen die u in de berekening wilt opnemen. Hierdoor wordt uw tabel gepartitioneerd tijdens het uitvoeren van de berekening. Om de berekening op alle rijen in de tabel toe te passen, accepteert u de standaardwaarde Volledige tabel.
    
    Nadat u uw eerste veld hebt geselecteerd, klikt u op het pluspictogram ![Een knop met een plusteken.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_addicon.png) om meer Groeperen op\-velden aan uw partitie toe te voegen. Om velden opnieuw te ordenen of te verwijderen, klikt u met de rechtermuisknop of (in MacOS) met Ctrl ingedrukt en selecteert u een actie in het menu.
    
    ![Met het menu Opnieuw ordenen in het dialoogvenster Verschil van kunt u de volgorde van geselecteerde velden wijzigen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_calc_diff_from_reorder_menu.png)
3. Selecteer in de sectie Ordenen op de velden die u als sorteervolgorde wilt gebruiken. Dit veld wordt gebruikt om aan te geven hoe de `LOOKUP`\-functie de rijen in uw tabel rangschikt.
    
    Als het veld waar u de menuoptie Berekend veld maken > Procentueel verschil van hebt geselecteerd een datum- of tijdveld is, wordt dit veld standaard toegevoegd. U kunt dit echter wijzigen.
    
    Klik op het pluspictogram ![Een knop met een plusteken.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_addicon.png) om meer Ordenen op\-velden aan uw berekening toe te voegen. Klik op het sorteerpictogram ![Het pictogram Sorteren. Hiermee wordt de veldvolgorde Ordenen op gewijzigd van oplopend (ASC) in aflopend (DESC).](/tableau/current/nl-nl/prep/nl-nl/Img/prep_calc_diff_from_sort.png) om de volgorde te veranderen van oplopend (ASC) in aflopend (DESC). U kunt ook met de rechtermuisknop of (in MacOS) met Ctrl ingedrukt klikken en een actie in het menu Velden selecteren om velden opnieuw te ordenen of te verwijderen.
4. Selecteer in de sectie Berekenen met het veld met de waarden die u wilt gebruiken om uw resultaten te berekenen.
5. Selecteer in de sectie Procentueel verschil van de rijen die u wilt gebruiken om uw resultaat te berekenen. Selecteer bijvoorbeeld Vorige waarde, 2 om het procentuele verschil te berekenen tussen de huidige waarde en een waarde 2 rijen vóór die waarde. Annotaties highlighten de rijen die zijn gebruikt om de berekening uit te voeren.
    
    Standaard wordt in het berekeningsvoorbeeld de eerste niet-null-rij weergegeven. U kunt echter op een willekeurige rij in de resultatentabel klikken en een bijgewerkt voorbeeld van de geselecteerde waarde bekijken.
    
    ![Het dialoogvenster Procentueel verschil van bevat een voorbeeld van de resultaten van de berekening Procentueel verschil tussen twee rijen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_calc_pct_diff_from_visual_calc.png)
    
    Als de berekening niet kan worden uitgevoerd met de huidige instellingen, ziet u de annotatie Niet genoeg waarden. Om dit probleem op te lossen, selecteert u een andere huidige waarde of wijzigt u de configuratie in de sectie Procentueel verschil van.
    
    ![Het dialoogvenster Procentueel verschil van toont de knopinfo 'Niet genoeg waarden' wanneer er onvoldoende waarden beschikbaar zijn om het procentuele verschil te berekenen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_calc_pct_diff_from_no_values.png)
6. Dubbelklik in het linkerdeelvenster op de veldkop en voer een naam in voor uw berekening.
7. Klik op Gereed om uw nieuwe berekende veld toe te voegen. In het deelvenster Wijzigingen ziet u de berekening die door Tableau Prep is gegenereerd. Klik op Bewerken om de visuele berekeningseditor te openen en wijzigingen aan te brengen.
    
    ![Het deelvenster Wijzigingen illustreert de formule die door Tableau Prep is gegenereerd voor het berekenen van het procentuele verschil met een vorige periode voor verkoopdata.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_calc_pct_diff_from_changes_pane.png)

#### Editor berekeningen

Als u uw eigen berekening wilt schrijven om het procentuele verschil tussen twee waarden te berekenen, gebruikt u de functie `LOOKUP` in de editor berekeningen.

1. Klik in de werkbalk van het deelvenster Profiel op Berekend veld maken, of klik in een profielkaart of dataraster op het menu Meer opties![Het menu Meer opties wordt weergegeven door 3 puntjes.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_moreoptions_icon.png) en selecteer Berekend veld maken > Aangepaste berekening.
    
    ![In een flowstap op een profielkaart ziet u het submenu Berekend veld maken waarin het menu-item Aangepaste berekening is voorzien van een highlight.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_calc_diff_from_custom.png)
2. Voer de expressie in in de editor berekeningen. Als u bijvoorbeeld het procentuele verschil wilt berekenen tussen de huidige verkoopcijfers en de verkoopcijfers van de vorige dag per regio, maakt u een berekening zoals hieronder.
    
    { PARTITION \[Region\]:{ ORDERBY \[Order Date\]ASC:LOOKUP(\[Sales\],0)}}
    -
    { PARTITION \[Region\]:{ ORDERBY \[Order Date\]ASC:LOOKUP(\[Sales\],-1)}}
    /
    { PARTITION \[Region\]:{ ORDERBY \[Order Date\]ASC:LOOKUP(\[Sales\],-1)}}
    
    ![De editor berekeningen toont de syntaxis voor het berekenen van het procentuele verschil tussen de huidige verkoop en de verkoop van de voorgaande dagen per regio.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_calc_pct_diff_from_syntax.png)
3. Voer een naam voor uw berekening in en klik op Opslaan.

## Voortschrijdend gemiddelde of voortschrijdende som berekenen

_Ondersteund in Tableau Prep Builder 2023.2 en later en op het web in Tableau Cloud. Ook ondersteund In Tableau Server 2023.3 en later._

Maak een voortschrijdende berekening om meer inzicht te krijgen in trends in uw data en om algemene schommelingen te verminderen. In Tableau Prep kunt u een voortschrijdend gemiddelde of voortschrijdende som van een bepaald aantal waarden vóór of na de huidige waarde berekenen. Zo kunt u bijvoorbeeld het driemaandelijks voortschrijdend gemiddelde van de verkoop per regio bijhouden.

#### Visuele berekeningseditor

Selecteer velden uit een lijst en Tableau Prep maakt de berekening voor u terwijl u uw selecties maakt. In het linkerdeelvenster wordt een voorbeeld van de nieuwe veldresultaten weergegeven. Helemaal rechts in het deelvenster kunt u de berekeningsresultaten bekijken.

1. Klik in een profielkaart of resultatenvenster op het menu Meer opties![Het menu Meer opties wordt weergegeven door 3 puntjes.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_moreoptions_icon.png) en selecteer Berekend veld maken > Voortschrijdende berekening.
    
    ![In een flowstap op een profielkaart ziet u het submenu Berekend veld maken waarin het menu-item Voortschrijdende berekening is voorzien van een highlight.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_calc_moving_avg_menu.png)
2. Selecteer in de sectie Groeperen op de velden met rijen die u in de berekening wilt opnemen. Hierdoor wordt uw tabel gepartitioneerd tijdens het uitvoeren van de berekening. Om de berekening op alle rijen in de tabel toe te passen, accepteert u de standaardwaarde Volledige tabel.
    
    Nadat u uw eerste veld hebt geselecteerd, klikt u op het pluspictogram ![Een knop met een plusteken.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_addicon.png) om meer Groeperen op\-velden aan uw berekening toe te voegen. Om velden opnieuw te ordenen of te verwijderen, klikt u met de rechtermuisknop of (in MacOS) met Ctrl ingedrukt en selecteert u een actie in het menu.
    
    ![Met het menu Opnieuw ordenen in het dialoogvenster Verschil van kunt u de volgorde van geselecteerde velden wijzigen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_calc_diff_from_reorder_menu.png)
3. Selecteer in de sectie Ordenen op de velden die u als sorteervolgorde wilt gebruiken. Dit veld wordt gebruikt om aan te geven hoe de `LOOKUP`\-functie de rijen in uw tabel rangschikt.
    
    Als het veld waar u de menuoptie Berekend veld maken > Voortschrijdende berekening hebt geselecteerd een datum- of tijdveld is, wordt dit veld standaard toegevoegd. U kunt dit echter wijzigen.
    
    Klik op het pluspictogram ![Een knop met een plusteken.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_addicon.png) om meer Ordenen op\-velden aan uw berekening toe te voegen. Klik op het sorteerpictogram ![Het pictogram Sorteren. Hiermee wordt de veldvolgorde Ordenen op gewijzigd van oplopend (ASC) in aflopend (DESC).](/tableau/current/nl-nl/prep/nl-nl/Img/prep_calc_diff_from_sort.png) om de volgorde te veranderen van oplopend (ASC) in aflopend (DESC). U kunt ook met de rechtermuisknop of (in MacOS) met Ctrl ingedrukt klikken en een actie in het menu Velden selecteren om velden opnieuw te ordenen of te verwijderen.
4. Selecteer in de sectie Berekenen met het veld met de waarden die u wilt gebruiken om uw resultaten te berekenen.
5. Selecteer in de sectie Resultaten de aggregatie die u wilt uitvoeren (som of gemiddelde), het aantal rijen dat u in de berekening wilt opnemen en of u de huidige rij wilt opnemen of uitsluiten.
    
    Om de instellingen voor resultaten te wijzigen, klikt u op de vervolgkeuzelijst Waarden. Als u bijvoorbeeld het voortschrijdend gemiddelde van de verkoopcijfers voor de huidige maand en de afgelopen 2 maanden wilt berekenen, stelt u Vorige waarden in op 2 en sluit u het dialoogvenster.
    
    ![Het dialoogvenster Voortschrijdende berekening met het instellingenmenu waarmee u het aantal waarden kunt aanpassen dat in de berekening wordt gebruikt.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_calc_moving_avg_settings.png)
6. Standaard wordt in het berekeningsvoorbeeld de eerste niet-null-rij weergegeven. U kunt echter op een willekeurige rij in de resultatentabel klikken en een bijgewerkt voorbeeld van de geselecteerde waarde bekijken. Annotaties highlighten de rijen die zijn gebruikt om de berekening uit te voeren.
    
    ![Het dialoogvenster Voortschrijdende berekening met een voorbeeld van de resultaten voor een voortschrijdend gemiddelde van verkoopdata gedurende drie maanden.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_calc_moving_avg.png)
    
    Als de berekening niet kan worden uitgevoerd met de huidige instellingen, ziet u de annotatie Niet genoeg waarden. U kunt dit probleem oplossen door op de vervolgkeuzelijst Waarden te klikken om de configuratie in Instellingen voor resultaten te wijzigen.
    
    ![Het dialoogvenster Voortschrijdende berekening illustreert de knopinfo 'Niet genoeg waarden' wanneer er onvoldoende waarden beschikbaar zijn om het voortschrijdend gemiddelde te berekenen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_calc_moving_avg_no_values.png)
7. Dubbelklik in het linkerdeelvenster op de veldkop en voer een naam in voor uw berekening.
8. Klik op Gereed om uw nieuwe berekende veld toe te voegen. In het deelvenster Wijzigingen ziet u de berekening die door Tableau Prep is gegenereerd. Klik op Bewerken om de visuele berekeningseditor te openen en wijzigingen aan te brengen.
    
    ![Het deelvenster Wijzigingen met de formule voor een driemaandelijks voortschrijdend gemiddelde dat Tableau Prep heeft gegenereerd.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_calc_moving_avg_changes_pane.png)

#### Editor berekeningen

Als u uw eigen berekening wilt schrijven om het voortschrijdend gemiddelde of de voortschrijdende som te berekenen, gebruikt u de functie `LOOKUP` in de editor berekeningen.

1. Klik in de werkbalk van het deelvenster Profiel op Berekend veld maken, of klik in een profielkaart of dataraster op het menu Meer opties![Het menu Meer opties wordt weergegeven door 3 puntjes.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_moreoptions_icon.png) en selecteer Berekend veld maken > Aangepaste berekening.
    
    ![In een flowstap op een profielkaart ziet u het submenu Berekend veld maken waarin het menu-item Aangepaste berekening is voorzien van een highlight.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_calc_diff_from_custom.png)
2. Voer de expressie in in de editor berekeningen. Als u bijvoorbeeld het driemaandelijks voortschrijdend gemiddelde van de verkoop per regio wilt berekenen, maakt u een berekening zoals hieronder.
    
    **Opmerking**: in dit voorbeeld wordt ervan uitgegaan dat de dataset het juiste detailniveau heeft, één rij voor elke maand. Als uw dataset niet het juiste detailniveau heeft, kunt u een aggregatiestap gebruiken om dit te wijzigen voordat u de berekening toepast.
    
    { PARTITION \[Region\]:{ ORDERBY \[Year of Sale\]ASC,\[Order Month\]ASC:LOOKUP(\[Sales\],-2)}}
    +
    { PARTITION \[Region\]:{ ORDERBY \[Year of Sale\]ASC,\[Order Month\]ASC:LOOKUP(\[Sales\],-1)}}
    +
    { PARTITION \[Region\]:{ ORDERBY \[Year of Sale\]ASC,\[Order Month\]ASC:LOOKUP(\[Sales\],-0)}}
    /
    3
    
    ![De editor berekeningen illustreert de syntaxis voor het berekenen van het driemaandelijks voortschrijdend gemiddelde van de verkoop per regio.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_calc_moving_avg_syntax.png)
3. Voer een naam voor uw berekening in en klik op Opslaan.

## Vorige waarde ophalen

_Ondersteund in Tableau Prep Builder 2023.2 en later en op het web in Tableau Cloud. Ook ondersteund In Tableau Server 2023.3 en later._

Als u een veld wilt maken met de waarde uit een vorige rij, kunt u een aangepaste berekening maken met behulp van de functie `LOOKUP`.

1. Klik in de werkbalk van het deelvenster Profiel op Berekend veld maken, of klik in een profielkaart of dataraster op het menu Meer opties![Het menu Meer opties wordt weergegeven door 3 puntjes.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_moreoptions_icon.png) en selecteer Berekend veld maken > Aangepaste berekening.
    
    ![In een flowstap op een profielkaart ziet u het submenu Berekend veld maken waarin het menu-item Aangepaste berekening is voorzien van een highlight.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_calc_diff_from_custom.png)
2. Voer de expressie in in de editor berekeningen. Om bijvoorbeeld de vorige verkoopwaarde per besteldatum te vinden, maakt u een berekening zoals hieronder.
    
    **Opmerking**: in dit voorbeeld wordt ervan uitgegaan dat de dataset het juiste detailniveau heeft, één rij voor elke dag. Als uw dataset niet het juiste detailniveau heeft, kunt u een aggregatiestap gebruiken om dit te wijzigen voordat u de berekening toepast.
    
    { ORDERBY \[Order Date\]ASC:LOOKUP(\[Sales\],-1)}
    
    ![De editor berekeningen illustreert de syntaxis voor het berekenen van de vorige verkoopwaarde op basis van de besteldatum met gebruik van de LOOKUP-expressie.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_calc_LOOKUP.png)
3. Voer een naam voor uw berekening in en klik op Opslaan.

## Omlaag invullen-berekening

_Ondersteund in Tableau Prep Builder-versie 2023.3 en later, Tableau Server 2023.3 en later en op het web in Tableau Cloud._

Met een Omlaag invullen-berekening worden ontbrekende data berekend en ingevuld, zodat null-waarden worden vervangen door de waarden uit de rijen erboven. Zo kunnen de data eenvoudig worden gevisualiseerd. In het onderstaande voorbeeld worden de resultaten van een Omlaag invullen-berekening weergegeven, waarbij de null-waarden uit het veld Student worden vervangen door waarden die zijn gebaseerd op de rijen erboven.

![Twee tabellen met cijfers van leerlingen, in de tweede tabel zijn gemeenschappelijke leerlingen gegroepeerd.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_fillDown_int.png)

#### Visuele berekeningseditor in Prep

1. Klik in een profielkaart of resultatenvenster op het menu Meer opties![Het menu Meer opties wordt weergegeven door 3 puntjes.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_moreoptions_icon.png) en selecteer Berekend veld maken > Omlaag invullen.

![Berekend veld maken, menuoptie Omlaag invullen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_fillDown_create.png)

3. In de sectie Groeperen op kunt u velden selecteren om de data te partitioneren bij het uitvoeren van de berekening. Als u niet wilt dat uw data worden gepartitioneerd, accepteert u de standaardinstelling: Volledige tabel.

Nadat u uw eerste veld hebt geselecteerd, kunt u extra 'Groeperen op'-velden toevoegen aan uw partitie door op het pluspictogram ![Een knop met een plusteken.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_addicon.png) te klikken. Om velden opnieuw te ordenen of te verwijderen, klikt u met de rechtermuisknop of (in MacOS) met Ctrl ingedrukt en selecteert u een actie in het menu.

![Het rechtermuisknopmenu voor het opnieuw ordenen of verwijderen van velden.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_filldown_reorder_menu.png)

6. Selecteer in de sectie Ordenen op een of meer velden die u voor de sorteervolgorde wilt gebruiken. Dit veld wordt gebruikt om de volgorde van de rijen in een tabel te specificeren.

U kunt ook een bronrijnummer toevoegen in de invoerstap van tekst-, CSV- of Excel-bestanden om de data in de volgorde van de databron te sorteren.

8. Klik op het pluspictogram ![Een knop met een plusteken.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_addicon.png) om meer 'Ordenen op'-velden aan uw berekening toe te voegen. U moet minimaal één veld selecteren. Klik op het sorteerpictogram ![Het pictogram Sorteren. Hiermee wordt de veldvolgorde Ordenen op gewijzigd van oplopend (ASC) in aflopend (DESC).](/tableau/current/nl-nl/prep/nl-nl/Img/prep_calc_diff_from_sort.png) om de volgorde te veranderen van oplopend (ASC) in aflopend (DESC). U kunt ook met de rechtermuisknop of (in MacOS) met Ctrl ingedrukt klikken en een actie in het menu Velden selecteren om velden opnieuw te ordenen of te verwijderen.
9. Selecteer in de sectie Berekenen met het veld met de waarden die u omlaag wilt invullen. Het veld Resultaten toont de ingevulde waarden vetgedrukt.
    
    ![De visuele berekeningseditor met de resultaten van de berekening Omlaag invullen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_fillDown_results.png)
10. Dubbelklik in het linkerdeelvenster op de veldkop en voer een naam in voor uw berekening.
11. Klik op Gereed om uw nieuwe berekende veld toe te voegen. In het deelvenster Wijzigingen ziet u de berekening die door Tableau Prep is gegenereerd. Klik op Bewerken om de visuele berekeningseditor te openen en wijzigingen aan te brengen.

![Het deelvenster Wijzigingen met de syntaxis van de berekening Omlaag invullen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_fillDown_syntaxCalc.png)

#### Editor berekeningen

1. Klik in de werkbalk van het deelvenster Profiel op Berekend veld maken, of klik in een profielkaart of dataraster op het menu Meer opties![Het menu Meer opties wordt weergegeven door 3 puntjes.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_moreoptions_icon.png) en selecteer Berekend veld maken > Aangepaste berekening.
2. Voer de expressie in in de editor berekeningen.
3. Voer een naam voor uw berekening in en klik op Opslaan.

#### Voorbeelden

Voorbeeld van omlaag invullen met een partitie: op basis van de volgende data kunt u de ontbrekende waarden van het veld Sensor Category (Sensorcategorie) omlaag invullen met behulp van de functie `LAST_VALUE`. In dit voorbeeld wordt _Sensor ID_ gebruikt om de data te partitioneren, _Time Stamp_ (Tijdstempel) om de data te ordenen en _Sensor Category_ (Sensorcategorie) om de data te berekenen.

![Er wordt een tabel met de sensor-ID, het tijdstempel, de sensorcategorie en de observatie weergegeven.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_fillDown_sensorId.png)

![Het dialoogvenster Editor berekeningen laat zien hoe u de functie Last\_Value kunt gebruiken om een berekening Omlaag invullen uit te voeren met een partitionering.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_fillDown_lastValue.png)

De resultaten van het omlaag invullen worden gehighlight in het berekeningsvenster.

![Een tabel met sensordata, inclusief tijdstempel-, sensorcategorie- en observatiewaarden, waarbij de lege rijen zijn ingevuld.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_fillDown_syntaxResults.png)

Voorbeeld van omlaag invullen zonder partitie: op basis van de volgende data kunt u de ontbrekende waarden van het veld _Student_ omlaag invullen. Het veld _Source Row Number_ (Bronrijnummer) is toegevoegd in een invoerstap en wordt gebruikt om de data in de bronvolgorde te rangschikken. _Student_ wordt gebruikt om de data te berekenen.

![Een tabel met studenten, hun vakken en hun bijbehorende cijfers.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_fillDown_int1.png)

![Het dialoogvenster Editor berekeningen laat zien hoe u de functie Last\_Value kunt gebruiken om een berekening Omlaag invullen uit te voeren zonder een partitionering.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_fillDown_withoutPart.png)

De resultaten van het omlaag invullen worden gehighlight in het berekeningsvenster.

![De resultaten van Omlaag invullen vullen de ontbrekende waarden van het veld Student in](/tableau/current/nl-nl/prep/nl-nl/Img/prep_fillDown_calcResults.png)

## Lopende berekening

_Ondersteund in Tableau Prep Builder-versie 2023.3 en later, Tableau Server 2023.3 en later en op het web in Tableau Cloud._

Met een lopende berekening wordt de cumulatieve som of het cumulatieve gemiddelde van een waarde en alle voorgaande waarden in de kolom berekend. Het onderstaande voorbeeld toont de resultaten van een lopende berekening voor de som van de Sales-bedragen in de loop van de tijd.

![Een tabel met de som van de verkoop.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_runnngSum_int1.png)

![Een lopende berekening van de som van de verkoop.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_runningSum_int2.png)

#### Visuele berekeningseditor in Prep

1. Klik in een profielkaart of resultatenvenster op het menu Meer opties![Het menu Meer opties wordt weergegeven door 3 puntjes.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_moreoptions_icon.png) en selecteer Berekend veld maken > Omlaag invullen.

![Maak een lopende berekening.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_runningCalc_create.png)

3. In de sectie Groeperen op kunt u velden selecteren om de data te partitioneren bij het uitvoeren van de berekening. Als u niet wilt dat uw data worden gepartitioneerd, accepteert u de standaardinstelling: Volledige tabel.

Nadat u uw eerste veld hebt geselecteerd, kunt u extra 'Groeperen op'-velden toevoegen aan uw partitie door op het pluspictogram ![Een knop met een plusteken.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_addicon.png) te klikken. Om velden opnieuw te ordenen of te verwijderen, klikt u met de rechtermuisknop of (in MacOS) met Ctrl ingedrukt en selecteert u een actie in het menu.

![Het rechtermuisknopmenu voor het opnieuw ordenen of verwijderen van velden.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_filldown_reorder_menu.png)

6. Selecteer in de sectie Ordenen op een of meer velden die u voor de sorteervolgorde wilt gebruiken. Dit veld wordt gebruikt om de volgorde van de rijen in een tabel te specificeren.

U kunt ook een bronrijnummer toevoegen in de invoerstap van tekst-, CSV- of Excel-bestanden om de data in de volgorde van de databron te sorteren.

8. Klik op het pluspictogram ![Een knop met een plusteken.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_addicon.png) om meer 'Ordenen op'-velden aan uw berekening toe te voegen. U moet minimaal één veld selecteren. Klik op het sorteerpictogram ![Het pictogram Sorteren. Hiermee wordt de veldvolgorde Ordenen op gewijzigd van oplopend (ASC) in aflopend (DESC).](/tableau/current/nl-nl/prep/nl-nl/Img/prep_calc_diff_from_sort.png) om de volgorde te veranderen van oplopend (ASC) in aflopend (DESC). U kunt ook met de rechtermuisknop of (in MacOS) met Ctrl ingedrukt klikken en een actie in het menu Velden selecteren om velden opnieuw te ordenen of te verwijderen.
9. Selecteer in het veld Resultaten de aggregatie die u wilt uitvoeren (SUM of AVG) voor een lopende som of een voortschrijdend gemiddelde
10. Klik op de rijen in de resultatentabel om een bijgewerkt voorbeeld van de geselecteerde waarde weer te geven. Annotaties highlighten de rijen die zijn gebruikt om de berekening uit te voeren.
    
    ![De som van een lopende berekening van de verkoop.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_runningCalc_sum.png)
11. Dubbelklik in het linkerdeelvenster op de veldkop en voer een naam in voor uw berekening.
12. Klik op Gereed om uw nieuwe berekende veld toe te voegen. In het deelvenster Wijzigingen ziet u de berekening die door Tableau Prep is gegenereerd. Klik op Bewerken om de visuele berekeningseditor te openen en wijzigingen aan te brengen.

![Een actieve editor berekeningen die berekeningen weergeeft.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_runningCalc_syntax.png)

#### Editor berekeningen

1. Klik in de werkbalk van het deelvenster Profiel op Berekend veld maken, of klik in een profielkaart of dataraster op het menu Meer opties![Het menu Meer opties wordt weergegeven door 3 puntjes.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_moreoptions_icon.png) en selecteer Berekend veld maken > Aangepaste berekening.
2. Voer de expressie in in de editor berekeningen. Op basis van de volgende data kunt u bijvoorbeeld het totaal van _Sales_ (Verkoop) in de loop van de tijd berekenen met behulp van de functie `RUNNING_SUM`. De data worden niet gepartitioneerd en worden gegroepeerd met Volledige tabel. Het veld _Order_ (Volgorde) wordt gebruikt om in chronologische volgorde te sorteren, en _Sales_ wordt gebruikt om de data te berekenen.
    
    ![Een tabel met de som van de verkoop.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_runnngSum_int1.png)
    
    ![Een berekening met gebruik van een lopende som.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_runningCalc_withOutPart.png)
3. Voer een naam voor uw berekening in en klik op Opslaan.
    
    De resultaten van de lopende som worden gehighlight in het berekeningsvenster.
    
    ![Een lopende berekening van de som van de verkoop.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_runningCalc_sumOfSales.png)
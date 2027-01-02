---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0b761144e0a6094ccd4d7ed3c72367b3f7dd395da5eb8a850d48e81f9f305168
title: Acties instellen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/actions_sets.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/actions_sets.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b10875a8c19361004e9bbe7e2cb42f4d7fe7cc13832a0297ac1952874d6636ab
description: Create set actions to enable users to interact directly with a viz or dashboard to control aspects of their analysis.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Acties instellen

Gebruik setacties om uw doelgroep rechtstreeks te laten communiceren met een visualisatie of dashboard om aspecten van hun analyse te controleren. Wanneer een gebruiker markeringen in de weergave selecteert, kunnen setacties de waarden in een set wijzigen. In [Voorbeelden van setacties](#Examples) vindt u voorbeelden van hoe setacties kunnen worden gebruikt.

![Afbeelding van een dashboard dat setacties gebruikt. Een gebruiker selecteert een markering in een bepaald gedeelte van het dashboard om de waarden te bepalen die in een ander deel van het dashboard worden weergegeven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/setactions_overview.gif)

Acties instellen gaan uit van een bestaande set en werken de waarden in die set bij op basis van gebruikersacties in een visualisatie. U kunt de setactie zodanig definiëren dat deze het volgende omvat:

- het bronblad of de bronbladen waarop de actie van toepassing is.
- het gebruikersgedrag waarna de actie wordt uitgevoerd (aanwijzen met de muis, selecteren of menu).
- de doelset (de databron en de te gebruiken set).
- wat er gebeurt als de selectie wordt gewist.

De set waarnaar in de actie wordt verwezen moet op de een of andere manier in de visualisatie worden gebruikt om een visualisatie te wijzigen of te beïnvloeden. U kunt de set bijvoorbeeld gebruiken voor een berekening of op een container of de kaart Markeringen.

U kunt setacties maken in Tableau Desktop, Tableau Cloud en Tableau Server. Acties instellen kunnen echter niet worden gebruikt met [Verhalen](https://help.tableau.com/current/public/desktop/nl-nl/stories.htm).

## Algemene stappen voor setacties

1. Maak een of meer sets. De sets die u maakt, worden gekoppeld aan de databron die momenteel is geselecteerd. Zie [Sets maken](https://help.tableau.com/current/public/desktop/nl-nl/sortgroup_sets_create.htm) voor meer informatie over het maken van sets.
2. Maak een [setactie](#Create) die een van de gemaakte sets gebruikt. U kunt meerdere setacties maken voor verschillende doeleinden.
3. Maak een berekend veld dat gebruikmaakt van de set. Zie [Een berekend veld maken](https://help.tableau.com/current/public/desktop/nl-nl/calculations_calculatedfields_create.htm#Create) voor meer informatie over het maken van berekende velden.
4. Ontwikkel een visualisatie die een set gebruikt waarnaar wordt verwezen door een setactie. Als u bijvoorbeeld een berekend veld maakt dat de set gebruikt, bouwt u de weergave op met behulp van die berekening. Of sleep de set naar Kleur op de kaart Markeringen.
5. Test de setactie en pas de instellingen zo nodig aan om de gewenste functionaliteit voor uw doelgroep te bereiken.

**Aan de slag**: zie [Klaar voor de start: alles wat u moet weten om aan de slag te gaan met setacties](http://www.lindseypoulter.com/2018/12/18/getsetgo/) (in het Engels) in het [Data Viz Linds](http://www.lindseypoulter.com/category/how-to/)\-blog voor een samenvatting van wat u moet weten om setacties te maken.

## Een setactie maken

1. Selecteer Werkblad \> Acties in een werkblad. Selecteer Dashboard > Acties op een dashboard.
2. Klik in het dialoogvenster Acties op Actie toevoegen en selecteer Setwaarden wijzigen.
    
    ![Het dialoogvenster Acties, waarbij op de knop Actie toevoegen is geklikt en de actie Setwaarden wijzigen is geselecteerd om een setactie te maken.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/Actions_dialog.png)
3. Geef in het dialoogvenster Setactie toevoegen/bewerken een toepasselijke naam op voor de actie.
4. Selecteer een bronblad of databron. Standaard is het huidige blad geselecteerd. Als u een databron of een dashboard selecteert, kunt u daarin afzonderlijke bladen selecteren.
    
    ![Dialoogvenster Setactie toevoegen of bewerken met verschillende instellingen voor setacties.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/Edit_Set_Action_dialog1.png)
5. Selecteer hoe gebruikers de actie uitvoeren.
    
    - Aanwijzen met de muis - de actie wordt uitgevoerd wanneer een gebruiker met de muiscursor een markering in de weergave aanwijst.
    - Selecteren - de actie wordt uitgevoerd wanneer een gebruiker op een markering in de weergave klikt. Deze optie werkt goed voor setacties.
    - Menu - de actie wordt uitgevoerd wanneer een gebruiker met de rechtermuisknop klikt of Control ingedrukt houdt en klikt (Mac) op een geselecteerde markering in de weergave en vervolgens een optie in het contextmenu selecteert.
6. Geef de doelset op. Selecteer eerst de databron en vervolgens de set.
    
    De sets die beschikbaar zijn in de Doelset zijn afkomstig van de geselecteerde databron of sets die in het werkblad voor die databron zijn gemaakt.
    
    ![Dialoogvenster Setactie toevoegen of bewerken met verschillende instellingen voor setacties.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/Edit_Set_Action_dialog2.png)
    
    In dit voorbeeld gebruikt de doelset _Globale Superstore 2016_ als databron en _Orders met hoge verzendkosten_ als de set.
7. Geef op wat er gebeurt als de actie wordt uitgevoerd in de weergave:
    
    - **Waarden toewijzen aan set** - vervangt alle waarden in de set door de geselecteerde waarden.
    - **Waarden toevoegen aan set** - voegt individueel geselecteerde waarden toe aan de set.
    - **Waarden uit set verwijderen** - verwijdert individueel geselecteerde waarden uit de set.

**Opmerking:** als u **Waarden toevoegen aan set** of **Waarden uit set verwijderen** selecteert via het dialoogvenster Setactie wijzigt u de waarden die zijn geselecteerd op het tabblad Algemeen van de setdefinitie, net als bij **Waarden toewijzen aan set**. Dit in tegenstelling tot de functies **Toevoegen aan** en **Verwijderen uit** in de ontwerpmodus via het contextmenu van de set in de knopinfo. Deze laatste voegt waarden samen in of verwijdert deze uit de set nadat de opgegeven voorwaarde is toegepast.

9. Geef op wat er gebeurt als de selectie in de weergave wordt gewist:
    
    - **Waarden van set behouden** - huidige waarden in de set blijven in de set.
    - **Alle waarden toevoegen aan set** - voegt alle mogelijke waarden toe aan de set.
    - **Alle waarden uit set verwijderen** - verwijdert eerder geselecteerde waarden uit de set.
10. Klik op OK om de wijzigingen op te slaan en terug te keren naar de weergave.
11. Test de setactie door interactie met de visualisatie aan te gaan. Pas enkele instellingen voor de actie aan om het gedrag van de selectie naar wens aan te passen.

## Voorbeelden van setacties

Hier volgen enkele voorbeelden van de vele manieren waarop u setacties kunt gebruiken. U kunt de voorbeelden beter volgen als u vertrouwd bent met het maken en gebruiken van sets en berekende velden. Zie [Sets maken](https://help.tableau.com/current/public/desktop/nl-nl/sortgroup_sets_create.htm) en [Een berekend veld maken](https://help.tableau.com/current/public/desktop/nl-nl/calculations_calculatedfields_create.htm#Create) voor meer informatie.

**Meer informatie**: meer diepgaande voorbeelden van hoe u setacties kunt gebruiken in Tableau:

- [8 manieren om krachtige nieuwe vergelijkingen aan te bieden aan visualisatiedoelgroepen met setacties](https://www.tableau.com/nl-nl/about/blog/2018/11/8-ways-bring-powerful-new-comparisons-viz-audiences-set-actions-97207) (in het Engels) in het [Tableau-blog](https://www.tableau.com/nl-nl/about/blog)
- [8 analytische concepten om uit te drukken met Tableau-setacties](https://www.tableau.com/nl-nl/about/blog/2018/12/8-analytic-concepts-express-tableau-set-actions-99108) (in het Engels) (Tableau-blog)
- [Geavanceerde analysetoepassingen ontwerpen met Tableau-setacties](https://www.tableau.com/nl-nl/about/blog/2019/1/designing-advanced-analytics-applications-tableau-set-actions-100554) (in het Engels) (Tableau-blog)
- Onderwerpen over setacties in het [Data Viz Linds](http://www.lindseypoulter.com/category/how-to/)\-blog
- Voorbeelden van setacties op de [Art of the Vizable](https://www.artofthevizable.com/#)\-website van TabLabs.

**Een video bekijken**:

- [Klaar? Actie!](https://youtu.be/rs8VpWXxhsI) (in het Engels, 1 uur)
- [De pracht van sets](https://youtu.be/MwNpmHCl19E) (in het Engels, 1 uur)
- [Acties instellen voor gevorderden | Interactieve statistieken](https://youtu.be/3cwTcKlRLjw) (in het Engels, 1 uur)

### Proportioneel vegen

Een klassiek voorbeeld van het gebruik van setacties is proportioneel vegen. Zie [Proportioneel highlighten met setacties](https://www.tableau.com/nl-nl/about/blog/2018/8/how-do-proportional-highlighting-set-actions-latest-tableau-beta-92168) (in het Engels) in het [Tableau blog](https://www.tableau.com/nl-nl/about/blog) en [Tableau-setacties](https://www.theinformationlab.com/2018/08/13/tableau-set-actions/) (in het Engels) in [The Information Lab blog](https://www.theinformationlab.com/category/blog/) (samen met andere voorbeelden).

![Voorbeeld van setactie met proportioneel vegen in een dashboard. Als u op een staaf in de weergave klikt, ziet u het aandeel van waarden in het andere staafdiagram.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/actions_set_pb7.gif)

Gedetailleerd voorbeeld van proportioneel vegen

In dit voorbeeld wordt de databron **Voorbeeld - Superstore** gebruikt. Deze setactie verandert de kleur van markeringen op basis van het aandeel van de markering dat zich binnen of buiten de set bevindt.

1. Maak verbinding met **Voorbeeld - Superstore**\-data in Tableau Desktop.
2. Sleep de meetwaarde **Verkoop** in een nieuw blad naar Kolommen en sleep de dimensie **Segment** naar Rijen.
    
    ![Velden die worden gebruikt om een visualisatie van Verkoop per segment te maken.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/actions_set_pb1.png)
3. Sleep de meetwaarde **Verkoop** in een ander nieuw blad naar Kolommen en sleep de dimensie **Subcategorie** naar Rijen.
    
    ![Velden die worden gebruikt om een visualisatie van Verkoop per subcategorie te maken.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/actions_set_pb2.png)
4. Maak een set voor de dimensie **Segment** en noem deze _Segmentset_.
    
    ![Klik met de rechtermuisknop op het veld Segment en selecteer achtereenvolgens Maken en Set.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/actions_set_pb3.png)
5. Sleep **Segmentset** in het blad met Verkoop per subcategorie naar **Kleur** op de kaart Markeringen.
    
    ![Segmentset geplaatst op de eigenschap Kleur op de kaart Markeringen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/actions_set_pb4.png)
    
    Verwissel de kleuren die worden gebruikt voor de markeringen BINNEN of BUITEN de set.
    
    ![Voorbeeld van een ingestelde actie met kleuropmaak.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/actions_sets_editcolors.gif)
6. Maak een nieuw dashboard. Sleep beide bladen naar het dashboard.
    
    Selecteer in het menu Dashboard de optie Acties. Klik op Actie toevoegen en selecteer Setwaarden wijzigen.
    
    ![Open het dialoogvenster Acties vanuit het menu Dashboards.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/actions_set_pb5.png)
7. Configureer de actie met behulp van deze instellingen:
    
    ![Geef de setactie de naam Proportioneel vegen, selecteer het dashboard en beide werkbladen, Actie uitvoeren op Selecteren, stel Doelset in op Superstore-database en Segmentset, stel Selectie wissen in op Alle waarden toevoegen aan set.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/actions_set_pb6.png)
8. Klik op OK om de wijzigingen op te slaan en terug te keren naar de weergave.
9. Test de setactie door op de markeringen voor elk segment te klikken.

### Op asymmetrische wijze meer details weergeven

Acties instellen kunnen ook in meerdere sets worden gebruikt voor complexere interacties. Als een dataset hiërarchische gegevens bevat, zoals categorie, subcategorie en producent, worden normaal gesproken alle waarden op een bepaald niveau uitgebreid als u doorklikt in de hiërarchie. U kunt echter setacties gebruiken om op asymmetrische wijze meer details weer te geven, waarbij alleen het volgende hiërarchieniveau voor de geselecteerde waarde wordt geopend.

![Voorbeeld van setactie.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/set-actions-demo-asymdrill.gif)

Gedetailleerd voorbeeld van Op asymmetrische wijze meer details weergeven

In dit voorbeeld wordt de databron **Voorbeeld— Superstore** gebruikt.

Hier worden setacties gebruikt in combinatie met twee berekende velden om op asymmetrische wijze meer details weer te geven.

1. Maak een set voor het veld Categorie met de naam _Categorie_set.
    
    Kies een willekeurige categorie om lid te worden van die set. Het gaat om een tijdelijk lidmaatschap dat wordt overschreven door de setactie.
2. Maak een berekend veld met de naam _Asymmetrische subcategorie_.
    
    Klik met de rechtermuisknop op het veld **Subcategorie** in het deelvenster Data en selecteer Berekend veld maken.
    
    Typ de volgende berekening:
    
    `IF [Category set] THEN [Sub-Category] ELSE [Category] END`
    
    ![Berekeningsvenster met berekening.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/actions_set_ad1.png)
    
    Als de categorie van de markering(en) in de weergave zich in de categorieset bevindt, retourneert de berekening de subcategorieën voor die categorie. Anders wordt de categorie weer geretourneerd.
    
    De set wordt nog niet gebruikt in de weergave en er is geen actie aan gekoppeld, daarom is de set momenteel statisch.
3. Bouw de weergave op door de velden **Categorie** en **Asymmetrische subcategorie** (in die volgorde) naar Rijen te slepen. Sleep vervolgens **Verkoop** naar Tekst op de kaart Markeringen.
    
    ![Voorbeeld van setactie.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/actions_set_ad3.png)
4. Maak een setactie.
    
    Selecteer de optie Acties in het menu Werkblad. Klik op Actie toevoegen en selecteer Setwaarden wijzigen.
    
    Geef de actie de naam _Asymmetrisch naar subcategorie_.
    
    ![Het dialoogvenster Setactie toevoegen met instellingen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/actions_set_ad4.png)
    
    Selecteer de volgende opties:
    
    - Bronbladen: zorg ervoor dat alleen het huidige blad is geselecteerd.
    - Actie uitvoeren op: kies Selecteren. De actie wordt dan toegepast wanneer de gebruiker een of meerdere markeringen in de weergave selecteert.
    - Doelset: selecteer de huidige databron in de eerste vervolgkeuzelijst en de categorieset in de tweede vervolgkeuzelijst.
    - De selectie wissen: selecteer Alle waarden uit set verwijderen.
    
    Klik op OK om de wijzigingen op te slaan.
5. Test de setactie.
    
    Wanneer u op een koptekst of markering in de weergave klikt, wordt deze uitgevouwen naar het volgende niveau. Als u op een categoriestaaf klikt, worden de desbetreffende subcategorieën uitgevouwen.

### Kleurschaling

De kleurwaarden in een visualisatie kunnen vaak worden vervormd door uitschieters. Wanneer één land een aanzienlijk hogere waarde heeft dan andere landen, kan de nuance van de verschillen tussen die niet-extreme waarden verloren gaan.

Een setactie kan de waarden in een landenset bijwerken op basis van de selectie in de visualisatie. Die set wordt vervolgens gebruikt in een berekend veld dat de waarde van de relevante meetwaarde alleen berekent voor de landen in die set, en dat berekende veld wordt op kleur geplaatst. Wanneer dan landen op de kaart worden geselecteerd, is het kleurenpalet alleen op die landen gebaseerd, waardoor er grotere visuele verschillen tussen die waarden zichtbaar zijn.

![Voorbeeld van de selectie van een subset van markeringen op de wereldkaart. Het kleurwaardenbereik verandert per selectie.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/actions_sets_colorscaling.gif)

Gedetailleerd voorbeeld van kleurschaling

In dit voorbeeld wordt de [Globale Superstore-databron](http://www.tableau.com/nl-nl/sites/default/files/training/global_superstore.zip) gebruikt.

1. Maak een set op het veld **Land** met de naam _Landenset_. Selecteer een willekeurig land om lid te worden van die set. Het gaat om een tijdelijk lidmaatschap dat wordt overschreven door de setactie.
2. Maak een berekend veld met de naam _Verzendkosten per land_.
    
    Klik met de rechtermuisknop in het deelvenster Data en selecteer Berekend veld maken.
    
    Typ de volgende berekening:
    
    `IF [Country set] THEN ([Shipping Cost]) END`
    
    ![Berekeningsvenster met berekening.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/actions_set_cs1.png)
    
    Als het land van de markering(en) in de weergave zich in de Landenset bevindt, retourneert de berekening de Verzendkosten. Anders gebeurt er niets.
    
    Het berekende veld koppelt de set aan de weergave.
3. Dubbelklik op de dimensie **Land** om automatisch een kaart te maken.
4. Sleep **Verzendkosten per land** naar Kleur op de kaart Markeringen. De kaart wordt nu automatisch bijgewerkt en gevuld met kleur.
    
    ![Wereldkaart met verzendkosten per land op kleur.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/actions_set_cs2.png)
5. Maak de setactie: _Kleurschaling per land_.
    
    Selecteer de optie Acties in het menu Werkblad. Klik op Actie toevoegen en selecteer Setwaarden wijzigen.
    
    Geef de setactie de naam _Kleurschaling per land_.
    
    ![Dialoogvenster Setactie bewerken.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/actions_set_cs3.png)
    
    Selecteer de volgende opties:
    
    - Bronbladen: selecteer alleen het huidige blad.
    - Actie uitvoeren op: selecteer Selecteren. De actie wordt dan toegepast wanneer de gebruiker een of meerdere markeringen in de weergave selecteert.
    - Doelset: selecteer de huidige databron in de eerste vervolgkeuzelijst en de categorieset in de tweede vervolgkeuzelijst.
    - De selectie wissen: selecteer Alle waarden toevoegen aan set.
6. Klik op OK om de wijzigingen op te slaan.
7. Test de setactie.
    
    Wanneer u een markering of een groep markeringen in de weergave selecteert, wordt het kleurenpalet voor die markeringen, maar niet voor de volledige dataset bijgewerkt.

### Relatieve datums

Dit dashboardvoorbeeld bevat meerdere relatieve datumberekeningen. Op basis van een doeldatum geeft het dashboard het verschil met de vorige dag weer, de procentuele verandering ten opzichte van dezelfde maand in het voorgaande jaar, de Jaar tot nu toe-verkoop voor het huidige jaar en de Jaar tot nu toe-verkoop voor het voorgaande jaar.

De setactie in dit dashboard werkt de doeldatum en relevante datumberekeningen bij als reactie op het feit dat een gebruiker op een markering op een tijdlijn klikt.

![Voorbeeld dat illustreert hoe klikken op een tijdlijndatum ertoe leidt dat andere delen van het dashboard worden bijgewerkt.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/actions_sets_relativedate.gif)

Gedetailleerd voorbeeld van relatieve datums

In dit voorbeeld wordt de [Globale Superstore-databron](http://www.tableau.com/nl-nl/sites/default/files/training/global_superstore.zip) gebruikt.

De setactie in dit voorbeeld wordt toegepast op de tijdlijn en gebruikt dat blad om het gedrag van het dashboard aan te sturen. Wanneer een gebruiker een markering selecteert in de tijdlijnweergave, werkt de setactie de set Geselecteerde datum bij met één datumwaarde.

In dit voorbeeld:

- In het veld Besteldatum wordt een set Geselecteerde datum geplaatst.
- Met de setactie Doeldatum bijwerken wordt de set Geselecteerde datum bijgewerkt, zodat de datum van de geselecteerde markering de enige waarde in de set is.
- Een berekend veld Doeldatum legt de datumwaarde uit de geselecteerde datumset vast. Dat berekende veld wordt gebruikt door andere relatieve-datumberekeningen in de visualisatie.
- Elk blad in het dashboard gebruikt berekende velden om de waarden in het blad bij te werken.

**Opmerking**: omdat dit een complex voorbeeld is, geeft de onderstaande beschrijving een samenvatting van de belangrijkste stappen en instellingen, in plaats van specifieke details.

Instellingen voor het blad Tijdlijn

**Verkoop** staat op Rijen. Een berekend veld met de naam **Doeldatum** wordt op Detail geplaatst om het ter beschikking van de referentielijn te stellen.

![Verkoopveld geplaatst op de container Rijen. Berekend veld Doeldatum geplaatst op Detail.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/actions_set_rd2.png)

**Vanaf Tableau 2020.2**: de voorgaande afbeelding is geen afspiegeling van de nieuwste gebruikersinterface. Voor elke tabel of map in het deelvenster Data scheidt een grijze lijn de dimensies (boven de lijn) van de meetwaarden (onder de lijn). De labels Dimensies en Meetwaarden worden niet meer gebruikt in het deelvenster Data.

**Besteldatum** staat in Kolommen als Exacte datum.

![Besteldatum geplaatst op de container Kolommen. Klik met de rechtermuisknop op het veld Besteldatum in de weergave om het datumtype in te stellen op Exacte datum.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/actions_set_rd4.png)

De referentielijn wordt toegepast op het veld Besteldatum en wordt ingesteld op de minimale waarde voor Doeldatum.

![Referentielijn toegepast op het veld Besteldatum. De referentielijn is ingesteld op de minimale waarde voor Doeldatum.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/actions_set_rd3.png)

Op dit blad wordt een setactie toegepast die de set Geselecteerde datum bijwerkt op basis van de markering die in de weergave is geselecteerd.

![Setactie die werkt op de set Geselecteerde datum op basis van de geselecteerde markering.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/actions_set_rd1.png)
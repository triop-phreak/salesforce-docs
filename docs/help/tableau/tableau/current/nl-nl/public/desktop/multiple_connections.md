---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fbf5c7dca8988a0ad2fa64949df6710895125b8495719567b226b6791e43ba17
title: Uw data combineren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/multiple_connections.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/multiple_connections.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9dff98d74b05cdaaf293d3f184dab82a2a2cdeab4b19a6a1a205f3dd955286b5
description: Blend data from multiple sources by combining a primary and secondary data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Uw data combineren

Datacombinatie is een methode voor het combineren van data uit verschillende bronnen. Met datacombinatie wordt aanvullende informatie uit een secundaire databron opgehaald en direct in de weergave weergegeven, samen met data uit de primaire databron.

Het combineren van data is vooral handig als de combinatierelatie (de koppelingsvelden) per blad moet variëren of wanneer gepubliceerde databronnen worden gecombineerd.

## Opties voor het combineren van data

Er zijn verschillende manieren om data te combineren, en elke manier heeft zijn eigen sterke en zwakke punten.

**Relaties** zijn de standaardmethode en kunnen in de meeste gevallen worden gebruikt, ook in tabellen met verschillende detailniveaus. Relaties zijn flexibel en worden per blad aangepast aan de structuur van de analyse. Relaties zijn de beste optie voor het combineren van gepubliceerde databronnen.

**Joins** combineren tabellen door meer kolommen met data toe te voegen aan vergelijkbare rijstructuren. Dit kan leiden tot dataverlies of -duplicatie als tabellen verschillende detailniveaus hebben. Bovendien moeten er joins worden gemaakt voordat de analyse kan beginnen. U kunt geen gepubliceerde databron gebruiken in een join.

**Combinaties** combineren de data nooit rechtstreeks, dit in tegenstelling tot relaties of joins. In plaats daarvan worden bij combinaties afzonderlijke query's uitgevoerd op elke databron, worden de resultaten samengevoegd tot het juiste niveau en worden de resultaten vervolgens visueel weergegeven in de weergave. Combinaties creëren geen nieuwe, gemengde databron (en kunnen daarom niet worden gepubliceerd als 'gecombineerde databron'). Het zijn gewoon gecombineerde resultaten die per blad worden gevisualiseerd.

## Stappen voor het combineren van data

Datacombinatie wordt per blad uitgevoerd en wordt tot stand gebracht wanneer een veld uit een tweede databron in de weergave wordt gebruikt.

U moet verbinding maken met minimaal twee databronnen om een combinatie in een werkmap te maken. Breng vervolgens een veld uit één databron naar het werkblad. Dit wordt dan de primaire databron. Schakel over naar de andere databron en gebruik een veld op hetzelfde werkblad. Dit wordt dan een secundaire databron. Er verschijnt een koppelingspictogram in het deelvenster Data om aan te geven welke velden worden gebruikt om de databronnen te combineren.

1. Zorg dat de werkmap meerdere databronnen heeft. De tweede databron moet worden toegevoegd via Data > Nieuwe databron.
    
    > [!TIP]
    > 
    > Voor het combineren zijn twee of meer afzonderlijke databronnen nodig, die onafhankelijk van elkaar in het deelvenster Data worden weergegeven. Door nog een _verbinding_ toe te voegen aan de eerste databron worden relaties en joins ingeschakeld op de pagina Databron.
2. Sleep een veld naar de weergave. Deze databron is de primaire databron.
3. Schakel over naar een andere databron en controleer of er een combinatierelatie is met de primaire databron.
    - Als u een pictogram voor veldkoppeling (![Pictogram voor het combineren van koppelingen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/icon_blendinglink.png)) ziet, worden de databronnen automatisch gekoppeld. Zolang er minimaal één actieve koppeling is, kunnen de data worden gecombineerd.
    - Als u pictogrammen voor verbroken koppelingen (![Het pictogram voor verbroken combinatie van links.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/icon_blendinglinkbroken.png)) ziet, klikt u op het pictogram naast het veld dat de twee databronnen moet koppelen. De schuine streep verdwijnt, wat aangeeft dat de koppeling actief is.
    - Zie [Combinatierelaties voor combineren definiëren](#linkrelationships) als er geen koppelingspictogram naast het gewenste veld verschijnt.
4. Sleep een veld vanuit de secundaire databron naar de weergave.

Zodra deze tweede databron in dezelfde weergave wordt gebruikt, wordt er een combinatie tot stand gebracht. In het onderstaande voorbeeld is **Movie Adaptations** onze primaire databron en is **Bookshop** de secundaire databron.

- De primaire databron wordt aangegeven met een blauw vinkje. Velden uit de primaire databron die in de weergave worden gebruikt, hebben geen vinkje.
- De secundaire databron wordt aangegeven met een oranje vinkje bij de databron en een oranje balk aan de zijkant van het deelvenster Data. Velden uit de secundaire databron die in de weergave worden gebruikt, hebben een oranje vinkje.

![Een dashboard met een spreidingsdiagram waarin de lengte van een film wordt vergeleken met het aantal pagina's van het boek, met de titel 'Zijn langere boeken langere films?'](/tableau/current/nl-nl/public/desktop/nl-nl/Img/blend_bookshop-movies.png)

## Inzicht in primaire en secundaire databronnen

Voor het combineren van data zijn een primaire databron en ten minste één secundaire databron nodig. De eerste databron die in de weergave wordt gebruikt, wordt de primaire databron en definieert de weergave. Hiermee kunt u de waarden uit de secundaire databron beperken. Alleen waarden die overeenkomen met de primaire databron, worden in de weergave weergegeven. Dit is vergelijkbaar met een join links.

Als de primaire databron bijvoorbeeld een veld Maand bevat met alleen april, mei en juni, worden in elke weergave die is opgebouwd rond maanden alleen april, mei en juni weergegeven. Zelfs als de secundaire databron waarden voor twaalf maanden bevat. Als de gewenste analyse betrekking heeft op alle twaalf maanden, probeer de primaire databron dan te wijzigen door het werkblad opnieuw op te bouwen en eerst de andere databron te gebruiken.

Meer informatie: de effecten van de volgorde van databronnen

In de onderstaande voorbeelden worden dezelfde databronnen gebruikt die aan hetzelfde veld zijn gekoppeld. De visualisatie is beide keren op dezelfde manier opgebouwd. Het verschil tussen de resultaten wordt veroorzaakt door welke databron als primair is aangemerkt.

1. Hier wordt het veld Maand van de databron **Rainfall** als eerste overgebracht naar de weergave. Omdat **Rainfall** slechts drie maanden bevat, worden alleen de data van drie maanden in beeld gebracht wanneer de dataset **Pollen** als secundaire dataset wordt toegevoegd.
![schermopname van een visualisatie die drie maanden toont](/tableau/current/nl-nl/public/desktop/nl-nl/Img/datablending_rainfallprimary.png)3. Op een ander blad wordt het veld Maand van de dataset **Pollen** als eerste overgebracht naar de weergave. Alle twaalf maanden worden weergegeven. Wanneer de dataset **Rainfall** wordt toegevoegd als secundaire dataset, is **Rainfall** alleen beschikbaar voor de drie maanden in die dataset.
![schermopname van een visualisatie die twaalf maanden toont](/tableau/current/nl-nl/public/desktop/nl-nl/Img/datablending_pollenprimary.png)

### Werken met gecombineerde databronnen

Vanwege de aard van een datacombinatie zijn er een aantal zaken waarmee u rekening moet houden wanneer u met gecombineerde databronnen werkt.

Het uitvoeren van berekeningen met velden uit meerdere databronnen kan iets anders verlopen dan een gewone berekening. Een berekening moet in één databron worden gemaakt. Bovenaan de editor berekeningen wordt aangegeven in welke databron de berekening zich bevindt.

- **Aggregatie**. Velden die uit een andere databron worden gebruikt, worden met een aggregatie geleverd. Standaard is dit SUM, maar dit kan worden gewijzigd. Omdat berekeningen geen geaggregeerde en niet-geaggregeerde argumenten kunnen combineren, moeten velden uit de hostdatabron van de berekening ook worden geaggregeerd. (In de onderstaande afbeeldingen is de aggregatie **SUM** automatisch toegevoegd en is de aggregatie **som** handmatig toegevoegd.)
- **Puntnotatie**. Elk veld waarnaar in de berekening wordt verwezen dat tot een andere databron behoort, verwijst naar die databron met behulp van de puntnotatie. (In de onderstaande afbeeldingen voor de in **Voorbeeld - Superstore** opgestelde berekening wordt het veld Verkoopdoel **\[Verkoop.Doelen\].\[Verkoopdoel\]**. Wanneer de berekening is opgesteld in **Verkoopdoelen**, wordt het veld Verkoop **\[Voorbeeld - Superstore\].\[Verkoop\]**.)

- Dit zijn equivalente versies van dezelfde berekening die in elke databron zijn ingebouwd. In beide gevallen betreft dit SUM(Verkoop) / SUM(Verkoopdoel).

![Berekeningsvenster voor een formule die het percentage van de verkoopdoelstellingen berekent.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/datablending_calculation.png) ![Berekeningsvenster voor een formule die het percentage van de verkoopdoelstellingen berekent.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/datablending_calculation2.png)

Naast het feit dat berekeningen op een iets andere manier worden verwerkt, kennen secundaire databronnen ook enkele beperkingen. Het is mogelijk dat u niet kunt sorteren op een veld uit een secundaire databron en dat actiefilters niet naar verwachting werken bij gecombineerde data. Zie [Andere problemen met het combineren van data](https://help.tableau.com/current/public/desktop/nl-nl/multipleconnections_troubleshooting.htm#other) voor meer informatie.

## Combinatierelaties voor combineren definiëren

Er moeten een of meer gemeenschappelijke dimensies bestaan tussen de databronnen zodat Tableau weet hoe data uit meerdere bronnen moeten worden gecombineerd. Deze gemeenschappelijke dimensie wordt het koppelingsveld genoemd. Actieve koppelingsvelden worden in het deelvenster Data voor de secundaire databron aangegeven met een pictogram van een actieve koppeling (![Pictogram voor het combineren van koppelingen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/icon_blendinglink.png)) en potentiële koppelingsvelden worden aangegeven met een pictogram voor een verbroken koppeling (![Het pictogram voor verbroken combinatie van links.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/icon_blendinglinkbroken.png)). Koppelingsvelden worden in de primaire databron niet aangegeven.

Bij een combinatie van transactie- en quotadata kan een geografisch veld bijvoorbeeld het gewenste koppelingsveld zijn, zodat u het quotum en de prestaties ten opzichte van dat quotum voor dezelfde regio kunt analyseren.

**Opmerking**: De koppelingsvelden moeten ook waarden of leden delen om de combinatie te laten functioneren. Tableau stelt de weergave van gecombineerde data samen op basis van de gedeelde waarden. Bijvoorbeeld: als Kleur het koppelingsveld in beide databronnen is, dan zal Tableau data voor 'Paars' van de primaire bron en 'Paars' van de secundaire bron afstemmen. Maar 'Lt.blauw' zal niet correct worden gekoppeld aan ’Lichtblauw', dus aan een van de twee zal een nieuwe alias moeten toegewezen. Net zoals u velden een andere naam kunt geven om Tableau te helpen bij het identificeren van koppelingsvelden, kunt u aliassen voor leden ook bewerken in die velden. Zie [Aliassen maken om de naam van leden in de weergave aan te passen](https://help.tableau.com/current/public/desktop/nl-nl/datafields_fieldproperties_aliases_ex1editing.htm) voor meer informatie.

### Een koppeling instellen

Als het koppelingsveld in de primaire en secundaire databronnen dezelfde naam heeft, maakt Tableau de relatie automatisch. Wanneer een primaire databron is ingesteld (dat wil zeggen, een veld wordt in de weergave gebruikt) en de secundaire databron is geselecteerd in het deelvenster Data, wordt in alle velden met dezelfde naam in de twee databronnen een koppelingspictogram weergegeven (![Pictogram voor het combineren van koppelingen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/icon_blendinglink.png) of ![Het pictogram voor verbroken combinatie van links.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/icon_blendinglinkbroken.png)) in de _secundaire_ databron. Als het gerelateerde veld uit de primaire databron in de weergave wordt gebruikt, wordt de koppeling automatisch actief.

Als de secundaire databron geen koppelingspictogramen bevat, moet u Tableau mogelijk op een van de twee volgende manieren helpen de koppeling tot stand te brengen: 

1. Als gemeenschappelijke dimensies niet dezelfde naam hebben (zoals 'Titel' en 'Boektitel'), kunt u de naam van één dimensie wijzigen. Zo kan Tableau ze als gemeenschappelijke dimensies identificeren en de koppeling tot stand brengen.
2. U kunt ook handmatig een relatie definiëren tussen de velden in de primaire en secundaire databron. Hieronder vindt u meer informatie over het handmatig maken van een koppelingsrelatie

Er kunnen zoveel actieve of potentiële koppelingsvelden zijn als nodig is. Klik op het pictogram voor de verbroken koppeling (![Het pictogram voor verbroken combinatie van links.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/icon_blendinglinkbroken.png)) in het deelvenster Data om de relatie actief te maken.

Een koppelingsrelatie handmatig definiëren

Als uw gemeenschappelijke dimensies niet dezelfde naam hebben, kunt u de relatie tussen de dimensies handmatig toewijzen.

1. Selecteer Data > Combinatierelaties bewerken....
2. Controleer in het dialoogvenster Combinatierelaties of de primaire databron is geselecteerd in de vervolgkeuzelijst Primaire databron.
3. Selecteer de secundaire databron in het deelvenster Secundaire databron. Bestaande, automatische combinatierelaties zijn zichtbaar (en kunnen worden verwijderd door de cursor op de rij te plaatsen en op de x te klikken). Selecteer Aangepast in de lijst Relaties en klik vervolgens op Toevoegen.
    
    ![Een dialoogvenster voor het instellen van relaties voor het combineren van data.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/multiple_connections_blend_relationship.png)
4. Ga als volgt te werk in het dialoogvenster Veldtoewijzing toevoegen/bewerken:
    
    1. Selecteer een veld uit de primaire databron.
    2. Selecteer het vergelijkbare veld uit de secundaire databron.
    3. Klik op OK.
        
        In dit voorbeeld is Segment toegewezen aan Klantensegment.
        
        ![Gebruikersinterface voor het dialoogvenster Relaties toevoegen/bewerken](/tableau/current/nl-nl/public/desktop/nl-nl/Img/datablending_addedit.png)
        
        **Tip**: Voor datums kan de relatie nauwkeurig worden opgegeven. Vouw het datumveld uit en selecteer het gewenste aspect van de datum, zoals de exacte datum, maand, jaar, enz.
5. Maak zoveel veldtoewijzingen als u wilt en klik op OK.

### Meerdere koppelingen

Net als bij relaties of joins zijn er gevallen waarin de koppelingen tussen de databronnen door meerdere velden worden gedefinieerd. Als regionale verkoopquota bijvoorbeeld maandelijks worden bekeken, moet er een combinatie worden gemaakt van verkoopdata en quotadata voor zowel de regio als de maand, zodat de juiste data in de weergave worden gecombineerd. Er kunnen meerdere koppelingen tegelijkertijd actief zijn.

Meer informatie: de impact van meerdere koppelingsvelden

Wanneer data worden gecombineerd op basis van meerdere velden, worden waarden alleen in de weergave opgenomen als de combinatie van data uit die velden overeenkomt met beide datasets. Laten we eens naar een voorbeeld kijken om dit te verduidelijken.

We hebben twee tabellen, één voor vogels die daadwerkelijk door vogelaars zijn gezien en één voor vogels die als gezien zijn gemeld.

![Een tabel met vogelwaarnemingen door drie vogelaars.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/datablending_multlinks_birdsseen.png) en ![Een tabel met vogelsoorten die door vogelaars zijn waargenomen, het type bewijs dat is gebruikt en het aantal meldingen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/datablending_multlinks_birdsreported.png)

Als we een gecombineerde weergave instellen met de velden **Vogelaars** en **Aantal vogels** van de primaire databron (**Vogels gezien**) en het veld **Aantal rapporten** toevoegen uit de secundaire databron (**Vogels gemeld**), combineert Tableau automatisch op **Vogelaar**.

![Een staafdiagram illustreert het aantal vogels en de aantallen in de rapportage voor drie vogelaars.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/datablending_multlinks_blend1.png)

We zien dat vogelaar A drie vogels heeft gezien en twee meldingen heeft gedaan, B zag vier vogels en deed één melding, en C zag 8 vogels en deed twee meldingen.

Maar er is nog een ander mogelijk koppelingsveld: **Soorten gezien**. Waarom nemen we dat ook niet op in de combinatie? Zal het verschil maken? 

![Een staafdiagram illustreert het aantal vogels en de aantallen in de rapportage voor drie vogelaars.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/datablending_multlinks_blend2.png)

Het maakt een behoorlijk groot verschil. Nu zien we dat er maar één melding is voor vogelaars A en C, en dat B een nul heeft. Wat gebeurt hier? 

![Een tabel waarin de verschillen tussen de gerapporteerde soorten en de waargenomen soorten worden weergegeven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/datablending_multlinks_blend3.png)

Het blijkt dat deze vogelaars niet erg eerlijk zijn. Toen ze hun waarnemingen alleen melden op basis van een dagboeknotitie (blauwe balken in de afbeelding hierboven), kwamen de soorten die ze meldden niet overeen met wat ze daadwerkelijk zagen (let op de null-waarden in de tweede kolom, van de secundaire databron **Vogels gezien**). Toen ze de melding ondersteunden met een foto (oranje balken), waren ze eerlijk (beide kolommen van **Soorten gezien** komen overeen).

Omdat drie meldingen niet overeenkwamen qua soort, werden die rijen met data verwijderd toen **Soorten gezien** werd gebruikt als koppelingsveld. De weergave toont alleen data waarvan de waarden voor beide koppelingsvelden overeenkomen.

### Leerpunten

Wees voorzichtig bij het koppelen van meerdere velden. Hoewel het heel eenvoudig kan zijn om op het pictogram te klikken en een actieve koppeling tot stand te brengen, kan het maken van te veel koppelingen of een koppeling naar ongewenste velden ernstige gevolgen hebben voor de analyse.

## Verschillen tussen joins en datacombinatie

Datacombinatie simuleert een traditionele join links. Het belangrijkste verschil tussen de twee is het moment waarop de aggregatie wordt uitgevoerd. Bij een join worden de data gecombineerd en vervolgens geaggregeerd. Bij een combinatie worden de data geaggregeerd en vervolgens gecombineerd.

### Join links

Wanneer u een join links gebruikt om data te combineren, wordt er een query verzonden naar de database waarin de join wordt uitgevoerd. Met een join links worden alle rijen uit de linkertabel en alle overeenkomende rijen uit de rechtertabel geretourneerd. De resultaten van de join worden vervolgens teruggestuurd naar Tableau en geaggregeerd voor weergave in de visualisatie.

Bij een join links worden alle rijen uit de linkertabel gebruikt. De gemeenschappelijke kolommen zijn **Gebruikers-ID** en **Klant-ID**. Indien de rechtertabel overeenkomstige data bevat, worden die data geretourneerd. Anders wordt een null-waarde geretourneerd.

![Een tabel met gebruikers-ID's, districten, niveaus en typen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/blending_venn_left.png) ![Een Venn-diagram met twee cirkels, één blauwe en één witte.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/blending_venn.png) ![Een tabel met de vestiging, klant-ID, district en niveau.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/blending_venn_right.png) ![Pictogram voor gelijkteken.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/blending_equal.png) ![Een tabel met gebruikers-ID's, districten, niveaus, filialen en typen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/blending_venn_joinleftright.png)

Stel dat u dezelfde tabellen hebt, maar de volgorde omdraait. Deze nieuwe join links levert andere resultaten op. Ook hier geldt dat bij een join links alle data uit de nieuwe linkertabel worden overgenomen, maar dat in feite een rij uit de rechtertabel wordt genegeerd. De rij met data voor Gebruikers-ID = 4 is niet opgenomen omdat er in de linkertabel geen rij voor Gebruikers-ID = 4 is.

![Een tabel met de vestiging, klant-ID, district en niveau.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/blending_venn_right.png) ![Een Venn-diagram met twee cirkels, één blauwe en één witte.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/blending_venn.png) ![Een tabel met gebruikers-ID's, districten, niveaus en typen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/blending_venn_left.png) ![Pictogram voor gelijkteken.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/blending_equal.png) ![Een tabel met gebruikers-ID's, districten, niveaus, filialen en typen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/blending_venn_joinrightleft.png)

### Datacombinatie

Wanneer u datacombinaties gebruikt om data te combineren, wordt er een query naar de database verzonden voor elke databron die in het werkblad wordt gebruikt. De resultaten van de query's worden als geaggregeerde data teruggestuurd naar Tableau en samen in de visualisatie gepresenteerd.

**Opmerking**: Het aggregeren van meetwaarden is eenvoudig. We kunnen gemakkelijk de som, het gemiddelde, het maximum of een andere aggregatie van een getal nemen. Meetwaarden worden samengevoegd op basis van de manier waarop het veld in de weergave is geaggregeerd. Alle velden uit een secundaire databron moeten echter worden geaggregeerd. Hoe werkt dat voor dimensies? Dimensiewaarden worden geaggregeerd met de aggregatiefunctie ATTR. Deze retourneert één waarde voor alle rijen in de secundaire databron. Als er meerdere waarden in die rijen staan, wordt er een sterretje (\*) weergegeven. Dit kan worden geïnterpreteerd als 'er zijn meerdere waarden in de secundaire databron voor deze markering in de weergave'.

De weergave gebruikt alle waarden uit de primaire databron (die fungeert als de linkertabel) en de overeenkomstige rijen uit de secundaire databron (de rechtertabel) op basis van de koppelingsveld(en).

Stel dat u de volgende tabellen hebt. Als de koppelingsvelden **Gebruikers-ID** en **Klant-ID** zijn, kunnen niet alle waarden deel uitmaken van de resulterende tabel vanwege het volgende:

- Een rij in de linkertabel heeft geen overeenkomende rij in de rechtertabel, zoals aangegeven door de null-waarde in de resultaten.
- De rijen in de rechtertabel bevatten meerdere overeenkomstige waarden, zoals aangegeven door het sterretje (\*) in de resultaten.

![Een tabel met gebruikers-ID's, districten, niveaus en typen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/blending_venn_left.png) ![Pictogram van een kettingschakel.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/blending_link.png) ![Een tabel met de vestiging, klant-ID, district en niveau.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/blending_venn_right.png) ![Pictogram voor gelijkteken.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/blending_equal.png) ![Een tabel met informatie over gebruikers-ID, district, niveau, filiaal en type.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/blending_venn_blendleftright.png)

Wanneer het om meetwaarden gaat, worden deze ook geaggregeerd, zoals u hieronder ziet:

![Een tabel met gebruikers-ID's, districten, niveaus en typen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/blending_venn_left.png) ![Pictogram van een kettingschakel.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/blending_link.png) ![Twee tabellen met een pijl die aangeeft dat de tabelwaarden worden gecombineerd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/blending_venn_blendingagg.png) ![Pictogram voor gelijkteken.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/blending_equal.png) ![In een tabel worden gebruikers-ID's, districten, niveaus, typen, filialen en boetes weergegeven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/blending_venn_blendingfinal.png)

> [!IMPORTANT]
> 
> Belangrijk: Een sterretje (\*) in een weergave met gecombineerde data geeft aan dat er meerdere waarden zijn. U kunt dit oplossen door te zorgen dat er voor elke markering in de primaire databron slechts één overeenkomende waarde in de secundaire databron staat. U kunt dit eventueel doen door de primaire en secundaire databron om te wisselen. Zie [Problemen met Datacombinatie oplossen](https://help.tableau.com/current/public/desktop/nl-nl/multipleconnections_troubleshooting.htm) voor meer informatie.

## Datacombinatie in één oogopslag

- Data worden per blad gecombineerd.
- De volgorde waarin velden worden gebruikt, bepaalt welke databron de primaire en welke de secundaire databron is.
- De primaire databron wordt aangegeven met een blauw vinkje. Eventuele secundaire databronnen en velden uit secundaire databronnen hebben een oranje vinkje.
- Koppelingsveld(en) kunnen automatisch worden bepaald op basis van gedeelde veldnamen, maar de combinatierelatie kan ook handmatig worden gemaakt.
- Het combineren van data verloopt op een vergelijkbare manier als een join links. Dit kan ertoe leiden dat er data uit de secundaire databron ontbreken.
- Er kunnen sterretjes (\*) worden getoond. Hiermee worden meerdere dimensiewaarden in één markering aangegeven, omdat datacombinaties uitgaan van de geaggregeerde resultaten en deze combineren in de weergave.
- Er kan een secundaire databron worden gebruikt om nieuwe aliassen toe te wijzen aan de veldwaarden in een primaire databron. Zie [Aliassen uitvoeren voor veldwaarden met behulp van datacombinatie](https://help.tableau.com/current/public/desktop/nl-nl/multipleconnections_edit_primary_aliases.htm) voor meer informatie.

### Beperkingen voor datacombinatie

- Het combineren van data kent enkele beperkingen voor niet-additieve aggregaten, zoals COUNTD, MEDIAN en RAWSQLAGG. Zie [Problemen met Datacombinatie oplossen](https://help.tableau.com/current/public/desktop/nl-nl/multipleconnections_troubleshooting.htm) voor meer informatie
- Gecombineerde databronnen kunnen niet als een eenheid worden gepubliceerd. Publiceer in plaats daarvan elke databron afzonderlijk (op dezelfde server) en combineer de gepubliceerde databronnen vervolgens.
- Data uit secundaire databronnen moeten altijd worden geaggregeerd in berekeningen.
- Als u een kubusdatabron combineert, moet dit de primaire databron zijn.

## Andere artikelen in deze sectie
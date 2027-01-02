---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 717aab765c68cf52dd48f1179c01273368d275947dc2479d8b9b9f6cf7a6fd9a
title: Statistieken maken met Tableau Pulse
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/pulse_create_metrics.md
canonical_url: https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0feb9c50282be69183f35ef0f726688c4939e562bca88d322d9e4710a6c010f7
description: Create metric definitions and metrics in Tableau Pulse.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Statistieken maken met Tableau Pulse

Met Tableau Pulse krijgt u inzicht in uw data op basis van door u gedefinieerde statistieken.Nadat u een statistiek hebt gemaakt, kunt u leden van uw organisatie toevoegen als volgers. Zij ontvangen dan regelmatig e-mails of Slack-overzichten over hun data.Met dit overzicht worden trends, uitschieters en andere veranderingen in kaart gebracht, zodat volgers op de hoogte blijven van de data die relevant zijn voor hun werk.Om meer te weten te komen over de data, kunnen deze gebruikers een statistiek op Tableau Cloud onderzoeken en zien hoe verschillende factoren bijdragen aan veranderingen in de data.Dankzij deze inzichten beschikken ze over de informatie die ze nodig hebben om datagestuurde beslissingen te nemen, zonder dat ze daarvoor complexe analyses in Tableau hoeven uit te voeren.

![Startpagina van Pulse](/tableau/current/nl-nl/online/nl-nl/Img/pulse_home.png)

## Statistiekdefinities en statistieken

Achter elke statistiek in Tableau Pulse zit een statistiekdefinitie.Viewers interageren met statistieken.Statistiekdefinities specificeren de kernmetadata voor die statistieken.

![Bovenliggende-onderliggende relatie tussen definities en statistieken](/tableau/current/nl-nl/online/nl-nl/Img/pulse_metric_definition_diagram.png)

**Statistiekdefinities** zijn de set met metadata die fungeert als enige bron van waarheid voor alle daarop gebaseerde statistieken.Gedefinieerd door een gebruiker met de siterol Creator, Sitebeheerder Explorer of Explorer (kan publiceren).De onderstaande tabel geeft een voorbeeld van de metadata die door een statistiekdefinitie worden vastgelegd.

<table class="table--plain"><caption>Statistiekdefinitie voor Superstore-verkoop</caption><tbody><tr><th>Definitieveld</th><th>Voorbeeldwaarde</th></tr><tr><td>Naam</td><td>Superstore-verkoop</td></tr><tr><td>Meetwaarde en aggregatie</td><td>Som van de verkopen</td></tr><tr><td>Tijddimensie</td><td>Besteldatum</td></tr><tr><td>Vergeleken met</td><td>Voorafgaand jaar</td></tr><tr><td>Aanpasbare statistiekfilters</td><td>Regio, Categorie</td></tr><tr><td>Nummeropmaak</td><td>Valuta</td></tr><tr><td>Meetwaarde voor doel van databron</td><td>Verkoopdoel</td></tr><tr><td>Granulariteit van de meetwaarde van het doel</td><td>Dagelijks</td></tr><tr><td>Waarde stijgt</td><td>Gunstig</td></tr></tbody></table>

**Statistieken** zijn de interactieve objecten die vóór een definitie staan.Wordt gemaakt wanneer gebruikers filters of tijdopties aanpassen. Dit betekent dat er veel verschillende statistieken kunnen zijn op basis van een definitie.Gebruikers volgen en onderzoeken statistieken om inzicht te krijgen.De volgende tabellen bevatten een voorbeeld van de opties die voor statistieken zijn geconfigureerd.Deze opties worden toegepast boven op de kernwaarde die is gespecificeerd door de statistiekdefinitie.

<table class="table--plain"><caption>Statistiek voor Superstore-verkoop – Technologie</caption><tbody><tr><th>Statistiekoptie</th><th>Voorbeeldwaarde</th></tr><tr><td>Tijdsperiode</td><td>Kwartaal tot nu toe</td></tr><tr><td>Filters</td><td>Categorie: Technologie</td></tr><tr><td>Handmatig doel</td><td>80.000</td></tr></tbody></table>

<table class="table--plain"><caption><p>&nbsp;</p><p>Statistiek voor Superstore-verkoop – Kantoorartikelen</p></caption><tbody><tr><th>Statistiekoptie</th><th>Voorbeeldwaarde</th></tr><tr><td>Tijdsperiode</td><td>Jaar tot nu toe</td></tr><tr><td>Filters</td><td>Categorie: Kantoorartikelen</td></tr><tr><td>Handmatig doel</td><td>200.000</td></tr></tbody></table>

Om aan de slag te gaan in Tableau Pulse, maakt u een statistiekdefinitie die de kernwaarde vastlegt van wat u wilt volgen.Op het meest basale niveau is deze waarde een aggregatiemeetwaarde die wordt bijgehouden op basis van een tijddimensie.De definitie specificeert ook opties zoals de dimensies waarop viewers kunnen filteren, de manier waarop de waarde wordt opgemaakt en de typen inzichten die worden weergegeven.

Wanneer u deze definitie maakt, maakt Tableau automatisch een initiële statistiek en stuurt u naar de pagina met die statistiek.Op de initiële statistiek die voor een definitie is gemaakt, zijn geen filters toegepast. Wanneer u of een ander lid van uw organisatie de statistiekfilters of tijdopties echter op een nieuwe manier aanpast, maakt Tableau Pulse een extra statistiek.

Personen in uw organisatie volgen statistieken, geen definities van statistieken.Door individuele statistieken te volgen, krijgen ze inzicht in de specifieke dimensies die voor hen van belang zijn.De definitie is bedoeld om u de mogelijkheid te bieden de data voor statistieken te beheren vanuit één bovenliggend object.Als een veld in uw databron verandert, kunt u de definitie bijwerken om deze wijziging te weerspiegelen. Alle statistieken op basis van die definitie zullen dan ook die wijziging weerspiegelen.

Stel dat u deel uitmaakt van een verkooporganisatie en dat die organisatie statistieken over verschillende gebieden en productlijnen moet bijhouden.In Tableau Pulse maakt u een statistiekdefinitie die de kernwaarde van de som van de dagelijkse verkopen bevat, met aanpasbare statistiekfilters voor regio en productlijn.Vervolgens maakt u statistieken voor elke regio en productlijn.Tot slot voegt u leden van uw organisatie toe als volgers van de statistieken die aangeven waar en wat zij verkopen.

## Wat Tableau Pulse anders maakt

Tableau Pulse biedt een vereenvoudigde manier om statistiekdefinities te maken. Met slechts een paar selecties kunt u een definitie maken die normaal gesproken complexe berekeningen zou vereisen om die te ontwerpen in een traditionele Tableau-visualisatie.Medewerkers van uw organisatie gebruiken die statistiekdefinitie als uitgangspunt om de statistiekdata relevant te maken voor hun behoeften. Dit doen ze door de data op te splitsen op basis van verschillende dimensies of tijdopties.Omdat inzichten over deze statistieken rechtstreeks naar volgers worden verzonden, krijgen uw collega's de data die ze nodig hebben voor hun werk.

Met Tableau Pulse kunnen gebruikers eenvoudig en zelfstandig deelnemen aan begeleide dataverkenning.Ze kunnen voorgestelde vragen stellen om te zien hoe verschillende dimensies de data beïnvloeden.Deze begeleide verkenning is een aanvulling op de meer vrije analyses die mogelijk zijn met het ontwerpen in de traditionele Tableau-visualisatie. Hiermee kunnen gebruikers die niet bekend zijn met Tableau-analyses toch inzicht krijgen in hun data.

![Vragen en antwoorden over statistiekdata](/tableau/current/nl-nl/online/nl-nl/Img/pulse_qa.png)

Houd er rekening mee dat sommige onderdelen van Tableau Pulse vergelijkbaar zijn met andere functies van Tableau, maar dat Tableau Pulse statistieken en inzichten combineert in een vereenvoudigde ervaring.Bij de lancering van Tableau Pulse in februari 2024, zijn Data opvragen en de oude Statistieken-functie van Tableau stopgezet.Net als in Data opvragen, kunt u met Tableau Pulse vragen stellen aan uw data, zodat u inzicht krijgt in het hoe en waarom van de cijfers die u ziet.Met Tableau Pulse kunt u ook statistieken maken en bijhouden, net als met de oude Statistieken-functie, maar Tableau Pulse-statistieken staan niet op zichzelf.Deze statistieken vormen de bron van inzicht in uw data.

## Databronvereisten voor statistiekdefinities

U maakt een statistiekdefinitie door verbinding te maken met een gepubliceerde databron.Zie [Uw Data instellen voor Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_data_source_requirements.htm) voor informatie over het structureren van die databron.

## De kerndefinitie configureren

Nadat u hebt gecontroleerd dat uw databron met Tableau Pulse werkt, kunt u beginnen met het maken van uw definitie.De definitie-editor is geoptimaliseerd voor grotere schermen. U kunt uw definitie daarom het beste maken op een desktop- of laptopcomputer in plaats van op een mobiel apparaat.

Om statistiekdefinities te maken, hebt u de siterol Creator, Sitebeheerder Explorer of Explorer (kan publiceren) nodig in Tableau Cloud.Als u de siterol Viewer hebt, kunt u statistieken volgen en inzichten ontdekken, maar u kunt geen statistiekdefinities maken.

1. Selecteer Nieuwe statistiekdefinitie op de startpagina van Tableau Pulse.
2. Selecteer een databron waarmee u verbinding wilt maken en selecteer vervolgens Verbinding maken.
3. Voer bij Naam een naam in die niet door andere statistiekdefinities wordt gebruikt.
    
    Deze naam wordt weergegeven in alle statistieken op basis van de definitie. Kies daarom een naam die voor anderen gemakkelijk te begrijpen is.
4. Bij Beschrijving (optioneel) kunt u korte details opgeven zodat anderen de data beter kunnen begrijpen.
    
    De beschrijving wordt op de definitiepagina weergegeven.Op de pagina Inzichtenanalyse wordt voor elke statistiek de beschrijving weergegeven wanneer gebruikers op het infopictogram klikken.
5. Voeg maximaal vijf links toe onder Links (optioneel).Deze links worden weergegeven op de pagina Inzichtenanalyse van een statistiek.De links moeten beginnen met `https://`.
6. Voeg voor Tags maximaal 10 tags toe.U kunt bestaande tags voor andere Tableau-inhoud hergebruiken of nieuwe tags maken.Deze tags worden weergegeven in de statistiekdefinitie en in alle statistieken die zijn gebaseerd op de definitie.Op de startpagina van Tableau Pulse kunnen gebruikers hun gevolgde statistieken sorteren en statistiekdefinities filteren op tag.

### De statistiekwaarde definiëren

1. Selecteer voor de Meetwaarde het veld dat u wilt volgen.
    
    U kunt een meetwaarde of een dimensie selecteren, maar dimensies moeten worden geaggregeerd tot een aantal of aantal (uniek), zodat ze resulteren in een meetwaarde die kan worden gevolgd.
2. Selecteer bij Aggregatie hoe Tableau Pulse het veld dat u volgt moet aggregeren.
    
    Zie [Een geavanceerde definitie maken](#advanced) als u een complexere aggregatie nodig hebt.
3. Selecteer bij Tijdsperiode de optie Na verloop van tijd of Laatste tijdpunt.
    
    De instelling Tijdsperiode bepaalt of de statistiekwaarde en de waarde voor de punten in een statistiekgrafiek cumulatief zijn gedurende de periode of dat het een momentopnamewaarde van de laatste datum betreft.Een statistiek met een periode van maand-tot-nu-toe en de tijdsperiode Na verloop van tijd geeft bijvoorbeeld op de 15e dag van de maand een cumulatieve waarde weer voor dag 1-15.Diezelfde statistiek met de tijdsperiode van een bepaald tijdpunt levert een waarde op die de data op de 15e vastlegt.
    
    Deze instelling heeft ook invloed op de opties die beschikbaar zijn voor de instelling Toon sparkline-waarden tot nu toe.Statistieken met de tijdsperiode van een bepaald tijdpunt hebben altijd een niet-cumulatieve grafiek.Naast het feit dat de algemene grafiek niet-cumulatief is, toont elk punt in de statistiekgrafiek voor een tijdsperiode van een bepaald tijdpunt de waarde voor de laatste datum in de periode die dat punt bestrijkt.Dus voor een grafiek waarin elk punt een week aan data vertegenwoordigt, ziet u de waarde voor de laatste datum in die week.
4. Bij Toon sparkline-waarden tot nu toe als selecteert u of u wilt dat de punten in de statistiekgrafiek worden weergegeven als een lopend totaal of als niet-cumulatieve waarden.
    
    Deze instelling is van toepassing op de sparkline, het overzichtslijndiagram en toepasselijke inzichten.Voor statistieken van het type Som is de huidige waarde die bovenaan de statistiek wordt weergegeven altijd een lopend totaal voor de periode die u volgt.
5. Voor de Definitiefilters (optioneel), selecteert u waarden om de statistiekdata te beperken.
    
    Definitiefilters hebben invloed op de data voor alle statistieken die zijn gebaseerd op de definitie en kunnen niet door de viewer worden aangepast.Velden die als definitiefilters zijn toegevoegd, wijzigen de betekenis van de definitie.Een definitiefilter kan bijvoorbeeld geretourneerde orders uitsluiten om de netto-verkopen te definiëren.Als u een veld alleen wilt gebruiken om de data te segmenteren, voegt u een aanpasbaar statistiekfilter toe, te vinden in het gedeelte Opties.Zie [Statistiekopties definiëren](#options) voor meer informatie.
6. Bij Tijddimensie selecteert u het veld om de tijdreeks te definiëren.In maart 2025 zijn de geavanceerde tijdinstellingen verplaatst naar de stap Tijd.Zie [Tijdinstellingen configureren](#time-settings) voor informatie over het configureren van deze opties.

#### Hoe fiscale kalenders werken met statistieken

Als uw tijddimensie is geconfigureerd voor het gebruik van een fiscale kalender, gebruikt Tableau Pulse die kalender.De statistieken op basis van een definitie met een fiscale kalender geven fiscale jaren en fiscale kwartalen weer in grafieken en inzichten.Wanneer u een definitie maakt, wordt de fiscale startmaand weergegeven onder het veld Tijddimensie, indien ingesteld.U kunt de fiscale kalender niet aanpassen in Tableau Pulse.Om hem te wijzigen, moet u de databron bewerken die door de definitie wordt gebruikt.Zie [Datums belastingjaar](https://help.tableau.com/current/pro/desktop/nl-nl/dates_fiscal.htm) voor meer informatie.

#### Een geavanceerde definitie maken

Als u de flexibiliteit van werken in de traditionele ontwerpomgeving voor een Tableau-visualisatie verkiest, of als u berekende velden moet maken, kunt u de editor voor geavanceerde analyse gebruiken.Het gebruik van de editor voor geavanceerde analyse is optioneel.

1. Selecteer Geavanceerde definitie maken op het definitiepaneel.
2. Voeg velden toe aan de containers meetwaarden, tijddimensie en filters.
    
    Alleen de velden, inclusief berekende velden, die u aan deze containers toevoegt, worden door de editor opgeslagen.Wijzigingen in de getalnotatie, aanpassingen in het detailniveau, of tabelberekeningen die in de geavanceerde editor worden aangebracht, worden niet overgedragen.Gebruik in plaats daarvan de definitie-instellingen om een [minimale tijdsgranulariteit](#minimum-time) in te stellen of [de getalopmaak te veranderen](#number-format).
3. Selecteer Toepassen.
    
    De velden die u in de editor hebt toegevoegd, vervangen de equivalente velden in het definitiepaneel.Om deze velden te bewerken, opent u de editor opnieuw.U kunt velden die zijn geconfigureerd in de editor voor geavanceerde analyse niet in het definitiepaneel bewerken.

### Statistiekopties definiëren

1. Voeg bij Aanpasbare statistiekfilters minimaal één optie toe.
    
    Deze filteropties worden weergegeven bij statistieken en stellen gebruikers in staat de data aan te passen aan hun behoeften.Als u filters toepast, worden er aanvullende statistieken aangemaakt op basis van een definitie.De eerste 20 velden die u toevoegt als aanpasbare statistiekfilters bepalen ook de dimensies die worden gebruikt om inzicht te krijgen in de data.Als u meer dan 20 velden toevoegt, worden deze opties nog steeds als filters weergegeven, maar ze worden niet gebruikt om inzichten te genereren, en zijn ook niet beschikbaar als uitsplitsingsopties.
2. Bij Nummeropmaak kunt u aangepaste eenheden opgeven voor de waarde, of kunt u instellen dat de waarde wordt weergegeven als valuta of als percentage.
3. Selecteer voor Decimalen het gewenste aantal decimalen voor statistiekwaarden.Tableau Pulse bepaalt standaard automatisch het aantal decimalen dat wordt weergegeven.Naarmate de getallen hoger worden, toont Tableau Pulse minder decimalen.

## Tijdinstellingen configureren

De tijdinstellingen zijn optioneel. Hiermee kunt u de tijdreeksen en vergelijkingen voor statistieken aanpassen aan uw data.

### Een datumafwijking instellen

Bij een datumafwijking wordt het eindpunt in de tijdreeks van een statistiek niet op de huidige dag ingesteld, maar op een dag in het verleden.Een afwijking is handig als de data in de databron van de statistiek met een vertraging worden vernieuwd.Anders geeft een statistiek een null-waarde weer als er geen data zijn voor het laatste punt in de tijdreeks.

Er zijn twee soorten afwijkingen: vaste en dynamische.Bij een vaste afwijking verschuift het einde van de tijdreeks met een bepaald aantal dagen.Een statistiek met een vaste afwijking van 2 dagen toont de periode '2 dagen geleden' in plaats van 'Vandaag'.

Bij een dynamische datumafwijking wordt automatisch de meest recente datum met data weergegeven in plaats van 'Vandaag'.Als de databron dus enkele dagen niet wordt bijgewerkt, wordt de afwijking vergroot zodat alsnog de meest recente datum met data wordt weergeven.

1. Selecteer Vast of Dynamisch voor de datumafwijking.
2. Bij een vaste afwijking voert u het aantal dagen in waarmee de tijdreeks moet worden verschoven.

#### Berekende velden schrijven die werken met dynamische datumafwijkingen

Als de meetwaarde voor een statistiekdefinitie een berekening gebruikt om meerdere velden te aggregeren, zal elk van die velden met een null-waarde voor een datum ertoe leiden dat de aggregatiewaarde voor die datum null is.Met een dynamische datumafwijking worden datums met een null-waarde overgeslagen om de meest recente datum met data te vinden.

Om er zeker van te zijn dat Tableau Pulse geen datums overslaat die wel data bevatten, gebruikt u een IF-instructie in de berekening om alle datums te identificeren die ten minste één veld hebben dat niet de null-waarde heeft. Pas vervolgens de ZN-functie (zero if null, oftewel '0 indien null') toe.De functie ZN transformeert de null-waarden naar nullen, zodat ze kunnen worden samengevoegd met de andere velden die wel data bevatten. De dynamische datumafwijking identificeert vervolgens die datum als een datum met data.Zie [Getalfuncties (ZN)](https://help.tableau.com/current/pro/desktop/nl-nl/functions_functions_number.htm#zn) en [Logische functies (IF)](https://help.tableau.com/current/pro/desktop/nl-nl/functions_functions_logical.htm#if) voor meer informatie over deze functies.

### De minimale granulariteit instellen

Met deze instelling bepaalt u welke tijdopties beschikbaar zijn wanneer gebruikers statistieken filteren.Op die manier kunnen gebruikers geen opties selecteren die geen data bevatten.

1. Als kleinere eenheden zoals dag of week niet zinvol zijn op basis van uw data, kunt u een grotere granulariteit selecteren voor de Minimale tijdsgranulariteit.

### De vergelijking aanpassen

1. Selecteer bij Tijdvergelijking > Primair de optie Vorige periode om te vergelijken met de vorige dag, week of maand of het vorige kwartaal of jaar. Of selecteer Vorig jaar om te vergelijken met dezelfde periode een jaar geleden.De primaire tijdvergelijking wordt weergegeven in samenvattingen en inzichten en op de overzichtskaart van de statistiek.
2. Selecteer Geen bij Tijdvergelijking > Secundair als u niet wilt dat de statistieken een secundaire vergelijking weergeven.De secundaire vergelijking wordt in aanvulling op de primaire vergelijking weergegeven op de pagina voor inzichtenanalyse van een statistiek.

#### Een aangepaste dagelijkse vergelijking instellen

Met een aangepaste dagelijkse vergelijking kunt u de standaardvergelijking overschrijven voor statistieken met het tijdsbereik 'Vandaag' of 'Gisteren'.Voor een aangepaste vergelijking zijn twee velden in uw databron nodig: de aangepaste dagelijkse vergelijking en de referentiedatum.De referentiedatum bepaalt welke datums een aangepaste vergelijking weergeven en de aangepaste dagelijkse vergelijking levert de alternatieve datums.De velden voor de referentiedatum en de aangepaste dagelijkse vergelijking moeten in dezelfde tabel in de databron staan.

Gebruik deze instelling om gebeurtenissen te vergelijken die niet elk jaar op een vaste datum vallen.U kunt bijvoorbeeld de Black Friday van dit jaar vergelijken met de Black Friday van een jaar geleden.Zonder aangepaste vergelijking laat een statistiek met data voor 28 november 2025 een vergelijking zien met 28 november 2024 (een vergelijking met het voorgaande jaar).Met een aangepaste vergelijking kunt u een dagelijkse vergelijking van 29 november 2024 opgeven voor de referentiedatum 28 november 2025.Op die manier vergelijkt Tableau Pulse verkoopdata voor dezelfde gebeurtenis.

1. Selecteer een datumveld voor Aangepaste dagelijkse vergelijking.Dit veld bevat de alternatieve datums voor de dagelijkse vergelijking.
2. Selecteer een datumveld voor Referentiedatum.Met dit veld bepaalt u welke datums een aangepaste vergelijking weergeven.U kunt de tijdsdimensie uit de kerndefinitie hergebruiken, zolang deze tot dezelfde datatabel behoort als de aangepaste dagelijkse vergelijking.

### Een aangepaste kalender instellen

De kalender moet zijn gedefinieerd in uw databron en alle kalendervelden moeten in dezelfde tabel staan.Zie [Databronvereisten voor statistiekdefinities](#ds-requirement-calendar) voor meer informatie.

1. Selecteer Kalender instellen onder Kalender.
2. Selecteer de velden in uw databron die de aangepaste kalender definiëren.

- Dag van het jaar (datatype: getal)
- Week van het jaar (datatype: getal)
- Maand van het jaar (datatype: getal)
- Naam van de maand (datatype: tekenreeks)
- Kwartaal (datatype: getal)
- Jaar (datatype: getal)
- Referentiedatum (datatype: datum)

4. Selecteer Toepassen.

## Doelen en drempelwaarden voor databronnen configureren

Het configureren van een doel of drempelwaarde voor een databron is optioneel.Zie [Databronvereisten voor statistiekdefinities](#ds-requirement-goals) voor informatie over het structureren van doelen en drempelwaarden voor databronnen.

Een doel of drempelwaarde voor databronnen gebruikt een veld uit uw databron om dynamische doel- of drempelwaarden voor statistieken weer te geven.Bij doelen toont Tableau Pulse de vorderingen van een statistiek richting de doelwaarde.Als het inzicht voor het tempo richting doel is ingeschakeld, ziet u ook of de statistiek naar verwachting aan het eind van de periode het doel zal bereiken.Bij drempelwaarden toont Tableau Pulse hoe ver de statistiek boven of onder de drempelwaarde ligt.

Doelen of drempelwaarden voor databronnen worden in alle statistieken weergegeven op basis van een definitie.Het doel of de drempelwaarde wordt gefilterd door de filters die worden toegepast op een statistiek als er data bestaan voor dat granulariteitsniveau.Als er geen data bestaan voor specifieke waarden of dimensies, geeft Tableau Pulse het doel of de drempelwaarde weer voor een hoger detailniveau waarvoor wel data bestaan.Het doel of de drempelwaarde op dat hogere niveau is mogelijk niet relevant voor de gefilterde statistiek, dus zorg ervoor dat uw databron data met de juiste granulariteit bevat.

1. Selecteer in de stap Doel en drempelwaarde het Type.U kunt een doel of een drempelwaarde configureren, maar niet beide.
2. Selecteer bij Meetwaarde het veld in uw databron dat u wilt gebruiken voor het doel of de drempelwaarde.
3. Doelen en drempelwaarden voor databronnen nemen de definitiefilters van de kerndefinitie over, tenzij deze filters zijn ingesteld in de geavanceerde editor.Als de definitiefilters niet zijn overgenomen, voegt u de relevante filters toe.
4. Selecteer bij Aggregatie hoe de data worden geaggregeerd voor tijdsperioden die groter zijn dan de doelgranulariteit.
5. Bij Tijddimensie selecteert u het veld dat u wilt gebruiken voor de tijdreeks.
6. Bij Minimale granulariteit selecteert u het detailniveau dat door elke rij van de meetwaarde wordt weergegeven.Statistieken met tijdsbereiken die kleiner zijn dan deze granulariteit, geven geen doel- of drempelwaarde weer.
7. Als u een drempelwaarde instelt, moet u voor de optie Ongunstig bereik aangeven wat ongunstig is: een te hoge waarde, of juist een te lage drempelwaarde.Het ongunstige bereik wordt rood gearceerd op het statistische diagram.Wanneer de totale statistiekwaarde dit bereik overschrijdt, ontvangen volgers een melding.Zie [Tableau Pulse-meldingen ontvangen](https://help.tableau.com/current/online/nl-nl/pulse_alerts.htm) voor meer informatie.
8. Als u het label voor het doel of de drempelwaarde wilt wijzigen, voert u een naam in bij Aangepast doellabel.Dit aangepaste label wordt weergegeven op de voortgangsindicator van het doel, op de grafiek en bij de inzichten.

### Geavanceerde doelen en drempelwaarden

Als u een doel of drempelwaarde voor een databron wilt configureren dat/die berekende velden gebruikt, maakt u een geavanceerd doel of geavanceerde drempelwaarde.Met de editor voor geavanceerde analyse kunt u de vertrouwde Tableau-ontwerpomgeving voor visualisaties gebruiken om berekeningen te maken die uw doel of drempelwaarde definiëren.

Met de geavanceerde editor kunt u berekeningen schrijven met behulp van velden uit uw databron, of u kunt berekeningen schrijven die statische numerieke waarden voor doelen of drempelwaarden definiëren.Deze statische waarden worden op basis van de definitie in alle statistieken weergegeven.Als u statische waarden definieert, kunt u logische functies gebruiken om te definiëren hoe de waarden overeenkomen met verschillende voorwaarden.Gebruik bijvoorbeeld IF-instructies om de doelen of drempelwaarden te definiëren die voor specifieke filterwaarden worden weergegeven.Zie [Logische functies](https://help.tableau.com/current/pro/desktop/nl-nl/functions_functions_logical.htm) voor meer informatie over het schrijven van logische berekeningen.

### Handmatige overschrijving van doelen en drempelwaarden

Een handmatig doel of handmatige drempelwaarde is een enkel getal dat door iedereen met de desbetreffende machtiging kan worden ingesteld voor een individuele statistiek.Als iemand een handmatig doel of een handmatige drempelwaarde voor een statistiek instelt, overschrijft de desbetreffende waarde elk doel of elke drempelwaarde voor de databron.Als de handmatige overschrijving wordt verwijderd, wordt het doel of de drempelwaarde voor de databron weer weergegeven.Zie [Handmatig doelen en drempels instellen met Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_goals.htm) voor meer informatie over handmatige doelen en drempelwaarden.

## Inzichten configureren

Op het tabblad Inzichten zijn de velden onder Inzichtdimensies dezelfde velden als die u hebt toegevoegd als aanpasbare statistiekfilters.Tableau Pulse gebruikt deze dimensies bij het monitoren van uw data om relevante inzichten te verkrijgen, zoals u kunt zien in het inzichtenvoorbeeld.

### Dimensielinks toevoegen

Op statistiekpagina's wordt voor elke inzichtdimensie een uitsplitsingsdiagram weergegeven.De dimensielinks die u toevoegt, worden zowel in dit uitsplitsingsdiagram als in de staafdiagrammen voor statistiekinzichten weergegeven.Gebruikers kunnen dimensielinks verkennen door op de staven in het diagram te klikken.

1. Selecteer onder Dimensielinks de optie Link toevoegen.
2. Selecteer bij Dimensie de dimensie waaraan u de link wilt toevoegen.U kunt alleen dimensies selecteren die u als aanpasbare statistiekfilters hebt toegevoegd onder de stap Kerndefinitie.Dit komt doordat de aanpasbare statistiekfilters de inzichtdimensies voor statistieken bepalen.
3. Voer bij Tekst het label in dat voor deze link op het diagram verschijnt.Deze tekst is hetzelfde voor alle dimensieleden, dus kies een label dat voor elk lid zinvol is.
4. Voer bij Link een URL in die begint met `https://`.U kunt maximaal drie dimensies als variabelen in deze URL invoegen om de link dynamisch te maken.
5. Selecteer Toepassen om de link toe te voegen.U kunt maximaal 20 dimensielinks toevoegen.

### Het sentiment instellen

1. Bij Waarde stijgt selecteert u of de verandering neutraal, gunstig of ongunstig is.Deze optie bepaalt de kleur voor de wijzigingswaarde: blauw voor neutraal, groen voor gunstig en rood voor ongunstig.Het heeft ook invloed op de taal die wordt gebruikt in inzichten die naar de verandering verwijzen.

### Inzichttypen in- of uitschakelen

U kunt selecteren welke statistiekinzichten worden weergegeven door deze in of uit te schakelen.Zie [Het inzichtenplatform en inzichttypen in Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_insights_platform_insight_types.htm) voor een overzicht van de soorten inzichten en het inzichtenplatform.

1. Ga naar Inzichttypen en selecteer Inschakelen, of selecteer het menu … en vervolgens Uitschakelen om de getoonde inzichten aan te passen.Beweeg de muis over het infopictogram voor een beschrijving van elk type.

#### Gecorreleerde statistieken

Wanneer dit inzicht is ingeschakeld, moet u maximaal vijf statistiekdefinities selecteren die in aanmerking komen voor correlatie met de statistiek die u definieert.Het inzicht in gecorreleerde statistieken verschijnt alleen voor een statistiek die als correlatiekandidaat is aangewezen indien de correlatiecoëfficiënt tussen twee statistieken 0,7 of hoger is.In het geval van Tableau Agent in Pulse moet de correlatie bovendien worden gevonden in de periode die de statistiek bestrijkt of waarover u vragen stelt.

1. Selecteer Kandidaten toevoegen.
2. Selecteer in het dialoogvenster Correlatiekandidaten beheren de statistiekdefinities die Tableau Pulse moet monitoren voor correlaties.Probeer statistiekdefinities te selecteren die van belang zijn en die nog geen duidelijk causaal verband hebben.
3. Selecteer Toepassen wanneer u klaar bent.

#### Uitschieter op recordniveau

Wanneer dit inzicht is ingeschakeld, is aanvullende configuratie vereist.

1. Voor de Record-ID selecteert u een veld in uw data dat voor elke record een unieke waarde heeft, bijvoorbeeld Bestellings-ID.
2. Voor de Naam van record-ID (optioneel) selecteert u een veld in uw data met een naam die overeenkomt met de record-ID, bijvoorbeeld Naam van bestelling.
3. Voor Enkelvoud en Meervoud (optioneel) voegt u namen toe voor de records zoals ze in de inzichtentekst moeten verschijnen, bijvoorbeeld Bestelling en Bestellingen.

## Governance configureren

De governance-instellingen voor een statistiekdefinitie zijn optioneel.

### De definitie certificeren

Statistieken die zijn gebaseerd op gecertificeerde definities worden voorzien van een badge die de vertrouwde en aanbevolen status aangeeft.Certificeer een statistiek zodat anderen weten dat ze op die data kunnen vertrouwen bij het nemen van zakelijke beslissingen.

1. Schakel onder Goedkeuring de schakeloptie Gecertificeerde definitie in.

Als u een statistiekdefinitie wilt certificeren, moet u over de machtiging Statistiekdefinities maken beschikken voor de databron waaraan de definitie is gekoppeld.U dient een statistiekdefinitie afzonderlijk van een databron te certificeren. Bovendien wordt de certificering van een databron niet weergegeven in de statistieken.Zie [Certificering gebruiken om gebruikers te helpen vertrouwde data te vinden](https://help.tableau.com/current/online/nl-nl/datasource_certified.htm) voor meer informatie over gecertificeerde databronnen.

### Het bewerken van definities en handmatige doelen en drempelwaarden beperken

Standaard kan iedere gebruiker met de juiste siterol een statistiekdefinitie bewerken of verwijderen.Alle gebruikers kunnen handmatige doelen of drempelwaarden voor de statistieken instellen, bewerken of verwijderen op basis van die definitie.U kunt deze acties beperken tot specifieke gebruikers en groepen.Tableau-beheerders hebben altijd bewerkingsmachtigingen omdat ze op basis van hun siterol toegang hebben.

Gebruikers met de siterol Creator, Sitebeheerder Explorer of Explorer (kan publiceren) kunnen statistiekdefinities bewerken.Als u iemand met de rol Viewer toegang geeft om een definitie te bewerken, kan die gebruiker de definitie niet bewerken, omdat de siterol dit niet toestaat.De mogelijkheid om handmatige doelen en drempelwaarden te bewerken wordt niet beperkt door de siterol.

1. Selecteer onder Definitie bewerken of Handmatige doelen en drempelwaarden bewerken de optie Iedereen kan bewerken.
2. Selecteer de schakeloptie Bewerkingen beperken.
3. Voer de gebruikers en groepen in die u als editors wilt toevoegen.
4. Selecteer Toevoegen.
5. Sluit het dialoogvenster Editors beheren.

### De statistiekdefinitie opslaan

1. Controleer of de voorbeelden van de statistiek en inzichten eruit zien zoals verwacht en selecteer vervolgens Definitie opslaan.

Tableau Pulse maakt de definitie samen met de initiële statistiek op basis van die definitie, waarop geen aanpasbare statistiekfilters zijn toegepast.U kunt uw definitie vinden onder het tabblad Door statistieken bladeren op de startpagina van Tableau Pulse.

## Statistiek maken

Nadat u uw definitie hebt gemaakt, wordt u naar de initiële statistiek voor die definitie geleid.Deze pagina is de pagina voor inzichtenanalyse voor die statistiek.U krijgt inzicht in de dimensies die u selecteert en u kunt meer statistieken maken door filters aan te passen.

1. Selecteer Filter voor een statistiek voor uw definitie.De filterlabels worden interactief.
2. Selecteer de knoppen om de tijd- en filteropties te wijzigen.
3. Vink het vinkje aan.Als er nog geen statistiek met die combinatie van filters bestaat, maakt Tableau Pulse er een.

Zie [Statistieken verkennen met Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_explore_metrics.htm) voor meer informatie over hoe viewers met deze statistieken kunnen werken.

### Waarom is het diagram voor een statistiek onvolledig?

Wanneer u statistieken maakt met verschillende tijdsperioden, kan dat problemen met uw data aan het licht brengen.Als er data ontbreken voor de periode die de grafiek bestrijkt, wordt de statistiek of het verwachte bereik mogelijk onvolledig weergegeven.

#### De statistiekwaarde is onvolledig of ontbreekt

Als de statistiekwaarde onvolledig is, kan dit duiden op een probleem met de data, of is dit mogelijk een normaal gevolg van de tijdsperiode die het diagram bestrijkt.Aan het begin van de periode voor een statistiek met een tijdsbereik tot het heden, toont de grafiek slechts één datapunt.Als u in plaats daarvan de meest recente 7, 30 of 90 dagen aan data wilt weergeven, filter dan op een doorlopend tijdsvenster.Als er geen data beschikbaar zijn voor de huidige periode, maar wel voor voorgaande perioden, dan wordt de databron waaraan de meetwaarde is gekoppeld mogelijk met vertraging vernieuwd.U kunt een datumafwijking instellen om rekening te houden met deze vertraging.

#### Het verwachte bereik is onvolledig

Het verwachte bereik wordt weergegeven voor punten in het diagram waarvoor data beschikbaar zijn.In diagrammen met niet-cumulatieve waarden ontbreken zowel de statistiekwaarde als het verwachte bereik voor punten zonder data.Voor statistieken die een lopend totaal weergeven, toont het diagram een cumulatieve lijn voor de statistiekwaarde als er data zijn voor ten minste twee punten in de periode. De punten zonder data hebben echter geen verwacht bereik.

Bij statistieken met een 'kwartaal tot nu toe'-tijdsbereik kan het kwartaal midden in de week beginnen.Als de eerste week van het kwartaal een gedeeltelijke week is, wordt er voor die week geen verwacht bereik weergegeven.

## Volgers beheren

Zie [Statistieken volgen en volgers beheren in Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_manage_followers.htm) voor informatie over het toevoegen en verwijderen van volgers aan statistieken.

## Een statistiekdefinitie bewerken

Als uw databron verandert en de daarop gebaseerde statistieken niet meer kloppen, bewerkt u de statistiekdefinitie in overeenstemming met deze wijzigingen.Wijzigingen die u in de definitie aanbrengt, hebben invloed op alle statistieken die daarop zijn gebaseerd.

1. Open een statistiek voor de definitie die u wilt bewerken.
2. Selecteer het menu Acties en vervolgens Definitie bewerken.
    
    ![Knop Definitie bewerken](/tableau/current/nl-nl/online/nl-nl/Img/pulse_edit_definition.png)

### Hoe het bewerken van een definitie de statistieken en doelen beïnvloedt

Wanneer u een definitie bewerkt, kunnen uw wijzigingen van invloed zijn op de statistieken en doelen die bij de definitie horen.

<table class="table--plain"><tbody><tr><th>Gewijzigd veld</th><th>Betrokken functie</th><th>Invloed</th></tr><tr><td>Definitiefilters, aanpasbare statistiekfilters</td><td>Statistieken</td><td>Wanneer u een aanpasbaar statistiekfilter verwijdert of een definitiefilter toevoegt dat de waarde uitsluit die in een statistiekfilter wordt gebruikt, worden de statistieken die dat filter gebruiken, niet verwijderd.Bestaande volgers van een betroffen statistiek kunnen het filter aanpassen en andere volgers toevoegen.Gebruikers die nog geen volgers zijn, kunnen deze statistiek echter niet zelf volgen.<p>Om ervoor te zorgen dat gebruikers geen statistieken meer zien die gebaseerd zijn op verwijderde filters, verwijdert u de volgers uit die statistieken.U kunt ook de definitie verwijderen, als u alle statistieken voor een definitie wilt verwijderen.</p></td></tr></tbody></table>

## Een statistiekdefinitie klonen

Als u meerdere vergelijkbare statistiekdefinities moet maken, kloont u een bestaande definitie.Wanneer u een statistiekdefinitie kloont, wordt de gehele configuratie van de oorspronkelijke definitie gekopieerd, behalve de governance-stap.Omdat u in Tableau Pulse niet twee identieke statistiekdefinities kunt hebben, moet u de gekloonde definitie aanpassen voordat u deze opslaat.

1. Selecteer Definitie klonen op een pagina met een statistiekdefinitie.U kunt deze optie ook selecteren in het menu Acties (⋯) op de verkenningspagina voor statistiekinzichten.
2. Wijzig in de stap Kerndefinitie voor de gekloonde definitie ten minste één van de filters voor meetwaarde, aggregatie, tijdsdimensie of aanpasbare statistieken.
3. Bekijk de overige stappen en pas ze indien nodig aan.
4. Selecteer Opslaan.Een gekloonde definitie blijft pas bewaard wanneer u deze opslaat.

## Een statistiekdefinitie verwijderen

Wanneer u een statistiekdefinitie verwijdert, worden ook alle bijbehorende statistiekdata verwijderd.

1. Selecteer op de startpagina van Tableau Pulse het tabblad Door statistieken bladeren.
2. Selecteer voor de statistiekdefinitie die u wilt verwijderen het menu Acties (...) en selecteer vervolgens Verwijderen.

## Statistieken toevoegen aan dashboards en statistieken maken van dashboards

Zie [Werken met Tableau Pulse-statistieken en -dashboards](https://help.tableau.com/current/online/nl-nl/pulse_dashboard.htm) voor informatie over het Pulse-statistiekdashboardobject en aanbevelingen voor dashboarddata.

## Statistieken insluiten

U kunt de Embedding API gebruiken om Tableau Pulse-statistieken in webpagina's in te sluiten.Zie [Tableau Pulse insluiten](https://help.tableau.com/current/api/embedding_api/nl-nl/docs/embedding_api_pulse.html) voor meer informatie.
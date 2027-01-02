---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1d4cc844adba98bad3aae7baab569d0664065b676941f0109120ee36f189016d
title: Databronnen samenstellen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/datasource_extend_compose.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/datasource_extend_compose.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 325aa4181779d5f5f5f05964131fbd36bc1fffc2f8c371088c87b7c4484222af
description: Compose and extend published data sources to combine and republish them without altering originals.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Databronnen samenstellen

Vanaf Tableau 2026.2 kunt u gepubliceerde databronnen (PDS) samenstellen en een gepubliceerde databron uitbreiden en publiceren.

- **Gepubliceerde databronnen samenstellen**: stel meerdere gepubliceerde databronnen in uw datamodel samen en gebruik het gecombineerde resultaat als een nieuwe, publiceerbare databron, waarbij de oorspronkelijke databronnen intact blijven.
- **Een uitgebreide gepubliceerde databron publiceren**: maak verbinding met een gepubliceerde databron, negeer semantische definities (zoals velden hernoemen of nieuwe berekeningen maken) en publiceer vervolgens de gewijzigde versie als een nieuwe databron.

## Voorbeeld van een boekwinkel

Beschouw twee bestaande gepubliceerde databronnen: (1) _Bookshop Sales_ en (2) _Book, Edition, and Publisher_ (hierna respectievelijk 'Boekwinkelverkoop' en 'Boek, editie en uitgever' genoemd)Stel u voor dat elke boekhandelaar een eigen databron voor verkoop heeft: _Boekwinkelverkoop_ en dat de databron _Boek, editie en uitgever_ wordt centraal beheerd door het magazijn.

Als u een lokale boekhandelaar bent, kunt u verbinding maken met zowel _Boekwinkelverkoop_ van uw winkel als met _Boek, editie en uitgever_ van het magazijn.Op het tabblad Databron in de gebruikersinterface zijn voor de duidelijkheid containers geplaatst rond elke afzonderlijke databron.U kunt een relatie opbouwen tussen de databronnen om de nieuwe, samengestelde databron _Gedetailleerde verkoop_ te maken.

![Een datamodel met de naam Gedetailleerde verkoop met twee gepubliceerde databronnen die met elkaar zijn verbonden door een relatielijn](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/pds_detailedsales.png)

Door een werkblad te openen en de semantiek in het deelvenster Data te wijzigen kunt u de databron _Gedetailleerde verkoop_**uitbreiden**.U kunt bijvoorbeeld een berekend veld voor **Verkoopprijs** maken met de formule `[Price]*(1-[Discount])`.**De prijs** staat in de tabel Editie van _Boek, editie en uitgever,_ en **Korting** staat in de verenigde Verkoop van _Boekwinkelverkoop_.

Om uw nieuwe databron met anderen via uw winkel te delen, kunt u uw werk publiceren als een uitgebreide, samengestelde eigen databron.

## Een uitgebreide gepubliceerde databron publiceren

In Tableau 2026.2 en hoger kunt u uw semantische overschrijvingen publiceren in een gepubliceerde databron (PDS) in plaats van deze wijzigingen te bewaren als lokale databron in een werkmap.

1. Maak verbinding met een gepubliceerde databron.
2. Breng uw wijzigingen aan, zoals berekeningen toevoegen, sets maken of veldnamen en eigenschappen wijzigen.In de context van databronuitbreidingen worden dit **overschrijvingen**genoemd.
3. Publiceer uw versie van de databron onder een unieke en beschrijvende naam.

## Gepubliceerde databronnen samenstellen

In Tableau 2026.2 en later kunnen meerdere gepubliceerde databronnen aan elkaar worden gerelateerd in een werkmap of op het kladblok van een nieuwe gepubliceerde databron.Sterker nog, het datamodel dat meerdere gepubliceerde databronnen bevat, kan worden gepubliceerd als een nieuwe gepubliceerde databron.

1. Maak verbinding met een gepubliceerde databron.
2. Ga naar het canvas op het tabblad Databron en gebruik de knop **Gepubliceerde databron toevoegen** om verbinding te maken met extra gepubliceerde databronnen.
    
    **Opmerking**: samenstellen wordt alleen ondersteund tussen gepubliceerde databronnen.U kunt een lokaal plat bestand niet rechtstreeks samenstellen naar een gepubliceerde databron.Publiceer het platte bestand eerst en gebruik het vervolgens als gepubliceerde databron.
3. Stel een relatie in tussen tabellen in de verschillende databronnen.
4. (Optioneel) Breid de databronnen naar wens uit, bijvoorbeeld door veldnamen te wijzigen of berekeningen te maken.
5. (Optioneel) Publiceer de databron met een unieke en beschrijvende naam.

## Overname en nieuwheid van data

**Verbindingstype**

Wanneer u een gepubliceerde databron gebruikt in een uitgebreide of samengestelde databron, denk er dan goed over na of u live verbinding wilt maken of een extract wilt maken.

Als het magazijn in het vorige voorbeeld nieuwe titels heeft toegevoegd aan de databron _Boek, editie en uitgever_, is het tijdstip waarop deze titels worden weergegeven in uw databron _Gedetailleerde verkoop_, afhankelijk van het verbindingstype.

- Als u live verbinding had toen het magazijn de databron bijwerkte, dan gaf _Gedetailleerde verkoop_ de nieuwe data telkens weer wanneer deze opnieuw werden geladen of vernieuwd.
- Als u een extract had gemaakt, dan bevat _Gedetailleerde verkoop_ een extract van _Boek, editie en uitgever,_ en dus geen nieuw extract van de onderliggende databron.Wanneer u in _Gedetailleerde verkoop_ zoekt naar de nieuwe titels, bedenk dan wanneer _Boek, editie en uitgever_ worden vernieuwd.

**Overschrijvingen**

Wanneer u een databron uitbreidt, voegt u wijzigingslagen toe aan de onderliggende gepubliceerde databron, zonder dat u de bron rechtstreeks wijzigt.Als u kenmerken van de onderliggende databron overschrijft, zoals het wijzigen van de naam van een veld, is een update van de onderliggende databron niet van invloed op uw wijzigingen.

U kunt op elk gewenst moment het menu voor uw lokale databron openen en de door u gemaakte overschrijvingen bekijken.

![Het vervolgkeuzemenu Databron met de optie Overschrijvingen controleren](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/pds_reviewoverridesmenu.png)

Het dialoogvenster **Overschrijvingen controleren** geeft een samenvatting van wat er is toegevoegd, gewijzigd of anderszins gewijzigd.U kunt meerdere overschrijvingen selecteren om ze met één klik opnieuw in te stellen.

![Een voorbeeld van het dialoogvenster Overschrijvingen controleren met toegevoegde, gewijzigde en verborgen overschrijvingen](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/pds_reviewoverridesdialog.png)

In Tableau 2026.2 wordt het volgende bijgehouden in het dialoogvenster Overschrijvingen controleren:

- Veldnamen wijzigen
- Berekeningen maken
- Groepen maken
- Bins maken
- Velden combineren
- Velden verbergen

**Opmerking**: de roadmap bevat plannen voor aanvullende overschrijvingen, zoals het wijzigen van veldbeschrijvingen, veranderingen tussen discreet/continu en meetwaarde/dimensie, datatype, start van het boekjaar, en standaardwaarden voor sorteren, kleur en vorm.Deze worden echter nog niet bijgehouden in de overschrijvingen van Tableau 2026.2 of hoger.

## Terminologiedetails

**Een gepubliceerde databron (PDS)** is een zelfstandig asset in Tableau Cloud of Tableau Server.Een PDS kan worden samengesteld op het web of worden gepubliceerd via Tableau Desktop.Gepubliceerde databronnen kunnen zowel uitgebreid als samengesteld worden.Uitbreiden verwijst naar het overschrijven (dat wil zeggen, toevoegen of wijzigen) van semantische definities.Bij samenstellen worden meerdere gepubliceerde databronnen gecombineerd.

Een lokale databron is de databron zoals die in een werkmap voorkomt.Een lokale databron kan een plat bestand zijn, een directe of virtuele verbinding met een database of een verbinding met een gepubliceerde databron.**Uitbreiden** gebeurt binnen de lokale databron.Het nieuwe gedrag in Tableau 2026.2 biedt de mogelijkheid om de uitgebreide databron te publiceren in plaats van de uitbreidingen lokaal in de werkmap te bewaren als een lokale databron.

Een **samengestelde databron** is een databron waarvan het datamodel twee of meer gepubliceerde databronnen bevat.In eerdere versies dan Tableau 2026.2 konden gepubliceerde databronnen alleen per individueel blad worden gecombineerd door data te combineren. Het resultaat kon alleen als werkmap worden gepubliceerd en niet als een gepubliceerde databron.In Tableau 2026.2 en later kunt u gepubliceerde databronnen aan elkaar relateren en het resultaat publiceren als een nieuwe databron.

## Toegang tot databronnen

Wanneer u met uitgebreide of samengestelde databronnen werkt, moet u toegang hebben tot alle betrokken databronnen.Er is geen gedeeltelijke toegang mogelijk bij een samengestelde databron.Dat wil zeggen, als een gebruiker geen machtiging heeft om verbinding te maken met de databron _Boekwinkelverkopen_ uit het voorgaande voorbeeld, heeft die gebruiker ook geen enkele toegang tot de samengestelde databron _Gedetailleerde verkoop_.

## Afhankelijkheidslimieten

Samengestelde of uitgebreide databronnen bouwen voort op andere gepubliceerde databronnen en vormen een keten van afhankelijkheden.Om de prestaties en betrouwbaarheid te beschermen, beperkt Tableau het aantal gepubliceerde databronnen waarvan een samengestelde of uitgebreide databron afhankelijk kan zijn en hoe diep ze kunnen worden genest.

- **Totaal aantal afhankelijkheden**: het aantal gepubliceerde databronnen in de upstream herkomst van een databron (deze zelf plus elke PDS waarop deze is gebaseerd).
    
    - Als dezelfde gepubliceerde databron meerdere keren voorkomt in de afhankelijkheidsketen van PDS'en, telt Tableau deze voor elk gebruik één keer.Een databron die dezelfde upstream PDS op verschillende plaatsen opnieuw gebruikt, kan de limiet voor het totale aantal afhankelijkheden bereiken, zelfs als het aantal afzonderlijke PDS'en kleiner is.
- **Genest niveau**: de lengte van de langste keten van geneste bronnen.Een databron die rechtstreeks voortbouwt op één gepubliceerde databron heeft een diepte van 1.

<table style="width: 100%;"><colgroup><col><col><col><col></colgroup><tbody><tr><td>Limiet</td><td>Standaard</td><td>Foutbericht</td><td>Gecontroleerd in de volgende gevallen</td></tr><tr><td>Databronnen per samengestelde databron</td><td>500</td><td>Te veel databronnen in deze samengestelde databron.</td><td>U opent of gebruikt een samengestelde databron, inclusief het laden van een werkmap met behulp van de databron.</td></tr><tr><td>Totaal aantal afhankelijkheden</td><td>100</td><td>Het publiceren van een databron met meer dan 100 PDS-afhankelijkheden wordt niet ondersteund.</td><td>U publiceert een samengestelde databron.</td></tr><tr><td>Geneste niveau</td><td>20</td><td>Het publiceren van een databron met meer dan 20 geneste lagen wordt niet ondersteund.</td><td>U publiceert een samengestelde databron.</td></tr></tbody></table>

Houd er rekening mee dat deze afhankelijkheidslimieten technische veiligheidsvoorzieningen zijn en dat de meeste databronnen de limieten nooit zullen bereiken.

### Waarom publicatielimieten lager zijn dan algemene limieten

Door publicatielimieten (100/20) lager te houden dan de algemene limiet (500) voorkomt u fouten als een upstream-bron later zijn eigen afhankelijkheden toevoegt.Deze buffer zorgt ervoor dat uw downstreambronnen blijven werken, zelfs als er upstream complicaties optreden.

### Beperkingen voor samengestelde gepubliceerde databronnen

**Extracten**

In Tableau 2026.2 kunnen alleen live samengestelde databronnen worden gepubliceerd als een zelfstandige databronasset.U kunt echter wel een werkmap publiceren met een geëxtraheerde, samengestelde databron.Het extract moet worden opgenomen in Tableau Desktop omdat het extraheren van samengestelde databronnen op internet niet beschikbaar is in deze release.Deze extractbeperkingen staan op de roadmap die in toekomstige releases zullen worden opgeheven.

**Dataverbindingen**

Niet alle dataconnectors bieden ondersteuning voor samengestelde databronnen.Samengestelde databronnen zijn niet beschikbaar in kubussen of verbindingen die gebruik maken van opgeslagen procedures.Bovendien zijn samengestelde databronnen alleen mogelijk als de connector ondersteuning biedt voor joins op basis van meerdere databases, joins links en LOD-expressies.

Specifieke incompatibele dataconnectors zijn onder meer:

- Firebird 3
- Google Analytics
- JSON (omdat JSON slechts als één tabel wordt ondersteund)
- Microsoft SQL Server Analysis Services
- Odata
- Oracle Essbase
- Salesforce
- SAP NetWeaver Business Warehouse (BW)
- Splunk
- Teradata OLAP-connector

**Joins op basis van meerdere databases in samengestelde databronnen**

In Tableau 2026.2 worden altijd joins op basis van meerdere databases gebruikt in samengestelde databronnen, zelfs als de gepubliceerde databronnen dezelfde verbindingen en databasereferenties gebruiken.De optimalisering van prestaties om dit gedrag bij identieke verbindingen te voorkomen, staat op de roadmap voor toekomstige releases.

**Ingesloten referenties**

In de eerste release van de functie voor samengestelde databronnen (juni en juli 2026) worden ingesloten referenties niet bewaard voor gepubliceerde databronnen in samengestelde databronnen.In plaats daarvan wordt gebruikers gevraagd om de gebruikersnaam en het wachtwoord van de database in te voeren, ondanks de ingesloten referenties van de onderliggende databron.Dit probleem is opgelost in Tableau Cloud 2026.2.5 en later, en in de onderhoudsrelease 2026.2.1 en later voor Tableau Server en Tableau Desktop.
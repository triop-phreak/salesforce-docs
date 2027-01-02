---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 43697a43b459911e8bdc5de97f6490afd61c0af1c334f5f391e09350a0db5043
title: Over Tableau Prep
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/prep/prep_about.md
canonical_url: https://help.tableau.com/current/prep/nl-nl/prep_about.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 476008845625f59e5b759cbba304bb3f4e429a44c49edd65b51bb4c70871b49d
description: Overview of Tableau Prep Builder and the Prep workspace for preparing data.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Over Tableau Prep

Tableau Prep Builder is een tool in de Tableau-productsuite dat het voorbereiden van uw data eenvoudig en intuïtief maakt.Gebruik Tableau Prep Builder om uw data te combineren, vorm te geven en op te schonen voor analyse in Tableau.

**Opmerking**: Vanaf Tableau Prep versie 2019.1.2 is de naam gewijzigd in Tableau Prep Builder en dit verwijst naar de Desktop-applicatie.Vanaf versie 2020.4 kunt u als Creator ook flows maken en bewerken op [Tableau Server](https://help.tableau.com/current/server/nl-nl/prep_web_auth.htm) en [Tableau Cloud](https://help.tableau.com/current/online/nl-nl/prep_web_auth.htm).

## Tableau Prep gebruiken

Begin door verbinding te maken met uw data vanuit verschillende bestanden, servers of Tableau-extracten.Maak verbinding met en combineer data uit meerdere databronnen.Versleep de tabellen of dubbelklik om ze in het deelvenster Flow te plaatsen. Voeg vervolgens flowstappen toe waarin u bekende bewerkingen kunt gebruiken, zoals filteren, splitsen, naam wijzigen, draaien, een join maken, verenigen en meer, om uw data op te schonen en vorm te geven.

Elke stap in het proces wordt visueel weergegeven in een flowdiagram dat u zelf maakt en beheert.Tableau Prep houdt elke bewerking bij, zodat u uw werk kunt controleren en op elk punt in de flow wijzigingen kunt aanbrengen.

Wanneer u klaar bent met uw flow, voert u deze uit om de bewerkingen op de volledige dataset toe te passen.

Tableau Prep werkt naadloos samen met andere Tableau-producten.Op elk punt in uw flow kunt u een extract van uw data maken, uw databron publiceren naar Tableau Server of Tableau Cloud, uw flow publiceren naar Tableau Server of Tableau Cloud om door te gaan met bewerken op het web of om uw data te vernieuwen met behulp van een schema.U kunt Tableau Desktop ook rechtstreeks vanuit Tableau Prep Builder openen om een voorbeeld van uw data te bekijken.

Tableau Prep ondersteunt verschillende sneltoetsen die u kunt gebruiken om diverse taken uit te voeren.Zie [Tableau Prep-sneltoetsen](https://help.tableau.com/current/prep/nl-nl/prep_keyboard_shortcuts.htm) voor een volledige lijst.

Zie [Tableau Desktop of Tableau Prep Builder installeren](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_download_and_install.htm) in de implementatiegids voor Tableau Desktop en Tableau Prep voor informatie over het installeren van Tableau Prep Builder.

Wilt u Tableau Prep uitproberen met een AI-assistent?Vanaf versie 2025.2 kunt u Tableau Agent gebruiken om berekeningen uit te voeren, uw data op te schonen en te transformeren terwijl u uw flow opbouwt.Zie [Tableau Prep-flows bouwen met Tableau Agent](https://help.tableau.com/current/prep/nl-nl/prep_einstein.htm) voor meer informatie.

## Een video bekijken: zie Tableau Prep Builder in actie

Your browser does not support the video tag.

Klaar om het uit te proberen?Op de **Start**pagina klikt u op een van de voorbeeldflows om de stappen te verkennen en ermee te experimenteren. Probeer eens de praktische tutorial [Aan de slag met Tableau Prep Builder](https://help.tableau.com/current/prep/nl-nl/prep_get_started.htm) om te leren hoe u een flow maakt of probeer de stappen te doorlopen van een van onze [Praktische scenario's](https://help.tableau.com/current/prep/nl-nl/prep_dayinlife.htm) met Tableau Prep Builder.

## ![Voorbeeldflow op de startpagina van Tableau Prep.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_startpage.png)

**Opmerking**: U kunt de voorbeelddatabestanden die in de flows worden gebruikt, op de volgende locaties vinden:

- (Windows) `C:\Program Files\Tableau\Tableau Prep Builder <version>\help\Samples\en_US`
- (Mac) `` `/Applications/Tableau Prep Builder <version>.app/Contents/help/Samples/en_US` ``

Zie [Tableau Prep onder de motorkap](https://www.tableau.com/nl-nl/about/blog/2020/5/under-tableau-prep-hood-how-it-helps-you-build-performant-data-prep-flows) (in het Engels) voor meer informatie over hoe Tableau Prep Builder uw data optimaliseert voor prestaties.Bekijk de onderwerpen in deze handleiding voor meer informatie over Tableau Prep en de verschillende functies en kenmerken ervan.

## Een rondleiding door de Tableau Prep-werkruimte

De Tableau Prep-werkruimte bestaat uit het deelvenster Verbindingen (1) waar u verbinding maakt met uw databronnen, en drie gecoördineerde gebieden waarmee u kunt communiceren met uw data en uw data kunt verkennen:

- **Deelvenster Flow** (2): een visuele weergave van uw operationele stappen terwijl u uw data voorbereidt.Hier voegt u stappen toe om uw flow op te bouwen.
- **Deelvenster Profiel** (3): een samenvatting van elk veld in uw datasteekproef.Bekijk de vorm van uw data en ontdek snel uitschieters en nullwaarden.
- **Dataraster** (4): de rijniveaudetails voor uw data.

![Onderdelen van de Tableau Prep-werkruimte](/tableau/current/nl-nl/prep/nl-nl/Img/prep_partsoftheview.png "Tableau Prep-werkruimte")

Nadat u verbinding hebt gemaakt met uw data en bent begonnen met het bouwen van uw flow, voegt u stappen toe in het deelvenster Flow.Deze stappen fungeren als een lens om inzicht te krijgen in de structuur van uw data. Daarnaast bieden ze een samenvatting van de bewerkingen die op uw data worden toegepast.Elke stap vertegenwoordigt een andere categorie bewerkingen die u definieert, allemaal als onderdeel van uw flow.

Zie het [Visueel woordenboek](https://help.tableau.com/current/prep/nl-nl/prep_visual_dictionary.htm) voor een blik op de stappen en pictogrammen die worden gebruikt in Tableau Prep

### Deelvenster Verbindingen (1)

Aan de linkerkant van de werkruimte bevindt zich het deelvenster Verbindingen, waarin de databases en bestanden worden weergegeven waarmee u verbinding hebt.Voeg verbindingen toe aan een of meer databronnen en sleep vervolgens de tabellen waarmee u wilt werken naar het deelvenster Flow.Zie [Verbinding maken met data](https://help.tableau.com/current/prep/nl-nl/prep_connect.htm) voor meer informatie.

![In het deelvenster Verbindingen staan de databases en bestanden waarmee de flow is verbonden.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_connect2.png)

U kunt het deelvenster Verbindingen minimaliseren als u meer ruimte nodig hebt in uw werkruimte.

### Deelvenster Flow (2)

Bovenaan de werkruimte bevindt zich het deelvenster Flow.Hier bouwt u uw flow op.Terwijl u verbinding maakt met uw data, deze opschoont, vormgeeft en combineert, verschijnen er stappen in het deelvenster Flow en worden van links naar rechts weergegeven aan de bovenkant.Met deze stappen krijgt u inzicht in welk type bewerking wordt toegepast, in welke volgorde en hoe dit uw data beïnvloedt.In de Join-stap ziet u bijvoorbeeld welk Join-type u hebt toegepast, de JOIN-componenten, aanbevolen JOIN-componenten en de velden van de tabellen die in de Join zijn opgenomen.

![Een dataflowdiagram dat het proces van het opschonen en combineren van databronnen aangeeft.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_flow.png)

U start uw flow door tabellen naar het deelvenster Flow te slepen.Hier kunt u extra datasets toevoegen, uw data draaien, data verenigen of een join maken, aggregaties maken en uw flowuitvoer genereren naar een bestand (.hyper, .csv, .xlsx), een gepubliceerde databron die u kunt gebruiken in Tableau, een database of CRM Analytics.Zie [Uw werk opslaan en delen](https://help.tableau.com/current/prep/nl-nl/prep_save_share.htm) voor meer informatie over het genereren van uitvoerbestanden.

**Opmerking**: Als u wijzigingen aanbrengt in de data terwijl u zich in Tableau Desktop bevindt, bijvoorbeeld door velden een andere naam te geven, datatypen te wijzigen, enzovoort, worden deze wijzigingen niet teruggeschreven naar Tableau Prep Builder.

### Deelvenster Profiel (3)

In het midden van de werkruimte bevindt zich het deelvenster Profiel.Met het deelvenster Profiel kunt u op elk punt in de flow de structuur van uw data zien.De structuur van uw data kan op verschillende manieren worden weergegeven, afhankelijk van de bewerking die u op uw data wilt uitvoeren of de stap die u selecteert in het deelvenster Flow.

![Een reeks staafdiagrammen met details over elke bestelling, zoals de ID, de besteldatum, de regio waarnaar de bestelling is verzonden, etc.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_profile_pane_view.png)

Bovenaan het deelvenster Profiel is een werkbalk die de opschoningsbewerkingen weergeeft die u voor elke stap in uw flow kunt uitvoeren.Op elke kaart in het deelvenster Profiel verschijnt een optiemenu waarin u de verschillende bewerkingen kunt selecteren die u op de data wilt uitvoeren.

Bijvoorbeeld:

- Velden zoeken, sorteren en splitsen
- Waarden filteren, opnemen of uitsluiten
- Nullwaarden zoeken en corrigeren
- Veldnamen wijzigen
- Data-invoerfouten opschonen met behulp van groepswaarden of snelle opschoningsbewerkingen
- Gebruik automatische dataverwerking om datatypen te wijzigen
- Herschik de volgorde van uw veldkolommen door ze te slepen naar waar u ze wilt hebben
    
    ![Het veld Verzenddatum naar een nieuwe locatie in het Tableau Prep-profielvenster slepen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_drag_move.png)

Selecteer een of meer veldwaarden in een Profielkaart en klik met de rechtermuisknop of Ctrl-klik (MacOS) om aanvullende opties te zien waarmee u waarden kunt behouden of uitsluiten, geselecteerde waarden kunt groeperen of waarden kunt vervangen door null.

![Een tabel met bestellings-ID's met een menu waarmee u waarden kunt behouden, uitsluiten, vervangen, groeperen of uit groepen verwijderen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_profilemenu3.png)

Tableau Prep houdt bij welke wijzigingen u aanbrengt, in de volgorde waarin u ze aanbrengt. Zo kunt u de wijzigingen altijd nog bekijken of bewerken als dat nodig is.U kunt de volgorde van de bewerkingen in de lijst wijzigen door ze te verslepen. Zo kunt u experimenteren en wijzigingen in een andere volgorde toepassen.

![Het deelvenster Wijzigingen toont een lijst met alle wijzigingen die zijn aangebracht in een Tableau Prep-flowstap.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_changespane.png)

Klik op de pijl rechtsboven in het deelvenster om het deelvenster **Wijzigingen** uit te vouwen en in te klappen voor meer ruimte om te werken met de data in het deelvenster Profiel.

Zie [Data opschonen en vormgeven](https://help.tableau.com/current/prep/nl-nl/prep_clean.htm) voor meer informatie over het toepassen van opschoningsbewerkingen op uw data.

### Dataraster (4)

Onderaan de werkruimte bevindt zich het Dataraster, dat u de rijniveaudetails van uw data laat zien.De waarden die in het Dataraster worden weergegeven, weerspiegelen de bewerkingen die zijn gedefinieerd in het deelvenster Profiel.U kunt hier dezelfde opschoningsbewerkingen uitvoeren als in het deelvenster Profiel, als u liever op een meer gedetailleerd niveau werkt.

Klik op het pictogram Profielen samenvouwen![Het pictogram Profieldeelvenster weergeven.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_showhide_profilepane.png) in de werkbalk om het deelvenster Profiel samen te vouwen (en uit te klappen) om uw opties te bekijken.

![Het dataraster in een Tableau Prep-flow met het menu Meer opties.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_datagrid2.png)

## Hoe Tableau Prep uw data opslaat

Wanneer u Tableau Prep verbindt met uw data en een flow maakt, worden de veelgebruikte data opgeslagen in een .hyper-bestand.Bij grote datasets kan dit een steekproef van de data zijn.Alle opgeslagen data worden opgeslagen in een beveiligde tijdelijke bestandsmap in een bestand met de naam Prep BuilderXXXXX, waarbij XXXXX staat voor een universele unieke ID (UUID).Nadat u de flow hebt opgeslagen, wordt het bestand verwijderd.Zie [Grootte van datasteekproef instellen](https://help.tableau.com/current/prep/nl-nl/prep_configure_dastaset.htm#sample) voor meer informatie over hoe Tableau Prep een steekproef maakt van uw data.

Tableau Prep Builder slaat ook data op in het Tableau-flowbestand (.tfl) ter ondersteuning van de volgende bewerkingen (waarmee ingevoerde datawaarden kunnen worden vastgelegd):

- Aangepaste SQL gebruikt in invoerstappen
- Filteren (op data-invoer)
- Groepswaarden (op data-invoer)
- Berekeningen
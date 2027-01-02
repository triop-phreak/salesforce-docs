---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 92316000b7d628ebd2bd20c025d187d0a34a45694d5f6f3007113955fcf21019
title: Gids voor handmatige migratie naar Tableau Cloud
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/guides/migration/emg_intro.md
canonical_url: https://help.tableau.com/current/guides/migration/nl-nl/emg_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f5b1dc6bbdc7aa97d7b244c8d46a40692c9ce3bdcfb6dbcfb404b7495ebe14a7
description: In deze gids wordt uitgelegd hoe u uw Tableau Server-implementatie handmatig naar Tableau Cloud migreert
---
[Doorgaan naar hoofdinhoud](#main-content)

# Gids voor handmatige migratie naar Tableau Cloud

In deze gids wordt uitgelegd hoe u uw Tableau Server-implementatie handmatig naar Tableau Cloud migreert.Kort samengevat is deze gids handig voor beheerders die een Tableau Server met minder dan 100 gebruikers beheren en die vertrouwd zijn met een volledig handmatig, selfservice-migratieproces.

Als u veel meer gebruikers hebt en uw datavereisten complexer zijn, kunt u baat hebben bij het werken met [professionele services of een ervaren migratiepartner](https://www.tableau.com/nl-nl/solutions/tableau-migration) om te migreren naar Tableau Cloud.Hieronder bevat dit onderwerp richtlijnen voor het plannen van uw migratie.

Maar laten we eerst eens kijken waarom de overstap naar Tableau Cloud waarschijnlijk de slimste zet is voor uw organisatie.

## Waarom migratie zinvol kan zijn

Als u één Tableau Server voor een kleine groep gebruikers gebruikt, dan kunt u bijna niet anders dan tijd en geld besparen door uw activiteiten naar Tableau Cloud te verplaatsen.Het voordeel van de overstap naar Tableau Cloud is dat u tijd bespaart en de meesten van ons hebben nooit tijd genoeg.En als u een datawetenschapper of analist bent en onverwachts een Tableau Server-installatie hebt uitgevoerd, migreer deze dan en ga weer aan de slag met uw data!

Hoe zit het met grotere organisaties?Als uw organisatie meer dan 100 gebruikers heeft, profiteert u ongetwijfeld ook van besparingen op kosten en tijd op grote schaal.Tableau Cloud is gebouwd voor grote organisaties, maar deze gids is dat niet.Als u een grotere organisatie wilt migreren, bekijk dan [Tableau Cloud-migratie](https://www.tableau.com/nl-nl/solutions/tableau-migration) waar u meer kunt leren over het werken met professionele services of een ervaren migratiepartner.

Voor veel organisaties zal Tableau Cloud sneller en betrouwbaarder zijn, met minder rompslomp dan wat u nu doet om uw Tableau Server draaiende te houden.U zult nooit meer te maken krijgen met een grote serverupgrade of zelfs een onderhoudsrelease die, zoals u weet, eigenlijk gewoon een upgrade is die onder een andere naam wordt binnengesmokkeld.Tableau Cloud gebruikt altijd de laatste release, met de up-to-date functies.Betrouwbaarheid en prestaties zijn in de service geïntegreerd.Na het migratieproces besteedt u uw tijd met Tableau Cloud aan het beheren van gebruikers en data.Dat is het.U hoeft geen servicefouten op te lossen, logboeken door te nemen of steeds opnieuw op te starten.

Bespreek met uw accountmanager hoeveel het kost om uw gebruikers te ondersteunen.Houd er bij het evalueren van de totale kosten rekening mee dat de enkele statistiek van licentiekosten per gebruiker geen rechtstreekse vergelijking biedt tussen SAAS en het zelf hosten van een server.Deze vergelijking gaat helemaal mank als u de tijd die u kwijt bent aan het beheren van Tableau Server en de kapitaalkosten voor het vernieuwen of leasen van hardware niet meerekent.De jaarlijkse kosten voor het draaien van één server in de cloud kunnen oplopen tot meer dan $ 10.000 per jaar.En uiteraard moet elke analyse ook de personeelskosten voor onderhoud, periodieke updates en het oplossen van problemen omvatten.

### Meer diepgaande analyse

- Zie de blogpost [Moet ik mijn analyses naar Tableau Cloud verplaatsen?](https://www.tableau.com/nl-nl/blog/should-i-move-my-analytics-cloud) voor een snelle en relevante evaluatie van de overstap naar Tableau Cloud.
- Zie het onderzoeksartikel [CxO-besluitvormingsoverzicht: SaaS Business Intelligence-platforms](https://portal.gigaom.com/report/cxo-decision-brief-saas-business-intelligence-platforms) van GigaOm voor meer informatie over de voordelen van een overstap van on-premises of zelf-gehoste platforms naar Tableau Cloud.
- Zie [Migratie van Splunk naar Tableau Cloud elimineert overhead voor serverbeheer en zorgt voor betere dashboardprestaties](https://www.tableau.com/nl-nl/solutions/customer/splunk-migrates-tableau-cloud-eliminates-server-admin-overhead) voor een casestudy waarin kostenbesparingen en prestatieverbeteringen in de echte wereld worden beschreven.

## Als migratie geen zin heeft

In de volgende lijst worden scenario's beschreven waarin het zinvol kan zijn om uw eigen exemplaar van Tableau Server te blijven beheren in plaats van te migreren.We streven ernaar Tableau Cloud voortdurend te verbeteren en zullen deze lijst bijwerken zodra we nieuwe functies uitbrengen om deze hiaten aan te pakken.Het is echter belangrijk dat u controleert of Tableau Cloud aan uw vereisten voldoet voordat u besluit te migreren.Controleer uw vereisten voordat u doorgaat met de migratie.

- **Regelgeving en dataresidentie:** Uw bedrijf is actief in een ruimte die moet voldoen aan regelgeving (zoals FedRAMP, PCI, enz.) of vereisten voor dataresidentie waaraan Tableau Cloud nog niet voldoet.[Bekijk onze lijst met huidige compliances](https://compliance.salesforce.com/en/services/tableau-cloud) en kom regelmatig terug om te zien wanneer er nieuwe certificeringen beschikbaar zijn.
- **Databronnen:** Uw organisatie is afhankelijk van een dataoplossing die niet werkt met Tableau Cloud, niet wordt ondersteund door Tableau Bridge of anderszins buiten de reikwijdte van uw eigendomsrechten valt om op een compatibele manier te extraheren.Voorbeelden van dergelijke databronnen zijn onder andere kubusdatabronnen, aangepaste connectors, Tableau-connector bestandspakketten (.taco), enzovoort.Het volgende onderwerp, [De migratie plannen](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part1.htm), bespreekt de verschillende ondersteunde databronnen en opties die beschikbaar zijn in Tableau Cloud.U kunt ook de gratis [Beoordeling van technische gereedheid voor Tableau Cloud-migratie](https://exchange.tableau.com/products/921) downloaden om te zien welke databronnen u momenteel gebruikt en of deze worden ondersteund op Tableau Cloud.
- **Sitecapaciteit:** Als u meer dan 1 terabyte aan data hebt, kijk dan eens naar [Advanced Management voor Tableau Cloud](https://help.tableau.com/current/online/nl-nl/itm_intro.htm).Controleer anders [Capaciteit van Tableau Cloud-site](https://help.tableau.com/current/online/nl-nl/to_site_capacity.htm) om de benodigde consolidatie te optimaliseren.De [Beoordeling van technische gereedheid voor Tableau Cloud-migratie](https://exchange.tableau.com/products/921) kan u helpen bij het identificeren van activa die geconsolideerd moeten worden.
- **Verificatie:** Als u LDAP nodig hebt voor een extern identiteitenarchief, Kerberos-verificatie of gedelegeerde Kerberos-verificatie.
- **Databeheer:** Tableau Prep Flows worden niet ondersteund door Tableau Bridge.Zie [Tableau Prep Conductor Flows uitvoeren met on-premises data in Tableau Cloud](https://kb.tableau.com/articles/howto/how-to-run-tableau-prep-conductor-flows-with-on-premises-data-in-tableau-cloud?lang=nl-nl) als u geautomatiseerde data-updates nodig hebt met Tableau Prep Flows voor data achter een privénetwerk.Tableau Prep Flows die Python gebruiken, worden ook niet ondersteund door Tableau Bridge.

## Voor wie is deze informatie bedoeld?

Deze gids is geschreven voor de persoon of het team dat de migratie naar Tableau Cloud gaat uitvoeren.De gids is ontworpen voor Tableau Server-installaties met 100 gebruikers of minder.Deze gids biedt een stapsgewijs, handmatig proces om uw organisatie binnen een week of twee van Tableau Server naar een volledig functionele site in Tableau Cloud te krijgen.

Nadat u de belangrijkste administratieve functionaliteit (identiteit/gebruiker, siteconfiguratie, verificatie, dataverbinding, enz.) in Tableau Cloud hebt gemigreerd en gemaakt, kunt u het grootste deel van de inhoudsmigratie delen met de makers in uw organisatie.Een "creator" is een gebruiker met een licentie op basis van de Creator-rol.Afhankelijk van uw doelen kunt u (de beheerder) of kunnen uw creators inhoud migreren.Daarom hebben we een stukje inhoud over migratie gemaakt waarnaar u uw creators kunt verwijzen.Gebruikers die inhoud migreren, moeten een Creator-licentie en toegang tot [Tableau Desktop](https://www.tableau.com/nl-nl/products/desktop) hebben.Als de creators Tableau Prep-flows migreren, moeten ook Tableau Prep Builder zijn geïnstalleerd.

## Na de migratie

In deze gids doen we ons best om zoveel mogelijk van het Tableau Cloud-platform te behandelen, maar er zijn enkele functies die beheerders niet namens hun eindgebruikers kunnen instellen.Nadat een migratie is voltooid, moeten gebruikers enkele updates aan hun inhoud doorvoeren.Er zijn ook een aantal functies die u beter opnieuw kunt aanmaken in Tableau Cloud, met het voordeel van cloud-native functionaliteit.

### Functieverschillen in Tableau Cloud

Zoals eerder vermeld, is het uitvoeren van Tableau Cloud veel minder arbeidsintensief vanuit een administratief oogpunt dan het beheren van uw eigen Tableau Server.U kunt een samengevatte lijst met functieverschillen vinden in het Help-onderwerp van Tableau Server, _Technische overwegingen bij het migreren van Tableau Server naar Tableau Cloud_ ([Windows](https://help.tableau.com/current/server/nl-nl/migrate_server_to_cloud_overview.htm) | [Linux](https://help.tableau.com/current/server-linux/nl-nl/migrate_server_to_cloud_overview.htm)).Hieronder vindt u een aantal van de meest voorkomende items.

- In Tableau Cloud hebt u als beheerder geen directe toegang tot de _Tableau Server-opslagplaats_ ([Windows](https://help.tableau.com/current/server/nl-nl/server_process_repository.htm) | [Linux](https://help.tableau.com/current/server-linux/nl-nl/server_process_repository.htm)).In plaats daarvan kunt u [Beheerdersinzichten](https://help.tableau.com/current/online/nl-nl/adminview_insights_manage.htm) gebruiken om inzicht te krijgen in wat er gebeurt in uw Tableau-omgeving, inclusief de huidige licentiestatus en prestaties.
- Gasttoegang is niet beschikbaar op Tableau Cloud.Gebruik in plaats daarvan [Verbonden toepassingen](https://help.tableau.com/current/online/nl-nl/connected_apps.htm) om de toegang te verruimen.
- Hoewel volledige aanpassing van lettertypen niet wordt ondersteund, is er een set Google-lettertypen beschikbaar voor gebruik met gepubliceerde inhoud.
- Tableau Cloud gebruikt een tenant- en sitemodel voor beheerdoeleinden.Met [Tableau Cloud Manager](https://help.tableau.com/current/online/nl-nl/cloud_manager_intro.htm) kunt u meerdere sites op uw tenant maken, vergelijkbaar met de manier waarop u dat op Tableau Server doet.Standaard kunt u maximaal 3 Tableau Cloud-sites maken.Deze capaciteit neemt toe afhankelijk van de Tableau-editie die u koopt: tot 10 sites met [Enterprise](https://help.tableau.com/current/online/nl-nl/to_tab_enterprise_features.htm) en maximaal 50 locaties met [Tableau](https://help.tableau.com/current/online/nl-nl/to_tab_plus_features.htm).

Voer de [Beoordeling van technische gereedheid voor Tableau Cloud-migratie](https://exchange.tableau.com/products/921) uit om te weten of er gebruikscases zijn die mogelijk moeten worden aangepast voordat u naar Tableau Cloud migreert.

### Taken die door eindgebruikers moeten worden voltooid

Er zijn een aantal functies die beheerders niet namens hun eindgebruikers kunnen instellen of die handmatig opnieuw moeten worden geconfigureerd.We hebben een afzonderlijke volledige lijst beschikbaar gesteld als een [Checklist voor migratie van eindgebruikers](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part7.htm) zodat u deze rechtstreeks met uw gebruikers kunt delen, maar deze taken omvatten:

- Webhooks
- Updates van oplossingen insluiten
- REST API-scripts bijwerken
- Analyse-uitbreidingen configureren

## Versiecompabiliteit

 Over het algemeen is onze documentatie gebaseerd op recente versies van Tableau Server. Omdat het proces dat in deze gids wordt besproken echter geen programmatische of geautomatiseerde migratie betreft, voorzien we geen problemen bij het migreren van oudere versies van Tableau Server naar Tableau Cloud.Strikt genomen is het proces in deze gids meer een "poort" dan een "migratie" als het gaat om administratieve configuraties.

## Licenties

Tableau Cloud gebruikt op rollen gebaseerde abonnementslicenties.Tableau Server ondersteunt op rollen gebaseerde abonnementslicenties en oudere prijsmodellen.Als u over een ander (eerder) licentiemodel beschikt, neem dan contact op met uw Tableau-accountteam om uw licentie om te zetten naar een op rollen gebaseerd abonnement.

## Extra ondersteuning

Nadat u dit materiaal hebt gelezen, besluit u misschien dat u de handmatige migratie niet zelf wilt uitvoeren, maar dat u dit liever aan een expert overlaat.Indien dit het geval is, neem dan contact op met een van onze [ervaren migratiepartners](https://www.tableau.com/nl-nl/solutions/tableau-migration#partners) om te ontdekken hoe ze u kunnen helpen de migratie naar Tableau Cloud te versnellen.

## Migratieworkflow

Deze gids is opgebouwd volgens een stapsgewijs proces voor het migreren naar Tableau Cloud:

1. [De migratie plannen](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part1.htm)
2. [Een Tableau Cloud-site maken en configureren](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part2.htm)
3. [Virtuele verbindingen migreren](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part2-5.htm)
4. [Databronnen, werkmappen en Prep-flows naar Tableau Cloud migreren](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part3.htm)
5. [Vernieuwingsschema's opnieuw maken voor Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part4.htm)
6. [Machtiging en toegang tot inhoud configureren voor gemigreerde gebruikers](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part5.htm)
7. [Resterende gebruikers toevoegen aan Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part6.htm)
8. [Checklist voor migratie van eindgebruikers](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part7.htm)
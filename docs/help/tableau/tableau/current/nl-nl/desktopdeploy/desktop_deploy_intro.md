---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 463b75239887056bb13d95be8aed57c7e3285e3844dfd07c47b0e462bfb345ce
title: Voor de installatie
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/desktopdeploy/desktop_deploy_intro.md
canonical_url: https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1efff049135927db6e2d1b28b7f4e95553ce02bc44427306543a76d61416ce61
description: Review system requirements, product keys, and ports before installing Tableau Desktop.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Public
---
[Doorgaan naar hoofdinhoud](#main-content)

# Voor de installatie

Lees in dit artikel wat u moet weten voordat u Tableau Desktop, Tableau Prep Builder, Tableau Reader of Tableau Public installeert voor uzelf of voor anderen in uw organisatie.

> [!IMPORTANT]
> 
> **Belangrijk:** Installeer Tableau Prep Builder en Tableau Server niet op dezelfde computer.Het wordt echter aanbevolen dat u Tableau Prep Builder op dezelfde computer installeert als Tableau Desktop.

## Systeemvereisten

U kunt Tableau Desktop, Tableau Prep Builder, Tableau Reader of Tableau Public installeren op een Windows-computer of een Mac-computer.Alle computers waarop u Tableau-producten implementeert, moeten voldoen aan de minimale systeemvereisten, zoals ondersteunde besturingssystemen, geheugenvereisten en ondersteunde virtuele omgevingen.

Zie de technische specificaties voor:

- [Tableau Desktop](https://www.tableau.com/nl-nl/products/techspecs#desktop)
- [Tableau Prep](https://www.tableau.com/nl-nl/products/techspecs#prep)
- [Tableau Public](https://www.tableau.com/nl-nl/products/techspecs#public)
- [Tableau Reader](https://www.tableau.com/nl-nl/products/techspecs#reader)

### Apple Silicon-ondersteuning

Vanaf release 2024.2 bevatten Tableau Desktop en Tableau Prep Builder systeemeigen ondersteuning voor Apple Silicon.Lees de volgende Knowledgebase-artikelen voordat u de installatiepakketten voor Tableau Desktop of Tableau Prep Builder voor Apple Silicon implementeert:

- [Systeemeigen Apple Silicon-ondersteuning voor Tableau Desktop, Prep, Reader en Public](https://help.salesforce.com/s/articleView?id=002234045&type=1)
- [Sommige databaseconnectors ontbreken in de Apple Silicon-versie van Tableau Desktop en Prep Builder](https://help.salesforce.com/s/articleView?id=002234044&type=1)
- [Apple Silicon (ARM) en Intel Mac-versies van Tableau Prep Builder kunnen niet gelijktijdig worden uitgevoerd](https://help.salesforce.com/s/articleView?id=002234043&type=1)

**Opmerking:** Apple Silicon-installatieprogramma's voor Tableau Desktop en Tableau Prep Builder ondersteunen momenteel geen offline activering. Deze functionaliteit is gepland voor een toekomstige release. Als u offline wilt activeren, gebruik dan de op Intel gebaseerde installatieprogramma's.

## Productcodes en licentiebeheer

Als u Tableau Desktop of Tableau Prep Builder wilt implementeren, moet u een Creator-licentie kopen of een bestaande Creator-rol hebben op Tableau Server en Tableau Cloud.Zie [Tableau kopen](https://buy.tableau.com/nl-nl/) om een Creator-licentie te kopen.

Wanneer u een Creator-licentie koopt, activeert deze zowel Tableau Desktop als Tableau Prep Builder. Bovendien bevat deze één Creator-licentie voor Tableau Server of Tableau Cloud.Na uw aankoop ontvangt u een welkomstmail met de informatie die u nodig hebt om de software te downloaden en te installeren.

Zie [De productcode vinden](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_product_key.htm) als u zich in een omgeving bevindt met Tableau Cloud of Tableau Server waar licentiebeheer op basis van inloggen wordt gebruikt.[](https://help.tableau.com/current/server/nl-nl/license_lblm.htm)

Tableau biedt verschillende tools waarmee u licenties en gebruik in uw organisatie kunt volgen en beheren.Afhankelijk van of u productcodes of licentiebeheer op basis van inloggen gebruikt, wilt u de juiste tool van Tableau kiezen om u te helpen bij het volgen en beheren van licenties.Zie [Tableau Desktop-licentiegebruik beheren](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_reporting_admin.htm) voor meer informatie over het beheren van licenties.

Als u een student of docent bent, kunt u een gratis licentie van één jaar aanvragen.Ga naar de pagina [Academische programma's](https://www.tableau.com/nl-nl/academic) voor meer informatie.

Tableau Reader, Tableau Desktop Free Edition en Tableau Desktop Public Edition zijn gratis en vereisen geen licentie.

## Poorten en internettoegang

Tableau Desktop, Tableau Reader, Tableau Desktop Public Edition en Tableau Prep Builder zijn ontworpen om te werken met toegang tot internet en gebruiken gebruikelijke poorten (80 en 443).Tableau Desktop heeft bijvoorbeeld internettoegang nodig om kaartweergaven te laden, om webpagina's in dashboards te laden en om licentieaanvragen te verwerken.

Als Tableau geen directe toegang tot internet heeft, zorg er dan voor dat de vereiste domeinen kunnen worden geopend en dat de firewallinstellingen op die computer en op het netwerk van uw organisatie zijn geconfigureerd om deze internettoegang toe te staan.Uw netwerkbeheerder moet mogelijk de firewall- en proxy-instellingen configureren.

Als het licentiedomein is geblokkeerd, wordt tijdens het activeringsproces van de licentieverlening gevraagd om offline activering, waarvoor toegang tot internet via een andere computer nodig is.Als Tableau Desktop offline is geactiveerd, vereist het upgradeproces een bijgewerkte productcode.Zie de sectie Tableau Desktop offline activeren (indien nodig) in [Installeren via de gebruikersinterface](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_download_and_install.htm) voor meer informatie.

Zie[Vereiste adressen, proxy's en poorten](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_proxy.htm) voor details.

## Proxy-omgevingen

Tableau Prep Builder ondersteunt geen proxy met pass-through of handmatige proxyverificatie.Zie [Ondersteuning voor proxy-omgeving](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_proxy.htm#proxy).

## Aantal geïnstalleerde versies

Er kunnen meerdere versies van Tableau Desktop en Tableau Prep Builder naast elkaar worden geïnstalleerd.

De geïnstalleerde items die door elke versie worden gedeeld, zoals acties voor bestandstypen, registervermeldingen, enzovoort, hebben geen revisiegeschiedenis en worden dus toegewezen aan de laatste versie van het product dat is geïnstalleerd.

U kunt slechts één versie van Tableau Public tegelijk installeren.

### Problemen met de installatie van Tableau Desktop Free Edition oplossen

Als u probeert Tableau Desktop Free Edition te installeren op een computer waarop eerder een gelicentieerde versie was geïnstalleerd met gebruik van licentiebeheer op basis van inloggen (LBLM), ziet u mogelijk niet de optie om Free Edition te installeren.In dit geval moet u LBLM op uw computer uitschakelen voordat u Tableau Desktop Free Edition installeert.

## SSL-configuratie

Tableau Desktop en Prep Builder hebben een ketenbestand nodig om verbinding te kunnen maken met Tableau Server met SSL-functionaliteit.Als u verbinding wilt maken met een server die SSL gebruikt, moet u ervoor zorgen dat het vereiste rootcertificaat is geïnstalleerd op de computer waarop Tableau Desktop en Prep Builder zijn geïnstalleerd.

Zie [SSL configureren](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_ssl.htm) voor meer informatie.

## Databasestuurprogramma's

> [!IMPORTANT]
> 
> **Belangrijk:**Tableau Prep Builder Is alleen beschikbaar in 64-bit.Als u al 32-bit-stuurprogramma's hebt geïnstalleerd, moet u de 64-bit-versie van die stuurprogramma's installeren om verbinding te maken met uw data in Tableau Prep Builder.

Tableau gebruikt connectors om verbinding te maken met verschillende databases, en voor sommige connectors zijn stuurprogramma's nodig om met deze databases te kunnen communiceren.Als het om stuurprogramma's gaat, is de eenvoudigste aanpak om Tableau te installeren en vervolgens verbinding te maken met de data.

Tableau geeft een melding wanneer u voor de eerste keer verbinding probeert te maken door een dialoogvenster als het volgende weer te geven:

![Melding dat de gebruiker een stuurprogramma moet downloaden om de connector te kunnen gebruiken.](/tableau/current/nl-nl/desktopdeploy/nl-nl/Img/NeedDriver.PNG)

Als deze fout verschijnt, klikt u op de knop Stuurprogramma downloaden om naar de pagina [Stuurprogramma downloaden](http://www.tableau.com/nl-nl/support/drivers) op de Tableau-website te gaan.Volg de instructies voor uw connector om het stuurprogramma te krijgen dat u nodig hebt.

Tableau Prep Builder vereist een specifiek stuurprogramma om verbinding te maken met een Oracle-database.Om het juiste stuurprogramma te downloaden, scrolt u op de pagina [Stuurprogramma downloaden](https://www.tableau.com/nl-nl/support/drivers#oracle) naar de onderkant van de pagina en zoekt u het stuurprogramma voor **Tableau Prep Builder: <_version_\>** om het te installeren.

Zie [Connectorvoorbeelden](https://help.tableau.com/current/pro/desktop/nl-nl/help.htm#exampleconnections_overview.htm) in de Help voor meer informatie over de verschillende connectors die Tableau Desktop ondersteunt.

## Compatibiliteit

U kunt problemen met de bestandscompatibiliteit tegenkomen wanneer u bestanden probeert te delen tussen verschillende versies van Tableau Desktop en tussen Tableau Desktop en Tableau Server en Tableau Cloud.Zorg ervoor dat de versie van Tableau Desktop die u installeert en de daaropvolgende updates compatibel zijn met de versie van Tableau Server die u gebruikt.U kunt bijvoorbeeld niet vanaf Tableau Desktop publiceren naar Tableau Server als u een Tableau Desktop\-versie gebruikt die nieuwer is dan uw Tableau Server-versie.

Zie [Tableau-versiecompatibiliteit](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_version_compat_top.htm) voor meer informatie.

## Updatebeheer (alleen Tableau Desktop)

Tableau Desktop installeert standaard dot-releases (onderhoudsreleases) zodra deze beschikbaar komen.

Als u meer controle wilt hebben over welke versie van Tableau Desktop voor gebruikers wordt geïnstalleerd, kunt u de productupdatefunctie voor uw gebruikers uitschakelen.U kunt ook bepalen naar welke versie van Tableau Desktop uw gebruikers kunnen updaten.

U kunt productupdates voor elke Tableau Desktop uitschakelen tijdens het installatieproces vanaf de aanpassingspagina in het installatieprogramma (Windows) of door een opdrachtregeloptie op te nemen.Hierdoor wordt ook de functie Controleren op productupdates uitgeschakeld, waarmee gebruikers op elk gewenst moment de meest recente Tableau Desktop\-onderhoudsupdates op hun computer kunnen controleren en installeren.Als Tableau Desktop al is geïnstalleerd, kunt u een registerupdate (of .plist voor Mac) implementeren op bestaande Tableau Desktop\-clients om updates te beheren.

Zie [Productupdates beheren voor Tableau Desktop](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_product_updates_admin.htm) voor meer informatie over hoe u productupdates voor uw gebruikers kunt beheren.

## Bestandsherstel beheren

In geval van een crash zullen Tableau Desktop en Tableau Prep Builder automatisch een herstelde versie van uw werk in uitvoering maken en opslaan.

Tableau Desktop slaat de werkmappen van uw gebruiker om de paar minuten automatisch op en slaat de herstelde versie van de werkmap in dezelfde locatie op als het originele bestand of in de map Mijn Tableau-opslagplaats/Werkmappen van uw gebruiker als een Tableau Werkmap-herstelbestand (.twbr).Nieuwe werkmappen worden opgeslagen met de naam "Boek1" plus een numerieke ID.

Tableau Prep Builder (versie 2020.3.3 en hoger) slaat uw flowbestand automatisch op telkens wanneer het wordt gewijzigd.In geval van een crash of onverwachte afsluiting wordt de herstelde versie van het bestand opgeslagen met dezelfde naam in de map Mijn Tableau Prep-opslagplaats/Herstelde flows van de gebruiker als een Tableau Flow-herstelbestand (.tflr).Nieuwe flows worden opgeslagen met de naam "Flow1".

De functie voor bestandsherstel is standaard ingeschakeld.Gebruikers van Tableau Desktop kunnen deze optie in- en uitschakelen via het menu Help onder Instellingen en prestaties > Automatisch opslaan inschakelen.Als u deze functie tijdens de installatie wilt uitschakelen, kunt u de instelling voor de eigenschap `AUTOSAVE` wijzigen.In dat geval is de menuoptie Automatisch opslaan inschakelen niet beschikbaar voor de gebruiker.

Gebruikers van Tableau Prep Builder kunnen deze functie niet in- en uitschakelen.In plaats daarvan kunnen beheerders de functie tijdens de installatie uitschakelen door de instelling voor de eigenschap `AUTOSAVE` te wijzigen.

Deze functie kan ook na de installatie worden uitgeschakeld voor Tableau Desktop en Tableau Prep Builder door een beheerder.Zie [Bestandsherstel uitschakelen](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_setting_changes.htm#autosave_off) voor meer informatie.

## Andere artikelen in deze sectie
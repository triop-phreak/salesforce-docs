---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d96450257b023f9009f12e76df716dedb62a7a35055384d54d1e6422be87c857
title: De Windows-client installeren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/to_bridge_window_install.md
canonical_url: https://help.tableau.com/current/online/nl-nl/to_bridge_window_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3d08ad26571eef188dc8a47c2784f3fb3a477e68b911934290dee1b6e9a7bb7c
description: Install and upgrade the Tableau Bridge Windows client.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# De Windows-client installeren

Voor Windows-installaties raadt Tableau aan om de Bridge-client op een speciale computer achter uw firewall te installeren, zodat deze niet concurreert met bronnen van andere toepassingen.Er kan slechts één client op een computer worden geïnstalleerd.

### Vereisten voor de Bridge-client

Hieronder staan de beheer- en toegangsvereisten voor de Bridge-client.

- De gebruikersinterface van de Bridge-client is vereist om u interactief te kunnen aanmelden bij Tableau Cloud.
- U hebt een _gebruikersprofiel_ op de opstartschijf nodig om de inhoud te kunnen opslaan van `My Tableau Bridge Repository.`
- De aangemelde gebruiker moet de lokale beheerder van de computer zijn of het equivalent daarvan om Bridge-client in de servicemodus te kunnen uitvoeren.
- Toegang tot de OS-kluis voor de huidige aangemelde gebruiker om het volgende te kunnen opslaan:
    - Online aanmeldingstokens voor de server, specifiek voor de huidige aangemelde gebruiker van de Windows-sessie.
    - Dataverbindingsreferenties (eenvoudige referenties) voor externe extractaanvragen.

### Systeemaanbevelingen

Bridge is beschikbaar voor het Windows-besturingssysteem.U kunt de client ook op een virtuele computer installeren.Zie [Uw Bridge-implementatie plannen](https://help.tableau.com/current/online/nl-nl/to_bridge_scale.htm) voor meer informatie over welke versies van Windows worden ondersteund en andere aanbevelingen.[Uw Bridge-implementatie plannen](https://help.tableau.com/current/online/nl-nl/to_bridge_scale.htm)

## Bridge installeren

Volg de onderstaande procedure om een Windows Bridge-client te installeren.U hebt geen Tableau-productcode nodig om de client te installeren of te gebruiken.

1. Download het installatieprogramma op de pagina [Downloads](https://www.tableau.nl/support/releases/bridge) op de Tableau-website.Wij raden aan de meest recente versie te downloaden die op de pagina wordt vermeld, zodat u profiteert van de nieuwste beveiligings- en functie-updates.
2. Voer het installatieprogramma uit.U kunt de client met behulp van een gedeeld Windows-serviceaccount installeren.
    
    Het account dat wordt gebruikt om de client uit te voeren, is het account waarmee u tijdens de configuratie bent aangemeld bij Windows.
    
    Als de client is ingesteld met een individueel lokaal gebruikersaccount, kunt u het account niet wijzigen in een gedeeld serviceaccount zonder Bridge opnieuw te installeren.Als u het account wilt wijzigen, moet u Bridge als huidige gebruiker verwijderen, u aanmelden bij het gedeelde serviceaccount en Bridge opnieuw installeren en configureren.
    
    Voor de servicemodus moet het Windows-gebruikersaccount lid zijn van de lokale beheerdersgroep op de computer.Om bestandsgebaseerde databronnen te vernieuwen, moet het account bovendien domeintoegang hebben tot de gedeelde netwerkschijf waarop de bestandsdata worden gehost.
3. Accepteer de licentieovereenkomst wanneer u hierom wordt gevraagd om door te gaan.
4. (Optioneel) Pas de installatie aan door te klikken op Aanpassen.U kunt de volgende opties desgewenst wijzigen:
    
    - **Installatielocatie**: u kunt een andere locatie opgeven waarop u de client wilt installeren.Tenzij de Windows-beheerder de standaardprofielinstellingen van de gebruiker expliciet heeft gewijzigd, bevinden de TEMP-directory's en gebruikersprofielen zich op het systeemstation (bijv. C:), ook al is de Bridge-client op een apart station geïnstalleerd (bijv. D:).Dit is een belangrijke overweging bij het plannen van de capaciteit en prestaties van de harde schijf.Zie [Schijfruimte plannen voor Windows](https://help.tableau.com/current/online/nl-nl/to_bridge_scale.htm#disk-windows) voor meer informatie.
    - **Een snelkoppeling op het bureaublad maken**: schakel het selectievakje uit als u niet automatisch een snelkoppeling naar Bridge op het bureaublad wilt maken.
    - **Een snelkoppeling in het menu Start maken**: schakel het selectievakje uit als u niet automatisch een snelkoppeling naar Bridge aan het menu Start wilt toevoegen
    - **Foutrapportage inschakelen:** als Bridge een probleem heeft en onverwacht wordt afgesloten, worden er crashdump-bestanden en logboeken gegenereerd en naar Tableau verzonden.Schakel dit selectievakje tijdens de installatie uit als u deze optie niet wilt gebruiken.U kunt deze optie desgewenst na de installatie uitschakelen (of weer inschakelen) op de client.Zie [Foutrapporten](#error_reports) voor meer informatie.
5. Klik op Installeren om de installatie van de client te starten.

Nadat de client is geïnstalleerd, kunt u deze starten door te dubbelklikken op de Bridge-snelkoppeling op uw bureaublad of vanaf Tableau Desktop (indien op dezelfde computer geïnstalleerd als Bridge).

### Over Mijn Tableau Bridge-opslagplaats

Als onderdeel van de Bridge-installatie wordt er een map met de naam **Mijn Tableau Bridge-opslagplaats** gemaakt op de computer waarop de client is geïnstalleerd.Deze opslagplaats is een map met cruciale submappen, zoals **Logboeken** en **Configuratie**, die Bridge nodig heeft om goed te kunnen functioneren.

De opslagplaatsmap wordt gemaakt in de map Documenten: _\\Users\\<user>\\Documents\\My Tableau Bridge Repository_.

**Belangrijk:** wij raden ten zeerste aan de map die Bridge als opslagplaats gebruikt, niet te wijzigen.

## Bridge upgraden

Door steeds over de nieuwste versie van Bridge te beschikken zorgt u ervoor dat u kunt profiteren van nieuwe functies, beveiligingsupdates en prestatieverbeteringen.Afhankelijk van uw omgeving en redundantiebehoeften kiest u een van de drie onderstaande upgrademethoden.

### Methode 1: parallelle upgrade (aanbevolen)

Gebruik deze methode voor pools met één Bridge-client wanneer u de downtime tot een minimum wilt beperken en een terugvalstatus wilt garanderen.Hierbij installeert u de nieuwe versie op aparte hardware.

**Een parallelle upgrade uitvoeren:**

1. **Installeer de nieuwe client**: installeer de nieuwste Tableau Bridge-client op een nieuwe machine (raadpleeg de sectie [Bridge installeren](https://help.tableau.com/current/online/nl-nl/to_bridge_install.htm)).
2. **Word lid van de pool**: voeg deze nieuwe client toe aan dezelfde pool als uw bestaande client.(Zie [Pools configureren](https://help.tableau.com/current/online/nl-nl/to_enable_bridge_live_connections.htm)).
3. **Stop de oude client**: stop de Bridge-client op de oude machine:

- Als u de **servicemodus** gebruikt: wijzig de modus in de linkerbenedenhoek naar **Toepassing** om ervoor te zorgen dat de service volledig stopt.
- Selecteer **Instellingen** > **Afsluiten**.

1. **Validatie**: monitor de status van uw Bridge-jobs om ervoor te zorgen dat de nieuwe client stabiel is.
2. **Buiten gebruik stellen**: zodra de stabiliteit is bevestigd, verwijdert u de oude client uit de pool:

- Open de poolinstellingen in Tableau Cloud, identificeer de oude machine en klik op **Verwijderen**.

- **Opschonen**: wacht tot de time-outperiode voor extractvernieuwing is verstreken (standaard 24 uur) voordat u overgaat tot de buitengebruikstelling of herbestemming van de oude hardware.

### Methode 2: een pool met meerdere clients upgraden

Als uw pool al meerdere actieve clients bevat, kunt u dankzij de inherente redundantie van de pool ter plekke upgraden zonder extra hardware.

**Veilig upgraden:**

1. **Upgrade één client**: selecteer een machine in de pool en volg de onderstaande stappen voor **Niet-parallelle upgrade**.
2. **Isoleren om te testen**: zodra de eerste client is geüpgraded en weer online is, stopt u tijdelijk de andere (oudere) clients in de pool om taken via de nieuwe versie te forceren.

**Opmerking:** om de clients te stoppen, schakelt u over van de modus **Service** naar de modus **Toepassing** en selecteert u vervolgens **Instellingen** > **Afsluiten**.

1. **Monitoren**: controleer de status van de Bridge-taken op de geüpgradede client.
2. **De pool voltooien** : zodra de stabiliteit is bevestigd, herhaalt u het upgradeproces op de resterende machines in de pool.

### Methode 3: niet-parallelle upgrade (één machine)

Als u geen afzonderlijke hardware kunt gebruiken en op de bestaande machine moet upgraden, volgt u deze stappen.

**Waarschuwing:** Bridge-taken worden tijdens dit proces niet uitgevoerd en u kunt de stabiliteit niet naast elkaar vergelijken.

**Upgraden op één machine**:

1. **Sluit de huidige client af**: \* als de client in de **servicemodus** wordt uitgevoerd, schakelt u eerst over naar de modus **Toepassing** om de achtergrondservice te stoppen.

- Selecteer **Instellingen** > **Afsluiten**.

1. **Installeer de update**: voer het installatieprogramma voor de nieuwe versie van Tableau Bridge uit.Hiermee overschrijft u de bestaande versie met behoud van uw configuratie.
2. **Opnieuw opstarten**: na de installatie start de client automatisch.Als u eerder de **Servicemodus** hebt gebruikt, zet u de schakelaar terug op **Service**.

### Verificatie na de upgrade

Ongeacht de gebruikte methode moet u na een upgrade altijd het volgende verifiëren:

- **Modus**: zorg ervoor dat de client zich in de juiste modus bevindt (servicemodus versus toepassingsmodus).
- **Status**: controleer of de client 'Verbonden' en 'Gereed' weergeeft in de Bridge-interface.
- **Time-outs**: raadpleeg uw [dataSourceRefreshSettings](https://help.tableau.com/current/online/nl-nl/to_sync_change_computer_site.htm) voor verwijderde clients als u de standaard time-out van 24 uur hebt aangepast.

## Foutrapporten

U kunt bijdragen aan het verbeteren van Bridge door automatisch foutrapporten naar Tableau te laten verzenden.Foutrapporten bestaan uit crashdump-bestanden die naar Tableau worden verzonden wanneer de Bridge-client onverwacht moet worden gesloten (crash).Deze bestanden worden door Tableau gebruikt om problemen te identificeren en op te lossen die tot gevolg hebben dat de client onverwacht wordt gesloten.

**Belangrijk:** schakel deze optie uit als uw data zijn onderworpen aan privacyregelgeving.

### Wat staat er in een foutrapport?

Het versleutelde pakket bestaat uit de volgende bestanden: crash- en coredump-bestanden en manifestbestanden met betrekking tot de crash.

De bestanden kunnen data bevatten zoals:

- Computerspecifieke informatie.Bijvoorbeeld: hardware, besturingssysteem, domein, enzovoort.
- Momentopname van de geheugeninhoud op het moment van de crash.Bijvoorbeeld: van welke databronnen werden de extracten vernieuwd, welke databronnen hadden live query's, enzovoort.
- Informatie die Bridge verwerkte op het moment van de crash, waaronder identificeerbare informatie over de klant die kan worden gebruikt om de fout te herstellen.Bijvoorbeeld: wie Bridge gebruikt met welke site, de naam van de client waarop de gebruiker was aangemeld, enzovoort.

Zie het [Tableau-privacybeleid](https://www.tableau.nl/privacy) op de website van Tableau voor meer informatie over hoe Tableau omgaat met gevoelige informatie.

### Automatische foutrapportage configureren

U kunt Bridge zodanig configureren dat er automatisch foutrapporten worden verzonden op een van twee momenten: tijdens het installatieproces van de client of direct na de installatie in de client.

#### Schakel de optie voor automatische foutrapportage in tijdens de installatie van de client

Tijdens de installatie is de optie om automatisch foutrapporten van de client te verzenden standaard geselecteerd.U kunt de selectie echter wel verwijderen.

![Een installatiescherm voor Tableau Bridge met opties om snelkoppelingen op het bureaublad te maken en foutrapportage in te schakelen.](/tableau/current/nl-nl/online/nl-nl/Img/bridge_installer_error_reporting_WOdriver.png)

#### Schakel de optie voor automatische foutrapportage in de client uit

Als u tijdens het installatieproces hebt besloten de standaardinstelling te gebruiken en later besluit dat u niet wilt dat er automatisch foutrapporten worden verzonden, kunt u de optie wijzigen in het clientmenu.

![Het instellingenmenu van Tableau Bridge biedt de mogelijkheid om foutrapporten te verzenden.](/tableau/current/nl-nl/online/nl-nl/Img/bridge_send_error_reports.png)

## Bridge installeren vanaf de opdrachtregel

U kunt de Bridge-client installeren via de opdrachtregel als u een lokale beheerder op de computer bent.

### Algemene syntaxis voor de opdrachtregel

De syntaxis voor het uitvoeren van het Bridge-installatieprogramma vanaf de opdrachtregel is als volgt:

`tableauBridge<installer_name>.exe /option1 /option2 PROPERTY1 PROPERTY2`

Een paar opmerkingen over de syntaxis:

- Het bestand `tableau<installer_name>.exe` is het client-installatieprogramma voor het product en de versie die u installeert.
- De opties geven aan hoe het installatieproces moet worden uitgevoerd.Bijvoorbeeld of er tijdens de installatie uitvoer moet worden weergegeven en of er logboekbestanden moeten worden gemaakt.
- De eigenschapinstellingen geven configuratie-instellingen aan die het installatieprogramma moet aanbrengen tijdens het installatieproces.

#### Voorbeeld van een installatieopdracht

Het volgende voorbeeld toont een installatieprogrammaopdracht met enkele opties en eigenschapinstellingen.

`TableauBridge-20232.23.0611.2007-x64.exe/quiet /passive ACCEPTEULA=1`

U moet de opdracht uitvoeren vanuit de directory waarin het .exe-bestand zich bevindt of een volledig pad opgeven naar de locatie van het .exe-bestand op de computer.Voer het installatieprogramma niet uit vanuit een gedeelde directory in uw netwerk.Download in plaats daarvan het .exe-bestand naar een directory op de computer waarop u de client wilt installeren.

### Opties en eigenschappen van het installatieprogramma

U kunt een of meer opties opgeven op de opdrachtregel voor het installatieprogramma.

#### Installatieprogrammaopties

Een paar opmerkingen over de opties: 

- Elke optie moet worden voorafgegaan door een schuine streep (/).
- Opties moeten vóór eigenschappen komen.

<table class="simple-table"><colgroup><col style="width: 25%;"><col></colgroup><tbody><tr><th>Optie</th><th>Beschrijving</th></tr><tr><td><code>quiet</code></td><td>Voer het installatieprogramma uit zonder berichten (status of installatievoortgang) en zonder gebruikersinteractie.De client wordt niet gestart nadat de installatie is voltooid.</td></tr><tr><td><code>passive</code></td><td>Voer het installatieprogramma uit en geef dialoogvensters en de installatiestatus weer.De gebruiker wordt niet om invoer gevraagd.De client wordt gestart nadat de installatie is voltooid.</td></tr><tr><td><code>norestart</code></td><td>Onderdruk eventuele pogingen tot opnieuw opstarten.Standaard vraagt het installatieprogramma dit aan u voordat de computer opnieuw wordt opgestart, tenzij u het installatieprogramma in de stille modus uitvoert.</td></tr><tr><td><code>log "<em>logfile.txt</em>"</code></td><td>Log installatie-informatie naar het opgegeven pad en bestand.Geef het pad en de bestandsnaam op, bijvoorbeeld <code>/log "c:\logs\logfile.txt"</code>.Het standaardlogboekbestand is de systeemdirectory <code>%TEMP%</code>.</td></tr><tr><td><code>repair</code></td><td>Voer het installatieprogramma uit om een bestaande installatie van Bridge te herstellen.</td></tr><tr><td><code>h</code></td><td>Help: Bevat opties en eigenschappen voor het installatieprogramma.</td></tr></tbody></table>

#### Eigenschappen van het installatieprogramma

U kunt ook een of meer eigenschappen opnemen op de opdrachtregel voor het installatieprogramma.

Enkele opmerkingen over de eigenschappen:

- Al deze eigenschappen kunnen worden gebruikt voor de eerste installatie van de client.Deze eigenschappen kunnen niet worden gebruikt om instellingen na de eerste installatie bij te werken.
- Eigenschapnamen zijn hoofdlettergevoelig.
- Er zijn geen spaties aan weerszijden van het gelijkteken.
- Elke eigenschappenset wordt begrensd door een spatie.
- Eigenschappen moet na opties worden vermeld.

<table class="simple-table" style="width: 100%;"><colgroup><col title="1" style="width: 22%;"><col title="2" style="width: 40%;"><col></colgroup><tbody><tr><th>Eigenschap</th><th>Beschrijving</th><th>Waarde</th></tr><tr><td><code>ACCEPTEULA</code></td><td>Accepteer de licentieovereenkomst voor eindgebruikers (EULA).Als u deze optie niet instelt op <code>1</code>, kan Bridge niet worden geïnstalleerd in de stille modus.</td><td>1=Accept<br>0=Don't accept (standaard)</td></tr><tr><td><code>CRASHDUMP</code></td><td>U kunt deze optie op '1' instellen om bij te dragen aan het verbeteren van Bridge door automatisch foutrapporten naar Tableau te laten verzenden wanneer de client is vastgelopen.Zie <a href="#error_reports" class="xref">Foutrapporten</a> voor meer informatie.</td><td>1=Yes (standaard)<br>0=No</td></tr><tr><td><code>DESKTOPSHORTCUT</code></td><td>Een snelkoppeling naar de desktop aanmaken.</td><td>1=Yes (standaard)<br>0=No</td></tr><tr><td><code>DRIVERDIR</code></td><td>Geef een andere installatiedirectory (een andere directory dan de standaarddirectory) op voor de databasestuurprogramma's.Met deze optie wordt de directory gemaakt en wordt er een vermelding in het register HKEY_LOCAL_MACHINE\ gemaakt.De standaardlocatie voor stuurprogramma's is C:\Program Files\Tableau\Drivers.</td><td>Een pad, zoals <code>D:\Drivers</code></td></tr><tr><td><code>INSTALLDIR</code></td><td><p>Geef een andere installatiedirectory op dan de standaard.</p><p>Als u een aangepaste directory opgeeft voor de installatielocatie en van plan bent om toekomstige releases op dezelfde locatie te installeren, moet u een versiespecifieke submap opgeven waarin de installatie moet plaatsvinden.Anders moet u eerst de vorige versie verwijderen.</p><p>Installatie van meerdere versies naast elkaar in dezelfde subdirectory wordt niet ondersteund.</p></td><td>Een pad, zoals <code>D:\Software\Tableau Bridge</code>.</td></tr><tr><td><code>SKIPAPPLICATIONLAUNCH</code></td><td>U kunt deze optie instellen op "1" om te voorkomen dat de nieuwe toepassing automatisch wordt geopend wanneer het installatieproces is voltooid.Deze optie is van toepassing op een handmatige installatie.Deze optie is niet van toepassing op stille installaties, omdat Tableau Bridge niet automatisch wordt geopend wanneer u deze optie gebruikt.</td><td>1=Yes<br>0=No (standaard)</td></tr><tr><td><code>STARTMENUSHORTCUT</code></td><td>Een Tableau Bridge-vermelding maken in het Windows-menu Start.</td><td>1=Yes (standaard)<br>0=No</td></tr></tbody></table>

## Bridge verwijderen

Hoewel het niet nodig om eerdere versies van de Bridge-client te verwijderen wanneer u een nieuwere versie installeert, kunt u Bridge 2018.2 en hoger verwijderen als u deze software niet meer nodig hebt op uw computer.

De voornaamste methode om de client te verwijderen is via het Configuratiescherm van Windows.

U kunt ook de volgende procedure volgen om Bridge vanaf de opdrachtregel te verwijderen.

1. Open de opdrachtprompt als beheerder.
2. Voer de volgende opdracht uit op de locatie waar de .exe is geïnstalleerd:
    
    `tableau<installer_name>.exe /uninstall /quiet`
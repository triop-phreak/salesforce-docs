---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bcf559072e6fa2edab9cf2471c7eade536dd3b115d6022cbe7d5979dbd55549d
title: Extra knooppunten installeren en configureren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/install_additional_nodes.md
canonical_url: https://help.tableau.com/current/server/nl-nl/install_additional_nodes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9dafde34e24ca8b0df320479a4ff263e9b2bb849b8c5a989df6d3713c2b5263f
description: Install and configure additional Tableau Server nodes for redundancy and capacity.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Extra knooppunten installeren en configureren

Nadat u Tableau Server op één computer (of knooppunt) hebt geïnstalleerd, is de server functioneel en klaar voor gebruik, maar er is geen redundantie. Als er een probleem is met een proces of een probleem met de computer zelf, is Tableau Server mogelijk niet beschikbaar. Bovendien worden alle processen op één computer uitgevoerd, waardoor er concurrentie om de bronnen op die computer kan ontstaan.

U kunt uw Tableau Server\-installatie uitbreiden door Tableau toe te voegen aan extra knooppunten, waardoor een gedistribueerde installatie ontstaat. In dit artikel worden de algemene stappen beschreven voor het installeren van Tableau Server op extra knooppunten, en er wordt vanuit gegaan dat u Tableau al op een eerste knooppunt hebt geïnstalleerd. Zie [TSM installeren](https://help.tableau.com/current/server/nl-nl/setup.htm) voor meer informatie over het installeren van Tableau op het eerste knooppunt.

Als u Tableau Server op meerdere knooppunten installeert, kunt u het beste één knooppunt tegelijk installeren en configureren. Hierdoor kunt u eventuele problemen gemakkelijker oplossen.

**Belangrijk**: u kunt extra knooppunten toevoegen en configureren wanneer u het proces volledig kunt voltooien door in behandeling zijnde wijzigingen toe te passen. Als u een knooppunt toevoegt zonder de in behandeling zijnde wijzigingen toe te passen, kunnen gebruikers zich mogelijk niet aanmelden bij Tableau Server.

## Installatielocatie

De installatielocatie voor Tableau Server moet dezelfde zijn op alle knooppunten in een cluster. Dit geldt ongeacht of u de installatie uitvoert op de standaardlocatie of op een niet-standaardlocatie.

### Het bootstrap-bestand voor het knooppunt installeren

1. Open TSM in een browser:
    
    `https://<tsm-computer-name>:8850`
    
    Zie [Aanmelden bij webgebruikersinterface van Tableau Services Manager](https://help.tableau.com/current/server/nl-nl/sign_in_tsm.htm) voor meer informatie.
2. Klik op het tabblad Configuratie en klik in het vak 'Een knooppunt toevoegen' op Bootstrap-bestand downloaden.
    
    ![Een lijst met processen en het aantal instanties in een Tableau Server-implementatie.](/tableau/current/nl-nl/server/nl-nl/Img/tsm-ui-linux-generate-bootstrap.png)
    
    Het bootstrap-bestand wordt gemaakt en naar uw lokale computer gekopieerd.
    
    Ingesloten referenties worden standaard in het bootstrap-bestand opgenomen. Als u niet wilt dat de referenties in het bootstrap-bestand worden ingesloten, schakelt u het selectievakje Tijdelijke referenties in bestand opnemen uit. Als u de mogelijkheid om ingesloten referenties op te nemen in bootstrap-bestanden voor knooppunten volledig wilt uitschakelen, kunt u een configuratieoptie voor de server instellen. Zie [features.PasswordlessBootstrapInit](https://help.tableau.com/current/server/nl-nl/cli_configuration-set_tsm.htm#pwdlessbootstrap) voor meer informatie.

### Een extra knooppunt installeren en initialiseren

Controleer voordat u begint of het bootstrap-bestand voor het knooppunt recent is. Als u bijvoorbeeld `[tsm security regenerate-internal-tokens](https://help.tableau.com/current/server/nl-nl/cli_security_tsm.htm#regenerate-tokens)` hebt uitgevoerd nadat u een bootstrap-bestand hebt gegenereerd, mislukt de initialisatie.

1. Kopieer het originele installatieprogramma dat u op de eerste computer hebt gebruikt, samen met het bootstrap-bestand dat u hebt gegenereerd, en plaats deze op een locatie die toegankelijk is vanaf de nieuwe computer waaraan u Tableau Server toevoegt. Dit kan een gekoppelde netwerkshare zijn of rechtstreeks op de nieuwe computer.
2. Als u een lokale firewall gebruikt, moet u firewallregels configureren voor alle knooppunten in het cluster. Zie [Lokale firewall configureren](https://help.tableau.com/current/server/nl-nl/requ.htm#firewall) (in het Engels) voor meer informatie.
3. Start het Tableau Server-installatieprogramma op het nieuwe knooppunt. Dit moet hetzelfde installatieprogramma zijn als dat u op het eerste knooppunt hebt uitgevoerd om Tableau Server te installeren. Accepteer de voorwaarden van de licentieovereenkomst en klik op **Volgende**.
4. De Installatielocatie moet op elk knooppunt in het cluster hetzelfde zijn.
    
    Voer de installatielocatie in of klik op Bladeren om naar de installatielocatie te navigeren. Klik op **Volgende** om door te gaan.
    
    ![](/tableau/current/nl-nl/server/nl-nl/Img/tsm-install-path.png)
5. Tijdens de installatie wordt u gevraagd een installatietype te selecteren.
    
    Selecteer Voeg een extra knooppunt toe aan de bestaande Tableau Server-cluster en klik op Volgende om door te gaan.
    
    ![](/tableau/current/nl-nl/server/nl-nl/Img/tsm-install-type-additional.png)
6. De optie **ATR gebruiken voor productactivering** die voor knooppunt 1 is ingesteld, wordt automatisch geselecteerd:
    
    **Belangrijk:** vanaf versie 2025.1.0 wordt dit scherm niet meer weergegeven. Standaard wordt de ATR-service gebruikt. Als u de oude licentieservice wilt gebruiken, moet u vanaf de opdrachtregel met behulp van de schakeloptie `ACTIVATIONSERVICE` de niet-standaardoptie opgeven om Tableau Server installeren. Zie [Switches en eigenschappen installeren voor Tableau Server](https://help.tableau.com/current/server/nl-nl/silent_installer_flags.htm) voor meer informatie
    
    ![](/tableau/current/nl-nl/server/nl-nl/Img/tsm-install-activation-type-additional.png)
    
    Klik op **Installeren** om door te gaan.
    
    Als u een prompt krijgt van Windows Defender Firewall, klik dan op Toegang verlenen. Het kan zijn dat u dit meerdere keren moet doen om de installatie te voltooien.
7. Na het kopiëren van de Tableau Server-bestanden wordt u in het installatieprogramma gevraagd om het bootstrap-bestand en de naam en het wachtwoord van de TSM-beheerder op te geven:
    
    ![Een configuratievenster met lege velden voor Bootstrap-bestand, TSM-gebruikersnaam en TSM-wachtwoord.](/tableau/current/nl-nl/server/nl-nl/Img/tsm-installer-node-config.png)
    
    Voer de locatie van het bootstrap-bestand in of klik op Bladeren om naar de locatie te navigeren. Als het bootstrap-bestand geen ingesloten referenties bevat of als deze referenties zijn verlopen, voert u de gebruikersnaam en het wachtwoord van de TSM-beheerder in. U moet de referenties invoeren van de gebruiker die u tijdens het installatieproces op het eerste knooppunt hebt gebruikt.
    
    Klik op Volgende om door te gaan.
8. Er wordt een browservenster geopend en u wordt gevraagd u aan te melden bij TSM. Voer de gebruikersnaam en het wachtwoord van de TSM-beheerder in.
    
    Als er niet automatisch een browservenster wordt geopend, open dan een venster en navigeer naar TSM:
    
    `https://<tsm-computer-name>:8850`
9. Klik in TSM op Configuratie.
    
    Er verschijnt een bericht met de mededeling dat het knooppunt is toegevoegd:
    
    ![Bericht dat aangeeft dat er een nieuw knooppunt is toegevoegd aan een cluster in Tableau Server.](/tableau/current/nl-nl/server/nl-nl/Img/tsm-ui-node-added.png)
10. Klik op Doorgaan.

### Het extra knooppunt configureren met clustercontroller

1. Open TSM in een browser:
    
    https://<tsm-computer-name>:8850
    
    Zie [Aanmelden bij webgebruikersinterface van Tableau Services Manager](https://help.tableau.com/current/server/nl-nl/sign_in_tsm.htm) voor meer informatie.
2. Klik op het tabblad Configuratie. Er moet een bericht worden weergegeven met de melding dat het nieuwe knooppunt is toegevoegd.
    
    ![Bericht dat aangeeft dat er een nieuw knooppunt is toegevoegd aan een cluster in Tableau Server.](/tableau/current/nl-nl/server/nl-nl/Img/tsm-ui-node-added.png)
    
    Klik op Doorgaan om het bericht te negeren.
3. Clustercontroller maakt deel uit van de minimale topologie en is al geselecteerd. Op elk knooppunt moet clustercontroller worden uitgevoerd.
    
    Als u alleen de minimale topologie voor het knooppunt wilt instellen, gaat u naar stap 4 hieronder. U kunt dit doen als u extra knooppunten wilt toevoegen en nog niet klaar bent om dit knooppunt verder te configureren dan het minimum.
    
    Als u extra processen aan de minimale topologie wilt toevoegen, geeft u de processen op die op het knooppunt moeten worden uitgevoerd. U kunt dit doen door de gewenste processen te selecteren of door het aantal processen op te geven dat op het knooppunt moet worden uitgevoerd.
    
    Als u bijvoorbeeld een gateway en twee instanties van de Backgrounder aan het knooppunt wilt toevoegen:
    
    1. Selecteer Poort.
    2. Stel het aantal voor Backgrounder in op 2.
        
        Als u Backgrounder aan een knooppunt toevoegt, wordt er ook een instantie van Data Engine toegevoegd als die nog niet op het knooppunt aanwezig is.
    
    De specifieke processen en het aantal processen die u instelt, zijn afhankelijk van de omgeving en behoeften van uw organisatie. Sommige processen worden automatisch toegevoegd wanneer u een ander proces toevoegt. Zie [Knooppunten configureren](https://help.tableau.com/current/server/nl-nl/config_nodes.htm) en [Tableau Server-processen](https://help.tableau.com/current/server/nl-nl/processes.htm) voor meer informatie.
    
    **Opmerking:** in de TSM-web-UI bent u beperkt tot maximaal 8 instanties van processen waar u het aantal instanties kunt selecteren. Als u meer instanties wilt configureren, gebruikt u de opdrachtregel en de opdracht `TSM topology set-process` . Zie [tsm topology set-process](https://help.tableau.com/current/server/nl-nl/cli_topology_tsm.htm#TSMSetProcess) voor meer informatie.
4. Klik op Lopende wijzigingen boven aan de pagina:
    
    ![De werkbalk van Tableau Server Manager geeft aan dat er wijzigingen in behandeling zijn.](/tableau/current/nl-nl/server/nl-nl/Img/tsm-ui-pending-changes-btn.png)
    
    Als u een cluster met drie of meer knooppunten configureert, wordt er een waarschuwing voor het coördinatieservice-ensemble weergegeven. U kunt doorgaan. U gaat een coördinatieservice-ensemble in een aparte stap implementeren.
5. Klik op Wijzigingen toepassen en opnieuw starten en Bevestigen om het opnieuw starten van Tableau Server te bevestigen.
    
    Nadat Tableau Server opnieuw is gestart, wordt het knooppunt opgenomen in de minimaal vereiste topologie, met eventuele aanvullende processen die u hebt geconfigureerd.

**Opmerking:** Deze methode van installeren via de opdrachtregel vereist dat u op elk extra knooppunt Windows-omgevingsvariabelen instelt voor de gebruikersnaam en het wachtwoord van een beheerder op het eerste knooppunt. Zie [Automatische installatie van Tableau Server](https://help.tableau.com/current/server/nl-nl/automated_install_windows.htm) voor een alternatieve methode om de installatie van Tableau Server te automatiseren zonder niet-versleutelde referenties op te nemen.

### Het bootstrap-bestand voor het knooppunt installeren

Om Tableau Server op extra computers te installeren, gebruikt u hetzelfde installatieprogramma als voor het eerste knooppunt, samen met een 'bootstrap'-bestand dat u op het eerste knooppunt genereert.

**Belangrijk**: het bootstrap-bestand bevat een kopie van het primaire sleutelopslagbestand dat wordt gebruikt voor het coderen van configuratiegeheimen. Het bestand kan ook ingesloten referenties bevatten die geldig zijn voor een vooraf bepaalde tijdsduur (zie [tabadmincontroller.auth.expiration.minutes](https://help.tableau.com/current/server/nl-nl/cli_configuration-set_tsm.htm#tabadminctrlrauthexpire)) en die als sessiecookies dienen. Wij raden u ten zeerste aan aanvullende maatregelen te nemen om het bootstrap-bestand te beveiligen.

1. Nadat u Tableau Server op het eerste knooppunt hebt geïnstalleerd, genereert u het bootstrap-bestand voor het knooppunt.
2. Open op het eerste knooppunt een opdrachtprompt als beheerder.
3. Typ deze opdracht om het bootstrap-bestand te genereren:
    
    `tsm topology nodes get-bootstrap-file --file <path\file>.json`
    
    Ingesloten referenties worden standaard in het bootstrap-bestand opgenomen. Als u niet wilt dat het bootstrap-bestand referenties bevat, gebruikt u de optie `-nec` of `--no-embedded-credentials`:
    
    `tsm topology nodes get-bootstrap-file --file <path\file>.json --no-embedded-credentials`.
    
    Als u de mogelijkheid om ingesloten referenties op te nemen in bootstrap-bestanden voor knooppunten volledig wilt uitschakelen, kunt u een configuratieoptie voor de server instellen. Zie [features.PasswordlessBootstrapInit](https://help.tableau.com/current/server/nl-nl/cli_configuration-set_tsm.htm#pwdlessbootstrap) voor meer informatie.

### Een extra knooppunt installeren en initialiseren

1. Kopieer het originele installatieprogramma dat u op de eerste computer hebt gebruikt, samen met het bootstrap-bestand dat u hebt gegenereerd, en plaats deze op een locatie die toegankelijk is vanaf de nieuwe computer waaraan u Tableau Server toevoegt. Dit kan een gekoppelde netwerkshare zijn of rechtstreeks op de nieuwe computer.
2. Als u een lokale firewall gebruikt, moet u firewallregels configureren voor alle knooppunten in het cluster. Zie [Lokale firewall configureren](https://help.tableau.com/current/server/nl-nl/requ.htm#firewall) (in het Engels) voor meer informatie.
3. Start het Tableau Server-installatieprogramma op het nieuwe knooppunt. Dit moet hetzelfde installatieprogramma zijn als dat u op het eerste knooppunt hebt uitgevoerd om Tableau Server te installeren.
    
    TableauServer-64bit-<version>.exe /silent ACCEPTEULA=1 EMBEDDEDCREDENTIAL=1 BOOTSTRAPFILE="path\\bootstrapfile"
    
    Zie [Switches en eigenschappen installeren voor Tableau Server](https://help.tableau.com/current/server/nl-nl/silent_installer_flags.htm) voor meer informatie over schakelopties die u met het installatieprogramma kunt gebruiken.

### Het extra knooppunt configureren

**Opmerking:** dit eenvoudige voorbeeld laat zien hoe u de topologie op een knooppunt instelt. Zie [Voorbeeld: een cluster met drie knooppunten voor een hoge beschikbaarheid installeren en configureren](https://help.tableau.com/current/server/nl-nl/distrib_ha_install_3node.htm) voor een gedetailleerder, werkend voorbeeld met meerdere knooppunten.

Stel op het initiële (oorspronkelijke) knooppunt de topologie voor het nieuw toegevoegde knooppunt in. In de topologie geeft u op welke processen op het knooppunt moeten worden uitgevoerd en hoeveel instanties van elk proces moeten worden uitgevoerd. De topologie voor het knooppunt is afhankelijk van uw omgeving en de behoeften van uw organisatie. Hieronder staan slechts voorbeelden van het instellen van de topologie.

1. Open een opdrachtprompt op het initiële (oorspronkelijke) knooppunt.
2. Haal de knooppunt-ID voor het nieuwe knooppunt op:
    
    tsm topology list-nodes -v
    
    De optie `-v` geeft een overzicht van de knooppunten en de processen die ze momenteel uitvoeren. U kunt het zojuist toegevoegde knooppunt herkennen omdat er nog geen processen actief zijn.
3. Geef de afzonderlijke processen op die op dit knooppunt moeten worden uitgevoerd.
    
    Doe dit met de volgende opdracht:
    
    `tsm topology set-process -n <nodeID> -pr <processname> -c <n>`
    
    U moet aan elk knooppunt een exemplaar van de clustercontroller toevoegen.
    
    Als u bijvoorbeeld de clustercontroller, twee instanties van de Backgrounder en een gateway aan knooppunt2 wilt toevoegen:
    
    tsm topology set-process -n node2 -pr clustercontroller -c 1
    tsm topology set-process -n node2 -pr backgrounder -c 2
    tsm topology set-process -n node2 -pr gateway -c 1
    
    De specifieke processen en het aantal processen die u instelt, zijn afhankelijk van de omgeving en behoeften van uw organisatie. Sommige processen worden automatisch toegevoegd wanneer u een ander proces toevoegt. Zie [Knooppunten configureren](https://help.tableau.com/current/server/nl-nl/config_nodes.htm) en [Tableau Server-processen](https://help.tableau.com/current/server/nl-nl/processes.htm) voor meer informatie.
4. Pas de knooppuntconfiguratie toe. Als voor de in behandeling zijnde wijzigingen de server opnieuw moet worden opgestart, geeft de opdracht `pending-changes apply` een prompt weer om u te laten weten dat de server opnieuw wordt gestart. Deze prompt verschijnt ook als de server is gestopt, maar in dat geval vindt er geen herstart plaats. U kunt de prompt onderdrukken met de optie `--ignore-prompt`, maar dit verandert niets aan het herstartgedrag. Als opnieuw opstarten niet nodig is voor de wijzigingen, worden de wijzigingen zonder waarschuwing van een prompt toegepast. Zie [tsm pending-changes apply](https://help.tableau.com/current/server/nl-nl/cli_pending-changes.htm#pending-changes-apply) voor meer informatie.
    
    `tsm pending-changes apply`
    
    Als u een cluster met drie of vijf knooppunten hebt geïmplementeerd, wordt een waarschuwing weergegeven over het implementeren van een coördinatieservice-ensemble. Als dit de enige waarschuwing is, kunt u deze veilig negeren met de optie `--ignore-warnings` om de configuratiewijzigingen toe te passen ondanks de waarschuwing.
    
    ```
    tsm pending-changes apply --ignore-warnings
    ```

## Stuurprogramma's installeren

U moet stuurprogramma's installeren, zodat Tableau Server verbinding met data kan maken en extracties kan uitvoeren. Installeer deze stuurprogramma's op knooppunten waarop een van de volgende processen wordt uitgevoerd:

- VizQL Server (vizqlserver)
- Toepassingsserver (Vizportal)
- Data Server (dataserver)
- Backgrounder (backgrounder)

### Stuurprogramma's en beheerweergaven

Als u de ingebouwde beheerweergaven in Tableau Server wilt gebruiken, moet u ook het PostgreSQL-stuurprogramma installeren op alle knooppunten waarop een van de bovenstaande processen wordt uitgevoerd.

Zie [Databasestuurprogramma's](https://help.tableau.com/current/server/nl-nl/dbdriver.htm) voor meer informatie.

## Resource Monitoring Tool van Tableau Agent installeren

Als u gebruikmaakt van Resource Monitoring Tool om de prestaties van Tableau Server te bewaken, moet u bij het toevoegen van een nieuw knooppunt ook de Resource Monitoring Tool installeren. Zie [Wijzigingen in Tableau Servertopologie](https://help.tableau.com/current/server/nl-nl/rmt-tableau-server-topology-changes.htm) voor meer informatie.
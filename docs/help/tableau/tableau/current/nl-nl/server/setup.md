---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a6908ecf6b51c1c719ab9d1b6ddf2d41f030f953a2b7e9740e380ce57835c207
title: TSM installeren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/setup.md
canonical_url: https://help.tableau.com/current/server/nl-nl/setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e3a76ea32428c5ad18e7e196a00d3fe1de55e54c0eb9f7e3e32e40f0919775da
description: Install Tableau Services Manager (TSM) and Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# TSM installeren

Dit onderwerp begeleidt u door het installatie- Tableau Server Tableau Service Manager (TSM).

**Belangrijk:** installeer geen bètaversie van Tableau Server in uw productieomgeving. U mag ook nooit een productie Tableau Server\-installatie herstellen met behulp van een back-up van een bètaversie.

## Vereisten

Bekijk voordat u verdergaat het onderwerp [Voor de installatie...](https://help.tableau.com/current/server/nl-nl/requ.htm).

## Installatie uitvoeren

Nadat u het installatiebestand van Tableau Server hebt gedownload, volgt u de onderstaande instructies om de server te installeren.

**Belangrijk:** installeer geen bètaversie van Tableau Server in uw productieomgeving. U mag ook nooit een productie Tableau Server\-installatie herstellen met behulp van een back-up van een bètaversie.

1. Meld u aan als gebruiker met beheerdersrechten op de computer waarop u Tableau Server wilt installeren en dubbelklik op het installatiebestand.
2. Volg de instructies op het scherm om de installatie te voltooien en de toepassing te installeren.
    
    ![Image van de installatie waarmee u het bestandspad kunt wijzigen](/tableau/current/nl-nl/server/nl-nl/Img/tsm-install-path.png)
    
    Het standaardinstallatiepad is `C:\Program Files\Tableau\Tableau Server\<version>`. Het installatieprogramma geeft het installatiepad weer zonder de versie, zoals dit: `C:\Program Files\Tableau\Tableau Server`. U kunt een andere locatie kiezen, inclusief een andere schijf, door naar een nieuw pad te bladeren of dit te typen. Houd er rekening mee dat als u naar een locatie bladert, het installatieprogramma `\Tableau Server` toevoegt aan het einde van het pad. U kunt dit verwijderen als het niet de gewenste locatie is.
    
    Als u een upgrade uitvoert van Tableau Server versie 2018.1 of eerder en Tableau is geïnstalleerd op een locatie die niet de standaardlocatie is, moet u de locatie van uw bestaande versie opgeven. De upgrade-stappen variëren afhankelijk van uw doelversie en installatielocatie. Raadpleeg [Overzicht Tableau Server-upgrade](https://help.tableau.com/current/server/nl-nl/upgrade.htm) voor informatie over hoe u uw upgrade-stappen kiest.
    
    **Opmerking:** Als u een prompt krijgt van Windows Defender Firewall, klik dan op Toegang verlenen. Het kan zijn dat u dit meerdere keren moet doen om de installatie te voltooien.
3. Klik op Volgende.
    
    ![Image van de installatie waarmee u het installatietype kunt wijzigen](/tableau/current/nl-nl/server/nl-nl/Img/tsm-install-type.png)
    
    Op de pagina Serverinstallatietype kunt u opgeven of u het eerste knooppunt van een serverinstallatie installeert, of extra knooppunten in een installatie met meerdere knooppunten. U hoeft deze standaardinstelling (Een nieuwe Tableau Server-installatie maken.) niet te wijzigen, tenzij u een Tableau Server met meerdere knooppunten installeert. Zie [Extra knooppunten installeren en configureren](https://help.tableau.com/current/server/nl-nl/install_additional_nodes.htm) als u een Tableau Server met meerdere knooppunten installeert.
4. Klik op Volgende.
    
    **Belangrijk:** vanaf versie 2025.1.0 wordt dit scherm niet meer weergegeven. Standaard wordt de ATR-service gebruikt. Als u de oude licentieservice wilt gebruiken, moet u vanaf de opdrachtregel met behulp van de schakeloptie `ACTIVATIONSERVICE` de niet-standaardoptie opgeven om Tableau Server installeren. Zie [Switches en eigenschappen installeren voor Tableau Server](https://help.tableau.com/current/server/nl-nl/silent_installer_flags.htm) voor meer informatie
    
    ![Image van de installatie waarmee u het installatietype kunt wijzigen](/tableau/current/nl-nl/server/nl-nl/Img/tsm-install-activation-type.png)
    
    Selecteer op de pagina Type productactivering of u de ATR-service (authorization-to-run) van Tableau wilt gebruiken om Tableau Server te activeren (standaardinstelling) en klik vervolgens op Installeren. Zie [Tableau Server activeren met behulp van de ATR-service (authorization-to-run)](https://help.tableau.com/current/server/nl-nl/atr_service.htm) voor meer informatie over de Tableau ATR-service.
5. Klik op Afronden nadat de installatie is voltooid. Vervolgens wordt de TSM-configuratiewebpagina geopend op de computer waarop u Tableau Server installeert.
    
    Als u tekens moet ondersteunen die niet tot de set Latin-1 behoren, installeert u de Windows-taalpakketten via Configuratiescherm > Regionale en taalopties. De taalpakketten moeten op de initiële server en eventuele extra knooppunten worden geïnstalleerd.

### Tableau Server Installeren

1. Open een opdrachtprompt als gebruiker met beheerdersrechten op de computer waarop u Tableau Server wilt installeren.
2. Download het installatieprogramma van de pagina [Tableau Server-downloads](https://www.tableau.com/nl-nl/support/releases/server/).
3. Navigeer naar de directory waar u het installatieprogramma hebt gekopieerd.
4. Voer het installatieprogramma uit vanaf de opdrachtregel met behulp van de eigenschappen `/silent flag` (wordt onbeheerd en stil uitgevoerd, zonder gebruikersinterface-prompts), `ACCEPTEULA` (accepteer de licentieovereenkomst voor eindgebruikers) en `ACTIVATIONSERVICE` (gebruik Server ATR om te activeren Tableau Server):
    
    TableauServer-64bit-<version>.exe /silent ACCEPTEULA=1 ACTIVATIONSERVICE="1"
    
    **Opmerking:** er is een aantal verschillende installatieopties die u tijdens de CLI-installatie kunt opgeven, bijvoorbeeld om het installatie- en logboekpad te wijzigen of om de TSM-controllerpoort op te geven. Voor een volledige lijst met schakelaars die u tijdens de CLI-installatie kunt opgeven, raadpleegt u [Switches en eigenschappen installeren voor Tableau Server](https://help.tableau.com/current/server/nl-nl/silent_installer_flags.htm).
5. Sluit het opdrachtvenster en open een nieuw venster. Controleer vervolgens of TSM is geïnstalleerd en actief is:
    
    tsm status -v
    
    De status is `STOPPED` maar de tsm-specifieke processen worden uitgevoerd:
    
    node1: localhost
    Status: STOPPED
    'Tableau Server Coordination Service 0' is running.
    'Tableau Server Administration Agent 0' is running.
    'Tableau Server Administration Controller 0' is running.
    'Tableau Server License Manager 0' is running.
    'Tableau Server Client File Service 0' is running.

### Tableau Server configureren voor een forward-proxy

Als uw organisatie een forward-proxy-oplossing gebruikt voor toegang tot internet, configureer dan Tableau Server voor het gebruik van de proxyserver. Tableau Server heeft toegang tot internet nodig voor kaartdata en voor standaardlicentiefunctionaliteit.

We raden aan om Tableau Server op dit punt van het installatieproces te configureren voor een forward-proxy-oplossing. Zie [Tableau Server configureren op Windows voor gebruik met een forward-proxy](https://help.tableau.com/current/server/nl-nl/proxy.htm#Configure4-win-forward-proxy).

## Volgende stap

- [Tableau Server activeren en registreren](https://help.tableau.com/current/server/nl-nl/activate.htm)
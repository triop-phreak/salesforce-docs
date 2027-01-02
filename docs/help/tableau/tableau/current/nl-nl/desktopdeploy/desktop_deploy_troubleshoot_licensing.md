---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 656858363e80a4e383854028a7cd8bfa0bea060808dfd41a0bd828b499efd1de
title: Problemen met uw Tableau Desktop- of Tableau Prep Builder-licenties oplossen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/desktopdeploy/desktop_deploy_troubleshoot_licensing.md
canonical_url: https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_troubleshoot_licensing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e2d4cc682a070711ab546ab5b4835390a1ea5b5c1347ff964999175e98db72f6
description: Troubleshoot Tableau Desktop and Prep Builder licensing and activation errors.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Doorgaan naar hoofdinhoud](#main-content)

# Problemen met uw Tableau Desktop- of Tableau Prep Builder-licenties oplossen

Wanneer u Tableau Desktop of Tableau Prep Builder activeert, verloopt de activering mogelijk niet altijd precies zoals gepland. In dit artikel vindt u informatie over het oplossen van eventuele problemen en suggesties voor het oplossen ervan.

De stappen voor probleemoplossing in dit onderwerp zijn alleen van toepassing op Tableau Desktop en Tableau Prep Builder _wanneer deze met een productcode zijn geactiveerd_.

Problemen met andere licentiescenario's oplossen:

- Activeringen van licentiebeheer op basis van inloggen (LBLM)
    
    De stappen voor probleemoplossing zijn niet van toepassing op activeringen van licentiebeheer op basis van inloggen (LBLM).

- LBLM op Tableau Cloud
    
    Zie [Licentiemodellen begrijpen](https://help.tableau.com/current/online/nl-nl/license_product_keys.htm) in het Tableau Cloud-hulpsysteem voor meer informatie over LBLM in Tableau Cloud. Zie [Problemen met LBLM-licenties oplossen](https://help.tableau.com/current/online/nl-nl/license_lblm.htm#troubleshooting) in het Tableau Cloud-hulpsysteem voor probleemoplossing met licentiebeheer op basis van inloggen in Tableau Cloud.
- LBLM op Tableau Server
    
    - Zie [Problemen met LBLM-licenties oplossen](https://help.tableau.com/current/server-linux/nl-nl/license_lblm.htm#troubleshooting) in het hulpsysteem van Tableau Server op Linux voor het oplossen van problemen met licentiebeheer op basis van inloggen in Tableau Server op Linux.
    - Zie [Problemen met LBLM-licenties oplossen](https://help.tableau.com/current/server/nl-nl/license_lblm.htm#troubleshooting) in het hulpsysteem van Tableau Server op Windows voor probleemoplossing met licentiebeheer op basis van inloggen in Tableau Server op Windows.

- Licentieverlening voor virtuele desktops
    
    Zie [Problemen met virtuele desktop oplossen](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_license_deactivate.htm#troubleshoot_atr) voor het oplossen van problemen met licentieverlening voor virtuele desktops.

## De knowledgebase doorzoeken voor ondersteuning

Om snel een antwoord op uw vragen te vinden, kunt u zoeken in de knowledgebase. De knowledgebase bevat methoden voor het oplossen van problemen die u kunt gebruiken om problemen op te lossen. Bovendien vindt u hier beschrijvingen van oplossingen voor bekende problemen en antwoorden op veelgestelde vragen.

1. Ga naar de [Knowledgebase](https://www.tableau.com/nl-nl/support/knowledgebase) om te zoeken naar artikelen over het oplossen van problemen.
2. Doorzoek de beste bronnen op basis van product of selecteer Vraag het Agentforce en typ uw vragen in natuurlijke taal.
    
    ![Een webpagina met Agentforce AI en een tekstvak waarin u een vraag kunt typen.](/tableau/current/nl-nl/desktopdeploy/nl-nl/Img/desktop_deploy_kb_agent_search.png)

## Fouten met FLEXNet-licentieverlening verhelpen bij het activeren of openen van Tableau Desktop of Tableau Prep Builder

Als de Tableau-licentieverlening de productcode niet kan lezen of openen, ziet u mogelijk een van de volgende fouten:

- Geen licentie gevonden voor 'TableauDesktop'
- Kan licentie niet toevoegen
- Functie flxActCommonLicSpcPopulateFromTS heeft fout 50030, 71521, 0 geretourneerd
- FLEXNet-licentieservice is niet aanwezig
- Functie flxActAppActivationSend heeft fout (0,0,0) geretourneerd

Om de probleemoplossing voor de fout te starten en deze te verhelpen, volgt u de stappen in deze sectie in de aangegeven volgorde.

**1\. Controleer de datum en tijd van het systeem**

Controleer of de datum en tijd op uw computer op de huidige datum staan ingesteld. Als de klok op uw computer is ingesteld op een datum vóór de huidige datum, kan Tableau niet worden geactiveerd.

**2\. Controleer of de FLEXNet-licentieverlening is geïnstalleerd**

Wanneer u Tableau Desktop installeert, wordt de FLEXNet-licentieverlening automatisch geïnstalleerd. Zonder deze service werkt Tableau niet. Wanneer u Tableau Desktop op de Mac installeert, wordt u mogelijk gevraagd uw wachtwoord in te voeren om het installatieprogramma toestemming te geven om FLEXNet te installeren. Voor Windows wordt de toestemming om FLEXNet te installeren afgeleid van de instellingen van het gebruikersaccount.

Voer de volgende stappen uit om te controleren of de licentieverlening correct op uw computer is geïnstalleerd:

**Windows**

1. Navigeer naar de volgende map:
    
    `C:\Program Files\Common Files\Macrovision Shared\FlexNet Publisher`
2. Controleer of de FNPLicensingService-toepassing zich in de map bevindt.
    
    Als de FLEXNet-licentieverlening niet is geïnstalleerd, probeer Tableau Desktop dan opnieuw te installeren of controleer de machtigingsinstellingen van uw gebruikersaccount.

**Mac**

1. Start de Terminal-toepassing.
2. Typ de volgende opdracht om de inhoud van de FLEXNet-directory weer te geven:
    
    `ls '/Library/Application Support/FLEXnet Publisher/Service/11.16.2/FNPLicensingService'`
    
    Als de opdracht niets of het bericht `No such file or directory` retourneert, is de licentieverlening niet geïnstalleerd. Zie [Fout: "De FLEXNet-licentieservice is niet aanwezig op het systeem" Activeren op Mac](https://help.salesforce.com/s/articleView?id=001473989&type=1) in de Salesforce-knowledge base (in het Engels) voor informatie over hoe u de FLEXNet-licentieservice handmatig kunt installeren.

**3\. Controleren of de FLEXNet-licentieverlening actief is**

Als u hebt vastgesteld dat de FLEXNet-licentieverlening is geïnstalleerd, controleer dan of de licentieverlening actief is. Als dit niet het geval is, moet u de service mogelijk handmatig starten. Als u de service wilt starten, voert u de onderstaande stappen voor uw specifieke besturingssysteem uit en start u Tableau Desktop opnieuw op.

**Windows**

1. Open via het Windows-startmenu services.msc.
2. Controleer in het dialoogvenster Services of de status voor de FLEXNet-licentieverlening is Gestart.
    
    Als de optie Begin grijs is, klikt u met de rechtermuisknop op FLEXNet-licentieverlening in de lijst en selecteert u Eigenschappen. Klik op het tabblad Algemeen op Start en klik dan op OK om het dialoogvenster te sluiten.

**Mac**

1. Start de Terminal-toepassing.
2. Zo navigeert u naar de FLEXNet-directory:
    
    `'/Applications/Tableau Desktop <Tableau version.app>/Contents/Frameworks/FlexNet/'custactutil -view`
    
    Bijvoorbeeld: `'/Applications/Tableau Desktop 2021.3.app/Contents/Frameworks/FlexNet/'custactutil -view`
3. Controleer of de FLEXNet-licentieverlening wordt uitgevoerd. U zou `Trust Flags = FULLY TRUSTED` en `Status = ENABLED` moeten zien.
    
    ![Informatie over de FlexNet-licentieservice toont dat de vertrouwensvlaggen VOLLEDIG VERTROUWD zijn en de status INGESCHAKELD is](/tableau/current/nl-nl/desktopdeploy/nl-nl/Img/Desktop_flexnetlicense.png)
4. Gebruik daarna de volgende opdracht om de uitvoer op te slaan in een bestand op uw desktop:
    
    `/Applications/Tableau\ Desktop\ <Tableau version.app>/Contents/Frameworks/FlexNet/custactutil -view > /users/$(whoami)/Desktop/licresults.txt`
    
    Als de FLEXNet-service niet actief is, is het FLEXNet-pakket mogelijk niet geïnstalleerd, niet leesbaar voor de computer waarop Tableau Desktop wordt uitgevoerd of is Tableau Desktop geïnstalleerd op een ander volume dan het standaardvolume. Probeer de volgende stappen om de FLEXnet-map opnieuw op te bouwen:
    
    1. Sluit alle instanties van Tableau Desktop.
    2. Druk op de desktop van macOS X op Command+Shift+G.
    3. Voer in het dialoogvenster Naar map het volgende in: /Library/Preferences/FLEXnet Publisher/
    4. Wijzig de naam van de FLEXnet-map door '\_backup' toe te voegen.
    5. Start Tableau Desktop en activeer uw productcode.
        
        Als dit niet lukt, probeert u Tableau Desktop opnieuw te installeren. Als het probleem hiermee nog steeds niet is opgelost, neemt u contact op met de [Technische ondersteuning](http://www.tableau.com/nl-nl/support/request).
    
    Als Tableau Desktop is geïnstalleerd op een niet-standaard of secundair volume, verplaatst u de FNPLicensingService handmatig naar de hoofdbibliotheekdirectory aan de hand van de volgende stappen:
    
    1. Zoek in Finder naar het bestand FNPLicensingService in de map /Library/Application Support/FLEXnet Publisher/Service/<versienummer>/ op hetzelfde volume als waarop Tableau Desktop is geïnstalleerd.
    2. Kopieer de FNPLicensingService naar de hoofdbibliotheek van het systeem en maak de volgende mappen: /Library/Application Support/FLEXnet Publisher/Service/<versienummer>
    3. Nadat het bestand op de juiste locatie is geplaatst, start en activeert u Tableau Desktop.

**4\. Vertrouwde opslag repareren**

Als u een fout blijft zien hoewel de FlexNet-licentieservice geïnstalleerd en actief is, is er mogelijk een probleem met de Tableau-productcodegegevens. Voer de volgende stappen uit om de belangrijkste informatie te herstellen die zich in de vertrouwde opslag is opgeslagen.

**Opmerking:** Om deze stappen uit te voeren, hebt u toegang nodig tot het klantactiveringsprogramma in de prullenbak. Als de opdrachten voor Flexera niet werken, kunt u geen `LicResults.txt`\-bestand maken.

**Windows**

1. Open een opdrachtvenster en navigeer naar de map waar het klantactiveringsprogramma zich bevindt. Bijvoorbeeld:
    
    `cd "C:\Program Files\Tableau\Tableau _<version>_\bin"`
    
    `_<version>_` is de Tableau-productversie die u hebt geïnstalleerd.
2. Typ de volgende opdracht:
    
    `custactutil –localrepair`
3. Start Tableau op.
    
    Als de reparatie niet succesvol is, typt u de volgende opdracht om een `LicResults.txt`\-bestand te maken:
    
    `custactutil -view >LicResults.txt`
    
    Neem contact op met de [technische ondersteuning](http://www.tableau.com/nl-nl/support/request) en verstrek het bestand `LicResults.txt` dat u hebt gemaakt.

**Mac**

1. Start de Terminal-toepassing.
2. Zo navigeert u naar de FLEXNet-directory:
    
    `cd /Applications/Tableau Desktop <version>.app>/Contents/Frameworks/Flexnet`
3. Voer de volgende opdracht in:
    
    `./custactutil -localrepair`
4. Start Tableau op.

Als de reparatie niet succesvol is, typt u de volgende opdracht om een `LicResults.txt`\-bestand te maken:

`./custactutil -view > /users/<username>/licresults.txt`

Neem contact op met de [technische ondersteuning](http://www.tableau.com/nl-nl/support/request) en verstrek het bestand `LicResults.txt` dat u hebt gemaakt.

**Opmerking**: verwijder de Flexera-map en open het bureaublad opnieuw om deze map opnieuw te maken voordat u contact opneemt met de technische ondersteuning.

## Activeringsfouten oplossen met activeringsafsluitcodes

Wanneer u Tableau en de optie `-activate` start, retourneert het activeringsproces statusinformatie door de omgevingsvariabele `ERRORLEVEL` op een afsluitcode in te stellen. Als de activering is gelukt, is de afsluitcode van de Tableau-applicatie `0` (nul). In de onderstaande tabel vindt u de afsluitcodes van het activeringsproces en hun betekenis.

Als de activering mislukt, kunt u de foutinformatie ook vinden in het Tableau-logboek. Logboeken worden in de map `Logs` van de map `My Tableau Repository` onder de map `Documents` van de huidige gebruiker opgeslagen. Bijvoorbeeld:

`/Users/_<user_>/Documents/My Tableau Repository/Logs`

Het volgende voorbeeldscript laat zien hoe u Tableau Desktop voor Windows activeert en op specifieke fouten kunt controleren, zoals een ongeldige productcode (536871018) en algemene licentieproblemen (536871012).

@echo off
start/wait tableau.exe -activate  _<product\_key>_
if %errorlevel% EQU 536871018 (ECHO TABLEAU\_ERROR\_LICENSING\_INVALID\_KEY)
if %errorlevel% EQU 536871012 (ECHO TABLEAU\_ERROR\_LICENCING\_GENERAL)
if %errorlevel% EQU 0 (ECHO SUCCESS)

| Afsluitcode | Bericht | Waarde |
| --- | --- | --- |
| `536871012` | `TABLEAU_ERROR_LICENSING_GENERAL` | Er is een onbekende fout opgetreden bij de licentieverlening. |
| `536871013` | `TABLEAU_ERROR_LICENSING_INTERNAL` | Het product kan niet worden gestart vanwege een interne licentiefout. |
| `536871014` | `TABLEAU_ERROR_LICENSING_SETUP` | Het product kan niet worden gestart vanwege een interne licentiefout. |
| `536871015` | `TABLEAU_ERROR_LICENSING_CONNECT` | Er is een fout opgetreden bij het contact maken met de Tableau-licentieserver. |
| `536871017` | `TABLEAU_ERROR_LICENSING_ACTIVATION_ASR` | Er is een fout opgetreden tijdens het activeren van de ASR. |
| `536871016` | `TABLEAU_ERROR_LICENSING_ACTIVATION_GENERAL` | Activering mislukt. Probeer het opnieuw. |
| `536871018` | `TABLEAU_ERROR_LICENSING_ACTIVATION_INVALID_KEY` | Ongeldige productcode. |
| `536871019` | `TABLEAU_ERROR_LICENSING_ACTIVATION_OFFLINE` | Kan de offline activering niet voltooien. |
| `536871020` | `TABLEAU_ERROR_LICENSING_ACTIVATION_INVALID_MODEL` | Er is een fout geretourneerd door de licentieserver. Bekijk het Tableau-logboek voor meer informatie. |
| `536871033` | `TABLEAU_ERROR_LICENSING_ACTIVATION_MAX_EXTRA_ACTIVATIONS` | Het activeren van de licentie is mislukt omdat u de activeringslimiet voor deze licentie hebt bereikt. |
| `536871022` | `TABLEAU_ERROR_LICENSING_UNLICENSED_GENERAL` | Er is een onbekende fout opgetreden bij het verwijderen van de licentie. Controleer uw productcode of neem contact op met de ondersteuning. |
| `536871023` | `TABLEAU_ERROR_LICENSING_UNLICENSED_NONE_FOUND` | Geen licenties gevonden. |
| `536871024` | `TABLEAU_ERROR_LICENSING_UNLICENSED_EXPIRED` | Er zijn alleen verlopen productcodes gevonden. |
| `536871025` | `TABLEAU_ERROR_LICENSING_UNLICENSED_EXPIRED_TRIAL` | Uw proefversie voor deze versie is geëindigd. |
| `536871026` | `TABLEAU_ERROR_LICENSING_UNLICENSED_EXPIRED_SUBSCRIPTION` | De productcode is verlopen. |
| `536871027` | `TABLEAU_ERROR_LICENSING_UNLICENSED_EXPIRED_MAINTENANCE` | Onderhoud is verlopen. |
| `536871028` | `TABLEAU_ERROR_LICENSING_RESYNC_GENERAL` | Uw productcodes konden niet gesynchroniseerd worden. |
| `536871029` | `TABLEAU_ERROR_LICENSING_REGISTRATION_GENERAL` | Er is een fout opgetreden tijdens de productregistratie. |
| `536871030` | `TABLEAU_ERROR_LICENSING_SERVICE_INSTALL` | Er is een onbekende fout opgetreden bij de licentieverlening. |
| `536871031` | `TABLEAU_ERROR_LICENSING_SERVICE_UNINSTALL` | Er is een onbekende fout opgetreden bij de licentieverlening. |

## Problemen met toegang tot de licentieserver oplossen

Alle omgevingen waarvoor een speciale configuratie vereist is (bijvoorbeeld een lijst met veilige statische IP-adressen) om toegang te krijgen `licensing.tableau.com` of `atr.licensing.tableau.com`, moeten worden bijgewerkt voordat u een Tableau-productcode kunt activeren, vernieuwen of deactiveren.

Zo kunt u achterhalen of dit het probleem is:

1. Navigeer in een webbrowser naar de volgende adressen:
    
    - `https://licensing.tableau.com/_status/healthz`
    - `https://atr.licensing.tableau.com/_status/healthz`
    
    Er zou een "OK"-bericht op de pagina moeten verschijnen.
2. Als u dit niet ziet, moet u mogelijk uw lokale omgeving bijwerken om toegang te krijgen tot de licentieservices. Zie de [Tableau Community](https://community.tableau.com/s/question/0D54T00000C6VDSSA3/important-tableau-licensing-server-is-moving) voor meer informatie.

Zie [Vereiste adressen, proxy's en poorten](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_proxy.htm) voor meer informatie over internetadreseisen voor Tableau Desktop en Tableau Prep Builder.

## Problemen met licentierapportage oplossen (alleen Tableau Desktop)

Wanneer Tableau Server- en Tableau Desktop\-instanties correct zijn geconfigureerd, is informatie over het licentiegebruik van Tableau Desktop beschikbaar in twee beheerdersweergaven: [Desktop-licentiegebruik](https://help.tableau.com/current/server/nl-nl/adminview_desktop_license_usage.htm) en [Vervallen Desktop-licentie](https://help.tableau.com/current/server/nl-nl/adminview_desktop_license_expiration.htm). Als u deze weergaven niet kunt zien of als er geen data in staan, is er mogelijk een probleem met de licentierapportage. De onderstaande artikelen kunnen u helpen de oorzaak vast te stellen.

Zie [Tableau Desktop-licentiegebruik beheren](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_reporting_admin.htm) voor informatie over het configureren van Tableau Desktop\-rapportage.

### Beheerweergaven niet beschikbaar

De beheerweergaven van Desktop-licentierapportage zijn alleen beschikbaar voor Tableau Server-beheerders. Als u op de pagina Serverstatus geen links naar de weergaven Desktop-licentiegebruik en Vervallen Desktop-licentie ziet (selecteer Alle sites beheren in het menu Sites), controleer dan het volgende:

- U bent aangemeld als Tableau Server-beheerder.
- Licentierapportage is ingeschakeld in Tableau Server. (Deze functie is standaard uitgeschakeld.) Zie voor meer informatie de procedure voor het inschakelen van licentierapportage op Tableau Server in het artikel [Tableau Desktop-licentiegebruik beheren](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_reporting_admin.htm) in deze gids.

### Beheerweergaven bevatten niet de verwachte inhoud

Als u de verwachte data niet ziet, kan dit een van de hieronder genoemde redenen hebben.

#### Tableau Desktop is minder dan acht uur geleden geconfigureerd

Standaard rapporteert Tableau Desktop\-licentiedata met een interval van acht uur. Mogelijk ziet u geen gebruiksdata in de beheerweergaven als het minder dan acht uur geleden is dat instanties van Tableau Desktop voor rapportage zijn geconfigureerd. Tableau Desktop stuurt (wanneer het actief is) elke acht uur een rapport. De tijd gaat in wanneer u een correct geconfigureerd exemplaar van Tableau Desktop start.

Als Tableau Desktop niet meer actief is wanneer de acht uur voorbij is, wordt het rapport verzonden de volgende keer dat Tableau Desktop wordt gestart. Wacht minimaal acht uur nadat Tableau Desktop\-instanties zijn geconfigureerd voordat u naar die licenties zoekt in de weergaven van Desktop-licentierapportage.

Bij de volgende gebeurtenissen wordt onmiddellijk een rapport van een correct geconfigureerde Tableau Desktop\-instantie naar Tableau Server verzonden:

- Tableau Desktop wordt geactiveerd
- Tableau Desktop wordt gedeactiveerd
- Onderhoud van een licentie voor Tableau Desktop wordt verlengd

#### Tableau Desktop is niet opnieuw gestart sinds de licentierapportage is geconfigureerd

Als Tableau Desktop al actief was toen de licentierapportage werd geconfigureerd met een serveradres om de data naartoe te sturen, moet Tableau Desktop opnieuw worden opgestart.

#### Tableau Desktop is niet meer geopend sinds de configuratie voor licentierapportage

Als Tableau Desktop niet is geopend sinds de configuratie voor rapportage, ziet u mogelijk geen data over gebruik in de beheerweergaven. Licentie-informatie wordt alleen gerapporteerd als Tableau Desktop actief is.

#### De licentierapportage van Tableau Desktop is niet goed geconfigureerd

Controleer of instanties van Tableau Desktop zijn geconfigureerd voor het correcte adres van de Tableau Server waaraan moet worden gerapporteerd.

Gebruik logboeken op de Tableau Desktop\-computer om te helpen bepalen of de instantie correct is geconfigureerd. Zoek het logboek `%Documents%\My Tableau Repository\Logs\log.txt`. Zoek "`licUsageReport`" om items te vinden die verband houden met licentierapportage.

#### Foutberichten voor licentierapportage

De volgende tabel bevat logboekberichten die kunnen helpen bij het identificeren van problemen met licentierapportage.

<table class="simple-table"><thead><tr><th>Logboekbericht</th><th>Details en mogelijke oorzaken</th></tr></thead><tbody><tr><td><code>licUsageReport: Response code from server: &lt;server&gt; is: 200</code></td><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> heeft een rapport naar de server verzonden.</td></tr><tr><td><code>licUsageReport: Response code from server: &lt;server&gt; is: 0</code><p><code>Internet communication error: Couldn't connect to server (server_name).</code></p></td><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> is voor het verkeerde protocol geconfigureerd. De server is bijvoorbeeld geconfigureerd voor HTTPS en <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> verstuurt rapportagedata via HTTP.<p><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> verstuurt rapporten aan een niet-bestaande server.</p><p><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> rapporteert aan een instantie van Tableau Server die niet actief is.</p></td></tr><tr><td><code>licUsageReport: License reporting server config does not exist</code></td><td>De registercode is niet ingesteld of bevindt zich op de verkeerde plaats in het register (Windows)&nbsp;of het bestand <code>.plist</code> (Mac).<p>Op Mac-computers kan dit bericht worden vastgelegd wanneer een <code>.plist</code>-bestand op de verkeerde locatie is aangemaakt. Het .plist-bestand is bijvoorbeeld aangemaakt in of gekopieerd naar <code>~\Library\Preferences</code> in plaats van <code>\Library\Preferences</code>.</p><p>Op Mac-computers kan dit bericht worden gelogd wanneer een <code>.plist</code>-bestand is aangemaakt, het bestand vervolgens een nieuwe of andere servernaam krijgt en de Mac-computer niet opnieuw wordt opgestart.</p></td></tr></tbody></table>

### Het standaardinterval voor de rapportage wijzigen

Wanneer Tableau Desktop is geconfigureerd voor Desktop-licentierapportage, geeft het programma de rapportagedata standaard elke acht uur aan de geconfigureerde server(s) door. U kunt het registerbestand of het .plist-bestand op Tableau Desktop\-computers aanpassen om dit interval te wijzigen. Vooral bij het oplossen van problemen is dit een handige instelling.

#### Windows

Als u de frequentie wilt wijzigen waarmee Tableau Desktop vanaf een Windows-computer aan de server rapporteert, bewerkt u het registerbestand om een tekenreekswaarde toe te voegen aan de sleutel `ReportingServer`:

- Pad: `HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\ReportingServer`
- Naam: Voeg een tekenreekswaarde toe met de naam `scheduleReportInterval`.
- Data: de hoeveelheid tijd, in seconden, tussen rapporten die door Tableau Desktop naar de server worden verzonden. Standaard is dit acht uur en als er niets anders is opgegeven, wordt de standaardwaarde gebruikt. Pas de frequentie van het interval aan indien nodig voor het oplossen van problemen. Onthoud hierbij dat hoe vaker rapportagedata worden verzonden, hoe meer netwerkverkeer er wordt gegenereerd.
    
    De volgende afbeelding toont bijvoorbeeld een register dat zodanig is geconfigureerd dat Tableau Desktop elk uur (3600 seconden) rapportagedata naar de geconfigureerde Tableau-servers stuurt:
    
    ![De sleutel Schedule Report Interval is gemarkeerd in de register-editor.](/tableau/current/nl-nl/desktopdeploy/nl-nl/Img/license_reporting_server01.png)

#### Mac

Als u de frequentie wilt wijzigen waarmee Tableau Desktop rapporteert aan de server voor Mac, bewerkt u het bestand `com.tableau.ReportingServer.plist` in `/Library/Preferences` en voegt u een `scheduleReportInterval`\-sleutel toe. Stel dit in op de tijdsduur, in seconden, tussen het verzenden van rapporten van Tableau Desktop naar de geconfigureerde Tableau Server. Het volgende voorbeeld geeft de inhoud van een `.plist`\-bestand weer dat is geconfigureerd om elk uur (3600 seconden) informatie naar twee servers te verzenden, `https://mytableau02:8010` en `http://mytableau`.

<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
  <plist version="1.0">
    <dict>
      <key>Server</key>
      <string>https://mytableau02:8010,http://mytableau</string> 
      <key>scheduleReportInterval</key>
      <string>3600</string>
    </dict>
</plist>
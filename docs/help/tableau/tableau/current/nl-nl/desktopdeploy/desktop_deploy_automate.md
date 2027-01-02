---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 55250ce03e1e28a6c4e0881bf8af458058caa3073d1cd23263169544c9bb64c5
title: Installeren via de opdrachtregel
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/desktopdeploy/desktop_deploy_automate.md
canonical_url: https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_automate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cde71de4e3050d38af7317f480e19477e4579930c7713260b48a5231a21d8d39
description: Install Tableau Desktop and Prep Builder from the command line, including activation.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Doorgaan naar hoofdinhoud](#main-content)

# Installeren via de opdrachtregel

In dit artikel komt aan de orde hoe u de opdrachtregel gebruikt om Tableau Desktop, Tableau Prep Builder en Tableau Desktop Public Edition te installeren en andere installatieacties uit te voeren, zoals activering en registratie, en hoe u het product verwijdert.

Zie [Waar is het installatieprogramma?](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_download.htm) en [De productcode vinden](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_product_key.htm) voor meer gedetailleerde informatie over het vinden van het installatieprogramma en uw productcode.

**Opmerking**: Zie voor het uitvoeren van een upgrade [Tableau Desktop en Tableau Prep Builder upgraden](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_upgrade.htm) voor informatie over het voorbereiden van een upgrade.

Tableau schakelt standaard bepaalde functies voor u in, zoals gebruiksrapportage of geautomatiseerde productupdates (alleen Tableau Desktop).Zie [Installatie-instellingen wijzigen na de installatie](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_setting_changes.htm) voor informatie over het uitschakelen van deze functies en meer.

## Voordat u begint

- **Compatibiliteit met Server**: De releases van Tableau-producten vinden niet altijd op hetzelfde moment plaats.Controleer vóór het installeren van een nieuwe versie van Tableau Desktop of deze compatibel is met Tableau Server.Zie [Compatibiliteitsproblemen vinden en oplossen](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_compatibility.htm).
- **Desktop en Prep op dezelfde computer installeren**: Tableau Prep Builder is ontworpen voor gebruik met Tableau Desktop.Het wordt aanbevolen dat u Tableau Prep Builder op dezelfde computer installeert als Tableau Desktop.
- **Tableau Prep Builder niet op dezelfde computer installeren waarop Tableau Server draait**: Tableau Server Resource Manager (SRM) kan geen onderscheid maken tussen het Tableau Server-protocolserverproces en het Tableau Prep Builder-protocolserverproces.Als de computerbronnen uitgeput zijn, kan SRM het protocolserverproces van Tableau Prep Builder beëindigen. Dit proces beschikt niet over een herstelmechanisme.
- **Vereisten voor Windows-installatieprogramma**: als u een implementatietool gebruikt waarvoor het Windows-installatieprogramma nodig is (`.msi`\-bestand) om Tableau Desktop of Tableau Prep Builder te installeren, volgt u de instructies in [Het Windows (MSI)-installatieprogramma extraheren en uitvoeren](#msi) om het `.msi`\-bestand te extraheren uit het `.exe`\-bestand van het Tableau-installatieprogramma.

Klik op het onderstaande tabblad voor het product dat u installeert om de installatiestappen te bekijken.

### Windows

1. Voer als beheerder het `.exe`\-bestand van het installatieprogramma uit vanaf de opdrachtregel van de computer.  
    Als u de .msi-bestanden moet extraheren, volgt u de instructies in de sectie [Het Windows (MSI)-installatieprogramma extraheren en uitvoeren](#msi) van dit artikel.
    
    De syntaxis voor het uitvoeren van het Tableau-installatieprogramma vanaf de opdrachtregel is:
    
    `tableau__<product_installer_name>_.exe /option1 /option2 PROPERTY1 PROPERTY2`
    
    - `tableau__<product_installer_name>_.exe`: dit is het Tableau-installatieprogramma voor het product en de versie die u installeert.
    - **Opties**: De opties die u gebruikt, geven aan hoe het installatieproces moet verlopen.Bijvoorbeeld of het tijdens de installatie uitvoer moet weergeven of dat er logboekbestanden moeten worden aangemaakt.Zie [Installatieprogrammaopties](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_cli_ref.htm#Installer_options) voor de lijst met beschikbare opties.
    - **Eigenschappen**: Deze instellingen specificeren de configuratie-instellingen die het installatieprogramma moet maken tijdens het installatieproces.Zie [Eigenschappen van het installatieprogramma](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_cli_ref.htm#installer_properties) voor de lijst met beschikbare eigenschappen.
2. Voer de opdracht uit vanuit de directory waar het `.exe`\-bestand zich bevindt of geef een volledig pad op naar de locatie van het `.exe`\-bestand op de computer.Voer het installatieprogramma niet uit vanuit een gedeelde directory op uw netwerk.Download in plaats daarvan het `.exe`\-bestand naar een directory op de computer waarop u installeert.
    
    **Voorbeeld**
    
    Het volgende voorbeeld toont een installatieprogrammaopdracht met enkele opties en enkele eigenschapsinstellingen.
    
    `tableauDesktop-64bit-2021-4-4.exe /quiet /norestart ACCEPTEULA=1 AUTOUPDATESERVER="assets.intranet.lan" REPORTINGSERVER="http://mytableau"`
    
    De opdracht in het voorbeeld doet het volgende:
    
    - Installeert de 64-bits versie van Tableau Desktop 2021.4.4.
    - Voert het installatieprogramma uit in de stille modus, wat betekent dat het installatieproces geen prompts, gebruikersinterface of licentiedialoogvenster weergeeft.
    - Stelt in dat de installatie wordt voltooid zonder opnieuw op te starten.
    - Accepteert de licentieovereenkomst voor eindgebruikers (EULA).
    - Configureert een niet-standaard productupdateserver.
    - Configureert het product om licentierapportage naar een interne Tableau Server te verzenden.

### Mac

> [!IMPORTANT]
> 
> **Belangrijk**: Installeer Tableau alleen op de hoofdschijf, zodat FlexNet en apparaatstuurprogramma's op de juiste locatie worden geïnstalleerd.

1. Upload een kopie van het Tableau Desktop\-DMG-bestand naar een netwerkshare en vertel gebruikers dat ze het vanaf daar naar hun Mac-computers moeten downloaden.U kunt de prompts volgen om de installatie te voltooien.
    
    U kunt ook een `.sh`\-script maken dat het DMG-bestand koppelt en Tableau naar de computers van uw gebruikers kopieert.In de volgende voorbeelden ziet u een script dat deze taak uitvoert voor verschillende versies van Tableau Desktop.
    
    **Voorbeeld: Tableau Desktop\-versie 10.2 en hogere versies**
    
    #!/usr/bin/env bash
    # mount the DMG and copy Tableau.app to a folder
    output=\`yes | hdiutil attach "_<DMG\_name>_.dmg"\`
    sleep 10
    volName=\`echo "$output" | tail -n 1 |sed 's;^.\*\\(/Volumes.\*$\\);\\1;'\`
    open "/Volumes/Tableau/Tableau Desktop.pkg"
    # dismount the Tableau DMG volume
    hdiutil detach " "${volName}" " -force
2. (optioneel) Voer het installatieprogramma uit om een stille installatie uit te voeren.Typ het volgende achter een Terminal-prompt:
    
    `sudo installer -pkg <path and name of .pkg file> -target /`
    
    Hierdoor wordt om een beheerderswachtwoord gevraagd en wordt vervolgens een grotendeels stille installatie uitgevoerd.U ziet deze drie regels:
    
    - `installer: Package name is Tableau Desktop`
    - `installer: Upgrading at base path /`
    - `installer: The upgrade was successful.`

#### De stuurprogramma's selecteren die u automatisch wilt installeren

Standaard worden er automatisch meerdere stuurprogramma's voor databronnen geïnstalleerd met Tableau Desktop.Zie [Voor de installatie](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_intro.htm) voor een volledige lijst.

**Opmerking**: alleen het PostgreSQL-stuurprogramma wordt automatisch op de Mac geïnstalleerd.

Om te voorkomen dat een of alle stuurprogramma's automatisch worden geïnstalleerd, voert u eerst het Mac-installatieprogramma uit op Desktop.pkg met `‑showChoiceChangesXML` om een .plist-bestand te genereren met alle mogelijke aanpassingen.De syntaxis is:

`installer -showChoiceChangesXML -pkg <path and name of .pkg file> –target / > <name of plist>`

**Voorbeeld**:

`installer -showChoiceChangesXML -pkg Install\ Tableau\ Desktop.pkg –target / > InstallTableauDesktopChoices.xml`

Voor het Oracle-stuurprogramma ziet de sectie in het resulterende .plist-bestand er als volgt uit:

<dict>
	<key>attributeSetting</key>
	<integer>1</integer>
	<key>choiceAttribute</key>
	<string>selected</string>
	<key>choiceIdentifier</key>
	<string>com.tableau.oracle</string>
</dict>

Om te voorkomen dat een stuurprogramma wordt geïnstalleerd, doet u het volgende:

1. Wijzig in het .plist-bestand de waarde van `<integer>` van 1 naar 0 voor stuurprogramma's die u niet automatisch wilt installeren.
2. Sla het bestand op en geef het aan het installatieprogramma door het toe te voegen aan de opdrachtregel met behulp van de volgende opdracht:
    
    `-applyChoiceChangesXML <pathToXMLFile>`

De volledige opdrachtregel kan er ongeveer zo uitzien nadat u een .plist-bestand hebt gemaakt met de gewenste wijzigingen erin:

`sudo installer -pkg Install\ Tableau\ Desktop.pkg -applyChoiceChangesXML InstallTableauDesktopChoices.xml -pkg -target /`

Zie de documentatie voor [Apple-ontwikkelaars](https://developer.apple.com/documentation/) voor meer informatie over het Mac-installatieprogramma.

#### De snelkoppeling op het bureaublad uitschakelen

Om te voorkomen dat het Tableau-installatieprogramma een snelkoppeling op het bureaublad voor Tableau Desktop maakt, genereert u het XML-bestand volgens de vorige sectie en wijzigt u de waarde met een geheel getal van 0 naar 1 in de volgende sectie.

<dict>
	<key>attributeSetting</key>
	<integer>0</integer>
	<key>choiceAttribute</key>
	<string>selected</string>
	<key>choiceIdentifier</key>
	<string>com.tableau.desktopShortcut</string>
</dict>

Zie [Tableau Prep-opdrachtregelreferentie](https://help.tableau.com/current/prep/nl-nl/prep_command_line_reference.htm) voor een lijst met alle opdrachtregelopties die in Tableau Prep worden ondersteund.

**Opmerking:** deze installatieoptie is alleen beschikbaar voor Windows.

1. Voer als beheerder het `.exe`\-bestand van het installatieprogramma uit vanaf de opdrachtregel van de computer.
    
    De syntaxis voor het uitvoeren van het Tableau-installatieprogramma vanaf de opdrachtregel is:
    
    `tableau__<product_installer_name>_.exe /option1 /option2 PROPERTY1 PROPERTY2`
    
    - `tableau__<product_installer_name>_.exe`: dit is het Tableau-installatieprogramma voor het product en de versie die u installeert.
    
    - **Opties**: De opties die u gebruikt, geven aan hoe het installatieproces moet verlopen.Bijvoorbeeld of het tijdens de installatie uitvoer moet weergeven of dat er logboekbestanden moeten worden aangemaakt.Zie [Installatieprogrammaopties](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_cli_ref.htm#Installer_options) voor de lijst met beschikbare opties.
    - **Eigenschappen**: Deze instellingen specificeren de configuratie-instellingen die het installatieprogramma moet maken tijdens het installatieproces.Zie [Eigenschappen van het installatieprogramma](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_cli_ref.htm#installer_properties) voor de lijst met beschikbare eigenschappen.
2. Voer de opdracht uit vanuit de directory waar het `.exe`\-bestand zich bevindt of geef een volledig pad op naar de locatie van het `.exe`\-bestand op de computer.Voer het installatieprogramma niet uit vanuit een gedeelde directory op uw netwerk.Download in plaats daarvan het `.exe`\-bestand naar een directory op de computer waarop u installeert.
    
    **Voorbeeld**
    
    Het volgende voorbeeld toont een installatieprogrammaopdracht met enkele opties en enkele eigenschapsinstellingen.
    
    `tableauPrepBuilder-64bit-2021-4-4.exe /quiet /norestart ACCEPTEULA=1 CRASHDUMP="0" SENDTELEMETRY="0"`
    
    De opdracht in het voorbeeld doet het volgende:
    
    - Installeert Tableau Prep Builder 2021.4.4.
    - Voert het installatieprogramma uit in de stille modus, wat betekent dat het installatieproces geen prompts, gebruikersinterface of licentiedialoogvenster weergeeft.
    - Stelt in dat de installatie wordt voltooid zonder opnieuw op te starten.
    - Accepteert de licentieovereenkomst voor eindgebruikers (EULA).
    - Schakelt foutrapportage uit.
    - Schakelt gebruiksrapportage uit

## Het Windows (MSI)-installatieprogramma extraheren en uitvoeren

Als u een implementatietool gebruikt waarvoor het Windows-installatieprogramma vereist is (`.msi`\-bestand) om Tableau Desktop of Tableau Prep Builder te installeren, kunt u het `.msi`\-bestand uit het `.exe`\-bestand van het Tableau-installatieprogramma extraheren.Wanneer u het `.msi`\-bestand extraheert, ziet u het `.msi`\-bestand van het installatieprogramma plus `.msi`\-bestanden voor elk databasestuurprogramma dat is opgenomen in het installatieproces van Tableau Desktop.

Om het `.msi`\-bestand te extraheren, kunt u een tool van een externe partij gebruiken, zoals WiX Toolset.

**Vrijwaring:** Deze oplossing bevat informatie over een product van een externe partij.Hoewel we er alles aan doen om verwijzingen naar inhoud van derden accuraat te houden, kunnen de WiX Toolset-opties zonder voorafgaande kennisgeving worden gewijzigd.Raadpleeg de WiX-documentatie voor de meest actuele informatie.Voor hulp bij de WiX-hulpprogramma's kunt u contact opnemen met de mailinglijst van WiX-gebruikers.

1. Download en installeer op de computer waarop u het Tableau-installatieprogramma hebt gedownload de nieuwste versie van de WiX Toolset van de WiX-website ([http://wixtoolset.org/](http://wixtoolset.org/)).
2. Open als beheerder een opdrachtvenster en navigeer naar de hoofdmap waarin u WiX Toolset hebt geïnstalleerd.
3. Voer de volgende opdracht uit:
    
    `Dark.exe _<path_to_the_Tableau_exe_installer>_ -x _<output_folder>_`
    
    Voer bijvoorbeeld de volgende opdracht uit:
    
    `Dark.exe C:\tableau-setup-std-tableau-2021-1.21.0125.1838-x64.exe -x c:\output`

De uitvoermap bevat een map met de naam `AttachedContainer` met de `.msi`\-bestanden.

## Tableau Desktop en Tableau Prep Builder activeren

Nadat Tableau Desktop of Tableau Prep Builder is geïnstalleerd, kunt u deze activeren met behulp van licentiebeheer op basis van inloggen door u aan te melden bij Tableau Cloud of Tableau Server.Anders moet u een productcode opgeven om het product te activeren door een activeringsverzoek naar Tableau te sturen.U kunt tijdens de installatie (Windows) of na de installatie (Windows en Mac) een productcode invoeren vanaf de opdrachtregel.

**Opmerking:** Tableau Desktop Free Edition wordt niet geactiveerd, maar moet wel worden geregistreerd door u aan te melden bij Tableau.com.Als u geen account hebt, kunt u een account maken.

Om dit proces tijdens de installatie te automatiseren, voegt u een enkele opdrachtregel toe die de installatieprogrammaoptie ACTIVATE\_KEY "<key>" bevat en voert u de productcode tussen aanhalingstekens in.Het installatieprogramma past de productcode toe als onderdeel van het installatieproces.

Om dit proces na de installatie te automatiseren, voert u na de installatie Tableau.exe of Tableau Prep Builder.exe uit met de optie -activate <key>, bijvoorbeeld `tableau.exe -activate <my_product_key>`.

> [!TIP]
> 
> **Opmerking**: Zie [Licentieverleningstaken automatiseren](https://help.tableau.com/current/server/nl-nl/license_automating.htm) in de helpsectie van Tableau Server als u Tableau Server wilt activeren met behulp van geautomatiseerde scripts.

### Windows

Voer `tableau.exe` of `Tableau Prep Builder.exe` uit met de optie `-activate` en een productcode.

Bijvoorbeeld:

**Tableau Desktop**: `"C:\Program Files\Tableau\Tableau <version>\bin\tableau.exe" -activate <product_key>`

**Tableau Prep Builder**: `"C:\Program Files\Tableau\Tableau Prep Builder <version>\Tableau Prep Builder.exe" -activate <product_key>`

### Mac

Voer het uitvoerbare bestand van Tableau of Tableau Prep Builder uit met de optie `-activate` en een productcode in het pad `/Applications`.

Bijvoorbeeld:

**Tableau Desktop**: `"Tableau Desktop <version>.app/Contents/MacOS/Tableau" –activate _<product_key>_`

**Tableau Prep Builder**: `"Tableau Prep Builder <vesion>.app/Contents/MacOS./Tableau Prep Builder" –activate <product_key>`

Zie [Activeringsfouten oplossen met activeringsafsluitcodes](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_troubleshoot_licensing.htm#Troubleshoot_activation) in het artikel Installatieproblemen oplossen in deze handleiding voor informatie over afsluitcodes die u kunt vastleggen en evalueren als de licentieverlening mislukt.

## Tableau Desktop en Tableau Prep Builder registreren

U kunt zorgen voor een consistente registratie in uw hele organisatie door de taak van het registreren van individuele exemplaren van Tableau te automatiseren.Om dit proces voor Windows te automatiseren, voegt u één opdrachtregel toe die de installatieprogrammaoptie REGISTER="1" bevat.Het installatieprogramma voert -register uit en registreert het product.

Als u Tableau vanaf de opdrachtregel wilt registreren, moet u de registerwaarden (Windows) of .plist-waarden (Mac) vooraf invullen op elke computer waarop Tableau Desktop en Tableau Prep Builder wordt uitgevoerd.Voor Windows kunt u dit proces tijdens de installatie activeren.Voor Windows en de Mac kunt u het installatieproces uitvoeren en vervolgens de opdrachtregeloptie register gebruiken.Wanneer Tableau start, leest het de registratie-informatie en wordt Tableau geregistreerd voor die gebruiker.

Registratiegegevens worden opgeslagen op de computer waarop Tableau is geïnstalleerd.

- **Windows**: De informatie staat in het register.
- **Mac**: De informatie staat in het eigenschappenlijstbestand (`.plist`).

De registratiegegevens omvatten locatievelden die voor veel gebruikers hetzelfde kunnen zijn (bijvoorbeeld `city`, `country` en `zip`) en velden die doorgaans uniek zijn voor elke gebruiker (email, `first_name`, `last_name` en `title`).

> [!IMPORTANT]
> 
> Voor Tableau Desktop moet u de velden `"opt_in"` en `"privac_consent"` opnemen om het product te registreren via de opdrachtregeloptie.

De registratiegegevens worden opgeslagen op een van de volgende locaties:

- **Windows**.Register: `HKEY_CURRENT_USER\Software\Tableau\Registration\Data`
- **Mac**.`.plist`\-bestandslocatie: `/Users/<user_name>/Library/Preferences/_<.plist_file_name>_`

De eenvoudigste manier om de register- of eigenschappenlijstwaarden op meerdere computers vooraf in te vullen, is door Tableau handmatig op één computer te installeren en te registreren, en vervolgens de registervermeldingen of het eigenschappenlijstbestand te gebruiken die door dat proces worden gevuld als sjabloon voor het bijwerken van het register op andere computers.

### Windows

**Tableau registreren en een sjabloon maken**

1. Maak als beheerder op de computer een back-up van het registerbestand voordat u wijzigingen aanbrengt.
2. Installeer en registreer het product handmatig op ten minste één Windows-computer.U kunt de registratiegegevens gebruiken als sjabloon wanneer u Tableau op andere computers installeert.
    
    De registratiegegevens worden onder de volgende code in het Windows-register opgeslagen:
    
    `HKEY_CURRENT_USER\Software\Tableau\Registration\Data`
3. Exporteer de data (code) naar een registertekstbestand.
4. Maak een script dat het volgende doet:
    
    1. Maakt een kopie van het sjabloonregistertekstbestand en werkt de velden bij die uniek zijn voor een gebruiker.
    2. Kopieert het bijgewerkte registertekstbestand naar de computer van de gebruiker.
    3. Werkt het register op die computer bij.
    
    De velden die u bijwerkt, zijn afhankelijk van de informatie die u bij de registratie wilt meesturen.Zie de Microsoft-documentatie voor informatie over het automatiseren van updates van het register.
    
    Hieronder ziet u een voorbeeld van de registerwaarden die u mogelijk in het geëxporteerde registerbestand tegenkomt:
    
    `[HKEY_CURRENT_USER\Software\Tableau\Registration\Data]   "campaign_id"="   "company"="   "country"="   "db_title"="   "department"="   "elqCustomerGUID"="   "elqFormName"="   "email"="   "first_name"="   "form_environment"="   "form_variant"="   "ga_client_id"="   "job_role"="   "last_name"="   "lead_source"="   "lead_source_detail"="   "phone"="   "product_key"="   "product_name"="   "state"="   "title"="   "zip"="   "registration_date"="   "city"="   "industry"="   "opt_in"="   "privac_consent"="`

**De sjabloon gebruiken om Tableau op een andere computer te registreren**

1. Installeer Tableau Desktop of Tableau Prep Builder op een andere computer.
2. Voer `tableau.exe` of `Tableau Prep Builder.exe` uit met de optie `-register`.
    
    Bijvoorbeeld:
    
    **Tableau Desktop**: "`Program Files\Tableau\Tableau <version>\bin\tableau.exe -register`"
    
    **Tableau Prep Builder**: "`Program Files\Tableau\Tableau Prep Builder<version>\Tableau Prep Builder.exe -register`"
    
    Zodra de registratie is gelukt, bevat het installatielogboekbestand de volgende vermelding:
    
    `Current registration state: complete / not needed`
    
    Als de registratie niet is gelukt, wordt Tableau afgesloten met de foutcode `error 117`.U kunt ook het logboekbestand controleren, dat informatie bevat over ongeldige of ontbrekende velden.Het logboekbestand bevindt zich op deze locatie:
    
    Documenten > Mijn Tableau-opslagplaats of Mijn Tableau Prep Builder-opslagplaats > Logboeken > log.txt
    
    Als de registratie mislukt, moet het geautomatiseerde script dat u hebt gemaakt, worden bijgewerkt.Zie [Problemen met uw Tableau Desktop- of Tableau Prep Builder-installatie oplossen](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_troubleshoot.htm) voor tips voor het oplossen van problemen.

### Mac

**Tableau registreren en een sjabloon maken**

Om Tableau Desktop of Tableau Prep Builder op een Mac te registreren, kunt u Xcode of de opdracht `defaults` gebruiken om het volgende eigenschappenlijstbestand bij te werken: `com.tableau.Registration.plist`.

Meer informatie over het bewerken van OS X-eigenschappenlijstbestanden vindt u bij Apple Support.

1. Installeer en registreer het product handmatig op ten minste één Mac-computer.Hierdoor ontstaat het bestand `.plist` dat u als sjabloon kunt gebruiken om Tableau Desktop of Tableau Prep Builder op andere computers te registreren.
2. Ga naar `/Users/_<user_name>_/Library/Preferences` en maak een back-up van het bestand `com.tableau.Registration.plist` dat u als sjabloon wilt gebruiken.
3. Kopieer de sjabloon `com.tableau.Registration.plist` naar de map `/Users/_<user_name<_/Library/Preferences` op de Mac waarop u Tableau Desktop wilt installeren.
4. Voer de volgende opdracht uit:
    
    `cd /Users/_<user_name>_/Library/Preferences`
    
    Bijvoorbeeld:
    
    `cd /Users/agarcia/Library/Preferences`
5. Voor elke `.plist`\-code die u wilt bijwerken, voert u de volgende opdracht uit:
    
    `defaults write com.tableau.Registration.plist _<key_value>_`
    
    Bijvoorbeeld:
    
    `defaults write com.tableau.Registration.plist Data.first_name Ashley`
    
    `defaults write com.tableau.Registration.plist Data.last_name Garcia`

**De sjabloon gebruiken om Tableau op een andere computer te registreren**

- Installeer Tableau Desktop of Tableau Prep Builder op een andere computer.
    
    Tijdens de installatie wordt u om een productcode gevraagd, gevolgd door de activeringswizard.Als u het programma afsluit voordat de activering of registratie is voltooid of als u een stille installatie uitvoert, start u de Terminal-toepassing en voert u vervolgens de volgende opdrachten uit:
    
    - Om Tableau Desktop of Tableau Prep Builder te activeren, voert u de volgende opdracht uit:
        
        **Tableau Desktop**: `"Tableau Desktop <version>.app/Contents/MacOS/Tableau" –activate _<product_key>_`
        
        **Tableau Prep Builder**: `"Tableau Prep Builder <vesion>.app/Contents/MacOS./Tableau Prep Builder" –activate <product_key>`
    - Om Tableau Desktop of Tableau Prep Builder te registreren, voert u de volgende opdracht uit:
        
        **Tableau Desktop**: `"Tableau Desktop <version>.app/Contents/MacOS./Tableau" –register`
        
        **Tableau Prep Builder**: `"Tableau Prep Builder <vesion>.app/Contents/MacOS./Tableau Prep Builder" –register`

## Tableau Desktop en Tableau Prep Builder verwijderen

Hoewel het niet nodig is om eerdere versies van Tableau Desktop en Tableau Prep Builder te verwijderen wanneer u een nieuwere versie installeert, kunt u elke versie van deze toepassingen verwijderen als u deze niet meer nodig hebt op uw computer.

### Windows

Om Tableau Desktop of Tableau Prep Builder stilzwijgend te verwijderen vanuit de opdrachtregel, doet u het volgende:

1. Open de opdrachtprompt als beheerder.
2. Voer de volgende opdracht uit op de locatie waar de .exe is geïnstalleerd:
    
    `TableauDesktop-<product_installer_name>.exe /uninstall /quiet`
    
    of
    
    `TableauPrepBuilder-<product_installer_name>.exe /uninstall /quiet`
    
    Bijvoorbeeld:
    
    `Downloads\TableauPrepBuilder-2021-1-4.exe /uninstall /quiet`

Ga als volgt te werk om meerdere versies van Tableau Desktop vanaf de opdrachtregel te verwijderen.

**Opmerking**: Deze optie is niet beschikbaar voor Tableau Prep Builder.

1. Installeer de nieuwste versie van Tableau Desktop met de optie REMOVEINSTALLEDAPP.
    
    Bijvoorbeeld: `tableauDesktop-64bit-2021-4-4.exe /quiet /norestart ACCEPTEULA=1 REMOVEINSTALLEDAPP=1`
2. Bevestig dat alle oudere versies zijn verwijderd, behalve de nieuwste versie.
3. Verwijder de nieuwste versie.Bijvoorbeeld: `tableauDesktop-64bit-2021-4-4.exe /uninstall /quiet /norestart`
4. Verwijder alle ongebruikte mappen volgens de stappen in [Tableau Desktop volledig verwijderen](https://kb.tableau.com/articles/howto/completely-removing-tableau-desktop?lang=nl-nl).

### Mac

Ga als volgt te werk om Tableau Desktop op de Mac te verwijderen:

1. Als een productcode moet worden gedeactiveerd of geretourneerd, voert u de optie `-return` uit op het Tableau-object in het pad `/Applications`.Zie [Productcodes verplaatsen of deactiveren](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_move_or_deactivate.htm) voor meer informatie..
2. Sleep de toepassing en de snelkoppeling van Desktop (als die er is) naar uw prullenbak en leeg vervolgens uw prullenbak.
3. Verwijder alle stuurprogramma's die automatisch zijn geïnstalleerd.

## Andere artikelen in deze sectie
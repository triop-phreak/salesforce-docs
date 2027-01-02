---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c3be2a88d5aae78fb6a98ced55ca338c90ef8ab4f8ae24b72a196ac85144b622
title: Productupdates beheren voor Tableau Desktop
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/desktopdeploy/desktop_deploy_product_updates_admin.md
canonical_url: https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_product_updates_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b5d37a04a43ced69037cfd3ffe653cfb9fcb3c73342370400cf4d1539767f0bb
description: Control Tableau Desktop product updates for users with a TableauAutoUpdate.xml file.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Productupdates beheren voor Tableau Desktop

Tableau Desktop kan controleren op productupdates en deze automatisch installeren. Gebruikers kunnen ook expliciet controleren op productupdates met behulp van de functie Controleren op productupdates. Deze functies worden automatisch ingeschakeld, maar u kunt ze tijdens het installatieproces (op Windows) of daarna (op Windows of op de Mac) uitschakelen.

Als u de productupdatefunctie in Tableau Desktop voor uw gebruikers wilt uitschakelen, wijzigt u de instelling voor de eigenschapswaarde `AutoUpdateAllowed`. Hierdoor wordt ook de functie Controleren op productupdates uitgeschakeld. Met deze functie kunnen gebruikers op elk gewenst moment controleren op de meest recente onderhoudsupdates van Tableau Desktop en deze op hun computer installeren.

Productupdates zijn alleen van toepassing op patchreleases (onderhoudsversies). Versies worden op deze manier weergegeven:

**2021.3.1**

waarbij **2021.3** de releaseversie is en **1** de patchversie (onderhoud). In dit geval zou een productupdate van toepassing zijn wanneer 2021.3.1 wordt uitgebracht, maar niet wanneer 2021.3 wordt uitgebracht.

U kunt niet alleen de productupdates voor uw gebruikers beheren, u kunt ook bepalen naar welke dot-versie van Tableau Desktop uw gebruikers updaten door het bestand [TableauAutoUpdate.xml](http://downloads.tableau.com/nl-nl/TableauAutoUpdate.xml) te wijzigen.

**Opmerking:** wanneer een nieuwe releaseversie van Tableau Desktop Public Edition of Tableau Reader beschikbaar komt, worden eerdere versies niet langer ondersteund. Gebruikers ontvangen automatisch een melding waarin staat dat ze moeten updaten naar de huidige versie. Bovendien kunt u slechts één versie van Tableau Desktop Public Edition tegelijk installeren.

In dit artikel wordt beschreven hoe u de instellingen voor automatische productupdates kunt wijzigen tijdens de installatie en hoe u de productonderhoudsversie kunt bepalen waarnaar uw gebruikers kunnen updaten.

Zie [Installatie-instellingen wijzigen na de installatie](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_setting_changes.htm) voor informatie over het wijzigen van de instellingen van productupdates nadat u hebt geïnstalleerd.

## Productupdates uitschakelen tijdens installatie (alleen Windows)

- Wanneer u het installatieprogramma via het opdrachtregelproces voor Tableau Desktop uitvoert, kunt u automatische productupdates voor uw gebruikers uitschakelen door de eigenschapswaarde `AUTOUPDATE` in te stellen op '0'. Bijvoorbeeld:

> `tableauDesktop-64bit-2021-3-1.exe AUTOUPDATE="0"`

- Ga naar Help > Instellingen en prestaties om updates via de gebruikersinterface uit te schakelen en schakel vervolgens Automatische productupdates inschakelen uit.

- ![Help-menu voor Instellingen en Prestaties, met ingeschakelde selecties voor Automatische productupdates, Automatisch opslaan en Versnelde graphics](/tableau/current/nl-nl/desktopdeploy/nl-nl/Img/desktop_deploy_prod_update.png)

## De onderhoudsversie opgeven die u wilt dat gebruikers krijgen

U kunt de onderhoudsversie van Tableau Desktop opgeven die productupdates aan uw gebruikers biedt door het bestand `TableauAutoUpdate.xml` te wijzigen. Het bestand [TableauAutoUpdate.xml](http://downloads.tableau.com/nl-nl/TableauAutoUpdate.xml) is een XML-schema dat de data bevat die tijdens het updateproces worden gebruikt om te bepalen welk product moet worden bijgewerkt, naar welke versie moet worden bijgewerkt en waar de update kan worden gevonden (dat wil zeggen, het pad naar uw downloadserver). Eerst kopieert of maakt u een nieuw `TableauAutoUpdate.xml`\-bestand en vervolgens configureert u de computers van uw gebruikers zodat ze verwijzen naar de downloadserver waar de bestanden zijn opgeslagen.

### Het bestand TableauAutoUpdate.xml kopiëren en wijzigen

U kunt het bestand `TableauAutoUpdate.xml` kopiëren van de site [Tableau-downloads](http://downloads.tableau.com/nl-nl/TableauAutoUpdate.xml), dit aan uw omgeving aanpassen en vervolgens opslaan in de hoofddirectory van de downloadserver.

1. Zorg ervoor dat de productversie die is vermeld in `TableauAutoUpdate.xml` de versie is waarnaar u wilt dat uw gebruikers updaten.
2. Bewerk het kenmerk `latestVersionPath` voor `version`\-element om naar de map op uw downloadserver te verwijzen die de productupdates bevat.
3. (Optioneel) Verwijder alle installatieprogramma's die u niet nodig hebt.

### Uw eigen TableauAutoUpdate.xml-bestand maken

Als u uw eigen TableauAutoUpdate.xml-bestand wilt maken en gebruiken, moet u de volgende stappen uitvoeren:

1. Verzamel de vereiste informatie.
2. Hash-bestanden genereren
3. Het bestand TableauAutoUpdate.xml maken
4. Configureer de computers van gebruikers zodat ze naar de bestandslocatie verwijzen.

#### Vereiste informatie verzamelen

Verzamel de volgende informatie voordat u het bestand `TableauAutoUpdate.xml` maakt:

U hebt het volgende nodig voor de invoer van de `_version_` in het XML-bestand:

- **latestVersion**: Het versienummer van de update die u op de computer van uw gebruiker wilt installeren. Dit wordt weergegeven in het dialoogvenster Over Tableau. Wanneer gebruikers Tableau Desktop starten, controleert Tableau of er een nieuwe versie beschikbaar is.
- **latestVersionPath**: De naam van de map op de downloadserver die de installatieprogramma's bevat. Maak deze map op de server als deze nog niet bestaat.
    
    **Opmerking:** De installatieprogramma's worden gedownload naar `Downloads/TableauAutoUpdate`. Als de map `Downloads` niet bestaat, worden de installatieprogramma's gedownload naar de map `TEMP/TableauAutoUpdate`.
- **name**: het versienummer van Tableau Desktop, in de notatie `release` (X.x). Bijvoorbeeld 2020.2.
- **releaseNotesVersion**: het versienummer van Tableau Desktop dat gebruikers moeten installeren, in de notatie `release.maintenance` (X.x.x). Bijvoorbeeld 2020.1.1. Deze parameter geeft de juiste link naar de releaseopmerkingen weer.

U moet een `installer`\-element in het XML-bestand maken voor elk product dat u wilt bijwerken.

Verzamel voor elk productelement de volgende informatie:

- **hash**: Genereer een SHA-512-hash voor het installatieprogramma. Deze tekenreeks moet correct zijn, anders gebruikt Tableau het installatieprogramma niet. Zie [Hash-bestanden genereren](#hash) voor meer informatie.
- **name**: De naam van het installatieprogrammabestand dat u wilt downloaden.
- **size**: De bestandsgrootte in bytes.
- **type**: Het vooraf gedefinieerde producttype dat Tableau gebruikt om het juiste installatieprogramma te vinden om te downloaden. U moet een type uit de volgende lijst gebruiken: `desktop64`, `desktopMac`, `reader64`, `readerMac`, `public64`, of `publicMac`.

#### Hash-bestanden genereren

Gebruik een hulpprogramma, zoals SHA512SUM of Certutil, om voor elk installatieprogramma een SHA-512-hash te genereren. Het genereren van een hash gaat doorgaans sneller als u de uitvoerbare bestanden van Tableau downloadt en de hash lokaal genereert.

Elk hulpprogramma werkt anders, dus voer vanaf een opdrachtprompt de naam van het hulpprogramma in, gevolgd door `-h` of `-?` om de Helpfunctie voor het hulpprogramma weer te geven.

Bijvoorbeeld: `sha512sum -h`

#### Het bestand TableauAutoUpdate.xml maken

Maak uw `TableauAutoUpdate.xml`\-bestand op basis van de informatie die u eerder hebt verzameld. Maak voor elke versie één `version`\-element en maak binnen het `version`\-element één `installer`\-element voor elk producttype dat u wilt bijwerken. Sla het XML-bestand op in de hoofdmap van uw downloadserver.

Het volgende XML-voorbeeldbestand werkt de 64-bit versie van Tableau Desktop bij naar 2020.2.1. Er is ook een voorbeeld opgenomen voor het bijwerken van Tableau Desktop versie 9.2.1. Gebruik de .pkg-bestanden wanneer u Tableau op een MacOS installeert. Als u de .dmg-bestanden downloadt, moet u de .dmg-bestanden koppelen en vervolgens de ingesloten .pkg-bestanden kopiëren om deze te gebruiken om het product te installeren.

**Opmerking:** als uw versie de huidige uitgebrachte versie is van Tableau Desktop Public Edition of Tableau Reader, zoals Tableau 2020.2, stelt u `public_supported="true" reader_supported="true"` in. Als uw versie een eerdere versie is van Tableau Desktop Public Edition of Tableau Reader, zoals Tableau 9.2, stelt u `public_supported="false"` en `reader_supported="false` in.

<?xml version="1.0" ?>
<versions xmlns="http://www.tableau.com/schemas/InstallerVersions/V1">
  <version 
        public\_supported="true" 
        reader\_supported="true" 
        showEula="false" 
        releaseNotesVersion="2020.2.1" 
        name="2020.1" 
        latestVersionPath="esdalt/2020.2.1" 
        latestVersion="20202.19.0123.2221" 
        hashAlg="sha512">
    <installer name="TableauDesktop-2020-2-1.pkg" type="desktopMac" 
               size="192202277" hash="_<128-byte\_hash>_"/>
    <installer name="TableauPublicDesktop-64bit-2020-2-1.exe" type="public64" 
               size="147025920" hash="_<128-byte\_hash>_"/>
    <installer name="TableauReader-2020-2-1.pkg" type="readerMac" 
               size="190243904" hash="_<128-byte\_hash>_"/>
    <installer name="TableauPublic-2020-2-1.pkg" type="publicMac" 
               size="186465418" hash="_<128-byte\_hash>_"/>
    <installer name="TableauReader-64bit-2020-2-1.exe" type="reader64" 
               size="167346176" hash="_<128-byte\_hash>_"/>
    <installer name="TableauDesktop-64bit-2020-2-1.exe" type="desktop64" 
               size="186908672" hash="_<128-byte\_hash>_"/>
  </version>
  <version 
        public\_supported="false" 
        reader\_supported="false" 
        showEula="false" 
        releaseNotesVersion="9.2.1" 
        name="9.2" 
        latestVersionPath="esdalt/9.2.1" 
        latestVersion="9200.16.0114.0755" 
        hashAlg="sha512">
    <installer name="TableauDesktop-9-2-1.dmg" type="desktopMac" 
               size="183617138" hash="_<128-byte\_hash>_"/>
    <installer name="TableauDesktop-64bit-9-2-1.msi" type="desktop64" 
               size="177065984" hash="_<128-byte\_hash>_"/>
  </version>
  <version 
        public\_supported="false" 
        reader\_supported="false" 
        showEula="false" 
        releaseNotesVersion="9.1.4" 
        name="9.1" 
        latestVersionPath="esdalt/9.1.4" 
        latestVersion="9100.16.0114.0755" 
        hashAlg="sha512">
    <installer name="TableauDesktop-9-1-4.dmg" type="desktopMac" 
               size="183617138" hash="_<128-byte\_hash>_"/>
    <installer name="TableauDesktop-64bit-9-1-4.msi" type="desktop64" 
               size="177065984" hash="_<128-byte\_hash>_"/>
 </version>
</versions>

### Gebruikerscomputers en de downloadserver configureren

Nadat u het `TableauAutoUpdate.xml`\-bestand hebt gemaakt, volgt u deze procedure om de computers van de gebruiker naar de bestandslocatie te verwijzen:

1. Stel de `server`\-registervermelding op elk van de computers van uw gebruikers in om naar uw downloadserver te verwijzen.
    - **Windows:** Maak een invoer voor elk product- en besturingssysteemtype (64-bit) in uw omgeving. De volgende invoer is voor Tableau Desktop 64-bit:
        
        HKEY\_LOCAL\_MACHINE\\SOFTWARE\\Tableau\\Tableau _<version>_\\AutoUpdate
        
        Server = "_<MyDownLoadServerName>_"
        
        Bijvoorbeeld:
        
        HKEY\_LOCAL\_MACHINE\\SOFTWARE\\Tableau\\Tableau 2020.2\\AutoUpdate
        
        Server = "MyCompanyDownloadServer"
    - **Mac:** Wijzig het instellingenbestand voor elke gebruiker om de downloadserver weer te geven. Gebruik de opdracht `defaults`.
        
        `defaults write com.tableau.Tableau-_<version>_ AutoUpdate.Server "_<MyDownLoadServerName>_"`
        
        Bijvoorbeeld:
        
        defaults write com.tableau.Tableau-2020.2 AutoUpdate.Server "MyCompanyDownloadServer"
2. Zorg ervoor dat HTTPS is ingeschakeld op de downloadserver. Tableau geeft de naam van de downloadserver altijd het voorvoegsel `https://` wanneer u contact maakt met de server.
3. Sla `TableauAutoUpdate.xml` op in de hoofdmap van uw downloadserver.
4. Upload de Tableau-installatieprogramma's naar de downloadserverlocatie die is opgegeven in de parameter `latestVersionPath`.

Werk `TableauAutoUpdate.xml` bij, telkens wanneer er een nieuwe release is die u beschikbaar wilt stellen aan uw gebruikers.
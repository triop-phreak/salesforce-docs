---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 751d70a955b789e73b7b66da5dc4bbe1294cd4fb8bcf5cc1f7d04fb63b255be5
title: Verbindingen met analyse-uitbreidingen configureren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/config_r_tabpy.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/config_r_tabpy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7b3975e314bb3c319e384b84d8365022a361a6ee6f5376d6274a10fdb48873ba
description: Configure analytics extension connections for R, Python, and Einstein Discovery in Tableau Cloud.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Verbindingen met analyse-uitbreidingen configureren

Tableau ondersteunt een reeks functies die uw gebruikers kunnen gebruiken om expressies door te geven aan analyse-uitbreidingen voor integratie met R, Python en Einstein Discovery.

**Opmerking**: u kunt R- en Python-scripts gebruiken om complexe opschoonbewerkingen uit te voeren in uw Tableau Prep-stromen, maar de configuratie en functionaliteit die wordt ondersteund kunnen verschillen. Zie [R- en Python-scripts gebruiken in uw stroom](https://help.tableau.com/current/prep/nl-nl/prep_scripts.htm) in de Help voor Tableau Prep voor meer informatie.

In dit onderwerp wordt beschreven hoe u sites in Tableau Server configureert met analyse-uitbreidingen

Omdat Tableau Server over een verificatiemechanisme beschikt, kan het veiliger zijn om de functionaliteit van analytische-uitbreidingen aan gebruikers beschikbaar te stellen via Tableau Server dan in Tableau Desktop.

Zie [Expressies met analyse-uitbreidingen doorgeven](https://help.tableau.com/current/pro/desktop/nl-nl/r_connection_manage.htm) in de _Help voor Tableau Desktop en webauthoring_ voor meer informatie over gebruikersscenario's en het configureren van Tableau Desktop of Tableau Cloud.

De configuratiestappen in dit artikel hebben betrekking op werkmappen. Zie [R- en Python-scripts gebruiken in uw stroom](https://help.tableau.com/current/prep/nl-nl/prep_scripts.htm) in de _Help bij Tableau Prep_ voor meer informatie over het gebruik van R- en Python-scripts om voorspellende modelleringsdata in uw stroom op te nemen.

## Server-SSL

Als u SSL wilt configureren voor analyse-uitbreidingen, moet u een geldig certificaat installeren op de computer waarop Tableau Server wordt uitgevoerd. Het certificaat moet worden vertrouwd door de computer waarop Tableau Server wordt uitgevoerd. Het veld Onderwerp voor het certificaat of een van de SAN-vermeldingen moet exact overeenkomen met de URI van de configuratie voor de service voor analyse-uitbreidingen.

## Analyse-uitbreidingen inschakelen

Voordat u uitbreidingen configureert, moet u analyse-uitbreidingen inschakelen voor de hele server.

1. [Aanmelden bij het beheergebied Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/sign_in_server_admin.htm).
    - Als u slechts één site (standaard) op uw server hebt, klikt u op Instellingen en gaat u vervolgens naar stap 2.
    - Als u meerdere sites hebt op uw server, doet u het volgende:
        1. Klik onder Alle sites op Alle sites beheren.
        2. Klik op het tabblad Uitbreidingen.
2. Scrol naar Analyse-uitbreidingen, selecteer Analyse-uitbreidingen inschakelen en klik vervolgens op Opslaan.
    
    ![Opties voor Analyse-uitbreidingen worden weergegeven wanneer het selectievakje Analyse-uitbreidingen inschakelen is ingeschakeld.](/tableau/current/nl-nl/server-linux/nl-nl/Img/analytics-extension-server.png)

## De instellingen voor analyse-uitbreidingen configureren

1. [Aanmelden bij het beheergebied Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/sign_in_server_admin.htm).
2. Klik op de pagina Instellingen op het tabblad Uitbreidingen en scrol vervolgens naar Analyse-uitbreidingen. (Bij implementaties van Tableau Server op meerdere sites navigeert u naar de site waar u analyse-uitbreidingen wilt configureren en klikt u vervolgens op Instellingen\>Uitbreidingen.)
3. **Alleen implementaties op meerdere sites**: u moet op elke site analyse-uitbreidingen inschakelen. Selecteer onder Analyse-uitbreidingen de optie Analyse-uitbreidingen inschakelen.
4. Klik onder Analyse-uitbreidingen op Een nieuwe verbinding maken.
5. Klik in het dialoogvenster Nieuwe verbinding op het verbindingstype dat u wilt toevoegen en voer vervolgens de configuratie-instellingen voor uw analyseservice in:
    
    ![Er wordt een nieuw verbindingsdialoogvenster weergegeven met vier opties voor het selecteren van het verbindingstype: TabPy, Einstein Discovery, RServe en Analytics Extensions API.](/tableau/current/nl-nl/server-linux/nl-nl/Img/analytics-extension-site-cx-type.png)
6. De opties die u moet configureren, zijn afhankelijk van het verbindingstype dat u kiest:
    
    - Voor een Einstein Discovery-verbinding klikt u op Inschakelen.
    - Voor API-verbindingen voor TabPy, RServe en analyse-uitbreidingen voert u de volgende informatie in:
        - Verbindingsnaam (vereist): geef het servertype op waarmee u verbinding maakt. RServe ondersteunt verbindingen met R met behulp van het RServe-pakket. TABPY ondersteunt verbindingen met Python met behulp van TabPy, of met andere analyse-uitbreidingen.
        - SSL vereisen (aanbevolen): selecteer deze optie om de verbinding met de analyseservice te versleutelen. Als u een URL met `HTTPS` opgeeft in het veld Hostnaam, moet u deze optie selecteren.
        - Hostnaam (vereist): geef de naam van de computer of de URL op waarop de analyseservice wordt uitgevoerd. Dit veld is hoofdlettergevoelig.
        - Poort (vereist): geef de poort voor de service op.
        - Meld u aan met een gebruikersnaam en wachtwoord (aanbevolen): selecteer deze optie om de gebruikersnaam en het wachtwoord op te geven die worden gebruikt voor de verificatie bij de analyseservice.
    
    **Belangrijk:** vanaf versie 2026.3.0 zijn nieuwe Rserve-verbindingen standaard ingesteld op HTTP in plaats van TCP.U kunt Rserve-verbindingen nog steeds via TCP configureren en hoewel er momenteel geen datum is waarop TCP-verbindingen buiten gebruik worden gesteld, zullen deze _uiteindelijk_ verouderd raken.
    
    Als dat eenmaal het geval is, is HTTP vereist voor alle verbindingen met Rserve.We raden u aan uw bestaande Rserve TCP-verbindingen vóór de buitengebruikstelling naar HTTP te migreren.Als u dit nu doet, hoeft u geen aanvullende wijzigingen meer door te voeren als Rserve TCP eenmaal volledig is verouderd.Meer informatie over de manier waarop u een bestaande Rserve-verbinding van TCP wijzigt in HTTP vindt u in
7. Klik op Create (Maken).

### Een verbinding voor een analyse-uitbreiding bewerken of verwijderen

Als u een configuratie wilt bewerken of verwijderen, navigeert u naar Analyse-uitbreidingen op het tabblad Uitbreidingen van uw site.

![De pictogrammen Bewerken en Verwijderen zijn gemarkeerd in de opties van Analyse-uitbreidingen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/analytics-extension-edit-delete.png)

Klik op het pictogram Bewerken of Verwijderen en volg de aanwijzingen in de prompts om de configuratie te wijzigen.

## Clientvereiste: tussenliggende certificaatketen voor externe service Rserve

U moet een volledige certificaatketen installeren op Tableau Desktop\-computers (Windows en Mac) die verbinding maken met een externe RServe-verbinding via Tableau Server. Deze vereiste is het gevolg van de manier waarop Rserve de handshake op beveiligde verbindingen beheert.

Het is niet voldoende om een root-certificaat op Tableau Desktop te importeren. De volledige certificaatketen moet op de clientcomputer worden geïmporteerd.

## Scriptfouten

Tableau kan niet controleren of werkmappen die een analyse-uitbreiding gebruiken juist worden weergegeven in Tableau Server. Er kunnen scenario's voorkomen waarin een vereiste statistische bibliotheek beschikbaar is op de computer van een gebruiker, maar niet in de instantie voor de analyse-uitbreiding die Tableau Server gebruikt.

Er wordt een waarschuwing weergegeven wanneer u een werkmap publiceert, als deze weergaven bevat die gebruikmaken van een analyse-uitbreiding.

Dit werkblad bevat scripts voor externe services, die pas op het doelplatform kunnen worden weergegeven als de beheerder een verbinding voor externe services configureert.

## Het gebruik van analyse-uitbreidingen bepalen

Vanaf versie 2021.2 worden configuraties van analyse-uitbreidingen op werkmapniveau toegewezen. Hierdoor kunnen beheerders aangepaste weergaven gebruiken om query's uit te voeren op de Tableau-opslagplaats en te bepalen welke werkmappen gebruikmaken van welke uitbreidingen en hoe vaak ze worden gebruikt.

Hiervoor moet u de tabel met werkmapverbindingen koppelen aan tabellen die het gebruik van werkmappen weergeven. Zie [Data verzamelen met de Tableau Server-opslagplaats](https://help.tableau.com/current/server-linux/nl-nl/perf_collect_server_repo.htm) en [Aangepaste beheerweergaven maken](https://help.tableau.com/current/server-linux/nl-nl/adminview_postgres.htm) voor meer informatie over het maken en gebruiken van aangepaste beheerweergaven.

## Andere artikelen in deze sectie
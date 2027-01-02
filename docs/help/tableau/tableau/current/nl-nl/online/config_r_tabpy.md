---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cb355e178e7e770a44c1937acb9fb6a37d4b620925c0b5f1a762f44335a62157
title: Verbindingen met analyse-uitbreidingen configureren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/config_r_tabpy.md
canonical_url: https://help.tableau.com/current/online/nl-nl/config_r_tabpy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 88fe471ca6621614de99d2c35a74874758049d4130df9d11e8500c8f914e2fc2
description: Configure analytics extension connections for R, Python, and Einstein Discovery in Tableau Cloud.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Verbindingen met analyse-uitbreidingen configureren

Met analyse-uitbreidingen kunt u de dynamische berekeningen van Tableau in een werkmap uitbreiden met programmeertalen, zoals R en Python, met Einstein Discovery en met andere tools en platforms. Met deze eindpunten voor instellingen kunt u analyse-uitbreidingen configureren op uw site in Tableau Cloud. Zie [API voor analyse-uitbreidingen](https://tableau.github.io/analytics-extensions-api/) voor meer informatie.

Zie [Expressies met analyse-uitbreidingen doorgeven](https://help.tableau.com/current/pro/desktop/nl-nl/r_connection_manage.htm) in de _Help voor Tableau Desktop en webauthoring_ voor meer informatie over gebruikersscenario's en het configureren van analyseverbindingen in Tableau Desktop of voor webauthoring.

**Opmerking:** vanaf juni 2021 kunt u meerdere verbindingen voor analyse-uitbreidingen maken voor een site, waaronder meerdere verbindingen voor hetzelfde type uitbreiding (momenteel bent u beperkt tot één Einstein Discovery-analyse-uitbreiding voor elke site). Zie [Release-opmerkingen voor Tableau Cloud](https://help.tableau.com/current/online/nl-nl/whatsnew_online.htm#2021-2-multiple-analytics-ext-per-TOLsite)voor meer informatie.

In dit onderwerp wordt beschreven hoe u sites in Tableau Cloud met analyse-uitbreidingen configureert.

## Beveiligingsvereisten en configuratie

Voor een betere beveiliging is in Tableau Cloud een versleuteld kanaal en geverifieerde toegang tot de externe services die worden gebruikt voor analyse-uitbreidingen vereist.

### Certificaat

De server waarop de externe service voor analyse-uitbreidingen wordt uitgevoerd, moet zijn geconfigureerd met een geldig TLS/SSL-certificaat van een vertrouwde externe certificeringsinstantie (CA). Tableau Cloud brengt geen verbinding tot stand met externe servers die zijn geconfigureerd met een zelfondertekend certificaat, een certificaat van een privé-PKI of een certificaat dat niet wordt vertrouwd door een erkende externe certificeringsinstantie.

### Configuratie acceptatielijst voor firewalls

Veel organisaties implementeren een firewall waarvoor acceptatielijstuitzonderingen zijn vereist voor bekende hosts buiten het netwerk. In dit scenario moet u twee IP-adressen van Tableau Cloud opgeven als uitzonderingen. De twee IP-adressen van Tableau Cloud die worden gebruikt voor verbindingen met servers voor analyse-uitbreidingen zijn: `44.224.205.196` En `44.230.200.109`.

## De instellingen voor analyse-uitbreidingen configureren

1. Meld u als sitebeheerder aan bij Tableau Cloud.
2. Klik op Instellingen.
3. Klik op de pagina Instellingen op het tabblad Uitbreidingen en scrol vervolgens naar Analyse-uitbreidingen.
4. Selecteer Analyse-uitbreidingen inschakelen voor site.
5. Klik op Nieuwe verbinding maken.
6. Klik in het dialoogvenster Nieuwe verbinding op het verbindingstype dat u wilt toevoegen en voer vervolgens de configuratie-instellingen voor uw analyseservice in:
    
    ![Er wordt een nieuw verbindingsdialoogvenster weergegeven met vier opties voor het selecteren van het verbindingstype: TabPy, Einstein Discovery, RServe en Analytics Extensions API.](/tableau/current/nl-nl/online/nl-nl/Img/analytics-extension-site-cx-type.png)
7. De opties die u moet configureren, zijn afhankelijk van het verbindingstype dat u kiest:
    
    - Voor een Einstein Discovery-verbinding klikt u op Inschakelen.
    - Voor API-verbindingen voor TabPy, RServe en analyse-uitbreidingen voert u de volgende informatie in:
        - Verbindingsnaam: geef het servertype op waarmee u verbinding maakt. RServe ondersteunt verbindingen met R met behulp van het RServe-pakket. TABPY ondersteunt verbindingen met Python met behulp van TabPy, of met andere analyse-uitbreidingen.
        - SSL vereisen: selecteer deze optie om de verbinding met de analyseservice te versleutelen. Als u een URL met `HTTPS` opgeeft in het veld Hostnaam, moet u deze optie selecteren.
        - Hostnaam: geef de naam van de computer of de URL op waarop de analyseservice wordt uitgevoerd. Dit veld is hoofdlettergevoelig.
        - Poort: geef de poort voor de service op.
        - Meld u aan met een gebruikersnaam en wachtwoord: selecteer deze optie om de gebruikersnaam en het wachtwoord op te geven die worden gebruikt voor de verificatie bij de analyseservice.
    
    **Belangrijk:** vanaf versie 2026.3.0 zijn nieuwe Rserve-verbindingen standaard ingesteld op HTTP in plaats van TCP.U kunt Rserve-verbindingen nog steeds via TCP configureren en hoewel er momenteel geen datum is waarop TCP-verbindingen buiten gebruik worden gesteld, zullen deze _uiteindelijk_ verouderd raken.
    
    Als dat eenmaal het geval is, is HTTP vereist voor alle verbindingen met Rserve.We raden u aan uw bestaande Rserve TCP-verbindingen vóór de buitengebruikstelling naar HTTP te migreren.Als u dit nu doet, hoeft u geen aanvullende wijzigingen meer door te voeren als Rserve TCP eenmaal volledig is verouderd.Meer informatie over de manier waarop u een bestaande Rserve-verbinding van TCP wijzigt in HTTP vindt u in
8. Klik op Opslaan.

### Een verbinding voor een analyse-uitbreiding bewerken of verwijderen

Als u een configuratie wilt bewerken of verwijderen, navigeert u naar Analyse-uitbreidingen op het tabblad Uitbreidingen van uw site.

![De pictogrammen Bewerken en Verwijderen zijn gemarkeerd in de opties van Analyse-uitbreidingen.](/tableau/current/nl-nl/online/nl-nl/Img/analytics-extension-edit-delete.png)

Klik op het pictogram Bewerken of Verwijderen en volg de aanwijzingen in de prompts om de configuratie te wijzigen.

## Scriptfouten

Tableau kan niet controleren of werkmappen die een analyse-uitbreiding gebruiken juist worden weergegeven in Tableau Cloud. Er kunnen scenario's voorkomen waarin een vereiste statistische bibliotheek beschikbaar is op de computer van een gebruiker, maar niet in de instantie voor de analyse-uitbreiding die Tableau Cloud gebruikt.

Er wordt een waarschuwing weergegeven wanneer u een werkmap publiceert, als deze weergaven bevat die gebruikmaken van een analyse-uitbreiding.

Dit werkblad bevat scripts voor externe services, die pas op het doelplatform kunnen worden weergegeven als de beheerder een verbinding voor externe services configureert.

## Andere artikelen in deze sectie
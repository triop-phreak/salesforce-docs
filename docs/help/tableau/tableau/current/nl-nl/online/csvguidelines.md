---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 08daff59110d722b53149d56c0089ec6429109851ad78e6f406efaca87edf396
title: Richtlijnen voor CSV-importbestand
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/csvguidelines.md
canonical_url: https://help.tableau.com/current/online/nl-nl/csvguidelines.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e3fc4097946cc3bfba18e0a4ede5fc8170008839f58c77e98b191453091d23f4
description: CSV file format guidelines for bulk importing users into Tableau Cloud and Tableau Cloud Manager, with required columns.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Richtlijnen voor CSV-importbestand

U kunt gebruikers in bulk toevoegen door een bestand met door komma's gescheiden waarden (CSV) met gebruikersinformatie te maken en het bestand vervolgens te importeren. U kunt kenmerken in het CSV-bestand opnemen, zoals het licentieniveau en de publiceringstoegang, die op de gebruikers toegepast moeten worden terwijl u ze importeert.

In dit onderwerp worden de details van het CSV-bestand zelf besproken. Als u gebruikers wilt importeren met behulp van het CSV-bestand, kunt u:

- De sitebeheerpagina gebruiken. Zie [Gebruikers importeren](https://help.tableau.com/current/online/nl-nl/users_import.htm) voor meer informatie
- Het hulpprogramma `tabcmd` gebruiken. Zie [createsiteusers filename.csv](https://help.tableau.com/current/online/nl-nl/tabcmd_cmd.htm#idd1b7729f-dd20-475a-96f6-17fcd2577894) voor meer informatie.
- Tableau Cloud Manager gebruiken. Zie [Gebruikers beheren met Tableau Cloud Manager](https://help.tableau.com/current/online/nl-nl/cloud_manager_users.htm) voor meer informatie.

## Vereisten voor CSV-bestandsindelingen

Het CSV-bestand voor het importeren van gebruikers heeft de volgende opmaakvereisten:

- Geen kolomkoppen. Tableau Cloud gaat ervan uit dat elke regel in het bestand een gebruiker vertegenwoordigt.
- De UTF-8-indeling met BOM (byte-order mark) wordt alleen ondersteund bij het importeren naar sites. Als u importeert naar Tableau Cloud Manager, gebruik dan de UTF-8-indeling en verwijder eventuele BOM's uit uw bestanden.
    - Tekencoderingen zoals BIG-5 moeten worden omgezet naar UTF-8. U kunt dit doen door het bestand in een teksteditor te openen en Opslaan als te kiezen.
    - Als het teken `@` in het veld **gebruikersnaam** staat voor iets anders dan een domeinscheidingsteken, moet het in de hexadecimale notatie staan: `\0x40`. Zo moet `user@fremont@mycompany.com` worden geschreven als `user\0x40fremont@mycompany.com`.

## Vereiste kolomstructuur in het CSV-bestand

Het bestand mag geen koptekstrij bevatten. Het is niet noodzakelijk dat alle kolommen worden ingevuld, maar de vereiste kolomstructuur moet wel behouden blijven door alle verwachte komma's als scheidingsteken op te nemen.

De kolomstructuur varieert per product en per hulpprogramma voor importeren. Zorg ervoor dat u de juiste structuur voor uw omgeving gebruikt:

- **Tableau Cloud:** gebruikersnaam, wachtwoord, weergavenaam, licentieniveau, beheerdersniveau, publicatiemogelijkheid, e-mailadres
- **Tableau Cloud met Tableau Cloud Manager (TCM):** gebruikersnaam, wachtwoord, tenant- of site-URI, weergavenaam, licentieniveau, beheerdersniveau, publicatiemogelijkheid, e-mailadres, verificatietype
- **Tableau Server:** gebruikersnaam, wachtwoord, weergavenaam, licentieniveau, beheerdersniveau, publicatiemogelijkheid, e-mailadres
- **Tableau Server met identiteitspools:** gebruikersnaam, wachtwoord, weergavenaam, licentieniveau, beheerdersniveau, publicatiemogelijkheid, e-mailadres, identiteitspoolnaam, identificatie

Zie het gedeelte met kolomdetails hieronder voor meer informatie over de mogelijke waarden voor elke kolom.

> [!WARNING]
> 
> **Belangrijk:** De volgorde van de kolommen is van belang. De eerste kolom wordt behandeld als de gebruikersnaam, de tweede als het wachtwoord, de derde als weergavenaam enzovoort, ongeacht de inhoud van de kolommen. Als u waarden voor een veld weglaat, moet u nog steeds het kommascheidingsteken van het veld opnemen.

## Kolomdetails voor Tableau Cloud CSV

Als het CSV-bestand alleen waarden voor Gebruikersnaam (e-mailadressen) bevat, ontvangen de gebruikers een e-mailuitnodiging voor de site. Gebruikers kunnen dan op de site hun accounts aanmaken, maar de accounts blijven zonder licentie totdat een beheerder de accounts configureert (weergavenaam, licentieniveau enzovoort). Het e-mailadres van een gebruiker op de site kan op de site worden weergegeven met een voorlooppunt (zoals `.user@domain.com`) totdat deze gebruiker voor de eerste keer inlogt.

Kolomstructuur voor het CSV-bestand: _username, password, display name, license level, administrator level, publishing capability, email address_

### Kolomdetails

Kolommen die leeg zijn, moeten nog steeds worden gescheiden door komma's om de kolomstructuur te behouden.

**Username:** _vereist_. Het e-mailadres van de gebruiker.

**Password**: _genegeerd_. Het is aan te raden deze kolom leeg te laten.

- Nieuwe gebruikers moeten een wachtwoord en een weergavenaam selecteren wanneer ze zich voor het eerst aanmelden bij Tableau Cloud. Als een gebruiker al een Tableau-account heeft, heeft hij/zij mogelijk ook al een wachtwoord.

**Display name**: _genegeerd_. Het is aan te raden deze kolom leeg te laten.

**License level:** de mogelijkheden zijn **Creator**, **Explorer**, **Viewer**, of **Unlicensed**. Als u dit veld leeg laat, is het licentieniveau 'Unlicensed'.

**Administrator level**: de waarde is **Site** of **None**. Als u dit veld leeg laat, is het beheerdersniveau 'None'.

- Site = Sitebeheerder, None = niet een beheerder.
- **Opmerking**: Cloud is alleen een relevante waarde bij gebruik van Tableau Cloud Manager. Zie [Gebruikers beheren met Tableau Cloud Manager](https://help.tableau.com/current/online/nl-nl/cloud_manager_users.htm) voor meer informatie.

**Publishing capability**: geaccepteerde waarden zijn **Yes/True/1** of **No/False/0**. Als u dit veld leeg laat, is de publicatiemogelijkheid 'False'.

- Als het licentieniveau Creator is, moet de publicatiemogelijkheid de waarde Yes/True/1 hebben
- Als het licentieniveau Explorer is, is de waarde voor de publicatiemogelijkheid wat de siterol onderscheidt tussen Explorer (kan publiceren) en Explorer
- Als het licentieniveau Viewer of Unlicensed is, kan de gebruiker niet publiceren, ongeacht de waarde van deze kolom

**Email address:** met ingang van juli 2025 (Tableau 2025.2) kunt u een e-mailadres opgeven als dit anders is dan de gebruikersnaam. E-mailadressen worden uitsluitend gebruikt voor meldingen. Als er geen e-mailadres wordt opgegeven, gebruikt Tableau Cloud de waarde in het vereiste gebruikersnaamveld om meldingen naar te verzenden. Om veiligheidsredenen kunt u alleen het e-mailadres opgeven van een gebruiker die lid is van slechts één site.  

### Verificatietype zonder TCM

Als u Tableau Cloud Manager niet gebruikt, kunt u tijdens het uploaden slechts één standaardverificatietype instellen. U kunt het verificatietype voor individuele gebruikers later wijzigen.

- Wanneer u een CSV-bestand rechtstreeks in Tableau Cloud uploadt, geeft u bij het importeren van het bestand het verificatietype op. Dat type is van toepassing op alle geïmporteerde gebruikers.
- Als u `tabcmd` gebruik om gebruikers te importeren, moet u tijdens het uploaden het verificatietype en de siterol instellen die van toepassing zijn op alle gebruikers in het CSV-bestand. Zie [createsiteusers filename.csv](https://help.tableau.com/current/online/nl-nl/tabcmd_cmd.htm#idd1b7729f-dd20-475a-96f6-17fcd2577894) voor meer informatie.

Als u tijdens het uploaden een specifiek verificatietype per gebruiker wilt instellen, moet u Tableau Cloud Manager gebruiken. Zie [Gebruikers beheren met Tableau Cloud Manager](https://help.tableau.com/current/online/nl-nl/cloud_manager_users.htm) voor meer informatie.

### Voorbeeldstructuur van Tableau Cloud CSV

> [!TIP]
> 
> Vergeet niet dat de structuur als volgt is: `username, password, display name, license level, administrator level, publishing capability, email address` zonder spaties tussen de komma's als een kolom leeg wordt gelaten.

In het volgende voorbeeld ziet u een gebruiker die de siterol Explorer (kan publiceren) toegewezen krijgt, geen sitebeheerder is en kan publiceren naar projecten waarvoor deze gebruiker over de juiste inhoudsmachtigingen beschikt.

user1@domain.com,,,Explorer,None,true,user1@domain2.com

Door de kolom voor beheerdersniveau te wijzigen, kunt u de volgende gebruiker importeren als sitebeheerder met de siterol Sitebeheerder Explorer.

adminuser@domain.com,,,Explorer,Site,true,adminuser@domain2.com

## Kolomdetails voor TCM CSV

Als het CSV-bestand alleen waarden voor een gebruikersnaam (e-mailadres) bevat, ontvangen de gebruikers een e-mailuitnodiging voor de site. Gebruikers kunnen dan op de site hun accounts aanmaken, maar de accounts blijven zonder licentie totdat een beheerder de accounts configureert (weergavenaam, licentieniveau enzovoort).

Houd er rekening mee dat lege kolommen toch gescheiden moeten worden door komma's om de kolomstructuur te behouden.

Kolomstructuur voor het CSV-bestand: `tenant or site URI, username, password, display name, license level, administrator level, publishing capability, authentication type`

### Kolomdetails

**Tenant or site URI:** de Uniform Resource Identifier voor de tenant of de site.

**Username:** _vereist_. Het e-mailadres van de gebruiker.

**Password**: _genegeerd_. Het is aan te raden deze kolom leeg te laten.

- Nieuwe gebruikers moeten een wachtwoord en een weergavenaam selecteren wanneer ze zich voor het eerst aanmelden bij Tableau Cloud. Als een gebruiker al een Tableau-account heeft, heeft hij/zij mogelijk ook al een wachtwoord.

**Display name**: _genegeerd_. Het is aan te raden deze kolom leeg te laten.

**License level:** de mogelijkheden voor de site zijn **Creator**, **Explorer**, **Viewer** of **Unlicensed**. Als u dit veld leeg laat, is het licentieniveau 'Unlicensed'.

Administrator level**:** dit kan **Site**, **Cloud** of **None** zijn. Als u dit veld leeg laat, is het beheerdersniveau 'None'.

- Site = Sitebeheerder, None = Niet een beheerder, Cloud = Cloudbeheerder.

**Publishing capability:** dit kan **True** of **False** voor de site zijn. Als u dit veld leeg laat, is de publicatiemogelijkheid 'False'.

- Als het licentieniveau Creator is, moet de publicatiemogelijkheid de waarde True hebben
- Als het licentieniveau Explorer is, is de waarde voor de publicatiemogelijkheid wat de siterol onderscheidt tussen Explorer (kan publiceren) en Explorer
- Als het licentieniveau Viewer of Unlicensed is, kan de gebruiker niet publiceren, ongeacht de waarde van deze kolom

**Authentication type:** het type gebruikersverificatie voor toegang tot een site of tenant. Dit kan **Google**, **OpenID**, **Salesforce**, **SAML**, **TableauIDWithMFA** of **STANDAARD** zijn.

### TCM CSV-voorbeeldstructuur

> [!TIP]
> 
> vergeet niet dat de structuur als volgt is: `tenant or site URI, username, password, display name, license level, administrator level, publishing capability, authentication type` zonder spaties tussen de komma's als een kolom leeg wordt gelaten.

In het volgende voorbeeld ziet u een gebruiker die de rol van cloudbeheerder heeft gekregen in Tableau Cloud Manager en die zich verifieert met gebruik van Tableau met MFA.

TCM,cloudadminuser@domain.com,,,,Cloud,,TableauIDWithMFA

Door de verificatiekolom te wijzigen, kunt u de volgende gebruiker importeren met een ander verificatietype, indien dat is geconfigureerd in de instellingen van Tableau Cloud Manager.

TCM,cloudadminuser@domain.com,,,,Cloud,,Salesforce

In het volgende voorbeeld kunt u de gebruiker met de siterol Explorer (kan publiceren) importeren met gebruik van Tableau met MFA-verificatie.

MySite,user1@domain.com,,,Explorer,None,True,TableauIDWithMFA

## CSV-instellingen en siterollen

Het licentieniveau, de beheerder en de uitgeversinstellingen voor een gebruiker bepalen hoe de siterol van de gebruiker wordt ingesteld tijdens het importproces. Hieronder ziet u hoe siterollen in het CSV-bestand worden vastgelegd.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 30%;"><col style="width: 30%;"><col style="width: 20%;"><col></colgroup><tbody><tr><td style="font-weight: bold;">Siterol</td><td style="font-weight: bold;">License level</td><td style="font-weight: bold;">Administrator level</td><td style="font-weight: bold;">Publishing capability</td></tr><tr><td><p><b>Cloudbeheerder</b></p><p><i>Deze rol is alleen geldig als u gebruikers importeert terwijl u bent aangemeld bij Tableau Cloud Manager (en dus niet aangemeld bij een specifieke site).</i></p></td><td>Unlicensed</td><td>Cloud</td><td>False</td></tr><tr><td><p><b>Sitebeheerder Creator</b> of <b>Sitebeheerder Explorer</b></p><p><i>Deze rollen zijn alleen geldig als u gebruikers importeert terwijl u bent aangemeld bij een specifieke site.</i></p></td><td>Creator of Explorer</td><td>Site</td><td>True</td></tr><tr><td><b>Creator</b></td><td>Creator</td><td>None</td><td>True</td></tr><tr><td><b>Explorer (kan publiceren)</b></td><td>Explorer</td><td>None</td><td>True</td></tr><tr><td><b>Explorer</b></td><td>Explorer</td><td>None</td><td>False</td></tr><tr><td><b>Viewer</b></td><td>Viewer</td><td>None</td><td>False</td></tr><tr><td><b>Unlicensed</b></td><td>Unlicensed</td><td>None</td><td>False</td></tr></tbody></table>
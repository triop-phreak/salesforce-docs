---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 81c40210e9f4aeacb52eac36297b45e0482818f173747b63c216bbce18df58b3
title: Databron Tokens
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/adminview_insights_tokens.md
canonical_url: https://help.tableau.com/current/online/nl-nl/adminview_insights_tokens.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4a9aa254015a2a9c2c117d29c2b058a8a62eebe72af732c95f3ee2f94599791c
description: Build custom views from the Tokens data source to monitor PAT, refresh, and OAuth token expiration.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Databron Tokens

Tokens bevat informatie over actieve, niet-verlopen gebruikerstokens op de site, inclusief persoonlijke toegangstokens (PAT's), vernieuwingstokens en OAuth-tokens. Sitebeheerders kunnen het gebruik en het verlopen van tokens volgen via de databron, waarbij essentiële tokens indien nodig worden geroteerd.

De volgende tokens zijn opgenomen in de databron:

- **OAuth-database** - Beheer de toegangstokens die worden gebruikt voor OAuth-verbindingen. De tokens zijn geldig totdat een Tableau Cloud-gebruiker deze verwijdert, of totdat de dataprovider deze intrekt. Zie [OAuth-verbindingen](https://help.tableau.com/current/online/nl-nl/protected_auth.htm) voor meer informatie.
- **OAuth-client** - Beheer vernieuwingstokens die worden gebruikt door verbonden clients, zoals Tableau Desktop en Tableau Prep. Zie [Toegang tot sites vanaf verbonden clients](https://help.tableau.com/current/online/nl-nl/to_connected_clients.htm) voor meer informatie.
- **Persoonlijke toegangstokens (PAT's)** - Beheer verificatietokens met een lange levensduur die worden gebruikt om aan te melden bij Tableau Cloud, zoals geautomatiseerde scripts en taken die zijn gemaakt met de Tableau REST API. Zie [Persoonlijke toegangstokens](https://help.tableau.com/current/online/nl-nl/security_personal_access_tokens.htm) voor meer informatie.

Sitebeheerders kunnen op elk moment snel een token intrekken door de licentie van een gebruiker met het ongewenste token in te trekken. Met het voorbehoud dat er nieuwe tokens moeten worden aangemaakt wanneer de gebruiker een nieuwe licentie krijgt. Volg de links in de vorige sectie voor stappen voor het verwijderen of intrekken van specifieke typen tokens.

## Aangepaste weergaven maken

Als u een sitebeheerder bent of iemand aan wie toegang is verleend tot het Beheerdersinzichten-project, hebt u rechtstreeks toegang tot de Beheerdersinzichten-databronnen vanuit Tableau Cloud met webauthoring of via Tableau Desktop om aangepaste weergaven samen te stellen. Zie [Beheerdersinzichten gebruiken om aangepaste weergaven te maken](https://help.tableau.com/current/online/nl-nl/adminview_insights.htm) voor meer informatie over verbinding maken met de databronnen Beheerdersinzichten.

### Voorbeeld: Wanneer zijn OAuth-databasetokens voor het laatst bijgewerkt?

Maak aan de hand van de volgende stappen een weergave die meet wanneer OAuth-databasetokens voor het laatst zijn bijgewerkt en de naleving van tokenrotatie binnen een organisatie controleert.

1. Maak verbinding met de databron Tokens.
2. Sleep vanuit het deelvenster Data de optie Tokentype naar de container Filter. Schakel het selectievakje OAuth-database in en klik OK.
3. Sleep Databasetype, Gebruikersnaam database en Laatst bijgewerkt naar de container Rijen.
4. Klik op de container Rijen met de rechtermuisknop op Laatst bijgewerkt en selecteer Exacte datum in het contextmenu. Verander het veld van Continu naar Discreet.
5. Klik in het menu op Analyse > Berekend veld maken.
    
    1. Naam: Dagen sinds de laatste update
    2. Berekening:
        
        ```
        ROUND(TODAY()-[Last Updated])
        ```
6. Klik op OK.
7. Sleep vanaf het venster Data Dagen sinds laatste update naar de container Rijen. Verander het veld van Continu naar Discreet.

### Voorbeeld: Wanneer verlopen ingebedde OAuth-databasetokens?

Om verstoringen, zoals fouten bij het laden van weergaven en mislukte extractvernieuwingen, te voorkomen, is het belangrijk om de vervaldatum van ingebedde OAuth-databasetokens te controleren. Maak aan de hand van de volgende stappen een weergave waarmee u tokens kunt identificeren die bijna verlopen, zodat gebruikers hun referenties proactief kunnen vernieuwen.

**Opmerking:** Tableau slaat geen vervaltijden op voor OAuth-databasetokens. Om deze informatie te verkrijgen, neemt u contact op met uw databasebeheerder om de vervaldetails voor elk databasetype te verifiëren.

1. Maak verbinding met de databron Tokens.
2. Sleep vanuit het deelvenster Data de optie Tokentype naar de container Filter. Schakel het selectievakje OAuth-database in en klik OK.
3. Sleep Databasetype en E-mailadres van eigenaar naar de container Rijen.
4. Klik in het menu op Analyse > Berekend veld maken. In dit voorbeeld gebruiken we een Snowflake-database met een vervaltermijn van 90 dagen.
    
    1. Naam: `Expires At (all tokens)`
    2. Berekening:
        
        IF \[Token Type\] = 'OAuth Database'  
        THEN  
        IF \[Database Type\] = 'snowflake'  
        THEN DATEADD('day', 90, \[Last Updated\])  
        // add conditions for other database types here //  
        ELSE NULL  
        END  
        ELSE \[Expires At\]  
        END
5. Klik in het menu op Analyse > Berekend veld maken.
    
    1. Naam: `Days Until Expiration`
    2. Berekening:
        
        DATEDIFF('day', TODAY(), \[Expires At (all tokens)\])
6. Sleep Dagen tot verlopen naar de container Rijen. Verander het veld van Continu naar Discreet.
7. Sleep Dagen tot verlopen naar de container Filters. Selecteer Alle waarden, waarbij u het maximum instelt op 14. Hiermee worden tokens gefilterd die in de komende 14 dagen verlopen of die al zijn verlopen. Pas dit indien nodig aan.
8. Gebruik de resulterende waarden om contact op te nemen met gebruikers van wie de tokens binnenkort verlopen.

### Voorbeeld: Welke gebruikers bezitten persoonlijke toegangscodes op de site?

In het volgende voorbeeld worden de namen en siterollen weergegeven van gebruikers die eigenaar zijn van persoonlijke toegangstokens op de site. U kunt het filter aanpassen voor andere tokentypen.

1. Maak verbinding met de databronnen Tokens en TS-gebruikers.
2. Selecteer Data > Combinatierelaties bewerken.
3. Stel in het dialoogvenster Relaties combineren de primaire databron in op Tokens en selecteer het keuzerondje Aangepast.
4. Klik op Toevoegen.
5. In het dialoogvenster Veldtoewijzing toevoegen/bewerken wijst u E-mailadres van eigenaar toe aan E-mailadres van gebruiker en klikt u op OK > OK.
6. Sleep vanuit het deelvenster Data de optie Tokentype naar de container Filter. Schakel het selectievakje PAT in en klik OK.
7. Sleep vanaf het venster Data Gebruikersnaam, Siterol van gebruiker, Verloopt op en Laatst gebruikt om naar de container Rijen.
8. Controleer of E-mailadres van gebruiker het koppelingsveld in het venster Data is. Als er een verbroken koppeling is, klikt u op het pictogram naast de veldnaam om de twee databronnen te koppelen.
9. Klik op de container Rijen met de rechtermuisknop op Verloopt op en selecteer Exacte datum in het contextmenu. Verander het veld van Continu naar Discreet.
10. Herhaal stap 7 voor Laatst gebruikt om.

## Doe meer met uw data

Met Tableau Prep kunt u een join maken van Tokens met andere Beheerdersinzichten-databronnen op de volgende velden om meer inzicht te krijgen in uw site. Als u data van meerdere Tableau Cloud-sites analyseert, moet u ook een join maken voor "Site-LUID = Site-LUID".

- Om de siterol van de tokeneigenaar te zien, voegt u Tokens toe aan TS-gebruikers op "E-mailadres van eigenaar" = "E-mailadres van gebruiker"
- Om het groepslidmaatschap van de tokeneigenaar te zien, voegt u Tokens toe aan Groepen op "E-mailadres van eigenaar" = "E-mailadres van gebruiker"

Zie [Data aggregeren, er een join van maken of ze verenigen](https://help.tableau.com/current/prep/nl-nl/prep_combine.htm) in de Help van Tableau Prep voor meer informatie.

## Dataschema

In de volgende tabel worden de velden weergegeven die deel uitmaken van de databron Tokens. Elke rij met data komt overeen met een combinatie van token-ID en e-mailadres van de eigenaar.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>Map</th><th>Veldnaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td rowspan="5">Database</td><td>Asset Key ID</td><td>Numeriek</td><td>ID van het database-item. Is van toepassing op OAuth-databasetokens.</td></tr><tr><td>Database Type</td><td>Tekenreeks</td><td>Het type database, bijvoorbeeld Salesforce, Snowflake, etc. Is van toepassing op OAuth-databasetokens.</td></tr><tr><td>Database User Name</td><td>Tekenreeks</td><td>Naam van de gebruiker die verbinding maakt met de database. Is van toepassing op OAuth-databasetokens.</td></tr><tr><td>Instance URL</td><td>Tekenreeks</td><td>De URL van de instantie voor de dataprovider, bijvoorbeeld https://login.salesforce.com. Is van toepassing op OAuth-databasetokens.</td></tr><tr><td>Last Updated</td><td>Datum-tijd</td><td>Datum en tijd in UTC waarop de databronreferenties voor het laatst zijn gewijzigd. Is van toepassing op OAuth-databasetokens.</td></tr><tr><td rowspan="2">Devices</td><td>Device ID</td><td>Tekenreeks</td><td>ID van de verbonden client die aan het token is gekoppeld. Is van toepassing op OAuth-clienttokens.</td></tr><tr><td>Device Name</td><td>Tekenreeks</td><td>Naam van de verbonden client die aan het token is gekoppeld. Is van toepassing op OAuth-clienttokens.</td></tr><tr><td rowspan="2">Site</td><td>Site LUID</td><td>Tekenreeks</td><td>De LUID van de Tableau Cloud-site. Wordt voornamelijk gebruikt om naar inhoud te verwijzen via de REST API.</td></tr><tr><td>Site Name</td><td>Tekenreeks</td><td>De naam van de Tableau Cloud-site.</td></tr><tr><td rowspan="8">Token</td><td>Expires At</td><td>Datum-tijd</td><td>Datum en tijd waarop het token verloopt, in UTC. Is van toepassing op PAT- en OAuth-clienttokens.</td></tr><tr><td>GUID</td><td>Tekenreeks</td><td>Unieke ID van het token. Is van toepassing op PAT- en OAuth-clienttokens.</td></tr><tr><td>Issued At</td><td>Datum-tijd</td><td>Datum en tijd waarop het token is uitgegeven, in UTC.</td></tr><tr><td>Last Used At</td><td>Datum-tijd</td><td>Datum en tijd waarop het token voor het laatst is gebruikt, in UTC. Is van toepassing op PAT- en OAuth-clienttokens.</td></tr><tr><td>Owner Email</td><td>Tekenreeks</td><td>E-mailadres van de tokeneigenaar.</td></tr><tr><td>PAT Name</td><td>Tekenreeks</td><td>Naam van het persoonlijke toegangstoken. Is van toepassing op PAT's (persoonlijke toegangstokens).</td></tr><tr><td>Token Identifier</td><td>Tekenreeks</td><td>Identificeert op unieke wijze een rij met data met behulp van de GUID voor PAT- en OAuth-clienttokens en de Sleutel-ID asset voor OAuth-databasetokens.</td></tr><tr><td>Token Type</td><td>Tekenreeks</td><td>Een opgesomde waarde voor het tokentype. Dit kan een PAT (persoonlijk toegangstoken), OAuth-client of Oauth-database zijn.</td></tr><tr><td>-</td><td>Admin Insights Published At</td><td>Datum-tijd</td><td>Datum en tijd in UTC waarop de databron Beheerdersinzichten voor het laatst is gepubliceerd.</td></tr></tbody></table>
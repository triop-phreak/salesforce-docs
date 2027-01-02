---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bface4364f40202215436d399abaf5ae2e3c9d72cc23c35435f60653644e84dc
title: Persoonlijke toegangstokens voor Tableau Cloud
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/cloud_manager_personal_access_tokens.md
canonical_url: https://help.tableau.com/current/online/nl-nl/cloud_manager_personal_access_tokens.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5e2c3fea7f1cb0e018cbc76aa46e285896562481dd0c60219ab8e4995f024cce
description: Create and revoke personal access tokens to authenticate to the Tableau Cloud Manager REST API.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Persoonlijke toegangstokens voor Tableau Cloud

Persoonlijke toegangstokens (Personal Access Tokens, PAT's) bieden u de mogelijkheid om verificatietokens met een lange levensduur te maken. Met PAT's kunt u zich aanmelden bij de Tableau Cloud Manager (TCM) REST API zonder dat in code vastgelegde referenties (gebruikersnaam en wachtwoord) of interactieve aanmelding nodig is. Zie [Tableau Cloud Manager REST API](https://help.tableau.com/current/api/cloud-manager/nl-nl/index.html) voor meer informatie.

> [!WARNING]
> 
> **Belangrijk:** TCM PAT's kunnen niet worden gebruikt voor aanmelding bij de Tableau REST API. Om u te verifiëren bij de Tableau REST API, moet u PAT's gebruiken die in Tableau Cloud zijn gegenereerd. Zie [Persoonlijke toegangstokens](https://help.tableau.com/current/online/nl-nl/security_personal_access_tokens.htm) voor informatie over het gebruik van PAT's met Tableau Cloud.

U wordt aangeraden PAT's te maken voor geautomatiseerde scripts en taken die met de Tableau Cloud Manager REST API zijn gemaakt:

- **Betere beveiliging:** PAT's verkleinen het risico in het geval dat referenties in gevaar komen. In plaats van een gebruikersnaam en wachtwoord te gebruiken, kunnen gebruikers de impact van inbreuk op hun referenties beperken door een persoonlijk toegangstoken te gebruiken voor geautomatiseerde taken. Als een PAT wordt gecompromitteerd of wordt gebruikt in automatisering die niet goed functioneert of een risico vormt, kunt u het PAT intrekken in plaats van de referenties van de gebruiker te roteren of in te trekken.
- **Automatisering beheren:** Voor elk script of elke taak die wordt uitgevoerd, kan een PAT worden gemaakt. Hiermee kunt u automatiseringstaken binnen uw organisatie isoleren en beoordelen. Bovendien kunt u met PAT's wachtwoorden opnieuw instellen en metadata (gebruikersnaam, e-mailadres, enz.) van gebruikersaccounts wijzigen zonder dat hierdoor automatiseringstaken worden onderbroken, wat wel het geval zou zijn bij in code in de scripts vastgelegde referenties.

Opmerkingen:

- PAT's zijn nodig om een Tableau Cloud Manager REST API-aanmeldingsverzoek voor Tableau Cloud Manager (TCM) met meervoudige verificatie (MFA) ingeschakeld met Tableau-verificatie in te dienen.
- PAT's worden niet gebruikt voor generieke clienttoegang tot TCM.
- PAT's worden automatisch ingetrokken wanneer de TCM-verificatiemethode verandert.
- Wanneer u zich voor het eerst aanmeldt bij de Tableau Cloud Manager REST API, moet u een PAT maken met de TCM-gebruikersinterface aan de hand van de procedure die hieronder staat of die te vinden is onder [Verificatie](https://help.tableau.com/current/api/cloud-manager/nl-nl/docs/authentication.html) in de Help bij TCM REST API.

## Inzicht in persoonlijke toegangstokens

Wanneer een persoonlijk toegangstoken (PAT) wordt gemaakt, wordt dit 'gehasht' en vervolgens opgeslagen in de opslagplaats. Nadat het PAT is gehasht en opgeslagen, wordt het PAT-geheim één keer aan de gebruiker getoond en is het daarna niet meer toegankelijk zodra de gebruiker het dialoogvenster sluit. Daarom wordt gebruikers gevraagd om het PAT te kopiëren naar een veilige plaats en er net zo mee om te gaan als met een wachtwoord.

Wanneer het PAT tijdens uitvoering wordt gebruikt, vergelijkt TCM het PAT dat door de gebruiker wordt gepresenteerd met de gehashte waarde die in de opslagplaats is opgeslagen. Als deze overeenkomen, wordt er een geverifieerde sessie gestart. In de context van de autorisatie heeft de TCM-sessie die met een PAT is geverifieerd, dezelfde toegangsrechten en machtigingen als de PAT-eigenaar.

### Over de PAT-vervaldatum

Persoonlijke toegangstokens (PAT's) verlopen als ze 15 opeenvolgende dagen lang niet worden gebruikt of op basis van de tokenvervalwaarde die is geselecteerd bij het maken van het PAT, als dit eerder is.

Nadat de PAT's zijn verlopen, kunnen ze niet meer worden gebruikt voor verificatie en worden ze verwijderd van de pagina Mijn accountinstellingen van de Cloud-beheerder.

## Taken voor het beheren van PAT's van Cloud-beheerders

### Een PAT maken

Voor deze procedure moet u een geheim naar een bestand kopiëren. Het geheim is de tekenreeks die u opneemt in uw automatiseringsscripts, en wordt gebruikt voor verificatie bij Tableau Cloud Manager. Behandel het geheim op dezelfde manier als een wachtwoord: bescherm het geheim en deel het niet met anderen.

Volg deze stappen om een PAT te maken:

1. Meld u als cloudbeheerder aan bij Tableau Cloud Manager.
2. Klik bovenaan een pagina op uw profielafbeelding of initialen en selecteer vervolgens Mijn accountinstellingen.
3. Klik onder Persoonlijke toegangstokens op Token aanmaken.
4. Voer een beschrijvende naam in voor uw token in het veld Naam token.
5. Selecteer de vervaldatum voor het token en klik Token aanmaken.
6. Klik in het dialoogvenster Persoonlijk toegangstoken op Geheim kopiëren.
    
    ![](/tableau/current/nl-nl/online/nl-nl/Img/pats_secret.png)
7. Plak het geheim in een bestand en bewaar dit op een veilige locatie.
8. Wanneer u klaar bent, klikt u op Gereed.

**Opmerking:** een gebruiker kan maximaal 104 PAT's hebben.

### Een PAT intrekken

Cloud-beheerders kunnen hun PAT intrekken op hun pagina Mijn accountinstellingen met de volgende stappen:

1. Meld u als cloudbeheerder aan bij Tableau Cloud Manager.
2. Klik bovenaan een pagina op uw profielafbeelding of initialen en selecteer vervolgens Mijn accountinstellingen.
3. Ga naar het gedeelte Persoonlijke toegangstokens, zoek het PAT dat u wilt intrekken en klik vervolgens op de knop Token intrekken.
4. Klik in het dialoogvenster Verwijderen op Verwijderen.
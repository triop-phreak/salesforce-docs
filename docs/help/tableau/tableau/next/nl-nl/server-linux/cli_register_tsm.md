---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1a1a37ab99a6c0b0186dd439a4c0a4af7cf2672d083176b6a4c504dc5161f272
title: tsm register
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/cli_register_tsm.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/cli_register_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3eda64b9f7ba351061784bd36d64fde6db2cda3aebaa472db9e5f1f8c606f112
description: Reference for the tsm register command to register Tableau Server using a registration file.
---
[Doorgaan naar hoofdinhoud](#main-content)

# tsm register

U kunt gebruikmaken van de `tsm register`\-opdracht om Tableau Server te registreren. Met deze opdracht kunt u het registratiebestandssjabloon weergeven (met behulp van de `--template`\-optie) of het pad opgeven naar een voltooid registratiebestand (met behulp van de `--file`\-optie). U moet een van deze twee opties gebruiken wanneer u de `tsm register`\-opdracht aanroept.

### Overzicht

`tsm register --template | --file <registration-filename> [global options]`

### Opties

\--file <registration-filename>

Vereist.

Pad naar het bestand dat de registratiedata bevat.

\--template

Vereist.

Geeft de sjabloon voor het registratiebestand weer.

### Registratievelden

Het registratiebestand bevat de volgende velden.

`first_name`

De voornaam van de persoon die zich registreert voor Tableau Server.

`last_name`

De achternaam van de persoon die zich registreert voor Tableau Server.

`phone`

Het telefoonnummer van de contactpersoon voor deze registratie.

`email`

Het e-mailadres van de contactpersoon voor deze registratie.

`company`

De naam van de organisatie die zich registreert voor Tableau Server.

`industry`

De branche van de organisatie.

`company_employees`

Het aantal werknemers in de organisatie.

`department`

De afdeling van de persoon die zich registreert voor Tableau Server binnen de organisatie.

`title`

De functie van de persoon die zich registreert voor Tableau Server.

`city`

De stad waar de organisatie of de persoon die zich registreert, zich bevindt.

`state`

De staat of provincie waar de organisatie of de persoon die zich registreert, zich bevindt.

`zip`

De postcode waar de organisatie of de persoon die zich registreert, zich bevindt.

`country`

Het land waar de organisatie of de persoon die zich registreert, zich bevindt.

`opt_in`

Geeft aan hoe u het liefst marketingcommunicatie van Tableau wilt ontvangen. De standaardwaarde is `false` voor veel landen. Landspecifieke wetten kunnen van invloed zijn op de standaardinstelling voor dit veld. Zie de pagina [Privacy Information](https://www.salesforce.com/ap/company/privacy/) op de Salesforce-website voor meer informatie.

`eula`

Bevestigt dat u de licentieovereenkomst voor eindgebruikers (EULA) accepteert. De standaardwaarde is `accept`. U moet de EULA accepteren om Tableau Server te kunnen gebruiken. Als u niet akkoord gaat, kunt u Tableau Server niet uitvoeren.

## Algemene opties

\-h, --help

Optioneel.

Toon de opdracht help.

\-p, --password <password>

Vereist, samen met `-u` of `--username` als er geen sessie wordt uitgevoerd.

Geef het wachtwoord op voor de gebruiker die wordt opgegeven in `-u` of `--username`.

Als het wachtwoord spaties of speciale tekens bevat, plaatst u deze tussen aanhalingstekens:

`--password 'my password'`

\-s, --server https://<hostname>:8850

Optioneel.

Gebruik het opgegeven adres voor Tableau Services Manager. De URL moet beginnen met `https`. Voeg poort 8850 toe en gebruik de servernaam en niet het IP-adres. Bijvoorbeeld `https://<tsm_hostname>:8850`. Als er geen server is opgegeven, wordt uitgegaan van `https://<localhost | dnsname>:8850`.

\--trust-admin-controller-cert

Optioneel.

Gebruik deze vlag om het zelfondertekende certificaat op de TSM-controller te vertrouwen. Zie [TSM-clients verbinden](https://help.tableau.com/v0.0/server-linux/nl-nl/tsm_overview.htm#Connecti) voor meer informatie over certificaatvertrouwen en CLI-verbindingen.

\-u, --username <user>

Vereist als er geen sessie wordt uitgevoerd, samen met `-p` of `--password`.

Geef een gebruikersaccount op. Als u deze optie niet opneemt, wordt de opdracht uitgevoerd met de referenties waarmee u zich hebt aangemeld.
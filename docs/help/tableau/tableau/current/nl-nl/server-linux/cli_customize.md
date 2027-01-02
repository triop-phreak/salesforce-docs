---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8bf41cd8f756f41062969debc99c9b441e768da2ca9fbeb2ba7c30093bf4157c
title: tsm customize
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/cli_customize.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/cli_customize.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6bcba791fca69336383ca9d29e5ea5c29c1fb1be6fa80ee9b60c74662648decd
description: Reference for the tsm customize command to brand the Tableau Server browser experience.
---
[Doorgaan naar hoofdinhoud](#main-content)

# tsm customize

U kunt gebruik maken van de `tsm customize`\-opdracht om het uiterlijk van de Tableau Server-clientbrowserervaring aan te passen.

![Explorer-pagina Tableau Server](/tableau/current/nl-nl/server-linux/nl-nl/Img/custom_namelogo.png)

| Logo | Optievlag | Minimaal formaat/maximaal formaat, in pixels | Aanbevolen formaat, in pixels |
| --- | --- | --- | --- |
| **A** - Logo venstertabblad | kan niet worden gewijzigd | kan niet worden gewijzigd | kan niet worden gewijzigd |
| **B** - Servernaam | `--server-name` | niet van toepassing | niet van toepassing |
| **C** - Logo koptekst | `--header-logo` | Min 32 bij 32, max 160 bij 160 | 48 bij 48 |
| **Niet getoond** - Logo aanmelden | `--signin-logo` | Max 3000 bij 3000 |   |
| Logo koptekst/logo aanmelden | `--logo` | Min 32 bij 32, max 160 bij 160 | 48 bij 48 |
| **Niet getoond** - Logo is zichtbaar wanneer het navigatiedeelvenster is geminimaliseerd | `--compact-logo` | Max 32 bij 32 | 32 bij 32 |

De afbeeldingsbestanden die u gebruikt, moeten de indeling gif, jpeg of png hebben.

De achtergrondkleuren van de koptekst en de aanmeldpagina zijn niet hetzelfde. Als u voor beide locaties dezelfde afbeelding gebruikt (als u bijvoorbeeld de `--logo`\-optie gebruikt) kan uw logo er anders uitzien, afhankelijk van waar het in de serverinterface verschijnt.

Als onderdeel van uw noodherstelplan raden we u aan een back-up van de aangepaste afbeeldingsbestanden op een veilige locatie buiten de Tableau Server te bewaren. De afbeeldingsbestanden die u aan Tableau Server toevoegt, worden door de Clientbestandsservice opgeslagen en gedistribueerd naar andere knooppunten. De bestanden worden echter niet opgeslagen in een herstelbaar formaat. Zie [Tableau Server - Clientbestandsservice](https://help.tableau.com/current/server-linux/nl-nl/server_process_cfs.htm).

### Overzicht

`tsm customize [options] [global options]`

Nadat u de `customize`\-opdracht hebt uitgevoerd, moet u de volgende opdracht uitvoeren om de wijzigingen toe te passen:

`tsm pending-changes apply`

### Opties

**Opmerking:** Het gebruikte pad en de naam van het afbeeldingsbestand mogen geen spaties bevatten.

\--compact-logo "<path-to-logo>"

Optioneel.

Geef een pad op naar het afbeeldingsbestand dat wordt weergegeven wanneer de grootte van het navigatiedeelvenster wordt geminimaliseerd. De maximale (en optimale) grootte is 32 bij 32 pixels.

\--header-logo "<path-to-logo>"

Optioneel.

Geef een pad op naar het afbeeldingsbestand dat alleen wordt weergegeven in de koptekst.

\--logo "<path-to-logo>"

Optioneel.

Pad naar één afbeeldingsbestand dat wordt weergegeven in zowel de koptekst als het aanmeldvenster.

\--restore-defaults

Optioneel.

Stel alle aanpassingsopties opnieuw in op de standaardinstallatiestatus.

\--server-name <server\_name>

Optioneel.

Servernaam die wordt weergegeven op het browsertabblad, de knopinfo en berichten.

\--signin-logo "<path-to-logo>"

Optioneel.

Geef een pad op naar het afbeeldingsbestand dat alleen in het aanmeldvenster wordt weergegeven.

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

Gebruik deze vlag om het zelfondertekende certificaat op de TSM-controller te vertrouwen. Zie [TSM-clients verbinden](https://help.tableau.com/current/server-linux/nl-nl/tsm_overview.htm#Connecti) voor meer informatie over certificaatvertrouwen en CLI-verbindingen.

\-u, --username <user>

Vereist als er geen sessie wordt uitgevoerd, samen met `-p` of `--password`.

Geef een gebruikersaccount op. Als u deze optie niet opneemt, wordt de opdracht uitgevoerd met de referenties waarmee u zich hebt aangemeld.
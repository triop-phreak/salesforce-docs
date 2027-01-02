---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ebd3de4d5849576eb5a87a4f92f9e2bc80bf33f499c34283244a80e3ee002ae2
title: tsm settings
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/cli_settings_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/cli_settings_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 60a402679661162b7d82ecfd9d944df4c72a482598b6ca0b9af983c10bf7567e
description: Reference for tsm settings commands to export and import Tableau Server configuration values.
---
[Doorgaan naar hoofdinhoud](#main-content)

# tsm settings

U kunt gebruikmaken van de opdrachten `tsm settings` voor het exporteren (ophalen) en importeren (instellen) van configuratiewaarden.

- [tsm settings clone](#TSMSettingsClone)
- [tsm settings export](#TSMExport)
- [tsm settings import](#TSMSet)

**Belangrijk**: het serverconfiguratiebestand waarnaar in dit onderwerp wordt verwezen, bevat een kopie van het primaire sleutelopslag-bestand dat wordt gebruikt voor het coderen van configuratiegeheimen. We raden u ten zeerste aan aanvullende maatregelen te nemen om het knooppuntconfiguratiebestand te beveiligen met behulp van mechanismen zoals beschreven in [Geheimen voor import- en exporttransacties beveiligen](https://help.tableau.com/current/server-linux/nl-nl/security_secret_storage.htm#Securing).

## tsm settings clone

Maak een 'kloonpayload' die bestaat uit de configuratie en topologie van de Tableau Server-installatie (inclusief externe services en poorten). Deze payload kan worden gebruikt om een exacte kopie van de serverinstallatie te maken. Deze opdracht is ontworpen om het beste te werken met een serverinstallatie die een externe opslagplaats en extern bestandsarchief bevat. Zie [Tableau Server klonen](https://help.tableau.com/current/server-linux/nl-nl/server_clone.htm) voor meer informatie over het gebruik van de kloonpayload om een kopie van een installatie te maken.

### Overzicht

`tsm settings clone --output-directory <output-directory> [global options]`

### Opties

\-d, --output-directory <output-directory>

Vereist.

Specificeert de locatie waar de kloonpayload naartoe zal worden geschreven.

## tsm settings export

Exporteer de huidige serverconfiguratie en topologie naar een bestand.

De volgende bestanden worden niet geëxporteerd of geïmporteerd met de opdrachten `tsm settings import` of `tsm settings export`. U moet deze bestanden handmatig beheren:

- SAML-certificaatbestand
- SAML-sleutelbestand
- SAML IdP-metadatabestand
- OpenID.static.file
- Kerberos.keytab-bestand
- LDAP Kerberos-keytab-bestand
- LDAP Kerberos-configuratiebestand
- Wederzijds SSL-certificaatbestand
- Wederzijds SSL-intrekkingsbestand
- Aanpassing header-logobestand
- Aanpassing aanmeldingslogobestand
- Aanpassing compact logobestand

### Overzicht

`tsm settings export --output-config-file <path/to/output_file.json> [global options]`

### Opties

\-f, --output-config-file <file>

Vereist.

Specificeert de locatie en naam van het bestand dat door deze bewerking is gemaakt.

## tsm settings import

Importeer de serverconfiguratie of topologie.

De volgende bestanden worden niet geëxporteerd of geïmporteerd met de opdrachten `tsm settings export` of `tsm settings import`. U moet deze bestanden handmatig beheren:

- SAML-certificaatbestand
- SAML-sleutelbestand
- SAML IdP-metadatabestand
- OpenID.static.file
- Kerberos.keytab-bestand
- LDAP Kerberos-keytab-bestand
- LDAP Kerberos-configuratiebestand
- Wederzijds SSL-certificaatbestand
- Wederzijds SSL-intrekkingsbestand
- Aanpassing header-logobestand
- Aanpassing aanmeldingslogobestand
- Aanpassing compact logobestand

### Overzicht

`tsm settings import --import-config-file <path/to/import_file.json> [global options]`

### Opties

\-f,--import-config-file <FILE>

Vereist.

Pad naar invoerbestand.

\--config-only

Optioneel.

\--topology-only

Optioneel.

\-frc, --force-keys

Optioneel.

Forceer dat er een sleutel aan de configuratie wordt toegevoegd, zelfs als deze eerder nog niet bestond.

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
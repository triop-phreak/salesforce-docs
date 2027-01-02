---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f13e52a85abf7c2664033c2b11b4b0d633ddf2c8e58111ee47873799128afe2f
title: tsm configuration
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/cli_configuration_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/cli_configuration_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 056c3384045e93a69a6b881f03c40d11deb762a2a154e27e3a3e6ab1d4ea4d29
description: Reference for tsm configuration commands to get, set, and update Tableau Server configuration keys.
---
[Doorgaan naar hoofdinhoud](#main-content)

# tsm configuration

U kunt gebruikmaken van de opdrachten `tsm configuration` om configuratiesleutelwaarden op te halen, in te stellen en bij te werken.

## Reacties met 'Onbekende sleutel'

Bepaalde configuratiesleutels retourneren het antwoord 'Onbekende sleutel' wanneer u probeert de huidige waarde op te halen of een nieuwe waarde in te stellen. Als dit gebeurt, controleer dan of u de sleutel correct hebt gespeld, inclusief het juiste hoofdlettergebruik. Kies de optie `--force-keys` bij de opdracht `tsm configuration set` om de waarde te wijzigen. Zie [tsm configuration set-opties](https://help.tableau.com/current/server-linux/nl-nl/cli_configuration-set_tsm.htm) voor meer informatie over configuratiesleutels die u kunt wijzigen.

## Reacties met 'null'-waarden

Bepaalde configuratiesleutels hebben een specifieke standaardwaarde, maar retourneren een 'Null'-antwoord wanneer u probeert de huidige waarde te achterhalen. Deze sleutels gebruiken een standaard die is afgeleid van de Tableau Server-code. Als een sleutel wordt vermeld met een specifieke standaardwaarde in [tsm configuration set-opties](https://help.tableau.com/current/server-linux/nl-nl/cli_configuration-set_tsm.htm) en de opdracht `tsm configuration get` retourneert 'Null' voor de huidige waarde, wordt de standaardwaarde bepaald door code waarmee Tableau Server wordt uitgevoerd. U kunt de sleutelwaarde instellen met `tsm configuration set`, maar dit is niet nodig tenzij u de waarde wilt wijzigen.

- [tsm configuration get](#TSMGet)
- [tsm configuration list-dynamic-keys](#TSMListDynamicKeys)
- [tsm configuration set](#TSMSet)

## tsm configuration get

Geef de huidige serverconfiguratie en topologie weer.

### Overzicht

`tsm configuration get --key <config.key> [global options]`

### Optie

\-k, --key

Vereist.

Haal de huidige waarde van de opgegeven configuratiesleutel op.

## tsm configuration list-dynamic-keys

Geef alle configuratiesleutels weer die dynamisch kunnen worden geconfigureerd (zonder Tableau Server opnieuw te starten).

### Overzicht

`tsm configuration list-dynamic-keys [global options]`

## tsm configuration set

Stel de serverconfiguratie of -topologie in of importeer deze.

Aanhalingstekens rond `<config.key>` en `<config_value>` zijn optioneel tenzij er spaties zijn. In dat geval moet u aanhalingstekens rond de sleutel of waarde gebruiken.

**Opmerking:** Nadat u een configuratiesleutelwaarde hebt ingesteld, moet u de openstaande configuratiewijzigingen toepassen met behulp van `[tsm pending-changes apply](https://help.tableau.com/current/server-linux/nl-nl/cli_pending-changes.htm#pending-changes-apply)`. Totdat u dat doet, wordt de nieuwe waarde niet door Tableau gebruikt en niet weergegeven in de resultaten van de opdracht `tsm configuration get`. U kunt de openstaande wijzigingen weergeven met behulp van `tsm pending-changes list`. Zie [tsm pending-changes](https://help.tableau.com/current/server-linux/nl-nl/cli_pending-changes.htm) voor meer informatie.

### Overzicht

`tsm configuration set --key <config.key> --value <config_value> [global options]`

### Opties

\-k,--key <config.key>

Vereist.

Configuratiesleutel.

\-v,--value <config\_value>

Vereist. Vanaf de onderhoudsreleases van maart (versies 2021.2.10, 2021.3.9, 2021.4.5) wordt u om de waarde gevraagd als u deze optie niet opneemt.

Configuratiewaarde.

\-d

Optioneel.

Stel de configuratiewaarde weer in op de standaardwaarde.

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
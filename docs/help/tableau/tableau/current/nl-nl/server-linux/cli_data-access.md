---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5d9e489a644a976b67564069bbe6d3a92fd2582fea06f496803d5ff6b37659b1
title: tsm data-access
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/cli_data-access.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/cli_data-access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 62cc96900084e0fedd916a2c3d288ea6e0fa6556ae955f4522b3eb49a06b97b6
description: Reference for tsm data-access commands to configure caching, repository access, SAML, and WDCs.
---
[Doorgaan naar hoofdinhoud](#main-content)

# tsm data-access

U kunt de `tsm data-access`\-opdrachten gebruiken om de datacache te configureren, toegang tot dataopslagplaatsen in of uit te schakelen, SAML voor eenmalige aanmelding in te schakelen en instellingen voor Web Data Connectors (WDC's) te configureren.

- cache
    - [data-access caching list](#caching-list)
    - [data-access caching set](#caching-set)
- repository
    - [repository-access disable](#repository-access-disable)
    - [repository-access enable](#repository-access-enable)
    - [repository-access list](#repository-access-list)
- set-saml-delegation
    - [set-saml-delegation configure](#set-saml-config)
    - [set-saml-delegation disable](#set-saml-disable)
    - [set-saml-delegation enable](#set-saml-enable)
- web-data-connectors
    - [web-data-connectors add](#web-data-connectors-add)
    - [web-data-connectors allow](#web-data-connectors-allow)
    - [web-data-connectors delete](#web-data-connectors-delete)
    - [web-data-connectors list](#web-data-connectors-list)

## tsm data-access caching list

Geeft cache-instellingen voor dataverbindingen weer. Zie [Datacache configureren](https://help.tableau.com/current/server-linux/nl-nl/config_cache.htm) voor meer informatie over de cache-instellingen voor dataverbindingen.

### Overzicht

`tsm data-access caching list [global options]`

## tsm data-access caching set

Stelt de cache-instellingen voor dataverbindingen in. Zie [Datacache configureren](https://help.tableau.com/current/server-linux/nl-nl/config_cache.htm) voor meer informatie over de cache-instellingen voor dataverbindingen.

### Overzicht

`tsm data-access caching set [options] [global options]`

### Opties

\-r, --refresh-frequency

Optioneel.

Stelt de frequentie in voor het vernieuwen van data in cache met een nieuwe query naar de onderliggende databron. U kunt een nummer opgeven om het maximale aantal minuten te definiëren dat data in de cache mogen worden geplaatst. U kunt het ook **laag** opgeven om data zo lang mogelijk in het cachegeheugen te plaatsen en opnieuw te gebruiken, of **altijd** (gelijk aan **0**) om data te vernieuwen telkens wanneer een pagina wordt geladen. Als deze optie niet is opgegeven, wordt deze standaard ingesteld op **laag**.

## tsm data-access repository-access disable

Schakel externe toegang tot de Tableau PostgreSQL-database uit voor de standaard externe gebruiker. Hierdoor wordt de toegang van localhost niet uitgeschakeld.

### Overzicht

`tsm data-access repository-access disable [options] [global options]`

### Opties

\--repository-username <username>

Vereist.

De gebruikersnaam, van **tableau** of **readonly**, met toegang tot de dataopslagplaats.

\--request-timeout <timeout in seconds>

Optioneel.

Wacht de opgegeven tijd totdat de opdracht is voltooid. De standaardwaarde is 1.500 (25 minuten).

\--ignore-prompt

Optioneel.

Onderdruk de prompt om opnieuw op te starten en start Tableau Server opnieuw op.

## tsm data-access repository-access enable

Maakt toegang tot de Tableau PostgreSQL-database mogelijk.

Standaard gebruikt PostgreSQL-verkeer poort 8060 (TCP). Als u een lokale firewall gebruikt, zorg er dan voor dat u verkeer voor deze poort toestaat. Zie [Poorten die niet dynamisch worden toegewezen](https://help.tableau.com/current/server-linux/nl-nl/ports.htm#PortsNotDynamic) om de PostgreSQL-poort te wijzigen.

### Overzicht

`tsm data-access repository-access enable [options] [global options]`

### Opties

\--repository-password <password>

Vereist.

Stelt (of wijzigt) het wachtwoord in voor toegang tot de dataopslagplaats voor de opgegeven gebruikersnaam.

\--repository-username <username>

Vereist.

De gebruikersnaam, van **tableau** of **readonly**, met toegang tot de dataopslagplaats.

\--request-timeout <timeout in seconds>

Optioneel.

Wacht de opgegeven tijd totdat de opdracht is voltooid. De standaardwaarde is 1.500 (25 minuten).

\--ignore-prompt

Optioneel.

Onderdruk de prompt om opnieuw op te starten en start Tableau Server opnieuw op.

## tsm data-access repository-access list

Geeft een lijst gebruikers weer die toegang hebben tot de Tableau PostgreSQL-database.

### Overzicht

`tsm data-access repository-access list [global options]`

## tsm data-access set-saml-delegation configure

Stel eenmalige aanmelding in voor SAML SAP HANA, zodat Tableau Server functioneert als een identiteitsprovider (IdP) die eenmalige aanmelding mogelijk maakt voor gebruikers die SAP HANA-dataverbindingen maken.

### Overzicht

`tsm data-access set-saml-delegation configure [options] [global options]`

### Opties

\-kf, --cert-key <cert-key>

Optioneel.

Het SAML-certificaatsleutelbestand.

\-cf, --cert-file <file-path>

Optioneel.

De locatie van het SAML-certificaatbestand.

\-uf, --username-format <username-format>

Optioneel.

Formaat gebruikersnaam. Geldige formaatsleutels zijn: 'username', 'domain\_and\_username', en 'email'.

\-uc,--username-case <username-case>

Optioneel.

Hoofdlettergebruik in gebruikersnaam. Geldige hoofdlettersleutels zijn: 'lower', 'upper' en 'preserve'.

.

## tsm data-access set-saml-delegation disable

Eenmalige aanmelding uitschakelen voor SAML SAP HANA.

### Overzicht

`tsm data-access set-saml-delegation disable [global options]`

## tsm data-access set-saml-delegation enable

Eenmalige aanmelding inschakelen voor SAML SAP HANA.

### Overzicht

`tsm data-access set-saml-delegation enable [global options]`

## tsm data-access web-data-connectors add

Voeg een web data connector (WDC) toe aan de WDC-acceptatielijst.

### Overzicht

`tsm data-access web-data-connectors add [options] [global options]`

### Opties

\-n, --name <name>

Vereist.

De naam van de WDC die wordt weergegeven in de lijst Tableau Server-databronnen. Deze naam moet tussen enkele aanhalingstekens (') of dubbele aanhalingstekens (") staan. Gebruik dubbele aanhalingstekens (") als de naam een spatie bevat.

\-sec, --secondary <secondary-URL-1>, <secondary-URL-2>

Vereist als de WDC secundaire domeinen gebruikt.

Een door komma's gescheiden lijst met URL's die aangeeft bij welke domeinen de connector verzoeken kan indienen of van welke domeinen de connector data kan ontvangen, bijvoorbeeld van externe JavaScript-bibliotheken, REST API's of lokale bestanden. Plaats de URL's niet tussen aanhalingstekens. Om een heel domein aan deze secundaire acceptatielijst toe te voegen, kunt u een jokertekenexpressie `.*` gebruiken aan het einde van de URL, zoals weergegeven in het volgende voorbeeld: `https://www.example.com/.*`

Houd er rekening mee dat u in Windows haakjes kunt toevoegen `(.*)` rond het jokerteken, maar dat is niet nodig. Op Linux zullen de haakjes een fout veroorzaken. Gebruik `.*` als jokerteken.

Als u niet weet of de WDC secundaire domeinen gebruikt, of wat de secundaire domeinen zijn, moet u mogelijk contact opnemen met de ontwikkelaar van de WDC. U kunt er ook voor kiezen om de jokerteken-URL's `http://.*` en `https://.*` te gebruiken om alle domeinen toe te staan. Om de veiligheid te vergroten, raden we u echter ten zeerste aan specifiekere URL's te gebruiken.

\--url <URL>

Vereist.

De URL voor de WDC (geformatteerd als `<scheme>://<host>:<port>/<path>`, bijvoorbeeld `https://www.tableau.com:443/example/`). Voor veel WDC's is de <port>-waarde 443, wat de standaardpoort is die wordt gebruikt voor HTTPS, maar u kunt de waarde voor uw connector controleren door naar de databrondetails op Tableau Server of Tableau Cloud te kijken. Houd er rekening mee dat u geen jokerteken (`.*`) kunt gebruiken als onderdeel van de URL voor de WDC.

## tsm data-access web-data-connectors allow

Schakel WDC-vernieuwingen in of uit. Schakel ook het gebruik van WDC's op Tableau Server in of uit.

### Overzicht

`tsm data-access web-data-connectors allow [options] [global options]`

### Opties

Gebruik een of beide opties. `--refreshes` of `--type` is vereist.

\-r, --refreshes <refreshes-allowed>

Optioneel indien `--type` is opgegeven.

Stel in op `false` om WDC-vernieuwingen niet toe te staan of op `true` om WDC-vernieuwingen wel toe te staan.

\-t, --type <WDC-allowed>

Optioneel indien `--refreshes` is opgegeven.

Stel in op `none` om het gebruik van WDC's op Tableau Server niet toe te staan (en WDC's weg te laten uit back-ups) of `all` om het gebruik van WDC's wel toe te staan.

## tsm data-access web-data-connectors delete

Verwijder een opgegeven WDC, of alle WDC's, uit de acceptatielijst van Tableau Server.

### Overzicht

`tsm data-access web-data-connectors delete [options] [global options]`

### Opties

\--all

Optioneel.

Met deze optie worden alle WDC's verwijderd.

\--url <URL>

Optioneel.

De URL voor de te verwijderen WDC.

## tsm data-access web-data-connectors list

Maak een lijst van alle WDC's die momenteel op de acceptatielijst staan.

### Overzicht

`tsm data-access web-data-connectors list [options] [global options]`

### Opties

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
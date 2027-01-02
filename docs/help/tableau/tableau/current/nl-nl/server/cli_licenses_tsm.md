---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4167b3b7aca62b10b2e62274288f817a6669cb21c007a9456d56be801e580a1f
title: tsm licenses
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/cli_licenses_tsm.md
canonical_url: https://help.tableau.com/current/server/nl-nl/cli_licenses_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 289c9145ae3c12422753a03e9df286085f5e1a536f0ffca313c54e01feb90b58
description: Reference for tsm licenses commands to activate, deactivate, and manage Tableau Server product keys.
---
[Doorgaan naar hoofdinhoud](#main-content)

# tsm licenses

U kunt gebruikmaken van de `tsm licenses`\-opdrachten om serverlicentiejobs te beheren, zoals het activeren of deactiveren van een Tableau Server\-productcode online of offline, en het verkrijgen van bijbehorende bestanden voor offline activering of deactivering.

- [tsm licenses activate](#TSMActivate)
- [tsm licenses atr-configuration get](#TSMAtr-configuration-get)
- [tsm licenses atr-configuration set](#TSMAtr-configuration-set)
- [tsm licenses deactivate](#TSMDeactivate)
- [tsm licenses get-offline-activation-file](#TSMActivateFile)
- [tsm licenses get-offline-deactivation-file](#TSMDeactivateFile)
- [tsm licenses list](#TSMLicenseList)
- [tsm licenses refresh](#TSMLicenseRefresh)

## tsm licenses activate

Activeert een Tableau Server\-productcode.

Als de computer waarop u Tableau Server uitvoert, is geconfigureerd om verbinding te maken met internet via een forward-proxy, volg dan de procedure in het onderwerp: [Productcodebewerkingen configureren met forward-proxy](https://help.tableau.com/current/server/nl-nl/activate_proxy.htm), voordat u deze opdracht uitvoert.

### Overzicht

`tsm licenses activate --license-key <product-key> [global options]`

### Opties

\-f, --license-file <file.tlf>

Vereist als u offline activeert.

Specificeert het licentiebestand (<file>.tlf) dat wordt gebruikt voor offline activering.

\-k, --license-key <product-key>

Vereist bij activering van een geldige productcode.

Specificeert de productcode die moet worden gebruikt voor online activering.

\-t, --trial

**Opmerking:** Deze optie is alleen beschikbaar in versies ouder dan 2023.3.0. Neem voor een proefversie van een licentie voor latere versies contact op met uw accountvertegenwoordiger.

Vereist bij het activeren van een proeflicentie.

Activeer een proeflicentie.

## tsm licenses atr-configuration get

Bekijk de duur van Server-authentication-to-run (ATR). De ATR-duur is de tijdsduur waarvoor Tableau Server geautoriseerd is om te worden uitgevoerd voordat de licentie moet worden verlengd.

### Overzicht

`tsm licenses atr-configuration get --duration [global options]`

### Opties

\--duration

Geeft de huidige authentication-to-run (ATR) in seconden weer. Bijvoorbeeld 432.000 (5 dagen).

## tsm licenses atr-configuration set

Stel de duur van Server-authentication-to-run (ATR) in. De ATR-duur is de tijdsduur waarvoor Tableau Server geautoriseerd is om te worden uitgevoerd voordat de licentie moet worden verlengd.

### Overzicht

`tsm licenses atr-configuration set --duration <duration_in_seconds> [global options]`

### Opties

\--duration <duration\_in\_seconds>

Stelt de duur van de authorization-to-run (ATR) in (in seconden). Bijvoorbeeld 432.000 (5 dagen).

## tsm licenses deactivate

Deactiveert een Tableau Server\-productcode online of offline.

Als de computer waarop u Tableau Server uitvoert, is geconfigureerd om verbinding te maken met internet via een forward-proxy, volg dan de procedure in het onderwerp: [Productcodebewerkingen configureren met forward-proxy](https://help.tableau.com/current/server/nl-nl/activate_proxy.htm), voordat u deze opdracht uitvoert.

### Overzicht

`tsm licenses deactivate --license-key <product-key> [global options]`

### Opties

\-f, --license-file <return\_file.tlr>

Vereist als u offline deactiveert.

Specificeert het licentiebestand (<file>.tlf) dat wordt gebruikt voor offline deactivering.

\-k, --license-key <product-key>

Vereist bij deactivering van een productcode.

Specificeert de productcode die moet worden gebruikt voor online deactivering.

## tsm licenses get-offline-activation-file

Genereer een offline activeringsbestand om te gebruiken voor offline activering van Tableau Server. Zie [Tableau Server offline activeren](https://help.tableau.com/current/server/nl-nl/activate_off.htm) voor meer informatie.

**Opmerking:** U kunt slechts één productcode tegelijk activeren, tenzij u Server-ATR gebruikt. Met Server-ATR kunt u een door komma's gescheiden lijst met productcodes in het offline activeringsbestand opgeven om tegelijkertijd meerdere productcodes te activeren.

### Overzicht

`tsm licenses get-offline-activation-file --license-key <product-key> --output-dir <path> [global options]`

### Opties

\-k, --license-key <product-key>

Vereist.

Specificeert de productcode die moet worden gebruikt voor offline activering.

\-o, --output-dir <path>

Vereist.

De locatie waar het offline activeringsbestand moet worden opgeslagen. Deze locatie moet bestaan.

## tsm licenses get-offline-deactivation-file

Genereer een offline deactiveringsbestand om te gebruiken voor offline deactivering van Tableau Server. Zie [Tableau Server offline deactiveren](https://help.tableau.com/current/server/nl-nl/deactivate_off.htm) voor meer informatie.

### Overzicht

`tsm licenses get-offline-deactivation-file --license-key <product-key> --output-dir <path> [global options]`

### Opties

\-k, --license-key <product-key>

Vereist.

Specificeert de productcode die moet worden gebruikt voor offline deactivering.

\-o, --output-dir <path>

Vereist.

De locatie waar het offline deactiveringsbestand moet worden opgeslagen.

## tsm licenses list

Geeft een overzicht van licenties die zijn geactiveerd op de Tableau Server-implementatie.

Bijvoorbeeld een server met vijf Creator-licenties, vijf Explorer-licenties, 100 Viewer-licenties en Databeheer zou een opdrachtuitvoer opleveren die er ongeveer zo uitziet:

![Lijst met vier Tableau-licenties en informatie over de vervaldatums van deze licenties.](/tableau/current/nl-nl/server/nl-nl/Img/license_list.png)

De volgende velden worden geretourneerd:

- **CODE**: een wereldwijd unieke tekenreeks van 16 tekens die de licentie identificeert.
- **TYPE**: beschrijft het type licentie
    - Termijn: termijnlicenties zijn gekoppeld aan een abonnementsschema en moeten worden verlengd. De vervaldatum staat vermeld onder het veld LIC EXP.
    - Permanent: permanente licenties worden eenmalig aangeschaft en hoeven niet te worden verlengd, maar moeten wel worden vernieuwd om de MAINT EXP of de vervaldatum van het onderhoud bij te werken.
    - Kernen: kernlicenties zijn licenties die worden toegewezen aan het aantal kernen op de computers waarop specifieke Tableau Server-services worden uitgevoerd. Met een kernlicentie is het mogelijk om een gastgebruiker toegang te geven tot weergaven op de server of tot weergaven die zijn ingesloten op andere webservers. Met kernlicenties kunt u ook een onbeperkt aantal Explorer- en Viewer-gebruikers gebruiken.
- **CREATOR**: het aantal Creator-licenties dat is uitgegeven voor de Tableau Server-implementatie.
- **EXPLORER**: Het aantal Explorer-licenties dat is uitgegeven voor de Tableau Server-implementatie.
- **VIEWER**: het aantal Viewer-licenties dat is uitgegeven aan de Tableau Server-implementatie.
- **DATABEHEER**: Tableau Server is gelicentieerd met Databeheer (`True`/`False`). Zie [Over Databeheer](https://help.tableau.com/current/server/nl-nl/dm_overview.htm).
- **GASTTOEGANG**: Tableau Server is gelicentieerd voor een gastgebruiker. Zie [Gastgebruiker](https://help.tableau.com/current/server/nl-nl/users_guest.htm). Om een gastgebruiker te kunnen gebruiken, hebt u een kernlicentie nodig. Zie veld TYPE.
- **LIC-EXP**: de datum waarop de licentie verloopt en Tableau Server niet meer werkt. Termijnlicenties verlopen. Zie veld TYPE. Ga naar het Tableau-[klantenportaal](https://customer.tableausoftware.com/) om licenties te vernieuwen.
- **MAINT EXP**: geldt alleen voor oudere, permanente licenties (TYPE = Permanent). Voor termijnlicenties zal dit veld als uitvoer geven: `N/A`. MAINT EXP geeft de datum weer waarop het onderhoudscontract voor de Tableau Server-implementatie verloopt. Zie [Vervaldatum en kenmerken voor de productcode vernieuwen](https://help.tableau.com/current/server/nl-nl/license_refresh.htm) als u de onderhoudslicentiecode wilt bijwerken. Ga naar het Tableau-[klantenportaal](https://customer.tableausoftware.com/) om de aankoopgeschiedenis van onderhoud te bekijken en aanvullend onderhoud aan te schaffen.
- **UPDATABLE**: geeft aan of de licentie een bijwerkbare abonnementslicentie is (`True`/`False`).
- **LBLM**: geeft aan of licentiebeheer op basis van inloggen (LBLM) is ingeschakeld voor de Tableau Server-implementatie (`True`/`False`). Wanneer LBLM is ingeschakeld, kunnen gebruikers zich aanmelden bij Tableau Server om hun instantie van Tableau Desktop of Prep te licentiëren, zonder dat ze een productcode hoeven in te voeren. Zie [Licentiebeheer op basis van inloggen](https://help.tableau.com/current/server/nl-nl/license_lblm.htm) voor meer informatie over LBLM.
- **SERVER MANAGEMENT**: Tableau Server is gelicentieerd voor Advanced Management (voorheen Server Management Add-on) (`True`/`False`). Zie [Over Tableau Advanced Management in Tableau Server](https://help.tableau.com/current/server/nl-nl/itm_intro.htm) voor meer informatie over Advanced Management.

### Overzicht

`tsm licenses list [global options]`

## tsm licenses refresh

Werk de vervaldatum bij voor onderhoud van alle productcodes op Tableau Server.

Als de computer waarop u Tableau Server uitvoert, is geconfigureerd om verbinding te maken met internet via een forward-proxy, volg dan de procedure in het onderwerp: [Productcodebewerkingen configureren met forward-proxy](https://help.tableau.com/current/server/nl-nl/activate_proxy.htm), voordat u deze opdracht uitvoert.

### Overzicht

`tsm licenses refresh [global options]`

## Algemene opties

\-h, --help

Optioneel.

Toon de opdracht help.

\-p, --password <password>

Vereist, samen met `-u` of `--username` als er geen sessie wordt uitgevoerd.

Geef het wachtwoord op voor de gebruiker die wordt opgegeven in `-u` of `--username`.

Als het wachtwoord spaties of speciale tekens bevat, plaatst u deze tussen aanhalingstekens:

`--password "my password"`

\-s, --server https://<hostname>:8850

Optioneel.

Gebruik het opgegeven adres voor Tableau Services Manager. De URL moet beginnen met `https`. Voeg poort 8850 toe en gebruik de servernaam en niet het IP-adres. Bijvoorbeeld `https://<tsm_hostname>:8850`. Als er geen server is opgegeven, wordt uitgegaan van `https://<localhost | dnsname>:8850`.

\--trust-admin-controller-cert

Optioneel.

Gebruik deze vlag om het zelfondertekende certificaat op de TSM-controller te vertrouwen. Zie [TSM-clients verbinden](https://help.tableau.com/current/server/nl-nl/tsm_overview.htm#Connecti) voor meer informatie over certificaatvertrouwen en CLI-verbindingen.

\-u, --username <user>

Vereist als er geen sessie wordt uitgevoerd, samen met `-p` of `--password`.

Geef een gebruikersaccount op. Als u deze optie niet opneemt, wordt de opdracht uitgevoerd met de referenties waarmee u zich hebt aangemeld.
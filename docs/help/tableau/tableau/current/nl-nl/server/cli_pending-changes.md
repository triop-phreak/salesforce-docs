---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 63be1b9ec3391a28f3d050b4afed56415e42dd14793e50c83d38032400e7b985
title: tsm pending-changes
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/cli_pending-changes.md
canonical_url: https://help.tableau.com/current/server/nl-nl/cli_pending-changes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0e31ac2832fb8afd58fda4417441f527f7915b25d08adde8162f347b013c0f28
description: Reference for tsm pending-changes commands to apply, discard, or list pending Tableau Server changes.
---
[Doorgaan naar hoofdinhoud](#main-content)

# tsm pending-changes

Gebruik de `tsm pending-changes`\-opdrachten om in behandeling zijnde configuratie- en topologiewijzigingen in Tableau Server toe te passen, af te wijzen of te bekijken.

Wachtwoorden en geheimen die u tijdens de TSM-configuratie invoert, worden gecodeerd nadat u ze hebt opgeslagen. Geheimen blijven gecodeerd tot, tijdens en nadat u in behandeling zijnde wijzigingen toepast. Zie [Servergeheimen beheren](https://help.tableau.com/current/server/nl-nl/security_secret_storage.htm#Understa) voor meer informatie over geheime opslag.

- [tsm pending-changes apply](#pending-changes-apply)
- [tsm pending-changes discard](#pending-changes-discard)
- [tsm pending-changes list](#pending-changes-view)

## tsm pending-changes apply

Gebruik de opdracht `tsm pending-changes apply` om in behandeling zijnde configuratie- en topologiewijzigingen in Tableau Server toe te passen.

Als voor de in behandeling zijnde wijzigingen de server opnieuw moet worden opgestart, geeft de opdracht `pending-changes apply` een prompt weer om u te laten weten dat de server opnieuw wordt gestart. Deze prompt verschijnt ook als de server is gestopt, maar in dat geval vindt er geen herstart plaats. U kunt de prompt onderdrukken met de optie `--ignore-prompt`, maar dit verandert niets aan het herstartgedrag. Als opnieuw opstarten niet nodig is voor de wijzigingen, worden de wijzigingen zonder waarschuwing van een prompt toegepast.

### Overzicht

`tsm pending-changes apply [global options]`

### Opties

\-iw, --ignore-warnings

Optioneel.

Negeer beperkingen op waarschuwingsniveaus.

\--ignore-prompt

Optioneel.

Onderdruk de prompt om opnieuw te starten. Dit onderdrukt alleen de prompt. Het heeft geen invloed op het opnieuw opstarten zelf.

\--request-timeout <timeout in seconds>

Optioneel.

Wacht de opgegeven tijd totdat de opdracht is voltooid. De standaardwaarde is 1800 (30 minuten).

## tsm pending-changes discard

Gebruik de opdracht `tsm pending-changes discard` om in behandeling zijnde configuratie- en topologiewijzigingen in Tableau Server af te wijzen.

### Overzicht

`tsm pending-changes discard [options] [global options]`

### Opties

\--config-only

Optioneel.

Wijs alleen in behandeling zijnde configuratiewijzigingen af.

\--topology-only

Optioneel.

Wijs alleen in behandeling zijnde topologiewijzigingen af.

## tsm pending-changes list

Geeft een overzicht van in behandeling zijnde configuratie- en topologiewijzigingen in Tableau Server. Alle wijzigingen waarvoor de server niet opnieuw hoeft te worden gestart, worden weergegeven als wijzigingen waarvoor niet opnieuw gestart hoeft te worden. Als voor geen van de wijzigingen die in behandeling zijn de server opnieuw gestart hoeft te worden, wordt er een bericht weergegeven dat de server niet opnieuw gestart hoeft te worden. Als voor een wijziging de server opnieuw gestart moet worden, zal de volledige lijst met in behandeling zijnde wijzigingen resulteren in opnieuw opstarten. Zie [Tableau Server - Dynamische topologiewijzigingen](https://help.tableau.com/current/server/nl-nl/server_process_hot_topo.htm) voor meer informatie over dynamische configuratie- of topologiewijzigingen.

### Overzicht

`tsm pending-changes list [options] [global options]`

### Opties

\--config-only

Optioneel.

Geef alleen in behandeling zijnde configuratiewijzigingen weer.

\--topology-only

Optioneel.

Geef alleen in behandeling zijnde topologiewijzigingen weer.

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
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d319ce789f6aecfe73555f341fb054ffa60553c69fd18a1355b4c53fbc527c38
title: tsm jobs
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/cli_jobs_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/cli_jobs_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 368b728368542112d7c9d074316adfcaf655b384c5b1c354a0b9d708e340ead5
description: Reference for tsm jobs commands to list, reconnect to, and cancel Tableau Server jobs.
---
[Doorgaan naar hoofdinhoud](#main-content)

# tsm jobs

U kunt gebruikmaken van de `tsm jobs`\-opdrachten om jobs weer te geven, er opnieuw verbinding mee te maken en ze te annuleren.

- [cancel](#tsm)
- [list](#tsm2)
- [reconnect](#tsm3)

## tsm jobs cancel

Annuleer een job op de server. Elke job kan worden geannuleerd voordat deze wordt uitgevoerd (wanneer deze in de wachtrij staat). Alleen bepaalde jobs kunnen worden geannuleerd als ze al worden uitgevoerd: Opschonen, Bestandsarchief buiten gebruik stellen, Back-up genereren, Server opnieuw starten, Server starten. Zie [TSM-jobs annuleren](https://help.tableau.com/current/server-linux/nl-nl/tsm-jobs-cancel.htm) voor meer informatie over het annuleren van jobs.

### Overzicht

`tsm jobs cancel --id <jobID> [global options]`

### Opties

\-i,--id <jobID>

Vereist.

ID van de job die moet worden geannuleerd.

## tsm jobs list

Geef asynchrone jobs op de server weer.

### Overzicht

`tsm jobs list [--status <status>] [global options]`

### Opties

\-t,--status <status>

Optioneel.

Filter op jobs die overeenkomen met de opgegeven status.

## tsm jobs reconnect

Maak opnieuw verbinding met een asynchrone job om de voortgang ervan weer te geven. Als er geen job-ID is opgegeven, wordt opnieuw verbinding gemaakt met de laatste job.

### Overzicht

`tsm jobs reconnect[--id <jobID>] [global options]`

### Opties

\-i,--id <jobID>

Optioneel.

Specificeert de ID van de job die opnieuw moet worden verbonden.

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
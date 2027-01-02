---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: af01bc2520a318fed7456de573907576d4e37f72c652edb04c1d0ae0e3ee41ff
title: tsm schedules
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/cli_schedules_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/cli_schedules_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2ccd70ee9846bd3ab1eeb53e566eba06aaad72f623ea28202c9ed213f098e413
description: Reference for tsm schedules commands to manage scheduled tsm maintenance backup jobs.
---
[Doorgaan naar hoofdinhoud](#main-content)

# tsm schedules

**Opmerking:** Deze opdrachten zijn alleen van toepassing op back-upjobs die zijn gepland met de opdracht tsm maintenance backup. Ze zijn niet van toepassing op jobs die door de backgrounder worden uitgevoerd (bijvoorbeeld: extractvernieuwingen, flows, abonnementen).

U kunt gebruikmaken van de opdracht `tsm schedules` om geplande back-upjobs te beheren. Om een geplande back-upjob te maken, gebruikt u de `tsm maintenance backup`\-opdracht. Zie [tsm maintenance backup](https://help.tableau.com/current/server-linux/nl-nl/cli_maintenance_tsm.htm#tsm) voor details. Zie [Back-ups plannen en beheren](https://help.tableau.com/current/server-linux/nl-nl/db_backup.htm#ScheduleBackups) voor meer informatie over het beheren van geplande back-ups.

- [tsm schedules delete](#sched_delete)
- [tsm schedules list](#sched_list)
- [tsm schedules resume](#sched_resume)
- [tsm schedules suspend](#sched_suspend)
- [tsm schedules update](#sched_update)

## tsm schedules delete

Verwijder de opgegeven planning.

### Overzicht

`tsm schedules delete [-si <scheduleID> | -sn <scheduleName>] [global options]`

### Opties

\-si,--schedule-id <scheduleID>

Vereist als --schedule-name niet wordt gebruikt.

ID van de planning die moet worden verwijderd.

\-sn,--schedule-name <scheduleName>

Vereist als --schedule-id niet wordt gebruikt.

Naam van de planning die moet worden verwijderd.

## tsm schedules list

Maak een lijst van planningen op de server.

### Overzicht

`tsm schedules list [--next-run | --schedule-id <scheduleID> | --schedule-name <scheduleName>] [global options]`

### Opties

\-nr,--next-run

Optioneel.

Sorteer de planningen op de tijd van de 'volgende uitvoering', van vroegst naar laatst.

\-si,--schedule-id <scheduleID>

Optioneel.

ID van de planning waarvan de details moeten worden vermeld.

\-sn,--schedule-name <scheduleName>

Optioneel.

Sorteer de planningen op naam, in alfabetische volgorde.

## tsm schedules resume

Hervat de opgegeven opgeschorte planning.

### Overzicht

`tsm schedules resume [-si <scheduleID> | -sn <scheduleName>] [global options]`

### Opties

\-si,--schedule-id <scheduleID>

Vereist als --schedule-name niet wordt gebruikt.

ID van de planning die moet worden hervat.

\-sn,--schedule-name <scheduleName>

Vereist als --schedule-id niet wordt gebruikt.

Naam van de planning die moet worden hervat.

## tsm schedules suspend

Onderbreek de opgegeven planning.

### Overzicht

`tsm schedules suspend [-si <scheduleID> | -sn <scheduleName>] [global options]`

### Opties

\-si,--schedule-id <scheduleID>

Vereist als --schedule-name niet wordt gebruikt.

ID van de planning die moet worden opgeschort.

\-sn,--schedule-name <scheduleName>

Vereist als --schedule-id niet wordt gebruikt.

Naam van de planning die moet worden opgeschort.

## tsm schedules update

Werk de opgegeven planning bij.

### Overzicht

`tsm schedules update[-si <scheduleID> -st <time_to_run> -sr <recurrence_frequency> -sd <day-or-days>] [global options]`

### Opties

\-si,--schedule-id <scheduleID>

Vereist.

ID van de planning die moet worden bijgewerkt.

\-sr,--schedule-recurrence <frequency>

Vereist.

Herhalingsfrequentie van de planning. Geldige opties zijn 'dagelijks', 'wekelijks' of 'maandelijks'.

\-st,--schedule-time <HH:MM>

Vereist.

De tijd waarop een planning moet worden uitgevoerd, in 24-uursnotatie: HH:MM.

\-sd,--schedule-days <day\[,day\]>

Optioneel.

Dagen waarop de planning moet worden uitgevoerd. Voor weekplanningen gebruikt u 1-7, waarbij 1 maandag is en 7 zondag. Voor maandelijkse planningen gebruikt u 1-31. Als een dag voor een specifieke maand niet bestaat (30 voor februari bijvoorbeeld), wordt de laatste geldige dag van de maand gebruikt. Scheid meerdere waarden met komma's.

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
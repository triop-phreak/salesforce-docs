---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 847105efd235560300792865d784f272b00efaefb71fe15dea89cdf64ca804a9
title: tsm restart
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/cli_restart_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/cli_restart_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 235081dc7e7bc099a21e46afaeb9f4d11ae46074a6f76f418de66632f9fa9e68
description: Reference for the tsm restart command to stop and restart Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# tsm restart

Du kan använda kommandot `tsm restart` för att starta om Tableau Server. Kommandot stoppar vid behov servern och startar sedan om den.

### Synopsis

`tsm restart [global options]`

### Alternativ

\--request-timeout <timeout in seconds>

Valfritt.

Vänta så länge som anges på att kommandot ska slutföras. Standardvärdet är 1800 (30 minuter).

## Globala alternativ

\-h, --help

Valfritt.

Visa hjälp för kommandot.

\-p, --password <lösenord>

Krävs tillsammans med `-u` eller `--username` om ingen session är aktiv.

Ange lösenordet för användaren som anges i `-u` eller `--username`.

Ange lösenordet inom citattecken om det innehåller mellanslag eller specialtecken.

`--password 'my password'`

\-s, --server https://<värdnamn>:8850

Valfritt.

Använd den angivna adressen för Tableau Services Manager. Webbadressen måste börja med `https`, inkludera port 8850 och använda servernamnet inte IP-adressen. Till exempel `https://<tsm_hostname>:8850`. Om ingen server finns angiven antas `https://<localhost | dnsname>:8850`.

\--trust-admin-controller-cert

Valfritt.

Använd den här flaggan för att lita på det självsignerade certifikatet på TSM-styrenheten. Mer information om certifikatförtroende och CLI-anslutningar finns i [Ansluta TSM-klienter](https://help.tableau.com/current/server-linux/sv-se/tsm_overview.htm#Connecti).

\-u, --username <användare>

Krävs tillsammans med `-p` eller `--password` om ingen session är aktiv.

Ange ett användarkonto. Om du inte inkluderar det här alternativet körs kommandot med de autentiseringsuppgifter du loggat in med.
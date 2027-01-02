---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0264d56d40ae3e530beb850c4b38ea6a1c637bf15fb23ec7b46236bf67279440
title: tsm restart
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/cli_restart_tsm.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/cli_restart_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 01b8198428f690f41320214e43a905ad196dc870b951fe779045f947665d8d5a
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

Använd den här flaggan för att lita på det självsignerade certifikatet på TSM-styrenheten. Mer information om certifikatförtroende och CLI-anslutningar finns i [Ansluta TSM-klienter](https://help.tableau.com/v0.0/server-linux/sv-se/tsm_overview.htm#Connecti).

\-u, --username <användare>

Krävs tillsammans med `-p` eller `--password` om ingen session är aktiv.

Ange ett användarkonto. Om du inte inkluderar det här alternativet körs kommandot med de autentiseringsuppgifter du loggat in med.
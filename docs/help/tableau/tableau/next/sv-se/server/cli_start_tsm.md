---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 39603dd5bb77d853f01f980c539c11c816b67208260e3eff288d981d73589905
title: tsm start
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/cli_start_tsm.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/cli_start_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: adf76afee257dc0ef078102d595292680dec498e336a6cfa37abf05bdaf9a333
description: Reference for the tsm start command to start Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# tsm start

Du kan använda kommandot `tsm start` för att starta Tableau Server. Om servern redan är igång händer inget när kommandot körs.

### Synopsis

`tsm start [option][global options]`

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

`--password "my password"`

\-s, --server https://<värdnamn>:8850

Valfritt.

Använd den angivna adressen för Tableau Services Manager. Webbadressen måste börja med `https`, inkludera port 8850 och använda servernamnet inte IP-adressen. Till exempel `https://<tsm_hostname>:8850`. Om ingen server finns angiven antas `https://<localhost | dnsname>:8850`.

\--trust-admin-controller-cert

Valfritt.

Använd den här flaggan för att lita på det självsignerade certifikatet på TSM-styrenheten. Mer information om certifikatförtroende och CLI-anslutningar finns i [Ansluta TSM-klienter](https://help.tableau.com/v0.0/server/sv-se/tsm_overview.htm#Connecti).

\-u, --username <användare>

Krävs tillsammans med `-p` eller `--password` om ingen session är aktiv.

Ange ett användarkonto. Om du inte inkluderar det här alternativet körs kommandot med de autentiseringsuppgifter du loggat in med.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1a46f85b03f95cd8f8a711cdc2c67897d3d2983da34d60ccdb8c08e9a47b273e
title: tsm initialize
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/cli_initialize_tsm.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/cli_initialize_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9367f59aab2c2de003dbbdf316d10a49998840222a40c55dbb6d49f7f09187e6
description: Reference for the tsm initialize command to initialize Tableau Server after applying changes.
---
[Hoppa till huvudinnehåll](#main-content)

# tsm initialize

Du kan använda kommandot `tsm initialize` för att initiera Tableau Server.

**Obs!** Du måste använda eller kasta väntande ändringar innan du kör `tsm initialize`, annars misslyckas initieringen. Använd de väntande ändringarna med kommandot `[tsm pending-changes apply](https://help.tableau.com/v0.0/server-linux/sv-se/cli_pending-changes.htm#pending-changes-apply)`. Kasta alla väntande ändringar som du inte vill använda med kommandot `[tsm pending-changes discard](https://help.tableau.com/v0.0/server-linux/sv-se/cli_pending-changes.htm#pending-changes-discard)`.

### Synopsis

`tsm initialize [options] [global options]`

### Alternativ

\-r,--start-server

Valfritt. Låt servern vara igång när initieringen är klar.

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
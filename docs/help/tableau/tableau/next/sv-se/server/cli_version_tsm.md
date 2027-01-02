---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 641d06ca9ee39b059592cd03d8ba11b01233c263a7fe6b41ad233e525808bb9f
title: tsm version
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/cli_version_tsm.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/cli_version_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 19c467ca30db27ca6ad0d8bc47bad9b923a05c8fb82300944349021e73875b88
description: Reference for the tsm version command to get the versions of TSM and Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# tsm version

Du kan använda kommandot `tsm version` för att hämta versionsnumren för TSM och Tableau Server.

### Synopsis

`tsm version [global options]`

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
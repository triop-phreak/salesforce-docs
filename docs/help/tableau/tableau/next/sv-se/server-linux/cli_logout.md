---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 456e2a87fc67a3a0ebf52b19fb947173938f50cd223d6b33d6fe7df99e7f9bff
title: tsm logout
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/cli_logout.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/cli_logout.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 65b62be7fac2eb6c6c82a135c79168ece8447d43f476e5a8ce08bd091be8d9dd
description: Reference for the tsm logout command to log out of Tableau Services Manager.
---
[Hoppa till huvudinnehåll](#main-content)

# tsm logout

Du kan använda kommandot `tsm logout` för att logga ut från Tableau Services Manager (TSM).

### Synopsis

`tsm logout [global options]`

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
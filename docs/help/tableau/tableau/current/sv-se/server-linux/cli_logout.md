---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 592851d7ca0d57aa3148d74f72a90efe24787ee043b1f5319c0c30225f0f4fa7
title: tsm logout
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/cli_logout.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/cli_logout.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 93b743fbed8ad4744c9996c4d086eae220ae93a5fce89a5239d323fd28bb5fbb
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

Använd den här flaggan för att lita på det självsignerade certifikatet på TSM-styrenheten. Mer information om certifikatförtroende och CLI-anslutningar finns i [Ansluta TSM-klienter](https://help.tableau.com/current/server-linux/sv-se/tsm_overview.htm#Connecti).

\-u, --username <användare>

Krävs tillsammans med `-p` eller `--password` om ingen session är aktiv.

Ange ett användarkonto. Om du inte inkluderar det här alternativet körs kommandot med de autentiseringsuppgifter du loggat in med.
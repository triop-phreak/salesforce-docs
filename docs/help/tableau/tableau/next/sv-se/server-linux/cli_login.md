---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3e5823ad861e274b5ea42555833acbfa41564cddc8b9c1741894b9b1fd810854
title: tsm login
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/cli_login.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/cli_login.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1d9f0202606705e1443576eb02c756a54f031f45d1181864d5e9c8bff78e8435
description: Reference for the tsm login command to log in to Tableau Services Manager from a remote node.
---
[Hoppa till huvudinnehåll](#main-content)

# tsm login

Använd kommandot `tsm login` för att logga in på Tableau Services Manager från en fjärrnod.

Om det konto du är inloggad med är medlem i den TSM-auktoriserade gruppen behöver du inte uppge några inloggningsuppgifter för att köra kommandon när du kör kommandoradsgränssnittet för TSM lokalt. Du hittar mer information i [Autentisering med tsm CLI](https://help.tableau.com/v0.0/server-linux/sv-se/tsm.htm#Authenti).

### Synopsis

`tsm login [global options]`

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
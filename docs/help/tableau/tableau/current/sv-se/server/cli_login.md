---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 75a110cfeb877788b904e68122f967679aa848cd89c82e0ff78a76e2fca9d3b7
title: tsm login
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/cli_login.md
canonical_url: https://help.tableau.com/current/server/sv-se/cli_login.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 898d0e2fcea45b30d0f6885589125394ac3233be009fdf1d2538e7d0a4875633
description: Reference for the tsm login command to log in to Tableau Services Manager from a remote node.
---
[Hoppa till huvudinnehåll](#main-content)

# tsm login

Använd kommandot `tsm login` för att logga in på Tableau Services Manager från en fjärrnod.

Om det konto du är inloggad med är medlem i den TSM-auktoriserade gruppen behöver du inte uppge några inloggningsuppgifter för att köra kommandon när du kör kommandoradsgränssnittet för TSM lokalt. Du hittar mer information i [Autentisering med tsm CLI](https://help.tableau.com/current/server/sv-se/tsm.htm#Authenti).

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

`--password "my password"`

\-s, --server https://<värdnamn>:8850

Valfritt.

Använd den angivna adressen för Tableau Services Manager. Webbadressen måste börja med `https`, inkludera port 8850 och använda servernamnet inte IP-adressen. Till exempel `https://<tsm_hostname>:8850`. Om ingen server finns angiven antas `https://<localhost | dnsname>:8850`.

\--trust-admin-controller-cert

Valfritt.

Använd den här flaggan för att lita på det självsignerade certifikatet på TSM-styrenheten. Mer information om certifikatförtroende och CLI-anslutningar finns i [Ansluta TSM-klienter](https://help.tableau.com/current/server/sv-se/tsm_overview.htm#Connecti).

\-u, --username <användare>

Krävs tillsammans med `-p` eller `--password` om ingen session är aktiv.

Ange ett användarkonto. Om du inte inkluderar det här alternativet körs kommandot med de autentiseringsuppgifter du loggat in med.
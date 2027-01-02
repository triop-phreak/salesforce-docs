---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bb5d26ad26c0ac3762ad95a9fe00e34fda310de323cefce53bdb5b9f44b0b4cc
title: tsm reset
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/cli_reset_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/cli_reset_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 48af17edd0f114f8ec456d6981af0b179a6c9eca2c6527b1de27505c6f5869ba
description: Reference for the tsm reset command to clear the initial admin user before creating a new one.
---
[Hoppa till huvudinnehåll](#main-content)

# tsm reset

Använd kommandot `tsm reset` för att rensa den första administratörsanvändaren så att du kan ange en ny. När du har kört `tsm reset` måste du köra kommandot `tabcmd [initialuser](https://help.tableau.com/current/server-linux/sv-se/tabcmd_cmd.htm#initialu)` igen för att skapa en ny första administratör. Det nya namnet får inte vara samma som den föregående administratörsanvändarens.

Så här använder du den befintliga initiala administratörsanvändaren:

1. Kör `tsm reset` för att återställa den befintliga initiala användaren.
2. Kör `tabcmd initialuser` för att skapa en ny initial administratör.
3. Kör `tsm reset` för att återställa den nya administratörsanvändaren.
4. Kör `tabcmd initialuser` för att återskapa den ursprungliga initiala administratören.

Om organisationen använder Active Directory eller LDAP för Tableaus identitetsregister måste det konto och lösenord du anger matcha ett konto där.

### Synopsis

`tsm reset[option] [global options]`

### Alternativ

\-d,--delete-all-sessions

Valfritt.

Ta bort alla aktiva användarsessioner när servern återställs.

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
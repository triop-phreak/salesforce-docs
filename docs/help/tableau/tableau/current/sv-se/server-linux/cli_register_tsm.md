---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d97f3fb1a8338fdd5a4bed35e2a36c3b8eaf720d702d1d993235658758507e7c
title: tsm register
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/cli_register_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/cli_register_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 650023ccb7198979c169b6983387f3ec0ed580842be1859521d88dbefbb63c24
description: Reference for the tsm register command to register Tableau Server using a registration file.
---
[Hoppa till huvudinnehåll](#main-content)

# tsm register

Du kan använda kommandot `tsm register` för att registrera Tableau Server. Med det här kommandot kan du antingen visa registreringsfilmallen (med alternativet `--template`) eller ange sökvägen till en färdig registreringsfil (med alternativet `--file`). Du måste använda ett av de här båda alternativen när du anropar kommandot `tsm register`.

### Synopsis

`tsm register --template | --file <registration-filename> [global options]`

### Alternativ

\--file <registration-filename>

Obligatoriskt.

Sökväg till den fil som innehåller registreringsdata.

\--template

Obligatoriskt.

Visar registreringsfilmallen.

### Registreringsfält

Registreringsfilen innehåller de här fälten.

`first_name`

Förnamnet på den person som registrerar Tableau Server.

`last_name`

Efternamnet på den person som registrerar Tableau Server.

`phone`

Telefonnumret till kontaktpersonen för den här registreringen.

`email`

E-postadressen till kontaktpersonen för den här registreringen.

`company`

Namnet på den organisation som registrerar Tableau Server.

`industry`

Organisationens bransch.

`company_employees`

Antalet anställda i organisationen.

`department`

Den avdelning inom organisationen där den person som registrerar Tableau Server arbetar.

`title`

Befattning för den person som registrerar Tableau Server.

`city`

Den ort där organisationen eller den registrerande personen finns.

`state`

Det län där organisationen eller den registrerande personen finns.

`zip`

Det postnummer där organisationen eller den registrerande personen finns.

`country`

Det land där organisationen eller den registrerande personen finns.

`opt_in`

Anger hur du vill ta emot marknadsföringskommunikation från Tableau. Standardvärdet är `false` i många länder. Landsspecifika lagar kan påverka standardinställningen för det här fältet. Mer information finns i [Integritetsinformation](https://www.salesforce.com/ap/company/privacy/) på Salesforce-webbplatsen.

`eula`

Bekräftar att du godkänner slutanvändaravtalet (EULA). Standardvärdet är `accept`. Du måste godkänna slutanvändaravtalet för att använda Tableau Server. Om du inte gör det kan du inte köra Tableau Server.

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
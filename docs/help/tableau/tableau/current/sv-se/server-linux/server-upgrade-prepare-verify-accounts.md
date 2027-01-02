---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 82b176012059ab4a2d44fa9ac3a8d45ab0579b010c6ebb95879803398c6bc44e
title: Serveruppgradering – verifiera konton
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/server-upgrade-prepare-verify-accounts.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/server-upgrade-prepare-verify-accounts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: afdda557b5e462e5ebde7790140711e75bb3bf3b3bc2d26e714bfc4e004029f7
description: Verify account passwords and permissions before a Tableau Server upgrade.
---
[Hoppa till huvudinnehåll](#main-content)

# Serveruppgradering – verifiera konton

Verifiera att kontot du använder för att köra Tableau Server-installationsprogrammet har `sudo`\-åtkomst innan Tableau Server uppgraderas.

Om din organisation använder ett externt identitetsregister (LDAP eller Active Directory) är det bästa praxis att ha inloggningsuppgifterna eller keytab-filen för kontot som används för att länka till LDAP.

Fortsätt till [Serveruppgradering – säkerhetskopiera Tableau Server](https://help.tableau.com/current/server-linux/sv-se/server-upgrade-prepare-backup.htm).
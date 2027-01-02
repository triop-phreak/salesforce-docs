---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8ace69bd0e80fa24c8ebe4a7d6b9ba4872359a083e470af4179025f7556b9ae8
title: Serveruppgradering – verifiera konton
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/server-upgrade-prepare-verify-accounts.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/server-upgrade-prepare-verify-accounts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 12ec04e6c841bc587b4f0f027a5e0f13a4509eb474fd2dc08cec32dd0be821ab
description: Verify account passwords and permissions before a Tableau Server upgrade.
---
[Hoppa till huvudinnehåll](#main-content)

# Serveruppgradering – verifiera konton

Verifiera att kontot du använder för att köra Tableau Server-installationsprogrammet har `sudo`\-åtkomst innan Tableau Server uppgraderas.

Om din organisation använder ett externt identitetsregister (LDAP eller Active Directory) är det bästa praxis att ha inloggningsuppgifterna eller keytab-filen för kontot som används för att länka till LDAP.

Fortsätt till [Serveruppgradering – säkerhetskopiera Tableau Server](https://help.tableau.com/v0.0/server-linux/sv-se/server-upgrade-prepare-backup.htm).
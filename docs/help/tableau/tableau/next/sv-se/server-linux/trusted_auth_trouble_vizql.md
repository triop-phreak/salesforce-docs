---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ebb2c32dfa9bd57b49baf8a8f296d72fee68c72cda6f4362a0b6f7374a82034e
title: Ett fel inträffade vid kommunikation med servern (403)
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/trusted_auth_trouble_vizql.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/trusted_auth_trouble_vizql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b83a739bfdd46ac662b561d04b7d5c1b722f8c047fbe0d2a066e9e237f72c8cb
description: Resolve the server communication error 403 during trusted authentication.
---
[Hoppa till huvudinnehåll](#main-content)

# Ett fel inträffade vid kommunikation med servern (403)

Om Tableau Server har konfigurerats för betrodd autentisering kan du råka ut för det här felet när du öppnar en ny vy i en webbläsare och försöker gå tillbaka till vyer som du öppnat tidigare.

Tableau Server har skydd mot oauktoriserad återanvändning av VizQL-sessioner via `vizqlserver.protect_sessions`, [Alternativ för tsm configuration set](https://help.tableau.com/v0.0/server-linux/sv-se/cli_configuration-set_tsm.htm) som är inställt på `true` som standard. Eftersom Tableau Server har konfigurerats för betrodd autentisering kanske du inte behöver den här typen av säkerhet. Om du vill inaktivera det här alternativet kan du använda [Alternativ för tsm configuration set](https://help.tableau.com/v0.0/server-linux/sv-se/cli_configuration-set_tsm.htm) för att ändra `vizqlserver.protect_sessions` till `false`. Från och med 2024.2.0 förhindrar Tableau Server alltid VizQL-sessioner från att återanvändas efter att den ursprungliga användaren loggat ut.
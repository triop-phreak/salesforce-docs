---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fb5c2d3619c154652c0459770075c96558452d865ebc8083d1d29fc1a0814a54
title: Ett fel inträffade vid kommunikation med servern (403)
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/trusted_auth_trouble_vizql.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/trusted_auth_trouble_vizql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c60dff529560be73bf1be089846a06e40e4183572949aeb80ef86f88ffda8850
description: Resolve the server communication error 403 during trusted authentication.
---
[Hoppa till huvudinnehåll](#main-content)

# Ett fel inträffade vid kommunikation med servern (403)

Om Tableau Server har konfigurerats för betrodd autentisering kan du råka ut för det här felet när du öppnar en ny vy i en webbläsare och försöker gå tillbaka till vyer som du öppnat tidigare.

Tableau Server har skydd mot oauktoriserad återanvändning av VizQL-sessioner via `vizqlserver.protect_sessions`, [Alternativ för tsm configuration set](https://help.tableau.com/current/server-linux/sv-se/cli_configuration-set_tsm.htm) som är inställt på `true` som standard. Eftersom Tableau Server har konfigurerats för betrodd autentisering kanske du inte behöver den här typen av säkerhet. Om du vill inaktivera det här alternativet kan du använda [Alternativ för tsm configuration set](https://help.tableau.com/current/server-linux/sv-se/cli_configuration-set_tsm.htm) för att ändra `vizqlserver.protect_sessions` till `false`. Från och med 2024.2.0 förhindrar Tableau Server alltid VizQL-sessioner från att återanvändas efter att den ursprungliga användaren loggat ut.
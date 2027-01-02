---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 32b678821b4302408610a3a804b5fbb12bcc1cfa0ab8885ad8c33ad5fda11a1b
title: Ett fel inträffade vid kommunikation med servern (403)
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/trusted_auth_trouble_vizql.md
canonical_url: https://help.tableau.com/current/server/sv-se/trusted_auth_trouble_vizql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d7a989d48723d5de1714b4ed18de994b5cc33245edad94f6ac2830a821af2ead
description: Resolve the server communication error 403 during trusted authentication.
---
[Hoppa till huvudinnehåll](#main-content)

# Ett fel inträffade vid kommunikation med servern (403)

Om Tableau Server har konfigurerats för betrodd autentisering kan du råka ut för det här felet när du öppnar en ny vy i en webbläsare och försöker gå tillbaka till vyer som du öppnat tidigare.

Tableau Server har skydd mot oauktoriserad återanvändning av VizQL-sessioner via `vizqlserver.protect_sessions`, [Alternativ för tsm configuration set](https://help.tableau.com/current/server/sv-se/cli_configuration-set_tsm.htm) som är inställt på `true` som standard. Eftersom Tableau Server har konfigurerats för betrodd autentisering kanske du inte behöver den här typen av säkerhet. Om du vill inaktivera det här alternativet kan du använda [Alternativ för tsm configuration set](https://help.tableau.com/current/server/sv-se/cli_configuration-set_tsm.htm) för att ändra `vizqlserver.protect_sessions` till `false`. Från och med 2024.2.0 förhindrar Tableau Server alltid VizQL-sessioner från att återanvändas efter att den ursprungliga användaren loggat ut.
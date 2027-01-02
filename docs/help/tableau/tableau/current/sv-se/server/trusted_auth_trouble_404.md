---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 316cc911c42a5b4499950015942c51e7ff628ca0346527d9895a1d1cb4dc89f7
title: HTTP 404 – Filen hittades inte
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/trusted_auth_trouble_404.md
canonical_url: https://help.tableau.com/current/server/sv-se/trusted_auth_trouble_404.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8496ae313f3ded76ec4760da6dc4c3040f8cbfad4c083a174f2c4f5ea51a5bed
description: Understand the HTTP 404 File Not Found error in trusted authentication.
---
[Hoppa till huvudinnehåll](#main-content)

# HTTP 404 – Filen hittades inte

Det här felet kan visas om programkoden refererar till en Tableau Server-URL som inte finns. Till exempel kanske webbservern skapar en ogiltig URL som inte kan hittas när webbsidan försöker hämta den.

Felet kan också bero på att du inte lade till de betrodda webbservrarna på det sätt som beskrivs i [Lägga till betrodda IP-adresser eller värdnamn i Tableau Server](https://help.tableau.com/current/server/sv-se/trusted_auth_trustIP.htm). Om du redan har lagt till de betrodda webbservarna kontrollerar du att IP-adresserna eller värdnamnen stämmer.
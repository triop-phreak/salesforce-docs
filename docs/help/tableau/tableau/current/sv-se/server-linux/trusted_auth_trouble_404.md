---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 55b703261e161558ed9d0f52c367fe3c3097aadd05554f12b623910bf1982d24
title: HTTP 404 – Filen hittades inte
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/trusted_auth_trouble_404.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/trusted_auth_trouble_404.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 85b3299dacfc68a7eeb3cdb5001c86b19139c1a99f9208c1e9a589827d71b74b
description: Understand the HTTP 404 File Not Found error in trusted authentication.
---
[Hoppa till huvudinnehåll](#main-content)

# HTTP 404 – Filen hittades inte

Det här felet kan visas om programkoden refererar till en Tableau Server-URL som inte finns. Till exempel kanske webbservern skapar en ogiltig URL som inte kan hittas när webbsidan försöker hämta den.

Felet kan också bero på att du inte lade till de betrodda webbservrarna på det sätt som beskrivs i [Lägga till betrodda IP-adresser eller värdnamn i Tableau Server](https://help.tableau.com/current/server-linux/sv-se/trusted_auth_trustIP.htm). Om du redan har lagt till de betrodda webbservarna kontrollerar du att IP-adresserna eller värdnamnen stämmer.
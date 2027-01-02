---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c4a59774c359be197138f304c66c360a4cc6702d2d859158e1c11f04e83ad5bf
title: HTTP 404 – Filen hittades inte
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/trusted_auth_trouble_404.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/trusted_auth_trouble_404.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c9140af2b1f93d46d66204933fd17ef4c843a0b19fc9e67e3d57ac05ab0e3f00
description: Understand the HTTP 404 File Not Found error in trusted authentication.
---
[Hoppa till huvudinnehåll](#main-content)

# HTTP 404 – Filen hittades inte

Det här felet kan visas om programkoden refererar till en Tableau Server-URL som inte finns. Till exempel kanske webbservern skapar en ogiltig URL som inte kan hittas när webbsidan försöker hämta den.

Felet kan också bero på att du inte lade till de betrodda webbservrarna på det sätt som beskrivs i [Lägga till betrodda IP-adresser eller värdnamn i Tableau Server](https://help.tableau.com/v0.0/server/sv-se/trusted_auth_trustIP.htm). Om du redan har lagt till de betrodda webbservarna kontrollerar du att IP-adresserna eller värdnamnen stämmer.
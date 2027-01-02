---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 02b5d63eb6f8398eb116a67c28a1c8bd02be5d39a9b305c5583212d2a59c6053
title: HTTP 404 – Filen hittades inte
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/trusted_auth_trouble_404.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/trusted_auth_trouble_404.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7ef2ec586455a5d74ae53917f3f58d4f9b266bc305b093bcf915e14d900b9d48
description: Understand the HTTP 404 File Not Found error in trusted authentication.
---
[Hoppa till huvudinnehåll](#main-content)

# HTTP 404 – Filen hittades inte

Det här felet kan visas om programkoden refererar till en Tableau Server-URL som inte finns. Till exempel kanske webbservern skapar en ogiltig URL som inte kan hittas när webbsidan försöker hämta den.

Felet kan också bero på att du inte lade till de betrodda webbservrarna på det sätt som beskrivs i [Lägga till betrodda IP-adresser eller värdnamn i Tableau Server](https://help.tableau.com/v0.0/server-linux/sv-se/trusted_auth_trustIP.htm). Om du redan har lagt till de betrodda webbservarna kontrollerar du att IP-adresserna eller värdnamnen stämmer.
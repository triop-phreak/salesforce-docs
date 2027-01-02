---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fc7f58a75e009b0a34018ebe529beb6b59b1c234ac2dcdc09c4eb2f02afa5ada
title: Fel på cookies från tredje part
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/trusted_auth_trouble_cookie.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/trusted_auth_trouble_cookie.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 72016efa78450aeb5475e9edc9a7277fea3ff00b664a15bdab470575ddea303e
description: Resolve third-party and first-party cookie restriction errors.
---
[Hoppa till huvudinnehåll](#main-content)

# Cookie-begränsningsfel

När en användare loggar in på Tableau Server lagras en sessionscookie i den lokala webbläsaren. Den lagrade cookien är hur Tableau Server vet att den inloggade användaren har autentiserats och har åtkomst till servern. Då denna cookie har samma domän eller underdomän som webbläsarens adressfält anses den vara en förstapartscookie. Om en användares webbläsare är konfigurerad för att blockera förstapartscookies kan denne inte logga in på Tableau Server.

När en användare loggar in på Tableau Server via en inbäddad vy eller i en miljö där betrodd autentisering har konfigurerats, händer samma sak: en cookie sparas. I det här specifika fallet behandlar webbläsaren denna cookie som en cookie från tredje part. Detta sker då cookien har en domän som skiljer sig från den som visas i webbläsarens adressfält. Om en användares webbläsare är konfigurerad för att blockera cookies från tredje part kan autentiseringen till Tableau Server inte inträffa. Webbläsaren måste konfigureras för att tillåta cookies från tredje part för att förhindra att detta inträffar.
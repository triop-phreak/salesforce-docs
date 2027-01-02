---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 422322abecfd0b947095a31894ea1933461abf099c7bb8b99c12da39a61e03d2
title: HTTP 401 – Ej auktoriserad
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/trusted_auth_trouble_401.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/trusted_auth_trouble_401.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ca7db69391496f0b9c63c814c2eeb16d74201c34861e4f9f5387a4f4d3c7c5cf
description: Understand the HTTP 401 Not Authorized error in trusted authentication.
---
[Hoppa till huvudinnehåll](#main-content)

# HTTP 401 – Ej auktoriserad

Om du får felet **401 – Ej auktoriserad** kan det bero på en av följande anledningar: 

- Du kan ha konfigurerat Tableau Server för att använda Active Directory med SSPI. Om webbservern använder SSPI behöver du inte ställa in betrodd autentisering. Du kan bädda in vyer och dina användare har tillgång till dem så länge de är licensierade Tableau Server-användare och medlemmar i din Active Directory. Se [tsm authentication sspi <kommandon>](https://help.tableau.com/current/server-linux/sv-se/cli_authentication_tsm.htm#TSMSspi) för mer information.
    
    **Obs!** SSPI kan endast konfigureras på Tableau Server för Windows.
- Om du råkar ut för ett **302-omdirigeringsfel** efter att du har driftsatt Tableau Server beror det troligen på att koden du skrivit för den betrodda biljett som ska konstruera URL:en för klienten inte har uppdaterats för att ta hänsyn till URL-formatet med den tvådelade biljetten. Se [Få autentisering från Tableau Server](https://help.tableau.com/current/server-linux/sv-se/trusted_auth_webrequ.htm) för mer information.
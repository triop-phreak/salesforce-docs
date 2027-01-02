---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f5601298d935a0708cc29a7b6211afb450400f13776d21a9c2fe0d85ab124fdc
title: HTTP 401 – Ej auktoriserad
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/trusted_auth_trouble_401.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/trusted_auth_trouble_401.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 07593bde949c489f8d88ad206df34132548bcd4fa5f8f9ab806b98297507d258
description: Understand the HTTP 401 Not Authorized error in trusted authentication.
---
[Hoppa till huvudinnehåll](#main-content)

# HTTP 401 – Ej auktoriserad

Om du får felet **401 – Ej auktoriserad** kan det bero på en av följande anledningar: 

- Du kan ha konfigurerat Tableau Server för att använda Active Directory med SSPI. Om webbservern använder SSPI behöver du inte ställa in betrodd autentisering. Du kan bädda in vyer och dina användare har tillgång till dem så länge de är licensierade Tableau Server-användare och medlemmar i din Active Directory. Se [tsm authentication sspi <kommandon>](https://help.tableau.com/v0.0/server-linux/sv-se/cli_authentication_tsm.htm#TSMSspi) för mer information.
    
    **Obs!** SSPI kan endast konfigureras på Tableau Server för Windows.
- Om du råkar ut för ett **302-omdirigeringsfel** efter att du har driftsatt Tableau Server beror det troligen på att koden du skrivit för den betrodda biljett som ska konstruera URL:en för klienten inte har uppdaterats för att ta hänsyn till URL-formatet med den tvådelade biljetten. Se [Få autentisering från Tableau Server](https://help.tableau.com/v0.0/server-linux/sv-se/trusted_auth_webrequ.htm) för mer information.
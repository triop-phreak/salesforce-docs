---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eeca2afe6aed9a8ee60edb8fb18303cf6ba3b04e3be844e917780bef1bff004d
title: HTTP 401 – Ej auktoriserad
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/trusted_auth_trouble_401.md
canonical_url: https://help.tableau.com/current/server/sv-se/trusted_auth_trouble_401.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e04361dc189c423591c59e287f78b0faf758e5e9e5c732754c746899c51d6cbe
description: Understand the HTTP 401 Not Authorized error in trusted authentication.
---
[Hoppa till huvudinnehåll](#main-content)

# HTTP 401 – Ej auktoriserad

Om du får felet **401 – Ej auktoriserad** kan det bero på en av följande anledningar: 

- Du kan ha konfigurerat Tableau Server för att använda Active Directory med SSPI. Om webbservern använder SSPI behöver du inte ställa in betrodd autentisering. Du kan bädda in vyer och dina användare har tillgång till dem så länge de är licensierade Tableau Server-användare och medlemmar i din Active Directory. Se [tsm authentication sspi <kommandon>](https://help.tableau.com/current/server/sv-se/cli_authentication_tsm.htm#TSMSspi) för mer information.
    
    **Obs!** SSPI kan endast konfigureras på Tableau Server för Windows.
- Om du råkar ut för ett **302-omdirigeringsfel** efter att du har driftsatt Tableau Server beror det troligen på att koden du skrivit för den betrodda biljett som ska konstruera URL:en för klienten inte har uppdaterats för att ta hänsyn till URL-formatet med den tvådelade biljetten. Se [Få autentisering från Tableau Server](https://help.tableau.com/current/server/sv-se/trusted_auth_webrequ.htm) för mer information.
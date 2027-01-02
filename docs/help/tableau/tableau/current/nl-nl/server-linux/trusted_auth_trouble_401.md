---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 63f56be6c30a6394afdec06e00c53a4bd38850c1ca882fa43dd2c7f84edefc14
title: HTTP 401 - Niet geautoriseerd
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/trusted_auth_trouble_401.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/trusted_auth_trouble_401.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5205ca4695a132152f9b108a99196a284501ace847ae8189f8ddfd1c3753a1ab
description: Understand the HTTP 401 Not Authorized error in trusted authentication.
---
[Doorgaan naar hoofdinhoud](#main-content)

# HTTP 401 - Niet geautoriseerd

Als u een **Fout 401- Niet geautoriseerd** ontvangt, kan dit om een van de volgende redenen zijn: 

- Mogelijk hebt u Tableau Server geconfigureerd voor het gebruik van Active Directory met SSPI. Als uw webserver SSPI gebruikt, hoeft u geen vertrouwde verificatie in te stellen. U kunt weergaven insluiten waar uw gebruikers toegang toe hebben, zolang ze gelicentieerde Tableau Server-gebruikers zijn en lid zijn van uw Active Directory. Zie [tsm-verificatie sspi <commands>](https://help.tableau.com/current/server-linux/nl-nl/cli_authentication_tsm.htm#TSMSspi) voor meer informatie.
    
    **Opmerking:** SSPI kan alleen worden geconfigureerd op Tableau Server voor Windows.
- Of als u een **Fout 302- Omleiding** ontvangt nadat u Tableau Server hebt geïmplementeerd, is de kans groot dat de vertrouwde ticketcode die u hebt geschreven om de URL voor de client samen te stellen, niet is bijgewerkt om rekening te houden met de tweedelige ticket-URL-indeling. Zie [Ticket ophalen van Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/trusted_auth_webrequ.htm) voor meer informatie.
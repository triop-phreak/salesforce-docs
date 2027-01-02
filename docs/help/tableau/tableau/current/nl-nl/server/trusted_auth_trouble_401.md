---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 07b564a60b5dbcfdb284c52cc3e5c0d8ca407d3c8f072165d7b00563c4329701
title: HTTP 401 - Niet geautoriseerd
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/trusted_auth_trouble_401.md
canonical_url: https://help.tableau.com/current/server/nl-nl/trusted_auth_trouble_401.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4e6bc59464b5d1547881dc1f04f8cc52012e47acfa0596ba7ea9f338723a2fd2
description: Understand the HTTP 401 Not Authorized error in trusted authentication.
---
[Doorgaan naar hoofdinhoud](#main-content)

# HTTP 401 - Niet geautoriseerd

Als u een **Fout 401- Niet geautoriseerd** ontvangt, kan dit om een van de volgende redenen zijn: 

- Mogelijk hebt u Tableau Server geconfigureerd voor het gebruik van Active Directory met SSPI. Als uw webserver SSPI gebruikt, hoeft u geen vertrouwde verificatie in te stellen. U kunt weergaven insluiten waar uw gebruikers toegang toe hebben, zolang ze gelicentieerde Tableau Server-gebruikers zijn en lid zijn van uw Active Directory. Zie [tsm-verificatie sspi <commands>](https://help.tableau.com/current/server/nl-nl/cli_authentication_tsm.htm#TSMSspi) voor meer informatie.
    
    **Opmerking:** SSPI kan alleen worden geconfigureerd op Tableau Server voor Windows.
- Of als u een **Fout 302- Omleiding** ontvangt nadat u Tableau Server hebt geïmplementeerd, is de kans groot dat de vertrouwde ticketcode die u hebt geschreven om de URL voor de client samen te stellen, niet is bijgewerkt om rekening te houden met de tweedelige ticket-URL-indeling. Zie [Ticket ophalen van Tableau Server](https://help.tableau.com/current/server/nl-nl/trusted_auth_webrequ.htm) voor meer informatie.
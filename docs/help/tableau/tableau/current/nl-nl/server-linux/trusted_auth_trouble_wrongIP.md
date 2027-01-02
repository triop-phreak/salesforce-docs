---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eb7b40c47c1e0528450fac6ec17fbab440c1e5090550c644a4ea14d4fa789265
title: Poging om de ticket te benutten via het verkeerde IP-adres
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/trusted_auth_trouble_wrongIP.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/trusted_auth_trouble_wrongIP.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 10550f23fae0d92511398118dad0943d04820e71a1cbde0cc6125f212281791f
description: Resolve ticket redemption issues from the wrong IP address.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Poging om de ticket te benutten via het verkeerde IP-adres

Wanneer u Tableau Server hebt geconfigureerd voor vertrouwde verificatie, kunt u problemen ondervinden bij het benutten van het ticket.

Dit probleem kan optreden wanneer Tableau Server is geconfigureerd om afstemming van client-IP-adressen af te dwingen. Omdat het IP-adres van de clientwebbrowser niet standaard wordt meegenomen bij het benutten van het ticket, moet u ervoor zorgen dat het IP-adres van de clientwebbrowser dat in het POST-verzoek naar Tableau Server wordt verzonden, hetzelfde is als wanneer de browser de ingesloten weergave probeert op te halen.

In het diagram Vertrouwde verificatie bijvoorbeeld, als het [POST-verzoek in stap 3](https://help.tableau.com/current/server-linux/nl-nl/trusted_auth.htm) de `client_ip=74.125.19.147`\-parameter verzendt, dan moet het [GET-verzoek in stap 5](https://help.tableau.com/current/server-linux/nl-nl/trusted_auth.htm) afkomstig zijn van hetzelfde IP-adres.

Zie [Optioneel: Client IP-overeenkomst configureren](https://help.tableau.com/current/server-linux/nl-nl/trusted_auth_optional.htm) voor meer informatie als u wilt leren hoe u Tableau Server zo kunt configureren dat afstemming van client-IP-adressen wordt afgedwongen.
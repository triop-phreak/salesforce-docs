---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 863acfefd4df10f16703f51bec0181e2cf0874e99a820dd570b6fc1871155e7a
title: Poging om de ticket te benutten via het verkeerde IP-adres
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/trusted_auth_trouble_wrongIP.md
canonical_url: https://help.tableau.com/current/server/nl-nl/trusted_auth_trouble_wrongIP.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cf651c7b5af30153ca6f8789c96865a66ebbc50fd65ca41d185666df4c5b89a2
description: Resolve ticket redemption issues from the wrong IP address.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Poging om de ticket te benutten via het verkeerde IP-adres

Wanneer u Tableau Server hebt geconfigureerd voor vertrouwde verificatie, kunt u problemen ondervinden bij het benutten van het ticket.

Dit probleem kan optreden wanneer Tableau Server is geconfigureerd om afstemming van client-IP-adressen af te dwingen. Omdat het IP-adres van de clientwebbrowser niet standaard wordt meegenomen bij het benutten van het ticket, moet u ervoor zorgen dat het IP-adres van de clientwebbrowser dat in het POST-verzoek naar Tableau Server wordt verzonden, hetzelfde is als wanneer de browser de ingesloten weergave probeert op te halen.

In het diagram Vertrouwde verificatie bijvoorbeeld, als het [POST-verzoek in stap 3](https://help.tableau.com/current/server/nl-nl/trusted_auth.htm) de `client_ip=74.125.19.147`\-parameter verzendt, dan moet het [GET-verzoek in stap 5](https://help.tableau.com/current/server/nl-nl/trusted_auth.htm) afkomstig zijn van hetzelfde IP-adres.

Zie [Optioneel: Client IP-overeenkomst configureren](https://help.tableau.com/current/server/nl-nl/trusted_auth_optional.htm) voor meer informatie als u wilt leren hoe u Tableau Server zo kunt configureren dat afstemming van client-IP-adressen wordt afgedwongen.
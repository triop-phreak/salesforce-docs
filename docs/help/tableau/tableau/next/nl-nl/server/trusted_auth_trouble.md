---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6e356db7f3673acea5c35d44802ea6f4b44e443a3d19f022b2448e48aa229c51
title: Problemen met vertrouwde verificatie oplossen
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server/trusted_auth_trouble.md
canonical_url: https://help.tableau.com/v0.0/server/nl-nl/trusted_auth_trouble.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5cb8021da3e85b6acb61e2484e8e6fa493888e440d15dd705ef2a4b910b3e6de
description: Troubleshoot common trusted authentication issues.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Problemen met vertrouwde verificatie oplossen

In dit gedeelte worden enkele veelvoorkomende problemen en fouten beschreven die u kunt tegenkomen bij het configureren van vertrouwde verificatie.

Een veelvoorkomende oorzaak van fouten bij vertrouwde verificatie is een verkeerde configuratie van een proxyserver of loadbalancer. Als uw Tableau Server achter een reverse-proxyserver of een loadbalancer werkt, raadpleeg dan [Tableau Server configureren voor gebruik met een reverse-proxyserver en/of loadbalancer](https://help.tableau.com/v0.0/server/nl-nl/proxy.htm#Configur) en [Een loadbalancer toevoegen](https://help.tableau.com/v0.0/server/nl-nl/distrib_lb.htm).

Vertrouwde verificatie-informatie wordt geschreven naar `ProgramData\Tableau\Tableau Server\data\tabsvc\logs\vizqlserver\vizql-*.log`.

Om het registratieniveau te verhogen van `info` naar `debug`, voert u de volgende opdrachten uit:

tsm configuration set -k vizqlserver.trustedticket.log\_level -v debug
tsm pending-changes apply

Zie [Vertrouwde verificatie testen](https://help.tableau.com/v0.0/server/nl-nl/trusted_auth_testing.htm) om uw vertrouwde verificatie-implementatie te testen.

### Zie ook

Zie de volgende onderwerpen die toegankelijk zijn via **Andere artikelen in deze sectie** hieronder voor meer informatie over het oplossen van specifieke fouten:

Aanvraag voor ticket via webserver

- Ticketwaarde -1 geretourneerd door Tableau Server
- HTTP 401 - Niet geautoriseerd
- HTTP 404 - Bestand niet gevonden
- Ongeldige gebruiker (SharePoint of C#)

**Viewer die ticket benut**

- Poging om de ticket te benutten via het verkeerde IP-adres
- Cookiebeperkingsfout

Navigeren tussen verschillende ingesloten weergaven

- Er is een fout opgetreden tijdens de communicatie met de server (403)

## Andere artikelen in deze sectie
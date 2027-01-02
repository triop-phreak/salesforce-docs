---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4713f967298e9eb5235792f6e33b0d886653542fe5a5d4d322175904cdb78f74
title: Problemen met vertrouwde verificatie oplossen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/trusted_auth_trouble.md
canonical_url: https://help.tableau.com/current/server/nl-nl/trusted_auth_trouble.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c990489ef72a301b184f884fe88f78130e30494b428aaf237d5239f0b64d9cc3
description: Troubleshoot common trusted authentication issues.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Problemen met vertrouwde verificatie oplossen

In dit gedeelte worden enkele veelvoorkomende problemen en fouten beschreven die u kunt tegenkomen bij het configureren van vertrouwde verificatie.

Een veelvoorkomende oorzaak van fouten bij vertrouwde verificatie is een verkeerde configuratie van een proxyserver of loadbalancer. Als uw Tableau Server achter een reverse-proxyserver of een loadbalancer werkt, raadpleeg dan [Tableau Server configureren voor gebruik met een reverse-proxyserver en/of loadbalancer](https://help.tableau.com/current/server/nl-nl/proxy.htm#Configur) en [Een loadbalancer toevoegen](https://help.tableau.com/current/server/nl-nl/distrib_lb.htm).

Vertrouwde verificatie-informatie wordt geschreven naar `ProgramData\Tableau\Tableau Server\data\tabsvc\logs\vizqlserver\vizql-*.log`.

Om het registratieniveau te verhogen van `info` naar `debug`, voert u de volgende opdrachten uit:

tsm configuration set -k vizqlserver.trustedticket.log\_level -v debug
tsm pending-changes apply

Zie [Vertrouwde verificatie testen](https://help.tableau.com/current/server/nl-nl/trusted_auth_testing.htm) om uw vertrouwde verificatie-implementatie te testen.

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
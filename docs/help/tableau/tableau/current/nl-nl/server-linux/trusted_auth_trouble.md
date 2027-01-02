---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0d780170f1946538274b328e418daa7a1b7a01592c7eef40c4370335f8fe301d
title: Problemen met vertrouwde verificatie oplossen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/trusted_auth_trouble.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/trusted_auth_trouble.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3f6753287bd5ee02fab191106c79369c3d05058b5ef3ae9351a001f26489cad1
description: Troubleshoot common trusted authentication issues.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Problemen met vertrouwde verificatie oplossen

In dit gedeelte worden enkele veelvoorkomende problemen en fouten beschreven die u kunt tegenkomen bij het configureren van vertrouwde verificatie.

Een veelvoorkomende oorzaak van fouten bij vertrouwde verificatie is een verkeerde configuratie van een proxyserver of loadbalancer. Als uw Tableau Server achter een reverse-proxyserver of een loadbalancer werkt, raadpleeg dan [Tableau Server configureren voor gebruik met een reverse-proxyserver en/of loadbalancer](https://help.tableau.com/current/server-linux/nl-nl/proxy.htm#Configur) en [Een loadbalancer toevoegen](https://help.tableau.com/current/server-linux/nl-nl/distrib_lb.htm).

Vertrouwde verificatie-informatie wordt geschreven naar `/var/opt/tableau/tableau_server/data/tabsvc/logs/vizqlserver/vizql-*.log`.

Om het registratieniveau te verhogen van `info` naar `debug`, voert u de volgende opdrachten uit:

tsm configuration set -k vizqlserver.trustedticket.log\_level -v debug
tsm pending-changes apply

Zie [Vertrouwde verificatie testen](https://help.tableau.com/current/server-linux/nl-nl/trusted_auth_testing.htm) om uw vertrouwde verificatie-implementatie te testen.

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
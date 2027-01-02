---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e2f454108893407ceecaf1c793d2af395e57a9cc07bd3fe5b1350c2b7f0f9a39
title: Problemen met serviceonderbrekingen met RMT Server oplossen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/rmt-troubleshoot-rmt-service-interruptions.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/rmt-troubleshoot-rmt-service-interruptions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8d4cb260ad4e4b1d746d4334dc1f003cff5e5c6cbe514d345b8071d206581bf5
description: Troubleshoot RMT Server service interruptions caused by non-compliant accounts.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Problemen met serviceonderbrekingen met RMT Server oplossen

Het kan zijn dat u regelmatig serviceonderbrekingen ervaart doordat RMT Server stopt. Dit komt waarschijnlijk doordat Resource Monitoring Tool is geconfigureerd met serviceaccounts die niet voldoen aan uw interne IT-beleid. Veel IT-afdelingen maken gebruik van tools voor automatisering die de machtigingen intrekken van accounts die niet voldoen aan hun normen. Dit vormt de oorzaak van de serviceonderbrekingen.

**Tijdelijke oplossing:** start de RMT-server opnieuw door het volgende uit te voeren: `rmtadmin start -master`.

**Lange termijnoplossing:** u kunt de volgende instellingen configureren: Resource Monitoring Tool om uit te voeren op een account dat voldoet aan uw interne governancebeleid (aanbevolen) of om samen te werken met uw IT-afdeling om een uitzondering op het beleid te verkrijgen.

## Wie kan dit doen?

Om configuratie- en databasewijzigingen door te voeren, moet u beheerder op de computer zijn en ook een Resource Monitoring Tool\-beheerder.
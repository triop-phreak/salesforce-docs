---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4260f643098590202a0ba6f1549de72db8fbb48aad08bc300ce0c859e777fa37
title: HTTP 404 - Bestand niet gevonden
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/trusted_auth_trouble_404.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/trusted_auth_trouble_404.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8cd1af1488c6b68932f77f150d5c1571dd8e834e0dcaf9425ae6d4cacc2bbaee
description: Understand the HTTP 404 File Not Found error in trusted authentication.
---
[Doorgaan naar hoofdinhoud](#main-content)

# HTTP 404 - Bestand niet gevonden

Deze foutmelding kan verschijnen als uw programmacode verwijst naar een Tableau Server-URL die niet bestaat. Het kan bijvoorbeeld voorkomen dat uw webserver een ongeldige URL aanmaakt die niet gevonden kan worden wanneer de webpagina de URL probeert op te halen.

Een andere oorzaak voor deze fout is als u de vertrouwde webservers niet hebt ingevoerd zoals gespecificeerd in [Vertrouwde IP-adressen of hostnamen toevoegen aan Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/trusted_auth_trustIP.htm). Als u de vertrouwde webservers al hebt ingevoerd, controleer dan of de IP-adressen of hostnamen correct zijn.
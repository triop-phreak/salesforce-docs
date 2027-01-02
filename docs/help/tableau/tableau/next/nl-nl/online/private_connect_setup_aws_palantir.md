---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f217df2ef504e1028e2c741a15f827dc7f5e6004609a54ac94257783fefde694
title: Uitgaande privéverbinding voor Palantir
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/online/private_connect_setup_aws_palantir.md
canonical_url: https://help.tableau.com/v0.0/online/nl-nl/private_connect_setup_aws_palantir.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e2c0ec2088f7d83b8cee013865d61b61769d4acfff1a36209c507963d0a514b3
description: Set up a private connection for Palantir in Tableau Cloud.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Uitgaande privéverbinding voor Palantir

In dit onderwerp vindt u configuratie-informatie die specifiek geldt voor de dataprovider. Algemene informatie over het instellen van een privéverbinding vindt u in [Uitgaande privéverbinding](https://help.tableau.com/v0.0/online/nl-nl/private_connect_setup_overview.htm). En informatie over het instellen van het Tableau Cloud-eindpunt vindt u in [Uitgaande privéverbinding instellen: Tableau Cloud](https://help.tableau.com/v0.0/online/nl-nl/private_connect_setup_tableau_cloud.htm).

## Vereisten

- **U hebt toegang tot een vertegenwoordiger van Palantir** voor Palantir-configuratietaken.
- **U hebt een aangepast domein bij Palantir.** Neem voor meer informatie contact op met uw Palantir-vertegenwoordiger over het verkrijgen van een aangepast domein en raadpleeg de documentatie van Palantir: [Domeinen en certificaten configureren](https://www.palantir.com/docs/foundry/administration/configure-domains-and-certificates).
- **Aangepaste domeinroutering is geconfigureerd in Tableau Cloud.** Om aangepaste domeinroutering te starten, moet u het aangepaste domein uit de vorige vereiste doorgeven aan uw Tableau Customer Success Manager. De installatie aan de Tableau-kant is afhankelijk van het releaseschema van het product en duurt 2 tot 8 weken, afhankelijk van de tijd tot de volgende release.

## Tableau Cloud-informatie voor de dataprovider

Uw Palantir-vertegenwoordiger regelt de configuratie van de privéverbinding aan de kant van Palantir. U moet de IAM ARN en het Tableau AWS-accountnummer weten die Palantir moet toevoegen aan de toelatingslijst. U hebt ook het aangepaste domein nodig dat u in de vereisten hebt ingesteld.

### IAM ARN

De IAM ARN verkrijgen:

1. Log in bij Tableau Cloud Manager (TCM).
2. Ga naar Instellingen.
3. Selecteer het tabblad Privéverbinding.
4. Vouw IAM-regio's en ARN's uit.
5. Zoek de regio voor uw Tableau Cloud-site.
6. Selecteer in het menu Acties (...) de optie IAM ARN kopiëren.

### Accountnummer

Palantir moet een specifiek AWS-accountnummer toestaan om verbinding te maken. (Dit is niet het accountnummer in het IAM ARN.) Neem contact op met uw Tableau Customer Success Manager om dit accountnummer te verkrijgen.

## Informatie over de dataprovider voor Tableau Cloud

Nadat de installatie aan de kant van Palantir is voltooid, zal uw Palantir-vertegenwoordiger u het eindpuntadres verstrekken. Gebruik het eindpuntadres als de Eindpuntservicenaam in het dialoogvenster Privéverbinding maken van Tableau Cloud. Zie [Uitgaande privéverbinding instellen: Tableau Cloud](https://help.tableau.com/v0.0/online/nl-nl/private_connect_setup_tableau_cloud.htm) voor meer informatie.
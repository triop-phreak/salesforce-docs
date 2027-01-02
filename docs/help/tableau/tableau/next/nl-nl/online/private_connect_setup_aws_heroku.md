---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4a39bf3647e9d2f90467165109c898e224d36895ec5b1f52abcf9fe578723474
title: Uitgaande privéverbinding voor Heroku Postgres
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/online/private_connect_setup_aws_heroku.md
canonical_url: https://help.tableau.com/v0.0/online/nl-nl/private_connect_setup_aws_heroku.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3e39b9fd7a20342dee4d40bf678883c8bc9e81cd775b3bc079391bff017050ce
description: Set up a private connection for Heroku Postgres in Tableau Cloud.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Uitgaande privéverbinding voor Heroku Postgres

In dit onderwerp vindt u configuratie-informatie die specifiek geldt voor de dataprovider. Algemene informatie over het instellen van een privéverbinding vindt u in [Uitgaande privéverbinding](https://help.tableau.com/v0.0/online/nl-nl/private_connect_setup_overview.htm). En informatie over het instellen van het Tableau Cloud-eindpunt vindt u in [Uitgaande privéverbinding instellen: Tableau Cloud](https://help.tableau.com/v0.0/online/nl-nl/private_connect_setup_tableau_cloud.htm).

Opmerking: Er is geen specifieke connector voor webauthoring voor Heroku Postgres. Eindgebruikers kunnen verbinding maken met Heroku Postgres door het verbindingsadres van de privéverbinding met de standaard Postgres-connector gebruiken.

## Vereisten

1. Een Heroku-app die wordt uitgevoerd in een privé-ruimte of Shield-privéruimte met een gekoppelde Heroku Postgres-database.
2. Uw Tableau Cloud-site en Heroku Postgres-database moeten zich in dezelfde AWS-regio bevinden. Zie [IP-adressen voor Tableau Cloud](https://help.tableau.com/v0.0/online/nl-nl/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud) voor een tabel met Tableau Cloud-pods en bijbehorende regio's.
3. Het Heroku Postgres-eindpunt is ingericht. Zie stap 1-3 van [Het Heroku Postgres-eindpunt inrichten](https://devcenter.heroku.com/articles/heroku-postgres-via-privatelink#provisioning-the-heroku-endpoint) (in het Engels).

## Tableau Cloud-informatie voor de dataprovider

Het accountnummer verkrijgen dat nodig is om het Heroku Postgres-eindpunt in te richten:

1. Log in bij Tableau Cloud Manager (TCM).
2. Ga naar Instellingen.
3. Selecteer het tabblad Privéverbinding.
4. Vouw IAM-regio's en ARN's uit.
5. Zoek de regio voor uw Tableau Cloud-site.
6. Kopieer uit de IAM ARN-kolom _alleen_ het accountnummer en de resource-informatie in de ARN. Als de volledige ARN bijvoorbeeld `arn:aws:iam::012345678910:role/tab-private-connect` is, kopieert u `012345678910:role/tab-private-connect`.

## Informatie over de dataprovider voor Tableau Cloud

Zie [Stap 4: De servicenaam van het eindpunt verkrijgen](https://devcenter.heroku.com/articles/heroku-postgres-via-privatelink#step-4-obtain-your-endpoint-s-service-name) (in het Heroku-helponderwerp 'Verbinding maken met Heroku Postgres in een privé- of Shield-ruimte via PrivateLink', in het Engels) om de naam van de eindpuntservice te verkrijgen die nodig is voor het dialoogvenster Privéverbinding maken van Tableau Cloud.
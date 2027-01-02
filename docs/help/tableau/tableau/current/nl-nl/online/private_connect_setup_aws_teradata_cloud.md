---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4fb07ab112e3e8c17619bb8dace404a43dd8f99a10b424e85ee164c888d758c5
title: Uitgaande privéverbinding voor Teradata Vantage Cloud
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/private_connect_setup_aws_teradata_cloud.md
canonical_url: https://help.tableau.com/current/online/nl-nl/private_connect_setup_aws_teradata_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: af4a0b4c5ac412147a20d20099ffeca9e9edd7e23c2154d006523175decd6ce6
description: Set up a private connection for Teradata Vantage Cloud in Tableau Cloud.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Uitgaande privéverbinding voor Teradata Vantage Cloud

> [!WARNING]
> 
> Vanaf 14 oktober 2025 is de naam van Data Cloud gewijzigd naar Data 360. In deze overgangsperiode kunt u verwijzingen naar Data Cloud tegenkomen in onze applicatie en documentatie. De naam is nieuw, maar de functionaliteit en inhoud blijven ongewijzigd.

In dit onderwerp vindt u configuratie-informatie die specifiek geldt voor de dataprovider. Algemene informatie over het instellen van een privéverbinding vindt u in [Uitgaande privéverbinding](https://help.tableau.com/current/online/nl-nl/private_connect_setup_overview.htm). En informatie over het instellen van het Tableau Cloud-eindpunt vindt u in [Uitgaande privéverbinding instellen: Tableau Cloud](https://help.tableau.com/current/online/nl-nl/private_connect_setup_tableau_cloud.htm).

## Vereisten

1. U hebt toegang tot een Teradata Vantage Cloud-database.
2. U kunt contact opnemen met een Teradata-beheerder.
3. Uw Tableau Cloud-site en de Teradata Vantage Cloud-database moeten zich in dezelfde AWS-regio bevinden. Zie [IP-adressen voor Tableau Cloud](https://help.tableau.com/current/online/nl-nl/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud) voor een tabel met Tableau Cloud-pods en bijbehorende regio's.
4. Uw Teradata Cloud-beheerder heeft de stappen uit de volgende secties van de Teradata-documentatie uitgevoerd:

- [PrivateLink voor AWS instellen](https://docs.teradata.com/r/Lake-Getting-Started-with-VantageCloud-Lake/First-Sign-On-by-Organization-Admin-Create-an-Environment/Step-2-Set-the-Environment-Connection-Type/Set-Up-PrivateLink-for-AWS) (Voor het accountnummer dat u moet toevoegen aan de accounts op de toegestane lijst gaat u naar [Tableau Cloud-informatie voor de dataprovider](#Tableau).)
- [Eindpunten voor AWS maken](https://docs.teradata.com/r/Lake-Getting-Started-with-VantageCloud-Lake/First-Sign-On-by-Organization-Admin-Create-an-Environment/Step-2-Set-the-Environment-Connection-Type/Set-Up-PrivateLink-for-AWS/Create-Endpoints-for-AWS)

## Tableau Cloud-informatie voor de dataprovider

De IAM ARN moet worden toegevoegd als toegestane principal op de eindpuntservice in AWS. De Teradata-beheerder heeft ook het accountnummer van Tableau voor de AWS-regio nodig.

De IAM ARN verkrijgen:

1. Log in bij Tableau Cloud Manager (TCM).
2. Ga naar Instellingen.
3. Selecteer het tabblad Privéverbinding.
4. Vouw IAM-regio's en ARN's uit.
5. Zoek de regio voor uw Tableau Cloud-site.
6. Selecteer in het menu Acties (...) de optie IAM ARN kopiëren.

Nadat u de IAM ARN van Tableau Cloud hebt gekopieerd, stelt u deze in als toegestane principal op de eindpuntservice volgens de instructies in [Een eindpuntservice configureren](https://docs.aws.amazon.com/vpc/latest/privatelink/configure-endpoint-service.html#add-remove-permissions).

Het accountnummer verkrijgen:

1. Plak de IAM ARN ergens waar u deze volledig kunt zien (bijvoorbeeld in een teksteditor).
2. Zoek het accountnummer in het IAM ARN. Dit is de getallenreeks in het midden. Bijvoorbeeld:

- ARN: `arn:aws:iam::012345678910:role/tab-private-connect`
- Accountnummer: `012345678910`

Geef het accountnummer door aan uw Teradata-beheerder.

## Informatie over de dataprovider voor Tableau Cloud

Nadat uw Teradata Cloud-beheerder de stappen in het gedeelte Vereisten heeft gevolgd, kan de beheerder u het eindpuntadres geven. Gebruik het eindpuntadres als de Eindpuntservicenaam in het dialoogvenster Privéverbinding maken van Tableau Cloud.
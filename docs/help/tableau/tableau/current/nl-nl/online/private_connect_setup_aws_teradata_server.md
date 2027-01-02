---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f9b0a4a9ae703d596ee18c0fccece9e10715fafa44509ad38a0ec33c45c93d77
title: Uitgaande privéverbinding voor Teradata Vantage On-Premise
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/private_connect_setup_aws_teradata_server.md
canonical_url: https://help.tableau.com/current/online/nl-nl/private_connect_setup_aws_teradata_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4ca8ee230497ffb1b91cb886a0c2a10a1bb3bc46faf487d4b3a6bba838ae7093
description: Set up a private connection for Teradata Vantage On-Premise in Tableau Cloud.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Uitgaande privéverbinding voor Teradata Vantage On-Premise

> [!WARNING]
> 
> Vanaf 14 oktober 2025 is de naam van Data Cloud gewijzigd naar Data 360. In deze overgangsperiode kunt u verwijzingen naar Data Cloud tegenkomen in onze applicatie en documentatie. De naam is nieuw, maar de functionaliteit en inhoud blijven ongewijzigd.

In dit onderwerp vindt u configuratie-informatie die specifiek geldt voor de dataprovider. Algemene informatie over het instellen van een privéverbinding vindt u in [Uitgaande privéverbinding](https://help.tableau.com/current/online/nl-nl/private_connect_setup_overview.htm). En informatie over het instellen van het Tableau Cloud-eindpunt vindt u in [Uitgaande privéverbinding instellen: Tableau Cloud](https://help.tableau.com/current/online/nl-nl/private_connect_setup_tableau_cloud.htm).

## Vereisten

1. U hebt een door AWS gehoste Teradata Vantage On-Premise-server in een privésubnet.
2. [Een netwerkloadbalancer maken om de instantie vooraan te plaatsen](https://docs.aws.amazon.com/elasticloadbalancing/latest/network/network-load-balancers.html). Als uw Tableau Cloud-site en uw Teradata-serverinstantie zich in verschillende regio's bevinden, zorg er dan voor dat de loadbalancer in meerdere AWS-beschikbaarheidszones is geïmplementeerd.
3. [Een a VPC-eindpuntservice maken voor de netwerkloadbalancer](https://docs.aws.amazon.com/vpc/latest/privatelink/create-endpoint-service.html). Als uw Tableau Cloud-site en uw Teradata-serverinstantie zich in verschillende regio's bevinden, zorg er dan voor dat de regio van uw Tableau Cloud-site voorkomt op het tabblad Ondersteunde regio's van de eindpuntservice.

## Tableau Cloud-informatie voor de dataprovider

De IAM ARN moet worden toegevoegd als toegestane principal op de eindpuntservice in AWS.

De IAM ARN verkrijgen:

1. Log in bij Tableau Cloud Manager (TCM).
2. Ga naar Instellingen.
3. Selecteer het tabblad Privéverbinding.
4. Vouw IAM-regio's en ARN's uit.
5. Zoek de regio voor uw Tableau Cloud-site.
6. Selecteer in het menu Acties (...) de optie IAM ARN kopiëren.

Nadat u de IAM ARN van Tableau Cloud hebt gekopieerd, stelt u deze in als toegestane principal op de eindpuntservice volgens de instructies in [Een eindpuntservice configureren](https://docs.aws.amazon.com/vpc/latest/privatelink/configure-endpoint-service.html#add-remove-permissions).

## Informatie over de dataprovider voor Tableau Cloud

Gebruik de AWS Management Console of AWS CLI om de naam van de eindpuntservice op te halen die nodig is voor het dialoogvenster Privéverbinding maken van Tableau Cloud.

## Alternatieve aanpak

Als alternatief voor de stappen op hoog niveau in de sectie Vereisten en de daaropvolgende secties, kunt u de Engelstalige blogpost [Beveiliging van Agentforce-data verbeteren met Privéverbinding voor Salesforce Data Cloud en Amazon Redshift – Deel 3](https://aws.amazon.com/blogs/big-data/enhance-agentforce-data-security-with-private-connect-for-salesforce-data-cloud-and-amazon-redshift-part-3/) raadplegen voor informatie over het configureren van een privéverbinding tussen Redshift en Salesforce Data Cloud. Pas de instructies aan zoals hieronder wordt beschreven, om in plaats hiervan te werken met de Teradata Vantage On-Premise-server en Tableau Cloud.

Volg de instructies in de blogpost volledig voor de volgende onderwerpen:

- Een beveiligingsgroep maken voor de netwerkloadbalancer
- Een doelgroep maken
- Een loadbalancer maken

Ga vervolgens naar het gedeelte 'Een eindpuntservice maken' van de blogpost en voer de volgende stappen uit:

- Gebruik in plaats van stap 9-12 de instructies in de bovenstaande sectie [Tableau Cloud-informatie voor de dataprovider](#private-connect-info-for-data-provider) om de IAM ARN te verkrijgen.
- Gebruik in stap 14 de IAM ARN in plaats van de Principal ID wanneer u toegestane principals aan de eindpuntservice toevoegt.
- Noteer in stap 15 de naam van de eindpuntservice.
- Stel voor stap 17 en later de privéverbinding in op Tableau Cloud, zoals beschreven in [Privéverbinding instellen: Tableau Cloud](https://help.tableau.com/current/online/nl-nl/private_connect_setup_tableau_cloud.htm).
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 260cfd08de058ec26fdcc40bde9a9fde1f42d1312ba8d658b58b4741d8a161d2
title: Uitgaande privéverbinding voor Athena
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/private_connect_setup_aws_athena.md
canonical_url: https://help.tableau.com/current/online/nl-nl/private_connect_setup_aws_athena.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fff8a2a4e8cc6b7967778e49e4279780e7ecacfce23645a82dd7a336855423a1
description: Set up a private connection for Amazon Athena in Tableau Cloud.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Uitgaande privéverbinding voor Athena

In dit onderwerp vindt u configuratie-informatie die specifiek geldt voor de dataprovider. Algemene informatie over het instellen van een privéverbinding vindt u in [Uitgaande privéverbinding](https://help.tableau.com/current/online/nl-nl/private_connect_setup_overview.htm). En informatie over het instellen van het Tableau Cloud-eindpunt vindt u in [Uitgaande privéverbinding instellen: Tableau Cloud](https://help.tableau.com/current/online/nl-nl/private_connect_setup_tableau_cloud.htm).

## Vereisten

- Uw Tableau Cloud-site en door AWS gehoste dataprovider moeten zich in dezelfde AWS-regio bevinden. Zie [IP-adressen voor Tableau Cloud](https://help.tableau.com/current/online/nl-nl/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud) voor een tabel met Tableau Cloud-pods en bijbehorende regio's.

## Tableau Cloud-informatie voor de dataprovider

Niet van toepassing. Voor Amazon Athena is geen configuratie van eindpuntservices vereist. Dit betekent dat u de Identity and Access Management (IAM) Amazon Resource Name (ARN) van Tableau Cloud niet hoeft op te halen en toe te voegen aan de eindpuntservice.

## Informatie over de dataprovider voor Tableau Cloud

Voor Tableau Cloud is een eindpuntservicenaam van Amazon Athena vereist. Kies een eindpuntservicenaam voor de regio van uw site uit de lijst op [Amazon Athena-eindpunten en quota's](https://docs.aws.amazon.com/general/latest/gr/athena.html). (Gebruik de kolom 'endpoint'.)

Let op: draai de domeinnaamelementen om zodat ze passen bij de verwachte notatie voor Eindpuntservicenaam in het dialoogvenster Privéverbinding maken van Tableau Cloud.

**Voorbeeld**

- **Vanuit de pagina [Amazon Athena-eindpunten en quota's](https://docs.aws.amazon.com/general/latest/gr/athena.html):**  
    Eindpunt: athena.us-east-2.amazonaws.com
- **In het dialoogvenster Privéverbinding maken:**  
    Eindpuntservicenaam: com.amazonaws.us-east-2.athena
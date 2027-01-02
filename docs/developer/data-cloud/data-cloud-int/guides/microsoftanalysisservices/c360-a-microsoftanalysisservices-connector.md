---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7187ee3fb85d7fc355e9960a33ecc810163ed3fac3a74d8b9f9131cf6a66d666
title: Microsoft SQL Server Analysis Services Connector (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/microsoftanalysisservices/c360-a-microsoftanalysisservices-connector.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-microsoftanalysisservices-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9cd0f1ad92fdc6a83a52a20139bae73be585e0b1fbe392085c4aa61b1a3bb3c0
products:
  - Data 360
---
# ![Microsoft SQL Server Analysis Services](https://developer.salesforce.com/media/data-cloud-int/icons/MicrosoftAnalysisServices.svg '{"class": "image-icon-lg", "title": "Microsoft SQL Server Analysis Services Connector"}') Microsoft SQL Server Analysis Services Connector (Beta)

Use the Microsoft SQL Server Analysis Services connector to ingest data into Data 360.
As more information about Beta connectors is available, documentation is updated accordingly.

## Data Type(s)

- Structured

## Data Direction

The direction of available connection methods.

### Data In

Create a connection for ingesting data from external systems.

Supported connection method(s):

- Batch

- Zero Copy (Query Federation)

## Government Cloud Compliance

- Batch: [FedRAMP High and DoD IL4/5](https://help.salesforce.com/s/articleView?id=ind.government_cloud_compliance.htm&type=5)
- Zero Copy (Query Federation): [FedRAMP High and DoD IL4/5](https://help.salesforce.com/s/articleView?id=ind.government_cloud_compliance.htm&type=5)

## What’s New

The connector is beta for batch ingestion and beta for Zero Copy (Query Federation) Data Federation.

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

## Connector Setup

Instructions for adding and configuring your connector.

1. [Set Up a Microsoft SQL Server Analysis Services Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-microsoftanalysisservices-connection.html)
2. [Create a Microsoft SQL Server Analysis Services Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-microsoftanalysisservices-data-stream.html)

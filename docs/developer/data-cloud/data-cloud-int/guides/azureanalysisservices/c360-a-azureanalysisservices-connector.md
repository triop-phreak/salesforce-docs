---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d9e8b005b6c957f023ee67a086a09721e654ea9ffab1ef86727c46f3f2487b71
title: Azure Analysis Services Connector (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/azureanalysisservices/c360-a-azureanalysisservices-connector.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-azureanalysisservices-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db86a5f12c4235c474cb9bac5c21af0d33bf2a2ae361bde2a9ddc88b9578e07f
products:
  - Data 360
---
# ![Azure Analysis Services](https://developer.salesforce.com/media/data-cloud-int/icons/AzureAnalysisServices.svg '{"class": "image-icon-lg", "title": "Azure Analysis Services Connector"}') Azure Analysis Services Connector (Beta)

Use the Azure Analysis Services connector to ingest data into Data 360.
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
- Zero Copy (Query Federation): Commercial Only

## What’s New

The connector is beta for batch ingestion and beta for Zero Copy (Query Federation) Data Federation.

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

## Connector Setup

Instructions for adding and configuring your connector.

1. [Create External Credentials for the Azure Analysis Services Connector](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-azureanalysisservices-cred.html)
2. [Set Up an Azure Analysis Services Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-azureanalysisservices-connection.html)
3. [Create an Azure Analysis Services Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-azureanalysisservices-data-stream.html)

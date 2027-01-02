---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 25697f424880a263f13c111bbf9e29df48a222027ab71c721dc6e226b1b361c7
title: Microsoft Azure Blob Storage Connector
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/azureblob/c360-a-azureblob-connector.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-azureblob-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf9b24be272bfdd2a7eeaedae211e2e0f73b151f0620af6ac80542e0445f9d90
products:
  - Data 360
---
# ![Microsoft Azure Blob Storage](https://developer.salesforce.com/media/data-cloud-int/icons/AzureBlob.svg '{"class": "image-icon-lg", "title": "Microsoft Azure Blob Storage Connector"}') Microsoft Azure Blob Storage Connector

Azure Storage Platform supports storage of a variety of structured and unstructured data objects in the cloud. Data 360 accesses containers in Azure Storage and periodically performs an automated data transfer of data objects to a Data 360 owned staging environment. Data records are imported to Data 360 from the staging environment according to the data stream’s specifications, or by file notifications for unstructured data. Azure Storage Connector supports data ingestion from Azure Blob Storage and Azure Data Lake Storage Gen2.

## Data Type(s)

- Structured
- Unstructured

## Data Direction

The direction of available connection methods.

### Bidirectional

The direction of data flow in and out of Data 360.

Supported connection method(s):

- Batch

## Government Cloud Compliance

- Batch: [FedRAMP High and DoD IL4/5](https://help.salesforce.com/s/articleView?id=ind.government_cloud_compliance.htm&type=5)

## What’s New

This connector is now GA.

## Connector Setup

Instructions for adding and configuring your connector.

1. [Set Up Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-azure-connection.html)
2. [Ingest Structured Data](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-azure-data-streams.html)
3. [Ingest Unstructured Data](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-azure-udlo.html)

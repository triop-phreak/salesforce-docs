---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 131fb0d01924aad94da7b4d49ca1d2648706dcba8e29e7c030dfcc3b8a3bb16f
title: Salesforce CRM Analytics Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_analytics_salesforce_connector.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_salesforce_connector.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f003c4a7aed612089ff2fa3ff8b49457dbec7f05a38c9691aad26ef308dcd9f0
description: The Salesforce CRM Analytics Connector by Mulesoft establishes a connection to the External Data API for TPE.
products:
  - Consumer Goods
release: "264"
---
# Salesforce CRM Analytics Connector

The Salesforce CRM Analytics Connector by Mulesoft establishes a connection to the External Data API for TPE.

Salesforce CRM Analytics Connector can insert data into CRM Analytics by connecting to an existing dataset or creating a new dataset.

- Connecting to an Existing Dataset: Connecting to an existing dataset from MuleSoft requires a dataset ID. To fetch the dataset ID from Salesforce, use the following SOQL query: `Select id,EdgemartAlias,EdgemartContainer,EdgemartLabel,Status,Action,isDeleted, StatusMessage,LastModifiedDate from InsightsExternalData where EdgemartAlias =“Dataset Name”order by LastModifiedDate desc`
    
    Follow the most recent entry only from this SOQL query.
- Creating a New Dataset: Creating a new dataset requires a [metadata.json](https://github.com/mulesoft-catalyst/mule4-einstein-analytics-template/blob/master/metadataset.xmd.json) file that describes the structure of the external data object. For more information, see [Using Datasets to Connect Your Data](https://blogs.mulesoft.com/dev-guides/unlock-customer-data-with-mulesoft-and-tableau/)
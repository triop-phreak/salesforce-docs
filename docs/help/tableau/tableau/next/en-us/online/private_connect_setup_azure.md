---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3ba0a348fe39a2ad0d9801dcc46dedf2d9cfdfe34f13c312b3686825bdff4289
title: "Outbound Private Connection Set Up: Azure"
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/online/private_connect_setup_azure.md
canonical_url: https://help.tableau.com/v0.0/online/en-us/private_connect_setup_azure.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 80cdb4ea7747c3329ff3a539b51c6d71128a91a15d3dd79cc62d2b2d81427782
description: Overview of setting up private connections to Azure-hosted data providers.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Outbound Private Connection Set Up: Azure

As stated in the [Outbound Private Connect](https://help.tableau.com/v0.0/online/en-us/private_connect_setup_overview.htm) topic, the setup for each data provider varies. For Azure-hosted data providers, setup happens in Tableau Cloud Manager (TCM) and in the Azure and data provider consoles. You give TCM identifying information about your Azure resources, and then approve or authorize the private endpoint that Tableau Cloud requests.

**Note**: Azure private connections are available for Tableau Cloud sites in certain regions. See [Supported regions](#supported-regions).

Supported Azure data providers are:

- Databricks
- Snowflake

For setup information on your data provider, see the appropriate subtopic below.

## Typical set up steps

1. **Azure and the data provider**: Gather the identifying values for your data provider's private link configuration. The values are different for each data provider. For details, see the subtopic for your data provider.
2. **TCM**: Create the outbound private connection. Select Azure as the cloud provider, select the data provider, and enter the values from step 1.
3. **Azure or the data provider**: Approve or authorize the private endpoint that Tableau Cloud requests. The subtopic for your data provider describes where.
4. **TCM**: Select Sync in the private connection's Actions menu (...) until the status is Ready. Provisioning can take up to 30 minutes.
5. **TCM**: Assign the private connection to sites.

For details on creating, syncing, and assigning private connections, see [Outbound Private Connection Set Up: Tableau Cloud](https://help.tableau.com/v0.0/online/en-us/private_connect_setup_tableau_cloud.htm).

## Supported regions

Currently, Azure private connections are supported for Tableau Cloud sites in the following AWS regions:

- us-east-1
- us-west-2
- eu-central-1
- ap-southeast-2

In the Region field of the Create Outbound Private Connection dialog, select the AWS region where your Tableau Cloud site is located.

For a table that includes Tableau Cloud pods and associated regions, see [IP Addresses for Tableau Cloud](https://help.tableau.com/v0.0/online/en-us/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud).

## Other articles in this section
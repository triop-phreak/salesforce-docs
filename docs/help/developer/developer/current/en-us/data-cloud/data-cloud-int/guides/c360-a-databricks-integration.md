---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8920d9b6430fb4b1fae29889372ae87340ba27c849f9163a61d34af91bd144a1
title: Databricks Integration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/c360-a-databricks-integration.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-databricks-integration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 78224d2b82714fdd0d40f3fd1207ad9b4132d56820eb6c3c9b5169e6c8c88d67
products:
  - Data 360
---
# ![Databricks](https://developer.salesforce.com/docs/media/data-cloud-int/icons/Databricks.svg '{"class": "image-icon-lg", "title": "Databricks Integration"}') Databricks Integration

Ingest, connect, and share your data between Databricks and Data 360. Data 360 offers these integrations with Databricks.

## Databricks Connector

Use the Databricks connectors to ingest data into Data 360 or run federated queries on Data 360 using Lakehouse Federation.

- **Release Status**: GA
- **Data Flow**: Data In
- **Data Type**: Structured
- **Connection Method**: Batch, Zero Copy

**Get Started**: [Databricks Connector](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-databricks-connector.html)

## Databricks Private Network Route on Azure: Self-Managed

Use a self-managed private network route to connect Data 360 to Azure Databricks over a dedicated network connection. You configure the required endpoint services and approve the connection request.

- **Release Status**: GA
- **Data Flow**: Data In
- **Data Type**: Structured
- **Connection Method**: Private Connect

**Get Started**: [Add a Self-Managed Private Network Route for Databricks on Azure](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-add-a-private-network-route-for-databricks-on-azure.html)

## Databricks Private Network Route on Azure: Salesforce Managed

Use a Salesforce-managed private network route to connect Data 360 to an Azure Databricks workspace. Salesforce provisions the cross-cloud private connection. You authorize the Salesforce private endpoints in Azure.

- **Release Status**: GA
- **Data Flow**: Data In
- **Data Type**: Structured
- **Connection Method**: Private Connect

**Get Started**: [Add a Salesforce-Managed Private Network Route for Databricks on Azure](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-add-a-private-network-route-for-databricks-on-azure-sf-managed.html)

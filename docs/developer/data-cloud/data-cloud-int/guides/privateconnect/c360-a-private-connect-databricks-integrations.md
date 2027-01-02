---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5bb513f76ac65b2e6854e14a0a6c79d3cb76cde7278758fc1478933a0de17ccb
title: Databricks Private Connect Integration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/privateconnect/c360-a-private-connect-databricks-integrations.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-private-connect-databricks-integrations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2201459935f6c59cfe122fbec9249e8cba781fd2a7e1f51bf298d1be8c340625
products:
  - Data 360
---
# ![Databricks](https://developer.salesforce.com/media/data-cloud-int/icons/Databricks.svg '{"class": "image-icon-lg", "title": "Databricks Integrations"}') Databricks Private Connect Integration

Use Private Connect to create a dedicated network connection between Data 360 and Azure Databricks. Private Connect supports Databricks federation connections without sending traffic over the public internet.

## Data Type(s)

- Structured

## Data Direction

The direction of available connection methods.

### Data In

Create a connection for ingesting data from external systems.

Supported connection method(s):

- Private Connect

## Connection Management

Data 360 supports self-managed and Salesforce-managed private network routes for Azure Databricks. Choose a self-managed route when you configure and manage the required endpoint services. Choose a Salesforce-managed route when Salesforce provisions and maintains the cross-cloud private connection.

- Self-managed
- Salesforce Managed

## Government Cloud Compliance 

Commercial Only

## Release Status

Private Connect is GA for both self-managed and Salesforce managed solutions.

## Integration Setup

Instructions for creating a Private Network Route. Once complete, you need to create a Federated File or Query Connection. 

1. Do one of the following: 
   1. Create a [Self-Managed Private Network Route for Databricks on Azure](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-add-a-private-network-route-for-databricks-on-azure.md). Use this option when you want to manage the endpoint services. You configure the endpoint services, add the Data 360 principal ID as an allowed principal, and accept the connection requests.
   1. Create a [Salesforce-Managed Private Network Route for Databricks on Azure](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-add-a-private-network-route-for-databricks-on-azure-sf-managed.md) Use this option when you want Salesforce to provision and maintain the cross-cloud private connection. You provide the Azure Databricks workspace information and authorize the Salesforce private endpoints in Azure.
1. Do one of the following:
  1. Create a [File Federated Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/databricks/c360-a-create-dbx-file-fed-data-stream.md) - if you are connecting to Data 360 directly to Databricks tables. 
  1. Create a [Query Federated Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/databricks/c360-a-create-dbx-data-fed-data-stream.md) - if you are connecting Data 360 to a Databricks SQL warehouse to query Databricks tables or views.
  In both cases, follow the instructions, but where appropriate, turn on Use Private Network Route and select the PNR you created using the Route Name you entered. When asked, you will need to supply the **HTTP Path**. See the resource table for details.
   
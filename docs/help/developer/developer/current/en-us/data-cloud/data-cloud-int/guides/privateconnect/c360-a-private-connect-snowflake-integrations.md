---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aecda68548c69527eaaf6d1540fbd6cc5974186a1979cdd8fed26f831248fb6a
title: Snowflake Private Connect Integration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/privateconnect/c360-a-private-connect-snowflake-integrations.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-private-connect-snowflake-integrations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7e93c03601ff7902744146bd0f0fe65c32f8dd6e893779b41393a1242d9c26b7
products:
  - Data 360
---
# ![Snowflake](https://developer.salesforce.com/media/data-cloud-int/icons/SNOWFLAKE.svg '{"class": "image-icon-lg", "title": "Snowflake Private Connect Integrations"}') Snowflake Private Connect Integration


Use Private Connect to create a dedicated network connection between Data 360 and Snowflake. A private network route supports Snowflake federation connections without sending traffic over the public internet.

Data 360 supports private network routes for Snowflake on Amazon Web Services (AWS) and Microsoft Azure. Choose the route that matches your Snowflake cloud provider and how you want to manage the connection.

## Data Type(s)

- Structured

## Data Direction

The direction of available connection methods.

### Data In

Create a connection for ingesting data from external systems.

Supported connection method(s):

- Private Connect

## Connection Management

Data 360 supports self-managed and Salesforce-managed private network routes for Snowflake on Azure. Choose a self-managed route when you configure and manage the required endpoint services. Choose a Salesforce-managed route when Salesforce provisions and maintains the cross-cloud private connection.

- Self-managed
- Salesforce Managed

## Government Cloud Compliance 

Commercial Only

## Release Status

Private Connect is GA for both self-managed and Salesforce managed solutions.

## Integration Setup

Instructions for creating a Private Network Route. Once complete, you need to create a Federated File or Query Connection. 

1. Choose how you want to integrate: 
   1. Create a [Private Network Route for Snowflake on AWS](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-add-network-route-snowflake.md). Use this option to connect Data 360 to Snowflake on AWS. Configure the Snowflake account URL and virtual private cloud (VPC) endpoint ID. After Data 360 provisions the route, update your Snowflake network policy.
   1. Create a [Self-Managed Private Network Route for Snowflake on Azure](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-add-a-private-network-route-for-snowflake-on-azure.md). Use this option when you want to manage the endpoint services. You configure the endpoint services, add the Data 360 principal ID as an allowed principal, and accept the connection requests.
   1. Create a [Salesforce-Managed Private Network Route for Snowflake on Azure](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-add-a-private-network-route-for-snowflake-on-azure-sf-managed.md). Use this option when you want Salesforce to provision and maintain the cross-cloud private connection. You provide the Azure Databricks workspace information and authorize the Salesforce private endpoints in Azure.
1. Once complete create a data stream. Choose which data stream you want to create:
   1. Create a [File Federated Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/snowflake/c360-a-create-snowflake-file-fed-data-stream.md) - if you are connecting to Data 360 directly to Databricks tables. 
   1. Create a [Query Federated Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/snowflake/c360-a-create-snowflake-data-fed-data-stream.md) - if you are connecting Data 360 to a Databricks SQL warehouse to query Databricks tables or views.
  In both cases, follow the instructions, but where appropriate, turn on Use Private Network Route and select the PNR you created using the Route Name you entered. When asked, you will need to supply the **HTTP Path**. See the resource table for details.

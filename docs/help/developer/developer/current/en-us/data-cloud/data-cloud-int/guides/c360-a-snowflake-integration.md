---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0902e0f0f5508738d605d45e4390d8b1459beee25536ca2f4cba97013e8f3185
title: Snowflake Integration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/c360-a-snowflake-integration.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-snowflake-integration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c8ff4ee10362096ce5fc4a8770c8724dedfbe89464cc62d43d87e21fca8cecf
products:
  - Data 360
---
# ![Snowflake](https://developer.salesforce.com/docs/media/data-cloud-int/icons/SNOWFLAKE.svg '{"class": "image-icon-lg", "title": "Snowflake Integration"}') Snowflake Integration

Ingest, connect, and share your data between Snowflake and Data 360. Data 360 offers these integrations with Snowflake.

## Snowflake Connector

Use the Snowflake connector to ingest data into Data 360.

- **Release Status**: GA
- **Data Flow**: Bidirectional
- **Data Type**: Structured
- **Connection Method**: Zero Copy (Query Federation, File Federation, Data Share)

**Get Started**: [Snowflake Connector](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-snowflake-connector.html)
## Snowflake Private Network Route on AWS

Use Private Connect to create a dedicated network connection between Data 360 and Snowflake on AWS. Configure the private network route and update your Snowflake network policy before you create a Snowflake federation connection or data share.

- **Release Status**: GA
- **Data Flow**: Data In
- **Data Type**: Structured
- **Connection Method**: Private Connect

**Get Started**: [Add a Private Network Route for Snowflake on AWS](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-add-network-route-snowflake.html)

## Snowflake Private Network Route on Azure: Self-Managed

Use a self-managed private network route to create a dedicated network connection between Data 360 and Snowflake on Azure. Configure the required endpoint services, accept the connection requests, and update your Snowflake network policy before you create a Snowflake federation connection or data share.

- **Release Status**: GA
- **Data Flow**: Data In
- **Data Type**: Structured
- **Connection Method**: Private Connect

**Get Started**: [Add a Self-Managed Private Network Route for Snowflake on Azure](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-add-a-private-network-route-for-snowflake-on-azure.html)

## Snowflake Private Network Route on Azure: Salesforce-Managed

Use a Salesforce-managed private network route to create a dedicated network connection between Data 360 and Snowflake on Azure. Salesforce provisions and maintains the cross-cloud connection. Authorize the private endpoints in Snowflake and update your Snowflake network policy before you create a Snowflake federation connection.

- **Release Status**: GA
- **Data Flow**: Data In
- **Data Type**: Structured
- **Connection Method**: Private Connect

**Get Started**: [Add a Salesforce-Managed Private Network Route for Snowflake on Azure](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-add-a-private-network-route-for-snowflake-on-azure-sf-managed.html)
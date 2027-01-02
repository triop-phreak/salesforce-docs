---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa6b6a2fd8863e3cb467d0ccd8ee1498db9612a7021050cc9d77a6ba67de68da
title: Get Started with Salesforce Connect Adapter for GraphQL
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/sf-connect-amazon-rds/guides/get-started.md
canonical_url: https://developer.salesforce.com/docs/platform/sf-connect-amazon-rds/guide/get-started.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09fbc7db9f9ab4287c649cf270363c3f738687a92a5bf28d59affed7f1736c7b
products:
  - Salesforce Platform
---
# Get Started with Salesforce Connect Adapter for GraphQL

GraphQL is a standard query language that allows applications to flexibly access required data and provides a modern way to integrate applications. Unlike traditional REST APIs, GraphQL is more efficient because it provides granularity for client apps to specify the fields that they need.

The Salesforce Connect adapter for GraphQL includes special capabilities for Amazon AppSync and provides seamless access to Amazon RDS. Amazon AppSync hosts the GraphQL endpoint to accept and validate GraphQL queries. The GraphQL resolver translates GraphQL operations into SQL statements and executes them against an Amazon RDS-hosted database. You can then create an external data source with the endpoint URL of the AppSync GraphQL API and provide access to AWS data source from Salesforce.
![AmazonRDS](https://developer.salesforce.com/docs/media/RDS-AppSync-SFConnect.png)
For more information about Salesforce Connect adapter for GraphQL, see [Access External Data with the Salesforce Connect Adapter for GraphQL](https://help.salesforce.com/s/articleView?id=sf.salesforce_connect_graphQL.htm&type=5) help documentation.

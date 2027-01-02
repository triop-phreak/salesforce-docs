---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6aa417b2baac8a5ae7971a8e22ff792bd9818491534aaa63ffaa540c7608d765
title: Connect to Data 360 with a Private Network Route
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/privateconnect/c360-a-private-connect-integrations.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-private-connect-integrations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 195114e781a8c1640457cdf319e9474608c4d9b7f45ace14a9c980d1cc59752e
products:
  - Data 360
---
# Connect to Data 360 with a Private Network Route 

Private Connect uses Amazon Web Services (AWS) PrivateLink to connect your Data 360 tenant directly to a data source or data warehouse, without sending traffic over the public internet.

**note:** Private Connect for Data 360 is different from Salesforce Private Connect, which connects a Salesforce org to a data source.

## How Private Connect Works

To set up a Private Connect integration, you create a private network route (PNR) between your Data 360 tenant and your data source's VPC endpoint service. Depending on the integration, Salesforce or you manage the underlying network connection.

## Supported Integrations

Private Connect supports connections to:

- Amazon MSK
- Amazon Redshift
- Databricks
- Google BigQuery
- Snowflake

Each integration has its own setup requirements, covered in the topics in this section.

## Choose Your Private Connect Integration

A Private Connect integration connects Data 360 to either a third-party data source or a data warehouse. To find the setup that applies to you, answer these questions:

- **What are you trying to connect?** For example, Snowflake, Redshift, Databricks, or Amazon MSK.
- **Where is your data stored?** For example, AWS or Azure.
- **How do you want to manage the connection?** Salesforce Managed or Self-Managed.

Use your answers to these questions to find the matching setup topic in this section.

### Amazon MSK Integration

- [Amazon MSK Integration](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-private-connect-amazon-msk-integrations.md)
  - [Add a Private Network Route for Amazon MSK](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-private-connect-add-pnr-amazon-msk.md)

### Amazon Redshift Integration

- [Redshift Integration](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-private-connect-redshift-integrations.md)
  - [Create a Private Network Route for Amazon Redshift](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-a-pnr-redshift.md)
  - [Set Up a Redshift Federation Connection for Private Connect](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-a-redshift-federation-connection-for-private-connect.md)

### Databricks Integration

- [Databricks Integration](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-private-connect-databricks-integrations.md)
  - [Add a Self-Managed Private Network Route for Databricks on Azure](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-add-a-private-network-route-for-databricks-on-azure.md)
  - [Add a Salesforce Managed Private Network Route for Databricks on Azure](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-add-a-private-network-route-for-databricks-on-azure-sf-managed.md)

### Google BigQuery Integration

- [Google BigQuery Integration](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-private-connect-big-query-integrations.md)
  - [Add a Private Network Route for BigQuery on Google Cloud](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-add-a-private-network-route-for-bigquery-google-cloud.md)

### Snowflake Integration

- [Snowflake Integration](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-private-connect-snowflake-integrations.md)
  - [Add a Private Network Route for Snowflake on AWS](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-add-network-route-snowflake.md)
  - [Add a Self-Managed Private Network Route for Snowflake on Azure](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-add-a-private-network-route-for-snowflake-on-azure.md)
  - [Add a Salesforce Managed Private Network Route for Snowflake on Azure](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-add-a-private-network-route-for-snowflake-on-azure-sf-managed.md)

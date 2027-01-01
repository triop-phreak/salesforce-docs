---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 337ed202fd79e154140c7a8f0f6dd119156fd7462bb5bf132120061bec30c411
title: Output Connectors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_output_connectors.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_output_connectors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 031553b609c44296b36a12f2ed977bd0ecbbd61b442a40ab0c7f467ba4c9a3fa
description: Use output connectors to push data from CRM Analytics to the remote system. Output connectors can push as part of a data prep output node, and some can also push out unprepared data using sync.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Output Connectors

Use output connectors to push data from CRM Analytics to the remote system. Output connectors can push as part of a data prep output node, and some can also push out unprepared data using sync.

- **[Amazon S3 Output Connection](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_output_amz_s3.htm&release=264.0.0&type=5)**  
    Create a remote connection using the Amazon S3 output connector to write `.csv` data from CRM Analytics to an Amazon S3 bucket when using Data Prep.
- **[Azure Data Lake Output Connection](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_output_azure_data_lake.htm&release=264.0.0&type=5)**  
    Create a remote connection using the Azure Data Lake output connector to write .csv data from CRM Analytics to Microsoft Azure Data Lake Storage Gen2 when using Data Prep.
- **[Salesforce Output Connection](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_output_salesforce.htm&release=264.0.0&type=5)**  
    Push your prepared dataset data into any Salesforce org from CRM Analytics Salesforce Output connector and Data Prep. With your prepared data back in Salesforce, you can integrate external data, apply the suite of Salesforce automation tools to act on the data, and allow non-CRM Analytics users access to the data through reports and dashboards. External connectors require OAuth 2.0 for server to server communication.
- **[Snowflake Output Connection](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_output_snowflake.htm&release=264.0.0&type=5)**  
    Create a remote connection using the Snowflake output connector to write data from CRM Analytics to a Snowflake table. Then, use Sync Out to push raw data from CRM Analytics to Snowflake, or a Data Prep recipe output node to push transformed data.
- **[Tableau Online Output Connection](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_output_tableau_hyper.htm&release=264.0.0&type=5)**  
    Push your prepared data from CRM Analytics into Tableau Online with the Tableau Online Output connector and Data Prep recipes. Use the connector to push your transformed, merged, and cleaned data to Tableau Online as a .hyper file for further analysis. For example, prepare historical Opportunity data for struggling products in CRM Analytics, and then use Tableau Online’s analytics tools to identify helpful trends to optimize deals.
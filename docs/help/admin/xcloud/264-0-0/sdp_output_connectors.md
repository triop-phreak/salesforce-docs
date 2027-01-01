---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f295e5659479aa3c4c74589ed7c38b18cfe519c13badda114617589419ce33b
title: Output Connectors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_output_connectors.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_output_connectors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a446eab0e4526548ff2280449f6fbaa85220c095c82eb1a4f7789459a3194e34
description: Use output connectors to push data from Salesforce Data Pipelines to the remote system. Output connectors can push as part of a data prep output node, and some can also push out unprepared data using sync.
products:
  - Cross Cloud
release: "264"
---
# Output Connectors

Use output connectors to push data from Salesforce Data Pipelines to the remote system. Output connectors can push as part of a data prep output node, and some can also push out unprepared data using sync.

- **[Amazon S3 Output Connection](https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_output_amz_s3.htm&release=264.0.0&type=5)**  
    Create a remote connection using the Amazon S3 output connector to write `.csv` data from Salesforce Data Pipelines to an Amazon S3 bucket when using Data Prep.
- **[Azure Data Lake Output Connection](https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_output_azure_data_lake.htm&release=264.0.0&type=5)**  
    Create a remote connection using the Azure Data Lake output connector to write .csv data from Salesforce Data Pipelines to Microsoft Azure Data Lake Storage Gen2 when using Data Prep.
- **[Salesforce Output Connection](https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_output_salesforce.htm&release=264.0.0&type=5)**  
    Push your prepared dataset data into any Salesforce org from Salesforce Data Pipelines Salesforce Output connector and Data Prep. With your prepared data back in Salesforce, you can integrate external data, apply the suite of Salesforce automation tools to act on the data, and allow non-Salesforce Data Pipelines users access to the data through reports and dashboards. External connectors require OAuth 2.0 for server to server communication.
- **[Snowflake Output Connection](https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_output_snowflake.htm&release=264.0.0&type=5)**  
    Create a remote connection using the Snowflake output connector to write data from Salesforce Data Pipelines to a Snowflake table. Then, use Sync Out to push raw data from Salesforce Data Pipelines to Snowflake, or a Data Prep recipe output node to push transformed data.
- **[Sync Out for Snowflake](https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_sync_out_snowflake.htm&release=264.0.0&type=5)**  
    Sync Out for Snowflake exports your raw local Salesforce data via Salesforce Data Pipelines to Snowflake using the Salesforce Data Pipelines output connector for Snowflake. With Sync Out for Snowflake, keep your Salesforce data in Snowflake up to date using scheduled Data Sync without the need for a third-party ETL tool. Fresh Salesforce data is vital if you maintain a central Snowflake data lake for processing, analysis, business automation, or storage. For example, give your shipping logistics team the freshest data by merging your account data from your system of record, Salesforce, with your ERP’s shipping data in your data lake.
- **[Tableau Online Output Connection](https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_output_tableau_hyper.htm&release=264.0.0&type=5)**  
    Push your prepared data from Salesforce Data Pipelines into Tableau Online with the Tableau Online Output connector and Data Prep recipes. Use the connector to push your transformed, merged, and cleaned data to Tableau Online as a .hyper file for further analysis. For example, prepare historical Opportunity data for struggling products in Salesforce Data Pipelines, and then use Tableau Online’s analytics tools to identify helpful trends to optimize deals.
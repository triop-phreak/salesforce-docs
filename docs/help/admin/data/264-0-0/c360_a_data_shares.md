---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a13c3e480644d19e3eebfac8694611d30cfb46af9b51a6552da678fc3822e2b
title: Data Shares
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_shares.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_shares.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8f0265686f59abd2561124a1354bf4fcb5959eb99d15d3fbb8869877fa9cba4
description: Data Shares provide easy access for external systems to use data in Data 360. With access to data lake objects (DLOs), data model objects (DMOs), and calculated insight objects (CIOs), you can build powerful analytical insights and machine learning models. Zero copy data sharing with data shares lets you share Data 360 objects without loading the data into an external system and gives you near real-time access to data.
products:
  - Data 360
release: "264"
---
# Data Shares

Data Shares provide easy access for external systems to use data in Data 360. With access to data lake objects (DLOs), data model objects (DMOs), and calculated insight objects (CIOs), you can build powerful analytical insights and machine learning models. Zero copy data sharing with data shares lets you share Data 360 objects without loading the data into an external system and gives you near real-time access to data.

Combine Data 360 objects in a data share and then connect to an external system through a data share target. A data share target sets up connectivity with an external system.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_important.png)

Important

- Data shares don't honor the data governance policies enforced by Data 360. Apply those policies at the data share target.
- Admins or privileged users in the receiving organization other than Salesforce Data 360 can view and query all records of the data lake objects (DLOs) mapped to data model objects (DMOs) in the data share. This depends on the security construct defined at the external system.

- **[Manage Data Shares](https://help.salesforce.com/s/articleView?id=data.c360_a_manage_data_shares.htm&release=264.0.0&type=5)**  
    Create, edit, clone, or delete data shares in Data 360. You can also link or unlink a data share to a data share target.
- **[Share Data with Snowflake V2](https://help.salesforce.com/s/articleView?id=data.c360_a_access_data_from_snowflakev2.htm&release=264.0.0&type=5)**  
    Share Data 360 data with Snowflake using the Snowflake V2 connector. Create a data share target, link data shares, and migrate legacy targets.
- **[Share Data with Snowflake (Legacy)](https://help.salesforce.com/s/articleView?id=data.c360_a_access_data_from_snowflake.htm&release=264.0.0&type=5)**  
    To access Data 360 data, create a data share that contains Data 360 objects. You can access Data 360 objects as views in a Snowflake account. When data is available in Snowflake, you can work on harmonized and unified data.
- **[Share Data with Google BigQuery](https://help.salesforce.com/s/articleView?id=data.c360_a_access_data_from_google_bigquery.htm&release=264.0.0&type=5)**  
    You can access Data 360 objects as datasets in Google BigQuery by creating a data share. Zero copy integration allows data to be directly shared and queried without copying it into Google BigQuery. When data is accessible in Google BigQuery, you can work with harmonized and unified data from Data 360. Sharing data involves these high-level steps.
- **[Share Data with Amazon SageMaker](https://help.salesforce.com/s/articleView?id=data.c360_a_access_data_from_redshift.htm&release=264.0.0&type=5)**  
    Amazon SageMaker includes AWS Glue Data Catalog Views, AWS Lake Formation, and AWS engines to run queries using Amazon Redshift, Athena, or Elastic MapReduce (EMR). Share Data 360 objects, such as data lake objects, data model objects, and calculated insights objects, with an Amazon Redshift account using a data share.
- **[Share Data with Databricks](https://help.salesforce.com/s/articleView?id=data.c360_a_share_data_with_databricks.htm&release=264.0.0&type=5)**  
    Share Data 360 objects with a Databricks account using a data share. Link the data share to a Databricks data share target to make the Data 360 objects available to the Databricks account.
- **[Share Data with Microsoft OneLake (Beta)](https://help.salesforce.com/s/articleView?id=data.c360_a_share_data_with_onelake.htm&release=264.0.0&type=5)**  
    You can access Data 360 objects in Microsoft OneLake by creating a data share. Zero copy integration allows data to be shared without copying to Microsoft OneLake.
- **[Share Data with Databricks Using Query Federation](https://help.salesforce.com/s/articleView?id=data.c360_a_access_data_from_databricks.htm&release=264.0.0&type=5)**  
    Securely share Data 360 data with Databricks without migrating your data from Data 360 to Databricks by running federated queries using Zero Copy Data Federation. You can access your data lake, data model, and calculated insight objects in your workspace using the Unity Catalog in Databricks.
- **[Share Data Between Data 360 Orgs](https://help.salesforce.com/s/articleView?id=data.c360_a_share_data_between_dc_orgs.htm&release=264.0.0&type=5)**  
    Share Data 360 objects, such as data lake objects (DLOs), data model objects (DMOs), and calculated insights objects (CIOs), between Data 360 instances in different regions or with other Data 360 orgs using a data share.
- **[Troubleshoot Data Share Errors](https://help.salesforce.com/s/articleView?id=data.c360_a_data_shares_troubleshooting.htm&release=264.0.0&type=5)**  
    Get tips for solving the most common data share and data share target errors.
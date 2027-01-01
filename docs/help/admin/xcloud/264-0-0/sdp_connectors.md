---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e1669b36271a4622a7245801572b8bf383ce4e5b56a0d2356e2bc9d75185b8f
title: Connect and Sync Your Data to Data Pipelines
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_connectors.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 681edee474ee1e4c0892e3ca49884f7afce319f3b35346e224ccaf574c89d1b6
description: Salesforce Data Pipelines connectors give you an easy way to connect data inside and outside of Salesforce. Salesforce Data Pipelines provides a prebuilt connector for data in your local org and a range of configurable connectors for remote data in external Salesforce orgs, apps, data warehouses, and database services.
products:
  - Cross Cloud
release: "264"
---
# Connect and Sync Your Data to Data Pipelines

Salesforce Data Pipelines connectors give you an easy way to connect data inside and outside of Salesforce. Salesforce Data Pipelines provides a prebuilt connector for data in your local org and a range of configurable connectors for remote data in external Salesforce orgs, apps, data warehouses, and database services.

After you connect to a data source, configure data sync to extract the needed source data into connected objects. You can then prepare the data in these connected objects using a recipe to create your final dataset.

![Overview graphic of connectors](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_connectors_overview.png)

- **[Connect to a Data Source or Target](https://help.salesforce.com/s/articleView?id=xcloud.sdp_prepare_connect.htm&release=264.0.0&type=5)**  
    Use the Salesforce Data Pipelines connectors to connect data inside and outside of Salesforce. You can access data in your local Salesforce org, external orgs, and other sources, such as apps, data warehouses, and database services.
- **[Connect to Local Salesforce Data](https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_salesforce_local.htm&release=264.0.0&type=5)**  
    Use the prebuilt Salesforce Connector to manage the data synced between your local Salesforce org and Data Pipeline. Filter data synced to Data Pipelines, create more connections using the Salesforce Local connector, manage objects between connections, and add or remove objects and fields from sync. Use the Salesforce External connector to sync data from a remote Salesforce org.
- **[Connect to Data Outside of Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_remote.htm&release=264.0.0&type=5)**  
    Create a remote connection to sync external cloud data with Salesforce Data Pipelines.
- **[Output Connectors](https://help.salesforce.com/s/articleView?id=xcloud.sdp_output_connectors.htm&release=264.0.0&type=5)**  
    Use output connectors to push data from Salesforce Data Pipelines to the remote system. Output connectors can push as part of a data prep output node, and some can also push out unprepared data using sync.
- **[Private Connectors](https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_private_connectors.htm&release=264.0.0&type=5)**  
    Use private connectors to push and pull data between Salesforce Data Pipelines and external services AWS using a Virtual Private Connection (VPC). Supported services include Snowflake and Amazon S3. To use private input and output connectors you must configure a network connection, external credential, and named credential. These credentials provide the security and privacy required for the private connection.
- **[Pre-Pull Data for Recipes with Data Sync](https://help.salesforce.com/s/articleView?id=xcloud.sdp_replication.htm&release=264.0.0&type=5)**  
    Use data sync to decouple the extract of data from your recipes and sync this data to Salesforce Data Pipelines on a separate schedule. By scheduling sync from Salesforce and remote systems ahead of time, your recipes have less to do and run faster. To lighten the load even more, Salesforce Data Pipelines can sync supported local Salesforce data incrementally by default, meaning that only data that’s changed gets synced.
- **[Stage CSV Data in Datasets](https://help.salesforce.com/s/articleView?id=xcloud.sdp_prepare_upload_csv.htm&release=264.0.0&type=5)**  
    Because CSV files can’t be used as sources in a recipe, you can upload the CSV file and write it to a dataset. And then you can use the dataset as a source for the recipe. When you upload the file, it’s temporarily stored for processing only. After the dataset is created, the file is purged. If you want to use the file again later, keep a copy.
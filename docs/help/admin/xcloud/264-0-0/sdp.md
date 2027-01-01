---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8b9f1cd6baf4d36823dffa8145bc785c8422fe3686a392c5ced38d12be62a93
title: Modify and Enrich Salesforce Data with Data Pipelines
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb0bcf27c318296b4ed5a1d616ce79b9db455000121540a1ad332d0a37975381
description: Salesforce Data Pipelines is a high-performance data platform that can clean, transform, and enrich large volumes of data at scale. Use Salesforce Data Pipelines to enrich and modify Salesforce data without needing third-party tools or taking data outside your trusted Salesforce environment. Unlike external Extract, Transform, and Load (ETL) tools and data warehousing solutions, Data Pipelines is built natively into your Salesforce CRM, ensuring that updates are fast and secure. No more round-tripping data through expensive, fragile, lower-performing external systems.
products:
  - Cross Cloud
release: "264"
---
# Modify and Enrich Salesforce Data with Data Pipelines

Salesforce Data Pipelines is a high-performance data platform that can clean, transform, and enrich large volumes of data at scale. Use Salesforce Data Pipelines to enrich and modify Salesforce data without needing third-party tools or taking data outside your trusted Salesforce environment. Unlike external Extract, Transform, and Load (ETL) tools and data warehousing solutions, Data Pipelines is built natively into your Salesforce CRM, ensuring that updates are fast and secure. No more round-tripping data through expensive, fragile, lower-performing external systems.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Salesforce Data Pipelines, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/images/icon_note.png)

Note Starting in Summer '25, Data Pipelines is supported for Government Cloud Plus and Government Cloud Plus Defense customers.

If your CRM data is scattered among multiple systems, use Data Pipelines to consolidate it into one system, like Salesforce. Bring in data from external services, like Snowflake, Amazon S3, and more. To gain access to data in external systems, use the prebuilt connectors—there are a ton of them. For systems that don’t have a connector, export the data as a CSV, and then upload it.

- **[Get Familiar with Salesforce Data Pipelines](https://help.salesforce.com/s/articleView?id=xcloud.sdp_get_familiar.htm&release=264.0.0&type=5)**  
    Before you start using Salesforce Data Pipelines, learn what it can do and get familiar with its tools.
- **[Set Up Salesforce Data Pipelines](https://help.salesforce.com/s/articleView?id=xcloud.sdp_setup.htm&release=264.0.0&type=5)**  
    Enable Data Pipelines and grant users access to it.
- **[Modify and Enrich Data with Recipes](https://help.salesforce.com/s/articleView?id=xcloud.sdp_enrich_data_with_recipes.htm&release=264.0.0&type=5)**  
    Use recipes to prepare large amounts of Salesforce and external data at scale before loading it into Salesforce objects. For example, you can define data preparation logic that combines data from two data sources and cleans up inconsistent date formats. Add nodes and transformations to a recipe to perform calculations, and to combine, transform, enrich, and clean your data. Use smart transformations to predict missing values, detect text sentiment, and forecast key metrics.
- **[Query Datasets with the Query API Endpoint](https://help.salesforce.com/s/articleView?id=xcloud.sdp_query_datasets_with_api.htm&release=264.0.0&type=5)**  
    If your recipes write results to datasets, you can query the datasets using the Query API endpoint. Although this endpoint is part of the CRM Analytics REST API, you can use it to query datasets built with Data Pipelines. This endpoint supports SAQL and SQL queries. You can use this endpoint to create an application that queries data in datasets.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6c3810bfd700e5ae1d86aa557d1935519339aa148a9319a9e95c079c33f7dbf
title: Share Data with Google BigQuery
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_access_data_from_google_bigquery.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_access_data_from_google_bigquery.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1944214387b98fc16a60fc6a94fce7b0118a1160f257f5dc1651f5de61f51c3
description: You can access Data 360 objects as datasets in Google BigQuery by creating a data share. Zero copy integration allows data to be directly shared and queried without copying it into Google BigQuery. When data is accessible in Google BigQuery, you can work with harmonized and unified data from Data 360. Sharing data involves these high-level steps.
products:
  - Data 360
release: "264"
---
# Share Data with Google BigQuery

You can access Data 360 objects as datasets in Google BigQuery by creating a data share. Zero copy integration allows data to be directly shared and queried without copying it into Google BigQuery. When data is accessible in Google BigQuery, you can work with harmonized and unified data from Data 360. Sharing data involves these high-level steps.

Before you begin:

- Review [Supported Regions for Google BigQuery Integration](https://help.salesforce.com/s/articleView?id=data.c360_a_data_shares_region_supportability_bq.htm&release=264.0.0&type=5 "Data 360 supports cross-cloud data sharing with Google BigQuery, where Google BigQuery can be in any region.").
- If you use VPC Service Controls and if the Analytics Hub API is restricted, then create an egress rule in the VPC Service Controls Perimeter to include the Salesforce Analytics Hub Producer project. For more information, see [Analytics Hub VPC Service Controls rules](https://cloud.google.com/bigquery/docs/analytics-hub-vpc-sc-rules).

1. Identify the Data 360 objects that you want to access.
2. Create a data share in Data 360.
    
    See [Create a Data Share](https://help.salesforce.com/s/articleView?id=data.c360_a_create_data_shares.htm&release=264.0.0&type=5 "Select the Data 360 objects that you want to include in a data share to share with an external system.").
3. Establish connectivity with Google BigQuery by creating a data share target in Data 360.
    
    See [Create a Data Share Target to Connect with Google BigQuery](https://help.salesforce.com/s/articleView?id=data.c360_a_create_data_share_target_google_bq.htm&release=264.0.0&type=5 "To establish connectivity with a Google BigQuery account, create a data share target in Data 360.").
4. Link the data share with the data share target to make the Data 360 objects accessible in BigQuery.
    
    See [Link or Unlink Data Shares and Data Share Targets](https://help.salesforce.com/s/articleView?id=data.c360_a_link_data_shares_with_data_share_target.htm&release=264.0.0&type=5 "Link data shares with a data share target to make them available to an external system. You can also unlink a data share from a data share target.").
5. In Google BigQuery [subscribe to the Data 360 data shares using the Analytics hub](https://help.salesforce.com/s/articleView?id=data.c360_a_subscribe_data_shares_bq_analytics_hub.htm&release=264.0.0&type=5 "The Google Cloud users can subscribe to the data using the Analytics Hub.").

- **[Create a Data Share Target to Connect with Google BigQuery](https://help.salesforce.com/s/articleView?id=data.c360_a_create_data_share_target_google_bq.htm&release=264.0.0&type=5)**  
    To establish connectivity with a Google BigQuery account, create a data share target in Data 360.
- **[Subscribe to Data Shares in Google Analytics Hub](https://help.salesforce.com/s/articleView?id=data.c360_a_subscribe_data_shares_bq_analytics_hub.htm&release=264.0.0&type=5)**  
    The Google Cloud users can subscribe to the data using the Analytics Hub.
- **[Supported Regions for Google BigQuery Integration](https://help.salesforce.com/s/articleView?id=data.c360_a_data_shares_region_supportability_bq.htm&release=264.0.0&type=5)**  
    Data 360 supports cross-cloud data sharing with Google BigQuery, where Google BigQuery can be in any region.
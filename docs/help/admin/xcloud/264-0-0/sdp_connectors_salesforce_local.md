---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bfe774341e9c69de7d4c329f9699255db7a548f2f350fbef4e90b7093dc5716c
title: Connect to Local Salesforce Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_connectors_salesforce_local.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_salesforce_local.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73f02693f2233335a0abf30ae7eae00098893637022a4c20dd5835de04ff8433
description: Use the prebuilt Salesforce Connector to manage the data synced between your local Salesforce org and Data Pipeline. Filter data synced to Data Pipelines, create more connections using the Salesforce Local connector, manage objects between connections, and add or remove objects and fields from sync. Use the Salesforce External connector to sync data from a remote Salesforce org.
products:
  - Cross Cloud
release: "264"
---
# Connect to Local Salesforce Data

Use the prebuilt Salesforce Connector to manage the data synced between your local Salesforce org and Data Pipeline. Filter data synced to Data Pipelines, create more connections using the Salesforce Local connector, manage objects between connections, and add or remove objects and fields from sync. Use the Salesforce External connector to sync data from a remote Salesforce org.

- **[Add and Remove Local Salesforce Objects and Fields from Data Sync](https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_salesforce_local_add_remove_objects.htm&release=264.0.0&type=5)**  
    Update data sync to keep up with your changing business by adding local Salesforce objects, removing objects, and managing which fields are synced. Synced data is stored in Salesforce Data Pipelines as objects that you can use in recipes.
- **[Create Another Salesforce Local Data Connection](https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_salesforce_local_create.htm&release=264.0.0&type=5)**  
    Create connections using the Salesforce Local connector to strategically manage when your Salesforce data syncs to Salesforce Data Pipelines using individually scheduled local connections. A local connection, SFDC\_LOCAL, is included when Salesforce Data Pipelines is activated.
- **[Move Salesforce Objects Between Local Connections](https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_salesforce_local_move_object.htm&release=264.0.0&type=5)**  
    You can reassign objects from one local connection to another local connection.
- **[Filter Local Data Synced to Data Pipelines](https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_salesforce_local_filter.htm&release=264.0.0&type=5)**  
    Exclude unnecessary or sensitive data from syncing to Data Pipelines with data sync filters. Filters run on the source object and speed up data sync by pulling only the data you need into Data Pipelines. If you want to use excluded data in the future, use a recipe filter to limit the dataset data instead of a data sync filter.
- **[Salesforce Connector for Local Salesforce Data Considerations](https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_salesforce_local_considerations.htm&release=264.0.0&type=5)**  
    Keep these behaviors in mind when working with the Salesforce Connector.
- **[Optimize Recipes That Use the Local Salesforce Connection](https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_salesforce_local_optimize_recipes.htm&release=264.0.0&type=5)**  
    Improve the performance of recipes run after a local Salesforce object sync by choosing to optimize the synced data. Optimization is available for full, periodic full, and incremental syncs.
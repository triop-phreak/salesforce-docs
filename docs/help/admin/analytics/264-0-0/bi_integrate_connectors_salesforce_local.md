---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be834a72da2de21fe1678533bc9b7db532be00c370aa4853aef5f6376351880b
title: Connect to Local Salesforce Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_connectors_salesforce_local.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_salesforce_local.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8bf0405d10f6704fc49a19fbbe76e1a2cfb4c940a112ec1820b2d6fee83dc023
description: Use the Salesforce Connector to manage the data synced between your local Salesforce org and CRM Analytics. Filter data synced to CRM Analytics, create more connections using the Salesforce Local connector, manage objects between connections, and add or remove objects and fields from sync. Use the Salesforce External connector to sync data from a remote Salesforce org.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Connect to Local Salesforce Data

Use the Salesforce Connector to manage the data synced between your local Salesforce org and CRM Analytics. Filter data synced to CRM Analytics, create more connections using the Salesforce Local connector, manage objects between connections, and add or remove objects and fields from sync. Use the Salesforce External connector to sync data from a remote Salesforce org.

- **[Add and Remove Local Salesforce Objects and Fields from Data Sync](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_salesforce_local_add_remove_objects.htm&release=264.0.0&type=5)**  
    Update data sync to keep up with your changing business by adding local Salesforce objects, removing objects, and managing which fields are synced. Synced data is stored in CRM Analytics as objects that you can use in recipes.
- **[Create Another Salesforce Local Data Connection](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_salesforce_local_create.htm&release=264.0.0&type=5)**  
    Create connections using the Salesforce Local connector to strategically manage when your Salesforce data syncs to CRM Analytics using individually scheduled local connections. A local connection, SFDC\_LOCAL, is included when CRM Analytics is activated.
- **[Move Salesforce Objects Between Local Connections](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_salesforce_local_move_object.htm&release=264.0.0&type=5)**  
    You can reassign objects from one local connection to another local connection.
- **[Filter Local Data Synced to CRM Analytics](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_salesforce_local_filter.htm&release=264.0.0&type=5)**  
    Exclude unnecessary or sensitive data from syncing to CRM Analytics with data sync filters. Filters run on the source object and speed up data sync by pulling only the data you need into CRM Analytics. If you want to use excluded data in the future, use a dataflow or recipe filter to limit the data shown in a dataset instead of a data sync filter.
- **[Salesforce Connector for Local Salesforce Data Considerations](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_salesforce_local_considerations.htm&release=264.0.0&type=5)**  
    Keep these behaviors in mind when working with the Salesforce Connector.
- **[Optimize Recipes That Use the Local Salesforce Connection](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_salesforce_local_optimize_recipes.htm&release=264.0.0&type=5)**  
    Improve the performance of recipes run after a local Salesforce object sync by choosing to optimize the synced data. Optimization is available for full, periodic full, and incremental syncs.
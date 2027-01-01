---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f98a1a8bc424b070a3b2ff5ca18cee38bf84667c737de92ff477d8da6768b847
title: "Order Management Plus: Syncing Delta Objects"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_order_management_plussyncing_delta_objects_242089.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_plussyncing_delta_objects_242089.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3f553417829250801060e6eda48de68023f3dc527d2a1999aea77f356ad2d1a
description: When any change is made to synchronizable catalog entities, a Batch Catalog Sync job (Apex Batch Job) starts. This batch job collects all Sync Delta Objects available at the moment the job starts and pushes those deltas to Order Management Plus.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Order Management Plus: Syncing Delta Objects

When any change is made to synchronizable catalog entities, a Batch Catalog Sync job (Apex Batch Job) starts. This batch job collects all Sync Delta Objects available at the moment the job starts and pushes those deltas to Order Management Plus.

For more information about synced delta objects, see [Order Management Plus: Overview of Synced Delta Objects](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_plusoverview_of_synced_delta_objects_242072.htm&release=264.0.0&type=5 "When a change is made in a synchronizable catalog entity, a job starts that collects all the changes (or \"deltas\") that have been made to those entities, then pushes those changes to Order Management Plus. Once all the changes are pushed, then Order Management Plus components re-synchronize the catalog cache.")

_To sync delta objects, follow these steps:_

1. In Lightning Experience, click the App Launcher: ![Lightning App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/iom-app_launcher_icn.png)
2. Begin to type XOM Administration until **Vlocity XOM Administration** appears in the list.
3. Click **Vlocity XOM Administration**. The Vlocity XOM Administration panel opens.
    
    ![Sample of an XOM Administration page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/ompl__admin__panel.png)
4. Click Generate Sync Delta Objects. The objects are synced.
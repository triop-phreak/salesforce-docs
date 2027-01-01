---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5e1e33a3611f1442cce9de15dbe759d77aa19f7295eca01768c7fa42f68b76b
title: Create the XOMAutoTaskCopyAttributes Item Implementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_create_the_xomautotaskcopyattributes_item_implementation_232141.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_create_the_xomautotaskcopyattributes_item_implementation_232141.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52da7a5cc9430636e5b21f1250176c989714a03db2a986b9ab4734ba5ae1564c
description: Create the XOMAutoTaskCopyAttributes item implementation before using an auto task to pass values to a fulfillment request line.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create the XOMAutoTaskCopyAttributes Item Implementation

Create the `XOMAutoTaskCopyAttributes` item implementation before using an auto task to pass values to a fulfillment request line.

This item implementation works with an auto task provided by Order Management. After you've created the item implementation for an org, you never need to do it again, even if you use the auto task in several places.

1. Click the App Launcher.
    
    ![Lightning App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/iom-app_launcher_icn.png)
2. In the **Search** field, start typing item implementationsi, then click **Item Implementations** in the results.
3. From the Item Implementations page, click **New**.
4. In the **Item Implementation** field, type a name for the implementation. This name can be anything that you want.
5. In the **Implementation** field, paste or type exactly the following string: XOMAutoTaskCopyAttributes
6. Click **Save**.

The XOMAutoTaskCopyAttributes item implementation is created.

[Configure a DataRaptor Bundle to Work with the XOMAutoTaskCopyAttributes Auto Task](https://help.salesforce.com/s/articleView?id=ind.comms_t_configure_a_dataraptor_bundle_to_work_with_the_xomautotaskcopyattributesauto_task_232181.htm&release=264.0.0&type=5 "To pass attribute values to a fulfillment request line, create a DataRaptor bundle that accepts certain input and delivers certain output to the XOMAutoTaskCopyAttributes auto task.")
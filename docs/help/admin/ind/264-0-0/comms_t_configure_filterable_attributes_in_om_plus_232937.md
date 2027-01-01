---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5121e072e9aba289451120b2e5373d588ceb9e8d7c7bec158ddd400b6f33412f
title: Configure filterable attributes in OM Plus
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_configure_filterable_attributes_in_om_plus_232937.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_configure_filterable_attributes_in_om_plus_232937.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ee7e7c226eac6109f5a888e11ad73f2632fdd6ac21da4660dacaa98532702c7
description: In OM Plus, configure filterable attributes from the Manual Queues app.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Configure filterable attributes in OM Plus

In OM Plus, configure filterable attributes from the **Manual Queues** app.

1. Go to the **Manual Queues** page: Type **manual queues** from the App Launcher ![App Launcher button in Lightning Experience.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/iom-app_launcher_icn.png) and select **Manual Queues**.
2. Click the manual queue that you want to configure.
3. Edit the **Displayed Fields** and **Filter Fields** options using the following format: <attribute.property> as "<label>";<attribute.property> as "<label>"
    
    Attributes can be of the following type:
    
    - SF Name, for example, ThorJeopardyStatus\_\_c for manual task jeopardy status.
    - Attribute Name, for example, State for the manual task state.
    - Attribute ID, for example, 4412964684871651968 for the Manual task name.
    - Column name, for example, the name of the manual task.
    - Reference object attributes. The attribute is separated using a dot notation, for example, Order.Name for the name of order to which the manual task is created.
    
    ![Manual Queue example.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_man_queues_fields.png)
4. Click Save.
5. Sync the catalog (from the Vlocity XOM Administration panel). The filter columns appear once the catalog is synced with OM Plus.
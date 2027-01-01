---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dcf76c655c57a7a58e18593d65ffb4cab7d12da02c37327770d403c988c4a570
title: Configure filterable attributes in OM Standard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_configure_filterable_attributes_in_om_standard_232901.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_configure_filterable_attributes_in_om_standard_232901.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 870f622cfa5cfb05f71602a9e405042412c28b3cf7802cf0e091558aba0f168f
description: In OM Standard, configure filterable attributes from the Manual Queues app.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Configure filterable attributes in OM Standard

In OM Standard, configure filterable attributes from the **Manual Queues** app.

1. Go to the **Manual Queues** page: Type **manual queues** from the App Launcher ![App Launcher button in Lightning Experience.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/iom-app_launcher_icn.png) and select **Manual Queues**.
2. Click the manual queue that you want to configure.
3. Configure the displayed fields and the filter field. Provide the field API (SF Name) separated by semicolon:
    
    - Order Item ID: OrderItem\_\_c
    - Account: Account\_\_c
    - Both order item and account: OrderItemid\_\_c; Account\_\_c;
    
    To display the related field we have to provide the complete relative name of the field:
    
    - To display OrderId, enter: OrderItemid\_\_r.Order.Id
    - To display Assigned to User Name, enter: AssignedToUserid\_\_r.Name
4. Click Save.
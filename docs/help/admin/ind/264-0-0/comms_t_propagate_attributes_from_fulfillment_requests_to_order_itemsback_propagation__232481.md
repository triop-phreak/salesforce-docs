---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82b7fdb7115387ca729153cfb64f61665da868a54956d0685f5e551e16df5f38
title: Propagate Attributes from Fulfillment Requests to Order Items (Back-Propagation)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_propagate_attributes_from_fulfillment_requests_to_order_itemsback_propagation__232481.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_propagate_attributes_from_fulfillment_requests_to_order_itemsback_propagation__232481.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b54874c618f6064a864e587af5a66bc5929e4c828357f0567dc0515ffa80d90
description: Configure back-propagation so that data received during fulfillment is passed "back" to an order line item or upstream fulfillment request line.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Propagate Attributes from Fulfillment Requests to Order Items (Back-Propagation)

Configure back-propagation so that data received during fulfillment is passed "back" to an order line item or upstream fulfillment request line.

For sample JSON, see: [Propagation of Attribute Values Upstream During Order Management](https://help.salesforce.com/s/articleView?id=ind.comms_t_propagation_of_attribute_values_upstream_during_order_management_232440.htm&release=264.0.0&type=5 "Order Management can pass attribute values (or propagate them) from downstream orchestration items back upstream to the associated order line item or orchestration item. You can also set up a pair of values, so that if you receive one value from the pair, you pass back a pre-configured value.")

To do so, create a new item implementation, and then configure the mapping.

1. Create a new item implementation:
    1. Click the app launcher ![Lightning App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/iom-app_launcher_icn.png)
    2. Type item implementations, and click **Item Implementations** from the results.
    3. Click **New**. The New Item Implementation screen appears.
    4. Enter a name for the item implementation, like back-propagation, or anything that you like.
    5. For Order Management Standard, enter the following implementation: XOMAutoTaskFRLineToOrderPropagation
    6. For Order Management Plus, enter the following implementation: http://product-autotasks/propagateToSourceOrderItem
    7. Save your work.
2. Configure the mapping data in a new auto-task:
    
    1. Create a new orchestration item definition. See [View or Create an Orchestration Item Definition](https://help.salesforce.com/s/articleView?id=ind.comms_t_view_or_create_an_orchestration_item_definition_232030.htm&release=264.0.0&type=5 "Edit, examine, or create an orchestration item definition from the relevant Orchestration Plan Definition, or open Orchestration Item Definitions from the App launcher.")
    2. Select **Auto Task**.
    3. Enter the mapping data in the **Auto Task Parameters** field. It should have an identical format to that of the data used in Decomposition Relationships. For an explanation of the types of mapping, see [Propagation of Attribute Values Upstream During Order Management](https://help.salesforce.com/s/articleView?id=ind.comms_t_propagation_of_attribute_values_upstream_during_order_management_232440.htm&release=264.0.0&type=5 "Order Management can pass attribute values (or propagate them) from downstream orchestration items back upstream to the associated order line item or orchestration item. You can also set up a pair of values, so that if you receive one value from the pair, you pass back a pre-configured value.")
    4. Save your work.
    
    If the order is amended (that is, if one or more supplemental orders are submitted), then Order Management automatically passes the attributes to the most recent iteration of an order item.
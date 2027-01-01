---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bad7cdc0b124845e1a2a7ef2d6dd926bac9f92f545a346bbcfb49da7923e06c2
title: Add Credit Types for Refunds
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_create_credit_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_create_credit_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21495ed42da8dd58e8130a5d0278c814dc538e409e105e15af803ff65ae4376c
description: Add credit types to control and expand how refunds are returned when a customer returns an item. A customer service representative can divide the refund amount across multiple credit types.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Add Credit Types for Refunds

Add credit types to control and expand how refunds are returned when a customer returns an item. A customer service representative can divide the refund amount across multiple credit types.

The Credit value is automatically created for your store and is active by default. Only active values show during the flow.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/om_setup_icon_no_border.png) at the top of the page, and then select **Setup**.
2. In the Quick Find box, enter Object Manager.
3. Select **Payment Credit** and go to the Fields and Relationships tab.
4. In the Credit Type Picklist Values section, click **New**.
5. Enter a label and API name.
6. Select a category and click **Save**.

To configure which values show for your store, [customize your flow](https://help.salesforce.com/s/articleView?id=commerce.om_flow_enable_unreferenced_refund.htm&release=264.0.0&type=5 "You can use all Order Management service flows out of the box, and you can also customize a flow and expand its functionality. This customization lets you process returns as unreferenced refunds. Unreferenced refunds are disconnected from the original payment method, so the funds can be returned to any credit type. You can enable unreferenced refunds in the return and RMA flows.").

#### See Also

- [Unreferenced Refunds](https://help.salesforce.com/s/articleView?id=commerce.om_unreferenced_refunds.htm&release=264.0.0&type=5 "By default, when a product is returned, the refund is credited to the original payment source. To credit the refund to a different source, process the return as an unreferenced refund. You can credit an unreferenced refund amount to any credit type configured in your org.")
- [Allow Multiple Credit Types for Refunds](https://help.salesforce.com/s/articleView?id=commerce.om_flow_enable_unreferenced_refund.htm&release=264.0.0&type=5 "You can use all Order Management service flows out of the box, and you can also customize a flow and expand its functionality. This customization lets you process returns as unreferenced refunds. Unreferenced refunds are disconnected from the original payment method, so the funds can be returned to any credit type. You can enable unreferenced refunds in the return and RMA flows.")
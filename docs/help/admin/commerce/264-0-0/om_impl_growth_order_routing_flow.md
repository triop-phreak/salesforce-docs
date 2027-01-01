---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2379e392a764e22005cb18fc15132273cb537bef743cdc9b9e318e801b6f6004
title: Install Growth Order Routing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_impl_growth_order_routing_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_impl_growth_order_routing_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e84a27219f7a028986483093f2ebc2983487bcab2f2bef38793f20c8c9fcf2d7
description: Because the Growth license can be purchased along with B2B, D2C, and B2C Commerce, all three products can use Growth Order Routing.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Install Growth Order Routing

Because the Growth license can be purchased along with B2B, D2C, and B2C Commerce, all three products can use Growth Order Routing.

1. Install the Growth Order Routing package links. There are two links, which must be installed in order. You’re prompted to enter your org’s login credentials.
    1. Install [Order Routing Link 1](http://sfdc.co/DOMPackagePart1).
    2. Install [Order Routing Link 2](http://sfdc.co/DOMPackagePart2).
2. If you’re using person accounts to represent individual shoppers, verify that they’re enabled and configured in your org.
3. From Setup, in the Quick Find box, find and select **Profiles**.
4. Select **System Administrator**.
5. In the Fields & Relationships section, find Location and click **View**.
6. Click **Edit**, and assign Edit and Read access to Assigned Fulfillment Order Count, Fulfillment Order Capacity, Priority, and Track Fulfillment Order Capacity.
7. Click **Save**.

#### See Also

- [Implement Order Management](https://help.salesforce.com/s/articleView?id=commerce.om_impl_intro.htm&release=264.0.0&type=5 "Order Management can run with all Commerce products. After configuration, there are some additional steps B2C Commerce orgs must take to link their stores with Order Management.")
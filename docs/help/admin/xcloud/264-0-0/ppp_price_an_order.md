---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ad797bc87b711cb9ee7045b6daadffe5b266f8c23f975ac02451b8a40a39523
title: Price an Order with Penny Perfect Pricing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/ppp_price_an_order.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.ppp_price_an_order.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a66f4e44b983ac0300eaf7c2f64a05f94fc8fc15c711f5f0e2e663782caff2e1
description: Generate accurate order prices in Salesforce while connected to the network.
products:
  - Manufacturing
release: "264"
---
# Price an Order with Penny Perfect Pricing

Generate accurate order prices in Salesforce while connected to the network.

Sales representatives can generate accurate prices for orders while connected to Salesforce. When users work in Salesforce with network connectivity, the Pricing Calculator processes calculations on Salesforce servers.

For detailed steps on creating and capturing an order, see Advanced Orders for Telesales.

1. From the **App Launcher**, find and select **Orders**, and then click **New**.
2. Enter order header information:
    1. **Account:** Select the customer placing the order.
    2. **Sales Organization**
    3. **Order Type**
    4. **Order Date**
3. Add line items by selecting products, quantities, and units of measure (UoM).
4. Click **Calculate Price** (or save the order) to trigger the calculation.
5. Review the line-level net prices and order totals.
6. Click **Save**.
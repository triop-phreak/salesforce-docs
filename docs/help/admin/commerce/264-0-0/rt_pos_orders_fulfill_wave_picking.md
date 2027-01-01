---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 25a887c5cabe9e3971002287039c476c7a5035477ff65c7e761390a052dd61d7
title: Configure Wave Picking for Fulfillment Orders in Salesforce POS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_orders_fulfill_wave_picking.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_fulfill_wave_picking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b9e32cd61afed3c8b2830dd01aa3ee9fa51595bb52ab546a53d48cc4d4c5a28
description: To process up to 10 fulfillment orders in a single picking workflow, add the Picklist Management deep link to a layout in CMS. Wave picking supports pickup orders, shipping orders, and corporate transfers.
products:
  - Commerce
release: "264"
---
# Configure Wave Picking for Fulfillment Orders in Salesforce POS

To process up to 10 fulfillment orders in a single picking workflow, add the Picklist Management deep link to a layout in CMS. Wave picking supports pickup orders, shipping orders, and corporate transfers.

1. In CMS, go to **Layouts | Layout Templates**.
2. Create or edit a layout.
3. Add the **Picklist Management** deep link.
4. Save your changes.
5. To apply the changes in the POS app, close out the app and log back in.
6. Create a picklist on the app.
    
    1. In the POS app, tap the **Picklist Management** deep link.
    2. Select an order type and select up to 10 orders.
    3. Review the product list and pick the required quantities for all selected orders. To update picked quantities, scan items (1) or tap **+** (2).
    4. After picking is complete, print the records if needed. The system deletes picklists after 48 hours.
    
    ![Picklist Screen in POS](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_order_fulfill_wave_picking.png)

#### See Also

- [_Salesforce Help:_ Manage Buy Online, Pickup In Store (BOPIS) Orders in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_fulfill_bopis.htm&release=264.0.0&type=5 "Configure and process Buy Online, Pickup In Store (BOPIS) orders in the POS app.")
- [_Salesforce Help:_ Manage Buy Online, Fulfill In Store (BOFIS) Orders in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_fulfill_bofis.htm&release=264.0.0&type=5 "Process Buy Online, Fulfill In Store (BOFIS) orders in the POS app. Store associates pack, ship, and manage orders fulfilled from the store.")
- [_Salesforce Help:_ Use Reserve Online, Pick Up In Store (ROPIS)](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_fulfill_ropis.htm&release=264.0.0&type=5 "Point of Sale's Reserve Online, Pick Up In Store (ROPIS) feature lets customers reserve items online for in-store trials before buying. After reserving online, the store gets an order, allocates the items, and prepares them for fulfillment, similar to Buy Online Pick Up In Store (BOPIS). Once the order is ready, the customer receives a notification to try the items in-store before purchase.")
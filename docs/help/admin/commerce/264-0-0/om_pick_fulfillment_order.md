---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9821db424c364a2a105ca6ac43385e5341d54fb203eb10a9824693e55d5444db
title: Complete a Pick Ticket
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_pick_fulfillment_order.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_pick_fulfillment_order.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2eccd9672f67c93800d6836f1e8827cf0b5748d8a5ea2b43bf12116326d43d06
description: Fulfill orders by selecting a pick ticket and picking the items on the list. As you fulfill the order, track which items have been picked, select rejection reasons for unpicked items, and print item fulfillment specifics.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Complete a Pick Ticket

Fulfill orders by selecting a pick ticket and picking the items on the list. As you fulfill the order, track which items have been picked, select rejection reasons for unpicked items, and print item fulfillment specifics.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

1. Open the Store Fulfillment app, and select a location, if necessary.
2. Click **Ready to Pick**.
3. Either click **Print** to print the order details, or track the picking online by clicking **Start Picking** for a new ticket or **Continue Picking** for an in-progress ticket.
    
    After you click **Start Picking** or **Print**, your name appears in the Worked on By field. If a different associate clicks **Start Picking** or **Print**, the new associate’s name replaces your name.
4. As you pick items for the order, increase the quantity picked field. If the entire quantity is picked, click **Pick All**. If the entire quantity is rejected, click **Reject All**. Your progress is saved if you leave an order unfinished.
    
    If an item quantity is partially rejected, fulfillment orders are filled in order of placement. For example, if two orders need the same item but only some of the quantity could be picked, the order placed first is prioritized.
5. After all items are either picked or rejected, click **Complete Pick Ticket**.
6. Review the order summary details and confirm.

The order is now available in the Ready for Pickup or Ready to Pack lists.

#### See Also

- [Store Fulfillment Application Overview](https://help.salesforce.com/s/articleView?id=commerce.om_store_fulfillment_app.htm&release=264.0.0&type=5 "The Store Fulfillment app gives you quick and easy access to each step of the fulfillment process: selecting a store, finding new orders for the store, creating a ticket for one or more orders, picking or rejecting items, and packing them up or shipping them out.")
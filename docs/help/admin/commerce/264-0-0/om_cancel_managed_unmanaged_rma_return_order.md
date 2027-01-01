---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32e7457a677efb9009b373ee7d421a345f722059b343e06d8556bad516e1eb77
title: Cancel a Managed or Unmanaged RMA Return Order
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_cancel_managed_unmanaged_rma_return_order.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_cancel_managed_unmanaged_rma_return_order.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1f11bf2e0e43251fa2fd48ce836a0d26145c191ec467779d3cb9a131416a0a6
description: If the shopper or buyer doesn’t return the expected items, you can cancel an RMA return order.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Cancel a Managed or Unmanaged RMA Return Order

If the shopper or buyer doesn’t return the expected items, you can cancel an RMA return order.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Quantity fields don’t display automatically on the Return Order Line Item page. Because you use the quantity fields to verify and update item quantities before canceling a managed or unmanaged RMA return order, add these quantity fields to the Return Order Line Item default page layout.

- Quantity Expected
- Quantity Received
- Quantity Rejected
- Reason for Rejection

You can only cancel an activated return order.

1. From the Navigation bar, open the Return Orders list view page.
2. Select the return order number to cancel, and open the corresponding return order record.
    
    You can also open the return order directly from the associated order summary.
3. On the Related tab, open each return order line item and change the Quantity Expected to 0.
4. Save your changes, and go back to the return order.
5. On the Details tab, change the status of the return order to **Canceled**, and save your changes.

When you cancel a managed RMA return order, Order Management updates the order item quantities and financial information for you. When you cancel an unmanaged RMA return order, you must manually update the order item quantities and financial information.

#### See Also

- [Managed and Unmanaged RMA Return Orders](https://help.salesforce.com/s/articleView?id=commerce.om_managed_unmanaged_return_orders.htm&release=264.0.0&type=5 "Return merchandise authorization (RMA) return orders support both managed and unmanaged orders, so whatever degree of service you provide for orders, you can still keep a tight level of control over returns and refunds.")
- [View Return Orders](https://help.salesforce.com/s/articleView?id=commerce.om_view_return_orders.htm&release=264.0.0&type=5 "A return order record contains details about the returned items and related records, including the associated order summary.")
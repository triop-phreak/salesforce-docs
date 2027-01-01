---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8cc47fd195d7afcaddd4346c605f9cc60f7e2595023fea2203db21a927167819
title: Close a Managed RMA Return Order
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_close_a_managed_rma_return_order.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_close_a_managed_rma_return_order.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7abc033079bb0ee991c935b9bb76018537a4c6fb823728bafdec212ac5294b13
description: When you receive returned order items, you can close the return order and process a refund to the shopper or buyer.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Close a Managed RMA Return Order

When you receive returned order items, you can close the return order and process a refund to the shopper or buyer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Quantity fields don’t display automatically on the Return Order Line Item page. Because you use the quantity fields to verify and update item quantities before closing a managed RMA return order, add these quantity fields to the Return Order Line Item default page layout.

- Quantity Expected
- Quantity Received
- Quantity Rejected
- Reason for Rejection

You can only close a managed RMA return order that’s activated.

1. From the Navigation bar, open the Return Orders list view page.
2. Select the return order number to close, and open the corresponding return order record. 
    
    You can also open the return order directly from the associated order summary.
3. On the Related tab, open each return order line item.
4. Verify and update these fields.
    
    - Quantity Expected
    - Quantity Received
    - Quantity Rejected
    - Reason for Rejection
    
    If the quantity received is less than the quantity expected, or you reject any of the returned items, Order Management updates item quantities and financial information automatically.
    
    If you receive more than the quantity expected, you must create a separate return order for the extra items.
5. Save your changes, and go back to the return order record.
6. On the Details tab, change the status of the return order to **Closed**, and save your changes.

Order Management creates a change order, generates a credit memo, and refunds the customer’s payment. Order Management also updates the item quantities and financial information on the Order Summary and associated objects. The updated quantities show the items that are still fulfilled. If the quantity for an item is reduced to 0, the status of the item changes to Returned. Otherwise, the status reflects the quantity that wasn’t returned.

#### See Also

- [Managed and Unmanaged RMA Return Orders](https://help.salesforce.com/s/articleView?id=commerce.om_managed_unmanaged_return_orders.htm&release=264.0.0&type=5 "Return merchandise authorization (RMA) return orders support both managed and unmanaged orders, so whatever degree of service you provide for orders, you can still keep a tight level of control over returns and refunds.")
- [Create a Managed RMA Return Order](https://help.salesforce.com/s/articleView?id=commerce.om_create_a_managed_rma_return_order.htm&release=264.0.0&type=5 "Use the return management authorization (RMA) workflow to create a managed return for one or more order items that have been fulfilled and are associated with a managed order summary.")
- [Cancel a Managed or Unmanaged RMA Return Order](https://help.salesforce.com/s/articleView?id=commerce.om_cancel_managed_unmanaged_rma_return_order.htm&release=264.0.0&type=5 "If the shopper or buyer doesn’t return the expected items, you can cancel an RMA return order.")
- [View Return Orders](https://help.salesforce.com/s/articleView?id=commerce.om_view_return_orders.htm&release=264.0.0&type=5 "A return order record contains details about the returned items and related records, including the associated order summary.")
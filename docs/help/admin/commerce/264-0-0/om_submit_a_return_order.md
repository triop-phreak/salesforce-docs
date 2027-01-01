---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c266d78f0b0f44bb69f0dbe60146b0a20e26a6ab8201face18967c383167b99
title: Submit an Unmanaged RMA Return Order
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_submit_a_return_order.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_submit_a_return_order.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a1b89086955da15b86d72b5f148a73a37fe8bb58506f481520806d9d4c29b6c4
description: When you receive returned order items, you can submit the unmanaged RMA return order and process a payment refund to the shopper or buyer.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Submit an Unmanaged RMA Return Order

When you receive returned order items, you can submit the unmanaged RMA return order and process a payment refund to the shopper or buyer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Quantity fields don’t display automatically on the Return Order Line Item page. Because you use the quantity fields to verify and update item quantities before submitting an unmanaged RMA return order, add these quantity fields to the Return Order Line Item default page layout.

- Quantity Expected
- Quantity Received
- Quantity Rejected
- Reason for Rejection

You can only submit an unmanaged RMA return order that’s activated.

1. Verify that a return order isn’t submitted for the returned items.
    1. From the Navigation bar, open the order summary for the items being returned, and select the **Related** tab.
    2. Check the Return Orders section for existing return orders.
    3. Check the Order Product Summaries section for status and item quantities.
2. From the Return Orders section, open the return order that you want to close.
3. On the Related tab, open each return order line item.
4. Verify and update these fields.
    
    - Quantity Expected
    - Quantity Received
    - Quantity Rejected
    - Reason for Rejection
5. Save your changes, and go back to the return order record.
6. On the Details tab, change the status of the return order to **Submitted**.

Order Management creates a change order, generates a credit memo, and refunds the customer’s payment.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_important.png)

Important Submitting an unmanaged RMA return order doesn’t update the item quantities and financial information on the Order Summary and associated objects. You must update the item quantities and financial information manually.

#### See Also

- [Managed and Unmanaged RMA Return Orders](https://help.salesforce.com/s/articleView?id=commerce.om_managed_unmanaged_return_orders.htm&release=264.0.0&type=5 "Return merchandise authorization (RMA) return orders support both managed and unmanaged orders, so whatever degree of service you provide for orders, you can still keep a tight level of control over returns and refunds.")
- [Create an Unmanaged RMA Return Order](https://help.salesforce.com/s/articleView?id=commerce.om_create_a_return_order.htm&release=264.0.0&type=5 "You can create an unmanaged RMA return order to manually track a return for one or more order items directly from the Order Summary page. You can create an unmanaged RMA return order only for items that are fulfilled and associated with a managed order summary.")
- [Cancel a Managed or Unmanaged RMA Return Order](https://help.salesforce.com/s/articleView?id=commerce.om_cancel_managed_unmanaged_rma_return_order.htm&release=264.0.0&type=5 "If the shopper or buyer doesn’t return the expected items, you can cancel an RMA return order.")
- [View Return Orders](https://help.salesforce.com/s/articleView?id=commerce.om_view_return_orders.htm&release=264.0.0&type=5 "A return order record contains details about the returned items and related records, including the associated order summary.")
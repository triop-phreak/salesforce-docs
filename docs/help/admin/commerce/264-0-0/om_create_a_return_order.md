---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba451d6c09e6b33528504ab39d2451d7f92a1ef5f47ce2f17485906041bc1f4e
title: Create an Unmanaged RMA Return Order
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_create_a_return_order.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_create_a_return_order.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1cbcad609a7a8cd2400623d6a2b7903378399c2f58281daf567c669167c7b8ce
description: You can create an unmanaged RMA return order to manually track a return for one or more order items directly from the Order Summary page. You can create an unmanaged RMA return order only for items that are fulfilled and associated with a managed order summary.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Create an Unmanaged RMA Return Order

You can create an unmanaged RMA return order to manually track a return for one or more order items directly from the Order Summary page. You can create an unmanaged RMA return order only for items that are fulfilled and associated with a managed order summary.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note Salesforce D2C Commerce doesn’t include RMA functionality. It can process only simple returns.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_important.png)

Important Because an unmanaged RMA return order doesn’t update the order item quantities or financial information, users can create adjustments or returns for order items already returned. So before you create an unmanaged RMA return order, make sure to set up manual processes to synchronize your order records.

To process a return and immediately issue a refund, create a simple return with refund instead.

1. From the Navigation bar, open the Order Summaries list view page.
2. Select the order number that contains the items to return, and open the corresponding order summary record. 
    
    You can also open the order summary directly from the customer’s account in the Service Console.
3. On the Related tab, check the Return Orders section to verify that there’s no existing return order for the items being returned.
4. In the Return Orders section, select **New**.
5. On the New Return Order page complete the fields. 
    
    If a selected item already has a quantity being returned in another return order, then you must select a different reason. Duplicating the reason breaks the refund calculation.
6. Save your changes.

#### See Also

- [Managed and Unmanaged RMA Return Orders](https://help.salesforce.com/s/articleView?id=commerce.om_managed_unmanaged_return_orders.htm&release=264.0.0&type=5 "Return merchandise authorization (RMA) return orders support both managed and unmanaged orders, so whatever degree of service you provide for orders, you can still keep a tight level of control over returns and refunds.")
- [Submit an Unmanaged RMA Return Order](https://help.salesforce.com/s/articleView?id=commerce.om_submit_a_return_order.htm&release=264.0.0&type=5 "When you receive returned order items, you can submit the unmanaged RMA return order and process a payment refund to the shopper or buyer.")
- [Cancel a Managed or Unmanaged RMA Return Order](https://help.salesforce.com/s/articleView?id=commerce.om_cancel_managed_unmanaged_rma_return_order.htm&release=264.0.0&type=5 "If the shopper or buyer doesn’t return the expected items, you can cancel an RMA return order.")
- [View Return Orders](https://help.salesforce.com/s/articleView?id=commerce.om_view_return_orders.htm&release=264.0.0&type=5 "A return order record contains details about the returned items and related records, including the associated order summary.")
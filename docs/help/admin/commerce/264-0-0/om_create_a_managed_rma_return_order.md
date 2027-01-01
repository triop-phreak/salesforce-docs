---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ffae63d4135968f1ce751c683b5af2078fc58f93f7f18c19a9f1fe7cca23754
title: Create a Managed RMA Return Order
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_create_a_managed_rma_return_order.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_create_a_managed_rma_return_order.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b2a5fe432f2241fbbeef7b92eb016e1ba118f77616f62518b46cf83371b7563
description: Use the return management authorization (RMA) workflow to create a managed return for one or more order items that have been fulfilled and are associated with a managed order summary.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Create a Managed RMA Return Order

Use the return management authorization (RMA) workflow to create a managed return for one or more order items that have been fulfilled and are associated with a managed order summary.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

If you want to immediately issue a refund or are using D2C Commerce, instead create a simple return. D2C Commerce doesn’t include RMA functionality.

1. From the Navigation bar, open the Order Summaries list view page.
2. Select the order number that contains the items to return, and open the corresponding order summary record. 
    
    You can also open the order summary directly from the customer’s account in the Service Console.
3. On the Related tab, in the Return Orders section, confirm that there’s no existing return order for the items.
4. From the Actions & Recommendations list, select **RMA Return Items**.
5. On the Return Items page, select the items to return, and click **Next**.
    
    Only eligible items are listed.
6. For each item selected, enter the required information. Or, to return items in bulk, use the Apply to All Items row.
    
    If a selected item already has a quantity being returned on another order, you must select a different reason.
7. Click **Next**.
8. Review the return information, and submit the return.
9. Click **Finish**.

#### See Also

- [Managed and Unmanaged RMA Return Orders](https://help.salesforce.com/s/articleView?id=commerce.om_managed_unmanaged_return_orders.htm&release=264.0.0&type=5 "Return merchandise authorization (RMA) return orders support both managed and unmanaged orders, so whatever degree of service you provide for orders, you can still keep a tight level of control over returns and refunds.")
- [Close a Managed RMA Return Order](https://help.salesforce.com/s/articleView?id=commerce.om_close_a_managed_rma_return_order.htm&release=264.0.0&type=5 "When you receive returned order items, you can close the return order and process a refund to the shopper or buyer.")
- [Cancel a Managed or Unmanaged RMA Return Order](https://help.salesforce.com/s/articleView?id=commerce.om_cancel_managed_unmanaged_rma_return_order.htm&release=264.0.0&type=5 "If the shopper or buyer doesn’t return the expected items, you can cancel an RMA return order.")
- [View Return Orders](https://help.salesforce.com/s/articleView?id=commerce.om_view_return_orders.htm&release=264.0.0&type=5 "A return order record contains details about the returned items and related records, including the associated order summary.")
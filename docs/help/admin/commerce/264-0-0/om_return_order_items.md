---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89f1d2bca7778197182524f2c9c4fc1190d95655724bf1fb472e4ec7ce4180f0
title: Create a Simple Return with a Refund
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_return_order_items.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_return_order_items.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac1e93368c2a031d58b79dee71e9c242d94dcd019cfa51a98d064fa4452996ef
description: Use the simple return workflow to process a return for one or more items and issue a refund. For example, a customer can use a return slip included with the order invoice to return items directly to you without contacting a service rep or creating a return request online. If you don’t track returns that are initiated online or through a service rep, you can also use this workflow. You can process a simple return with a refund only for items that are fulfilled and associated with an order summary.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Create a Simple Return with a Refund

Use the simple return workflow to process a return for one or more items and issue a refund. For example, a customer can use a return slip included with the order invoice to return items directly to you without contacting a service rep or creating a return request online. If you don’t track returns that are initiated online or through a service rep, you can also use this workflow. You can process a simple return with a refund only for items that are fulfilled and associated with an order summary.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

To track returns and verify the quantity and condition of returned items before you issue a refund, instead create a return management authorization.

1. From the Navigation bar, open the Order Summaries list view page.
2. Select the order number that contains the items to return, and open the corresponding order summary record.
    
    You can also open the order summary directly from the customer’s account in the Service Console.
3. On the Related tab, in the Return Orders section, confirm that there’s no existing return order for the items.
4. From the Actions & Recommendations list, select **Return Items**.
5. On the Return Items page, select the items to return, and click **Next**.
    
    Only eligible items are listed.
    
    If you select a product bundle, all child products are selected. You can manually select or deselect child products, however a refund is processed only if the bundle item is selected. We recommend reviewing your store's bundle policy.
6. For each item selected, enter the required information. Or, to return items in bulk, use the Apply to All Items row.
    
    If you're processing a bundle, you can modify the quantity of child products, however the refund isn’t prorated even if only some of the child products are returned.
7. Click **Next**.
8. Review the return information, and submit the return.
9. Click **Finish**.

Order Management creates a change order, generates a credit memo, and refunds the customer’s payment. Order Management also updates the item quantities and financial information on the Order Summary and associated objects. The updated quantities show the items that are still fulfilled. If the quantity for an item is reduced to 0, the status of the item changes to Returned. Otherwise, the status reflects the quantity that wasn’t returned.

#### See Also

- [Choose a Return Type](https://help.salesforce.com/s/articleView?id=commerce.om_return_order_types.htm&release=264.0.0&type=5 "When processing a return, you can process a simple return and issue a refund or create a return order and return merchandise authorization.")
- [Using Return Merchandise Authorization](https://help.salesforce.com/s/articleView?id=commerce.om_process_return_merchandise_authorization.htm&release=264.0.0&type=5 "Sometimes, it’s useful to track the return process before issuing a refund. A return merchandise authorization (RMA) gives you closer oversight on the return process, to make sure that the product is returned in the appropriate condition and quantity. RMAs can be especially user for larger, more expensive items, or for smaller businesses that have limited stock. For example, if the wrong product was shipped, the RMA ensures the product is returned before you refund the cost.")
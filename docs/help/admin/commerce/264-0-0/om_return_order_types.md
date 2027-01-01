---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d0c4b47c16a30ef7f9d7cdeb925d76e52d786a944aaa5194d0099f9e54f7b6d
title: Choose a Return Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_return_order_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_return_order_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9ee4c5482f7417027fee4b14d326eea043509ed7fecfbfe916a89775e432c1c
description: When processing a return, you can process a simple return and issue a refund or create a return order and return merchandise authorization.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Choose a Return Type

When processing a return, you can process a simple return and issue a refund or create a return order and return merchandise authorization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Your business processes and the ways that customers initiate returns determine how you process returns.

If a customer returns an item directly to you without prior notification, you process a simple return and issue a refund immediately.

If a customer contacts a service agent or uses a self-service portal to initiate a return, you have two options.

- You can process a simple return and issue a refund immediately.
- You can create a return merchandise authorization (RMA). With an RMA, you can create a return order, track the return, and verify the quantity and condition of the returned items before you issue a refund.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note Salesforce D2C Commerce doesn’t include RMA functionality. It can process only simple returns.

#### See Also

- [Create a Simple Return with a Refund](https://help.salesforce.com/s/articleView?id=commerce.om_return_order_items.htm&release=264.0.0&type=5 "Use the simple return workflow to process a return for one or more items and issue a refund. For example, a customer can use a return slip included with the order invoice to return items directly to you without contacting a service rep or creating a return request online. If you don’t track returns that are initiated online or through a service rep, you can also use this workflow. You can process a simple return with a refund only for items that are fulfilled and associated with an order summary.")
- [Using Return Merchandise Authorization](https://help.salesforce.com/s/articleView?id=commerce.om_process_return_merchandise_authorization.htm&release=264.0.0&type=5 "Sometimes, it’s useful to track the return process before issuing a refund. A return merchandise authorization (RMA) gives you closer oversight on the return process, to make sure that the product is returned in the appropriate condition and quantity. RMAs can be especially user for larger, more expensive items, or for smaller businesses that have limited stock. For example, if the wrong product was shipped, the RMA ensures the product is returned before you refund the cost.")
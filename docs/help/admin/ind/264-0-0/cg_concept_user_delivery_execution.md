---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7fb3765d09566a9183b0b041923f26c738326b534339be1b9e1c1c91371df08
title: Van Sales Delivery Execution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_user_delivery_execution.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_user_delivery_execution.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 296939cf0f602c943250f882c7d13296f83d5397354ad85d9d642d47c010c79d
description: After completing the start tour activities in the warehouse, execute the tour by directly delivering products to stores by using van sales orders. During the delivery execution process, the tour driver begins a visit, places orders for product delivery, or collects returns via a return order. The tour driver then finalizes the order, generates a cash or credit invoice, prints or shares the invoice, and completes the order.
products:
  - Consumer Goods
release: "264"
---
# Van Sales Delivery Execution

After completing the start tour activities in the warehouse, execute the tour by directly delivering products to stores by using van sales orders. During the delivery execution process, the tour driver begins a visit, places orders for product delivery, or collects returns via a return order. The tour driver then finalizes the order, generates a cash or credit invoice, prints or shares the invoice, and completes the order.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

For each visit, perform these activities:

- Start the visit.
- Create an order with products from the truck (van sales).
- Review order notes.
- Calculate the van sales order using simple pricing or Penny Perfect Pricing.
- Collect cash for the van sales order.
- Sign and print the cash invoice.
- Pick up returns and create a return order.
- Finalize and complete a visit.

With van sales, you create an order (depending on the demand from the store), pick up single boxes of products from the van, and place the products directly on the shelf. You check the shelves, collect damaged and expired products, and create a return order.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/images/icon_note.png)

Note All van sales orders must be completed or canceled before you complete the tour.

The app captures your location and the time at the start of the visit (depending on set configuration). After order completion, app automatically updates the truck inventory (depending on set configuration) and uploads the inventory and order data to the Consumer Goods Cloud desktop app.

- **[Delivery Cockpit on the Consumer Goods Offline Mobile App](https://help.salesforce.com/s/articleView?id=ind.cg_concept_user_deliver_cockppit.htm&release=264.0.0&type=5)**  
    Use the Delivery Cockpit to view the visit summary, review customer and order history, and create van sales orders.
- **[Essentials for Tour Drivers During Van Sales Deliveries](https://help.salesforce.com/s/articleView?id=ind.cg_reference_user_consideration_delivery_execution_tourdriver.htm&release=264.0.0&type=5)**  
    Keep these considerations and limitations in mind when you, as a tour driver, carry out the van sales deliveries for a tour on the Consumer Goods offline mobile app.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e573c7cbb9f0d853a7daa2f637093145082f9b1e3ca270982f661a6cb59e3b3
title: Essentials for Tour Drivers During Van Sales Deliveries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_reference_user_consideration_delivery_execution_tourdriver.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_reference_user_consideration_delivery_execution_tourdriver.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1f9d4baf1ddbdd544f4ecbf62a8e79bfcb6a49ab0cbbe3099b5a438feb36ee8
description: Keep these considerations and limitations in mind when you, as a tour driver, carry out the van sales deliveries for a tour on the Consumer Goods offline mobile app.
products:
  - Consumer Goods
release: "264"
---
# Essentials for Tour Drivers During Van Sales Deliveries

Keep these considerations and limitations in mind when you, as a tour driver, carry out the van sales deliveries for a tour on the Consumer Goods offline mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

## Visit Start and End

- When you complete a visit, the app auto-syncs your tour data.
- An error message is shown when you try to end a visit with open orders.

## Invoice Generation

- The paid amount and balance are visible only for a cash invoice.
- The final invoice is stored as a PDF attachment to the order on the CG Cloud desktop app.

## Available Inventory (Stock) for Products in Van Sales Orders

- The Stock field indicates the number of products available in the inventory. Stock for each product is shown depending on the inventory configurations. The stock field is used to filter inventory. To know more about inventory setup, see the inventory transaction creation section at [Configurations for Tours on the Consumer Goods Cloud Offline Mobile App](https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_start_tour_activities_configurations.htm&type=5&language=en_US).

## Signature in Van Sales Orders

- Signature for orders depends on the signature workflow configuration. You can skip adding a signature when there is no signature workflow set up for the order by the admin. For orders that have a signature workflow configuration, you can’t release an order without a signature. See the signature section at [Configurations for Tours on the Consumer Goods Cloud Offline Mobile App](https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_start_tour_activities_configurations.htm&type=5&language=en_US).

## Search Filters for Add Product Page

- The Competitor Product filter on the Search page doesn’t apply to DSD scenarios and doesn’t filter products for van sales orders.
- When the Inventory Filter on the Search page is set to:
    - On: The Add Product page only shows products present in the inventory.
    - Off: The Add Product page only shows order products that are not part of the inventory.
    - Ignore (Default): The Add Product page shows all the configured products for the order.

## Order Release

To release an order that has activated payment collection, the Total Value must be greater than 0. If the Total Value is 0 or negative, then the Paid Amount for the order is set to 0, Payment Collected? field is set to No, and you cannot release an order. This doesn’t hold good for orders where payment collection is not activated (for example, return or advertising orders).
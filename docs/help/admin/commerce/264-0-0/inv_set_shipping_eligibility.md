---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d13823d5a7afd83aac9952833ae6a1cb36fbfcc2691ebe75675e068446ad074
title: Shipping Eligibility for a Product
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/inv_set_shipping_eligibility.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.inv_set_shipping_eligibility.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72b04593dd120e0f2d45018c3ff64be411ed089dfe5f9e2171e96d3add7abbf1
description: You can make an item ineligible to ship from a specific location but make it available for in-store pickup. This feature provides merchants more flexibility with how and from where an order is fulfilled.
products:
  - Commerce
  - Omnichannel Inventory
release: "264"
---
# Shipping Eligibility for a Product

You can make an item ineligible to ship from a specific location but make it available for in-store pickup. This feature provides merchants more flexibility with how and from where an order is fulfilled.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.inv_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Use this feature to:

- Prevent an item (SKU) from being shipped from a location, even if it’s stocked.
- Prevent an item at a location from being included in the inventory of a shopping channel.
- Allow the same item to continue to be sold or fulfilled via in-store pickup.
- Allow the same item to continue to be available in a shopping channel if eligible to be fulfilled from other locations.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-inv_omnichannel_inventory-264-0-0-production-enus/43699e0f-a394-4b55-a1eb-072df389499a/images/icon_example.png)

Example A merchant has retail store locations that participate in ship-from-store and in-store pickup. Certain products in the stores such as refrigerators are too large, too heavy, or cost too much to ship from the retail locations. Instead, the items can be fulfilled from a warehouse or picked up at the store. The merchant selects each product SKU they want to exclude from the ship-from-store option. The SKU remains visible in the group if it can be fulfilled by other locations, such as a warehouse or distribution center.

Configure the Omnichannel Inventory Impex API endpoint to control which SKUs are eligible for shipping from a particular location. Use the groupEligibilityExclusion attribute to define which groups the SKU is excluded from. The inventory counts at that location aren’t shown in the associated location groups. This action ensures the group doesn’t include inventory for the associated SKU and location in the record. It also ensures Order Management routing flows ignore the SKU and location in the record when making routing decisions.

To have SKUs with shipping eligibility settings appear in search and product list page results, use B2C Business Manager to configure when and how products are displayed. See [Show Orderable Products Only](https://help.salesforce.com/s/articleView?language=en_US&id=cc.b2c_show_orderable_products_only_at_the_product_level.htm&type=5).

#### See Also

- [Omnichannel Inventory](https://help.salesforce.com/s/articleView?id=commerce.inv_omnichannel_inventory.htm&release=264.0.0&type=5 "Omnichannel Inventory is a scalable inventory solution that delivers near real-time inventory availability at the location level across all your fulfillment channels.")
- [Omnichannel Inventory Impex API Endpoints](https://developer.salesforce.com/docs/commerce/commerce-api/references/impex?meta=Summary)
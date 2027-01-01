---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0fe7f95f253ab5217fe335a2748c9079ab15c975c54fa5e38901c00e93e81e6f
title: Adjustment Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_adjustment_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_adjustment_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69cab620959408fa0102de4ae7e23b58fb055aae3fcb4360df2ee071f9d11d54
description: An adjustment object represents discounts applied to an order or order product. Adjustment summary objects provide a dynamic view of adjustments.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Adjustment Objects

An adjustment object represents discounts applied to an order or order product. Adjustment summary objects provide a dynamic view of adjustments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

To represent multiple discounts to a single product, each discount has a corresponding order product adjustment line item record.

To represent adjustments to multiple order products or an entire order, Order Management creates an order adjustment group that associates all related adjustments. For example, an order is ingested with a 10% discount across the entire order. A 10% discount order product adjustment is created for each product in the order, and an order adjustment group represents these individual adjustments. For more information, see the [OrderAdjustmentGroup](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderadjustmentgroup.htm) object.

When a discount is added in Order Management via the discount flow, an order product adjustment line item is created for each adjustment. These adjustments aren’t grouped in an order adjustment group.

Adjustment objects represent purely financial changes, not other changes that affect payments, such as returns and cancellations. The change orders representing those changes include financial information, so adjustment objects aren’t needed.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note An adjustment can also represent a fee added to an order or order product, but that isn’t common.
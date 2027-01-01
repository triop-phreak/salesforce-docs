---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8646f07c26dc3b2a3d6b3c9d36fa42694fb72f2451ff708e1678d90fad2c4197
title: Advanced Order Pricing Enhancements (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_advance_order_enhancements.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_advance_order_enhancements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b189b4d27d5e2348d5167ebcc97e7cdff861ad4261c7d91974a39d874e41016
description: All pricing fields are persisted with the values calculated by the Penny Perfect Pricing (PPP) engine for advanced orders on the Consumer Goods Cloud desktop app. Saving pricing information for orders and order items lets you create insightful reports.
products:
  - Consumer Goods
release: "264"
---
# Advanced Order Pricing Enhancements (Enhanced Model)

All pricing fields are persisted with the values calculated by the Penny Perfect Pricing (PPP) engine for advanced orders on the Consumer Goods Cloud desktop app. Saving pricing information for orders and order items lets you create insightful reports.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience </p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
              <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled
            </p>
          </td>

        </tr>
      </tbody>
    </table>

Advanced orders on the desktop offer a user interface that closely aligns pricing information with the Consumer Goods Cloud mobile app order experience. This ensures data integrity and consistency, and you can capture pricing details for orders and order items across desktop and mobile interfaces.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note Implementation teams mustn't assume that Penny Perfect Pricing (PPP) on the desktop order works the same as PPP on the mobile app for customer-specific scenarios using user exits that enhance the out-of-the-box (OOTB) capabilities. Implementation teams must conduct a Proof of Concept (PoC) before making any customer commitments regarding pricing functionality.

## Advanced Order Limitations on Consumer Goods Cloud Desktop App

These limitations apply to advanced orders on the Consumer Goods Cloud desktop app:

- The Penny Perfect Pricing (PPP) engine shares values in an order’s calculation schema. However, using pricing info fields 1–10 as input on desktop orders isn’t supported.
- The pricing layer and business logic extensibility are disconnected. The PPP engine doesn't recognize changes made through business logic extensibility. Calculation updates in the PPP layer aren't shared with business logic extensibility on the desktop orders.

- **[Add Pricing Information Fields to Desktop Orders (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_pricing_fields_for_desktop_orders.htm&release=264.0.0&type=5)**  
    Show the pricing fields from the Penny Perfect Pricing (PPP) engine on desktop orders by adding the pricing fields to your order pages. To do this, use order UI extensibility.
- **[Pricing Fields Persisted for Desktop Orders (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_pricing_info_fields_desktop_orders.htm&release=264.0.0&type=5)**  
    The Penny Perfect Pricing (PPP) engine pricing fields are saved to the database for consumption in the desktop order experience. Based on the calculation schema, these values are calculated by PPP engine.
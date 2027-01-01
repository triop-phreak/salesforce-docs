---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 60d4c07c0454fe1d62d0470aa0bbd50277d604b076e2d462d5bc5850c0716cd8
title: Product Hierarchy Conditions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_condition_search_in_product_hierarchy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_condition_search_in_product_hierarchy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c513a590840d5e5b12fa1213ee24a590b2058c9f0cd93fa14a6e748354a0fae
description: When a condition isn't defined at the product level, the KPI definition can look up values at higher levels of the product hierarchy, saving setup time and letting you set a flexible reference date.
products:
  - Consumer Goods
release: "264"
---
# Product Hierarchy Conditions

When a condition isn't defined at the product level, the KPI definition can look up values at higher levels of the product hierarchy, saving setup time and letting you set a flexible reference date.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
              Cloud is enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note Only one condition can exist for a product at one time.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note As product hierarchy can change, the date on which the hierarchy is determined is important. For promotion calculation, the date can be configured in the promotion template. For account plan calculations, the date can be configured in the sales org.

Conditions can be stored either at the product level or at higher levels. If condition values aren’t available at the product level, you can configure the KPI definition to use the values stored at higher levels for calculation.

The system uses the first condition in the lowest level.

Having condition search in product hierarchy:

- Saves time by defining conditions at a higher level in the product hierarchy.
- Gives you the flexibility to select the reference date of the product resolution based on your business requirements.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Example

Here’s a product’s hierarchy that shows how a condition that’s valid on the configured reference date is identified.

![Condition search - example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/tpm_24.2.2_condition_search_example.png)

Here’s how the conditions for the weeks in January for Empower Cola are determined:

- As a condition exists for Empower Cola at the product level for week 2, a discount of US$1 is identified for week 2.
- As no values exist at the product level for the rest of the weeks, the system searches for values at a level higher.
    - A discount for $2 exists for Empower Cola at the brand level for week 1, and is considered for week 1.
    - For weeks 3 and 4, a discount of $3 exists at the category level, and is considered.
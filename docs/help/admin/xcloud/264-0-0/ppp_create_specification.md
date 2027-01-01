---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3961ead648641819c5c02d974d90af332e387627e9b1f86a68fa3febe054c31
title: Create a Pricing Specification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/ppp_create_specification.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.ppp_create_specification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e089b47789cce191c377e4d8662352abe5915e9dcb9861681c843e8c98f4396
description: Define calculation behavior, rounding, and scale conditions for a pricing element.
products:
  - Manufacturing
release: "264"
---
# Create a Pricing Specification

Define calculation behavior, rounding, and scale conditions for a pricing element.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions in Manufacturing Cloud, Automotive Cloud, and Consumer Goods Cloud, with <a href="https://help.salesforce.com/s/articleView?id=xcloud.ppp_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Confirm the editions, add-on licenses, and organization-level permissions required before you configure or use Penny Perfect Pricing.">required add-ons</a>.</td></tr></tbody></table>

The Pricing Specification defines conditions (such as discounts or surcharges) used in calculation steps. It maps to a relevant search strategy and determines execution behavior based on header or item level evaluation. Grouping conditions allow applying rules to specific subsets (buckets) of order items.

1. From the **App Launcher**, find and select **Pricing Specification**, and then click **New**.
2. Enter a **Name** and select a **Context Definition**.
3. Optionally, search for and select an **Internal Organization Unit**.
4. Click **Save**.
5. Open the pricing specification record, and click the **Expression Set Versions** link to open the builder.
6. In the builder, configure the **Pricing Specification** element card:
    
    - **Identification:** Link the Pricing Search Strategy.
    - **Specification Checkboxes:** Item Group Enabled, Subtotal.
    - **Pricing Level:** Select Order Header or Order Item.
    - **Price Impact:** Select the price impact behavior (for example, Plus).
    - **Rounding Method and Rounding Precision:** Select the Rounding Method and Rounding Precision (for example, Two).
    - **Pricing Specification Type:** Select the condition behavior (Price, Fixed Amount, Percentage, Free Goods, Last Valid Value, Minimum Value, Maximum Value, Summation, Additional Free Item, Flat Rate, or Multi-Buy).
    - **Base:** Select the attribute base for scale determination (_Volume_, _Weight_, _Value_, or _Quantity_).
    - **Manual Condition:** Check **Manual** if manual editing is permitted, and select the **Manual Source Attribute**.
    - **Scale Condition:** Select the Tier Type (From, To, or Graduated).
7. Click **Save**, and then click **Activate**.
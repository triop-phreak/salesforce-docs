---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5229c4f2191c175abb71b38cab11be03a7fcc5f25daf1b9e04de57d81b7b3704
title: Understand How KPI Values are Calculated when Rounding within Period is Enabled
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/concept_manual_input_precise_rounding.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.concept_manual_input_precise_rounding.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6875a22f365c676216cc7ed5e55c4fb0a290c9902ca35022ccd6ebc26c2a62ad
description: With Rounding within Period, ensure that a period’s manually entered KPI value doesn’t change when you manually adjust the KPI value for another period. You can use this option for value types Volume, Money, and None.
products:
  - Consumer Goods
release: "264"
---
# Understand How KPI Values are Calculated when Rounding within Period is Enabled

With Rounding within Period, ensure that a period’s manually entered KPI value doesn’t change when you manually adjust the KPI value for another period. You can use this option for value types Volume, Money, and None.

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

With Rounding with Carry Over, a KPI value is adjusted across periods to retain the total value of the KPI. To ensure that the value you enter is always retained, use the Rounding within Period rounding type. When you use this rounding type, the KPI values are adjusted within the period that the value is manually adjusted in. So, the values that aren’t related to the period remain unchanged.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Example Here’s an example that helps you understand the significance of rounding within period.

You entered 10,000 for a product category for week 2.

![Manual input for week 2](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/manual_user_input_1.png)

Then, for week 3, you enter another 10,000 for the same product category.

![Manual user input 2](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/manual_user_input_2.png)

The manual input is then distributed equally among the three products of the category. With Rounding Precision as 0, the number of each of the products is 3333. That means the total value for week 3 becomes 9999, and that’s 1 unit less than the entered amount. If Rounding with Carry Over is the rounding type of the KPI, then rounding is done across weeks to ensure that the total value of the product category doesn’t change. So, the extra unit is adjusted in the previous week. So, the manual input for week 2 is changed to 10,001.

To ensure that the value you entered remains unchanged, use the rounding type Rounding within Period. When you use this rounding type, the manual input remains the same, and the values that aren’t related to the manual input remain the same.

For this example, with Rounding within Period, the units of products for week 3 are distributed as 3334, 3333, and 3333. This distribution keeps the total value for week 3 as 10,000, while the total value for week 2 remains unchanged.

![The total KPI for a product increased manually](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

The total KPI for a product increased manually

These examples explain how KPI values are calculated when the rounding type of the KPI is Rounding within Period.

KPIs are distributed based on weekday share profile. When you manually increase the KPI for one product by 3, here’s how the KPI is distributed for each week.

![Manual input for a product](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/example_within_period_manual_input_product.png)

If the rounding precision for the KPI is 0, here’s how the KPI is distributed for each week with carry over.

![Manual infor for product with 0 precision](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/example_within_period_precision0.png)

When you manually adjust the weekly KPI for a product category by 5, here’s how the KPI is distributed.

![Manual input for category for a week](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/example_within_period_manual_input_category.png)

If the rounding precision is 0, here’s how the KPI is distributed.

![Manual input for category for a week with 0 precision](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/example_within_period_precision0_category.png)

The KPI is distributed within the week, and KPI values for other weeks remain unchanged.
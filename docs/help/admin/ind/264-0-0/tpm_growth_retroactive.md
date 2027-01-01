---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22f997dd355d9e57d10f24c22d30579d44d1d8b0f7a63dfa5eeb06afc2d1c365
title: Growth - Retroactive
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_growth_retroactive.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_growth_retroactive.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e33d40025ef254f95aaa7de0e89e584bacde63fd4ff99533d42b0bbee807d2c
description: The engine calculated accruals based on units sold over the baseline and applies a retroactive-tier logic.
products:
  - Consumer Goods
release: "264"
---
# Growth - Retroactive

The engine calculated accruals based on units sold over the baseline and applies a retroactive-tier logic.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Trade Promotion
              Management, Data Cloud, and CRM Analytics are enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

Here’s the sequence of how the engine calculates accruals for growth-stepped tier type.

- Calculates the baseline by adding all inputs during the period starting from the Baseline Date From and ending on the Baseline Date Thru.
- Calculates the actual units sold by adding all inputs during the period starting from the Tier Date From and ending on the Tier Date Thru.
- Calculates growth multiple (actual units sold ÷ baseline).
- Applies retroactive-tier logic by using growth multiple.

You pay bonus to retailers when they exceed a certain sales target. By using growth-retroactive, the engine calculates accrual when one predefined measure (for example current year sales) exceeds the one predefined reference measure (for example last year sales). So, only the delta to the predefined reference measure is used to calculate the accrual.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Example

Here are the configured rules.

- Accruals Term: 5% on sales exceeding last year’s total
- Baseline (Last year’s sales): $1,000,000
- Monthly Accrual Approach: Accrue a percentage of current sales after the cumulative sales exceed the baseline

Month 1:

Sales for the month: $100,000, and total sales in the year: $100,000. Because total sales haven’t surpassed the $1,000,000 baseline, no accrual is calculated.

Month 7:

Sales for the month: $150,000, and total sales in the year: $1,050,000. Accruals are calculated because last year’s baseline exceeded. Growth for month 7 only = $1,050,000 - $1,000,000 = $50,000. Accruals for only month 7 = $50,000 \* 5% = $2,500.

Month 8:

Sales for the month: $200,000, and total sales in the year: $1,250,000. Therefore, total growth is $250,000. Accrual for only Month 8 = $200,000 \* 5% = $10,000.

Month 12:

Sales for the month: $200,000, and total sales in the year: $2,000,000. Therefore, total growth is $1,000,000. Accrual for only month 12: $200,000 \* 5% = $10,000.
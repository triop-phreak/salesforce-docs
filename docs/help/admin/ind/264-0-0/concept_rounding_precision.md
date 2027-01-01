---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3a4cbd794fdd985bf2b21b28f85c7df9100751c1922daaa6c4e9e365889e8ce
title: Understanding How KPI Values are Calculated when Rounding Precision is Defined
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/concept_rounding_precision.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.concept_rounding_precision.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2106a5360fb55e2401884ce3d57123b9d466a677fc7ca2a857fe52a2677ae5f2
description: Rounding precision keeps KPI values consistent across account plans, claims, and promotions, ensuring rounded period and subperiod values always add up to the correct total, even with carry or an uneven split.
products:
  - Consumer Goods
release: "264"
---
# Understanding How KPI Values are Calculated when Rounding Precision is Defined

Rounding precision keeps KPI values consistent across account plans, claims, and promotions, ensuring rounded period and subperiod values always add up to the correct total, even with carry or an uneven split.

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

KPI values are calculated by applying an internal rounding to a desired rounding precision.

Rounding also considers carry, and even for an imperfect split, the total value adds up to the correct value.

Two types of carry are:

- Global carry: The carry value is carried over to the next period.
- Local carry: The carry value is dropped at the end of each period.

Rounding type can either be rounding enabled or rounding with carry.

Types of rounding order are:

- Period first: Rounding uses No Carry or With Carry.
- Subperiod first: Rounding uses No Carry.

There’s no general rule and the KPIs must be evaluated based on their use cases. Here’s a few use cases that helps you understand the usage of rounding.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:20%">
        <col style="width:20%">
        <col style="width:20%">
        <col style="width:20%">
        <col style="width:20%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d84762e108">Rounding Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d84762e111">Value Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d84762e114">Rounding Order</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d84762e117">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d84762e120">Usage</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Rounding Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d84762e108 ">Rounding Enabled</td>

          <td data-label="Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d84762e111 ">Volume, Money</td>

          <td data-label="Rounding Order" class="slds-cell-wrap" style="vertical-align:top;" headers="d84762e114 ">Default (Period first)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d84762e117 ">Values at period level are first rounded, without considering carry, and then sub
            periods are rounded considering carry, to calculate the period value.</td>

          <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d84762e120 ">Volume or Actual KPIs rounded using a defined precision. For example,
            Baseline.</td>

        </tr>
        <tr class="">
          <td data-label="Rounding Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d84762e108 ">Rounding With Carry Over</td>

          <td data-label="Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d84762e111 ">-</td>

          <td data-label="Rounding Order" class="slds-cell-wrap" style="vertical-align:top;" headers="d84762e114 ">Default (Period first)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d84762e117 ">Values at period level are first rounded considering carry, and then sub periods
            are rounded considering carry to calculate the period value.</td>

          <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d84762e120 ">
            <ul>
              <li>Editable KPIs, where a value is entered at a total level and is distributed
                across all cells and the values add up to total value. For example, Total
                Volume.</li>

              <li>Calculated KPIs that use the total value from some other KPI and calculates it
                using distribution by metric. For example, Sell In Volume (VolumeKPI$Total *
                PhasingKPI). Phasing is maintained for each week and volume is calculated by
                adding Baseline + adjustment + incremental. The total value is distributed to each
                week based on phasing and rounding ensures that the rounded values add up to the
                total value.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Rounding Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d84762e108 ">Rounding Enabled</td>

          <td data-label="Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d84762e111 ">Price, Percentage</td>

          <td data-label="Rounding Order" class="slds-cell-wrap" style="vertical-align:top;" headers="d84762e114 ">Default (Subperiod first)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d84762e117 ">Values at the sub period level are calculated first by rounding. Values at period
            level are calculated and rounded later because they mostly represent average
            values.</td>

          <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d84762e120 ">Price or Rate KPIs, where sub period values are accurate and rounded to the
            desired precision. For example, COGS.</td>

        </tr>
      </tbody>
    </table>

Without rounding precision, you can feel that the calculated values aren’t accurate because you can’t see the decimal places. In calculations such as cost or revenue, a minute difference can lead to adverse implications. To avoid these discrepancies, rounding precision ensures that all the values are calculated accurately.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Example Here’s an example that helps you understand the significance of rounding precision.

The value is 10 at the KPI level and the distribution is equal over plan and time hierarchy.

![Sample data](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/rounding_precision_img1.png)

If you manually enter 10 at the KPI level, the values get distributed to product and weeks. Despite the numbers being more precise with decimal places, it appears that the values don't add up to the exact value. So, 3.33 + 3.33 + 3.33 = 9.99 vs 10.

The numbers distributed to a cell (product and week) can’t be directly rounded to a given decimal place. If it’s rounded, then the precision can be lost and the numbers don’t add up to the correct value that is manually entered. To avoid this issue, a KPI can be configured to use precision rounding to ensure that the distributed values add up to the exact value manually entered.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note Use volume-conserving rounding only when required because its usage impacts system performance.

To resolve these issues and ensure more accurate results, Consumer Goods Cloud Trade Promotion Management uses the rounding feature on KPIs. The key benefits of rounding feature are:

- Values at the sub period or period level are rounded to the given precision.
- Rounded value is used in calculation and other processes such as writebacks.
- The calcHelper.round function isn’t required.

The calculation engine ensures that the sub period and period values are always rounded to the desired precision. That is, rounded sub period values add up to the rounded period value.

The rounded values depend on the configuration made in the Rounding section of the KPI definition. Based on these settings, here are a few possible scenarios.

  
| Rounding Order | Rounding Type | Description |
| --- | --- | --- |
| \- | None | No rounding |
| Default | No carry | Rounding is based on the value type of the KPI.![Rounding precision](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/rounding_precision_table_img.png) |
| Default | With carry | Each cell of the matrix of product or week values is rounded to the configured number of decimal places, with period values rounded first, followed by sub period values. The global carry values are considered. |
| Default | Without carry | Each cell of the matrix of product or week values is rounded to the configured number of decimal places, with period values rounded first, followed by sub period values. The global carry values aren’t considered. |
| Period then Subperiods | With carry | Values at the period level are rounded and calculated by considering global carry, and then the sub period values are rounded with local carry. |
| Period then Subperiods | No carry | Values at the period level are first rounded without considering carry, and then the values at the sub period level are rounded by considering local carry to add up to the period value. |
| Subperiods then Period | With carry | Values at the sub period level are first rounded considering global carry, and then merged with the period values. These period values are then rounded without carry. |
| Subperiods then Period | No carry | Values at the sub period levels are first rounded without considering carry, and then the values at the period level are calculated and rounded without carry. |

- **[Special Cases for Rounding Precision](https://help.salesforce.com/s/articleView?id=ind.concept_rounding_precision_special_cases.htm&release=264.0.0&type=5)**  
    Here are the special cases that are applicable in all scenarios.
- **[Example: Value Type Volume, Money, and None](https://help.salesforce.com/s/articleView?id=ind.concept_rounding_precision_default_volume_money_none.htm&release=264.0.0&type=5)**  
    Here’s an example with value type Volume, Money, and None.
- **[Example: Value Type Price and %](https://help.salesforce.com/s/articleView?id=ind.concept_rounding_precision_default_price_percent.htm&release=264.0.0&type=5)**  
    Here’s an example with value type Price and %.
- **[Example: Period Then Sub Periods](https://help.salesforce.com/s/articleView?id=ind.concept_rounding_precision_period_subperiods.htm&release=264.0.0&type=5)**  
    Here’s an example to explain how rounding is done for period then sub periods.
- **[Example: Sub Period Then Period](https://help.salesforce.com/s/articleView?id=ind.concept_rounding_precision_subperiod_period.htm&release=264.0.0&type=5)**  
    Here’s an example to explain how rounding is done for sub period then period.
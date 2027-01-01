---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d2afea67c524edc0da3e981e166a11e567eb5bf4059924ea476d7c5cff7c9dd
title: "Example: KPI Value Distribution When Edits For Months and Quarters is Enabled"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_distribution_of_edited_kpi_values_months_and_quarters.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_distribution_of_edited_kpi_values_months_and_quarters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c13ec99ca43f69a8fdd3e86463830dc1422f0764145fb3353d1173c8148d9bb
description: When you enter a manual KPI value at the month or quarter level, the system distributes it down to weeks and subperiods using the merge rule instead of the time aggregation rule.
products:
  - Consumer Goods
release: "264"
---
# Example: KPI Value Distribution When Edits For Months and Quarters is Enabled

When you enter a manual KPI value at the month or quarter level, the system distributes it down to weeks and subperiods using the merge rule instead of the time aggregation rule.

### Required Editions

When manual inputs are entered at a month, week, or quarter level, the values for edited KPIs are distributed down to the sub-period level.

The system uses the merge rule to combine values on the sub-period level to week, month, or quarter levels.

The time aggregation rule won't be used when edits for months and quarters is enabled

Manual inputs are then distributed down to subperiod levels for read KPIs and editable KPIs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note If edits for months and quarters is not enabled, editable KPIs values are distributed down to the week level.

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

When a week spans two different months, it is divided into subperiods, with each subperiod corresponding to a month. For example, if a week runs from Sunday to Saturday and the month changes on Wednesday, then Sunday through Wednesday constitutes one subperiod, while Thursday to Saturday forms another.

However, when a value is entered for a month, it influences only those weeks and subperiods that fall entirely within that month. This method ensures that monthly inputs do not alter the values of neighboring months.

![Aggregation Time Rule and Time Granularity is ignored when edits for months and quarters
is enabled](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Aggregation Time Rule and Time Granularity is ignored when edits for months and quarters is enabled

The editable KPI has this configuration.

 
| KPI Definition Field | Value |
| --- | --- |
| Distribution Type (Planning Hierarchy) | Equal |
| Distribution Type (Time) | Equal |
| Aggregation Rule | Avg |
| Aggregation Time Rule | Avg |
| Merge Rule | Equal |
| Total Calculation Rule | Sum |
| Time Granularity | Period |
| Time Scope | Shipment |

Here’s the time frame of the promotion.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:5%">
              <col style="width:5%">
              <col style="width:5%">
              <col style="width:5%">
              <col style="width:5%">
              <col style="width:5%">
              <col style="width:5%">
              <col style="width:5%">
              <col style="width:5%">
              <col style="width:5%">
              <col style="width:5%">
              <col style="width:5%">
              <col style="width:5%">
              <col style="width:5%">
              <col style="width:5%">
              <col style="width:5%">
              <col style="width:5%">
              <col style="width:5%">
              <col style="width:5%">
              <col style="width:5%">
            </colgroup>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="3" style="vertical-align:top;">
                  <strong>Week29</strong>
                </td>

                <td class="slds-cell-wrap" colspan="7" style="vertical-align:top;">
                  <strong>Week30</strong>
                </td>

                <td class="slds-cell-wrap" colspan="9" style="vertical-align:top;">
                  <strong>Week31</strong>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <strong>Week32</strong>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">1</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">2</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">3</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">1</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">2</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">3</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">4</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">5</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">6</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">7</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">1</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">2</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">3</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">4</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">5</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">6</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">7</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">8</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">9</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">1</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

                <td class="slds-cell-wrap" colspan="13" style="vertical-align:top;">
                  <strong>Shipment</strong>
                </td>

              </tr>
            </tbody>
          </table>

- The promotion has two tactics, Tactic1 and Tactic2. The total manual input for Tactic1 and Tactic2 is 100. Here’s how the values are distributed.
- Aggregation time rule and time granularity setting is ignored when the edits for months and quarters is enabled.
- Distribution across the time hierarchy is equal (merge rule), so the product total values are equally distributed across the participating weeks, considering the time frame of the KPI and the number of participating days in a week.
- A factor is calculated by dividing the product’s total value with the total number of days in the KPI time frame. This factor is then multiplied with the number of participating days in that week.
    - For week 30, the value at the Product1 level for Tactic1 is calculated as (33.33 /12) × 2 = 5.56.
    - For week 31, the value at the Product1 level for Tactic1 is calculated as (33.33 /12) × 9 = 25.00.
    - For week 32, the value at the Product1 level for Tactic1 is calculated as (33.33 /12) × 1 = 2.78.
- All the weekly values for Tactic1 and Tactic2 are calculated similarly, but week 29 isn’t considered because it’s not in the KPI time frame.

Here’s how the values are distributed.

     
|   | Total | Week 29 | Week 30 | Week 31 | Week 32 |
| --- | --- | --- | --- | --- | --- |
| KPI | 200 | — | 33.33 | 150.00 | 16.67 |
| Tactic1 | 100 | — | 16.67 | 75.00 | 8.33 |
| Product1 | 33.33 | — | 5.56 | 25.00 | 2.78 |
| Product2 | 33.33 | — | 5.56 | 25.00 | 2.78 |
| Product3 | 33.33 | — | 5.56 | 25.00 | 2.78 |
| Tactic2 | 100 | — | 16.67 | 75.00 | 8.33 |
| Product1 | 50 | — | 8.33 | 37.50 | 4.17 |
| Product2 | 50 | — | 8.33 | 37.50 | 4.17 |
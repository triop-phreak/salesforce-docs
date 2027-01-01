---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3239985effd06cfd5ee8a855e581d857cb58c051468a4cbbfb98d329978ddd02
title: "Example: Value Type Volume, Money, and None"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/concept_rounding_precision_default_volume_money_none.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.concept_rounding_precision_default_volume_money_none.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60ae6a5b8717d3bc9354ad61abb83c555ef05b673f671b1ad4b0787393c90471
description: Here’s an example with value type Volume, Money, and None.
products:
  - Consumer Goods
release: "264"
---
# Example: Value Type Volume, Money, and None

Here’s an example with value type Volume, Money, and None.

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

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Example ![Worked example showing PeriodCarry and PeriodCarryHelper values across three weeks, with period values, rounded values, and carry for the Volume, Money, and None value types](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/default_volume_money_none.png)

Period values in Editable PeriodCarry KPI are distributed to calculate sub period values of PeriodCarryHelper KPI using the week day share profile. The value type considered is Volume, Money, and None. The table shows the additional configurations that are considered:

  
| Configuration | PeriodCarry KPI | PeriodCarryHelper KPI |
| --- | --- | --- |
| Rounding Type | With carry | With carry |
| Rounding Order | Default | Default |
| Rounding Precision | 0 | 0 |
| Time Granularity | Period | Subperiod |

Here’s the sequence of execution.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d36052e158">Step No.</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d36052e161">Calculation step</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d36052e164">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Step No." class="slds-cell-wrap" style="vertical-align:top;" headers="d36052e158 ">1</td>

                <td data-label="Calculation step" class="slds-cell-wrap" style="vertical-align:top;" headers="d36052e161 ">Rounded values</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36052e164 ">The manual inputs for period values are rounded to the nearest value by
                  considering carry. Week(W) 1 &gt; Round (6.66) = 7, and similarly for W2 and
                  W3.</td>

              </tr>
              <tr class="">
                <td data-label="Step No." class="slds-cell-wrap" style="vertical-align:top;" headers="d36052e158 ">2</td>

                <td data-label="Calculation step" class="slds-cell-wrap" style="vertical-align:top;" headers="d36052e161 ">Period Carry</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36052e164 ">The carry values are determined based on the global carry used. The system
                  obtains a global carry based on the logic: (Value of the period before rounding) -
                  (value of the period after rounding). W1 &gt; Round (6.66) = 7, and similarly for W2
                  and W3.</td>

              </tr>
              <tr class="">
                <td data-label="Step No." class="slds-cell-wrap" style="vertical-align:top;" headers="d36052e158 ">3</td>

                <td data-label="Calculation step" class="slds-cell-wrap" style="vertical-align:top;" headers="d36052e161 ">Sub period values</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36052e164 ">
                  <p>For W1:</p>
                  <ul>
                    <li>Sub period 1: (Sum of the values of the first three days of the week as per
                      wee day share profile (WDSP)/Total value of WDSP) * Rounded period value of the
                      week = [(10+10+20) / 100] * 7 = 2.8</li>
                    <li>Sub period 2: (Sum of the values of the last four days of the week as per
                      WDSP/ Total value of WDSP) * Rounded period value of the week = [(10+20+20+10) /
                      100] * 7 = 4.2</li>
                  </ul>
                  <p style="margin-bottom:0;">Similarly, the system calculates the values for W2 and W3.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Step No." class="slds-cell-wrap" style="vertical-align:top;" headers="d36052e158 ">4</td>

                <td data-label="Calculation step" class="slds-cell-wrap" style="vertical-align:top;" headers="d36052e161 ">Rounded sub period values</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36052e164 ">
                  <p>The rounded sub period values are obtained by simply rounding the sub period
                    values. 2.8 is rounded to 3 for W1, 3.2 to 3 for W2, and 8 to 8 for W3.</p>
                  <p style="margin-bottom:0;">For the
                    other cells, the values are calculated by considering the carry, and then adding
                    it with the sub period value. Carry (-0.2) of the first segment is added with the
                    sub period value (4.2) to determine the rounded value of the sub period (-0.2 +
                    4.2 = 4, which is rounded to 4).</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Step No." class="slds-cell-wrap" style="vertical-align:top;" headers="d36052e158 ">5</td>

                <td data-label="Calculation step" class="slds-cell-wrap" style="vertical-align:top;" headers="d36052e161 ">Sub period Carry</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36052e164 ">
                  <p>The system obtains a local carry based on the logic: (Actual sub period values)
                    – (Rounded sub period values)</p>
                  <p>For W1:</p>
                  <ul>
                    <li>Sub period 1: 2.8 – 3 = -0.2</li>
                    <li>Sub period 2: 4.2 – 4 = 0.2. This carry is discarded for the last sub period
                      of the week.</li>
                  </ul>
                  <p style="margin-bottom:0;">Similarly, the system calculates values for W2 and W3.</p>
                </td>

              </tr>
            </tbody>
          </table>
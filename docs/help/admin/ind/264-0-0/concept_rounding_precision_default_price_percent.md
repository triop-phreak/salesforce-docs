---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 92be661152a4aef21eca4fc675abfc23705b50c57e60e9f731139fc4cfc4dcd2
title: "Example: Value Type Price and %"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/concept_rounding_precision_default_price_percent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.concept_rounding_precision_default_price_percent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7df051d9599acb678df177e5ae62b0b83e5c9e7c61c3f878a0e77a695ee1aab6
description: Here’s an example with value type Price and %.
products:
  - Consumer Goods
release: "264"
---
# Example: Value Type Price and %

Here’s an example with value type Price and %.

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

Example ![Default price percent](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/default_price_percent.png)

Period values in editable PeriodCarry KPI are distributed to calculate sub period values of PeriodCarryHelper KPI using the week day share profile. The value type considered is Price and %. The table shows the additional configurations that are considered:

  
| Configuration | PeriodCarry KPI | PeriodCarryHelper KPI |
| --- | --- | --- |
| Rounding Type | With carry | Without carry |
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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40296e158">Step No.</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40296e161">Calculation step</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40296e164">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Step No." class="slds-cell-wrap" style="vertical-align:top;" headers="d40296e158 ">1</td>

                <td data-label="Calculation step" class="slds-cell-wrap" style="vertical-align:top;" headers="d40296e161 ">Rounded values</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40296e164 ">The manual inputs of period values are rounded to the nearest value, by
                  considering carry. Week (W) 1 = Round (6.66) = 7 and similarly, for W2 and
                  W3.</td>

              </tr>
              <tr class="">
                <td data-label="Step No." class="slds-cell-wrap" style="vertical-align:top;" headers="d40296e158 ">2</td>

                <td data-label="Calculation step" class="slds-cell-wrap" style="vertical-align:top;" headers="d40296e161 ">Period Carry</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40296e164 ">The carry values are determined based on the global carry used. The system
                  obtains a global carry based on the logic: (Value of the period before rounding) -
                  (value of the period after rounding). W1 = 6.66 - 7 = -0.34 and similarly, for W2
                  and W3.</td>

              </tr>
              <tr class="">
                <td data-label="Step No." class="slds-cell-wrap" style="vertical-align:top;" headers="d40296e158 ">3</td>

                <td data-label="Calculation step" class="slds-cell-wrap" style="vertical-align:top;" headers="d40296e161 ">Sub period values</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40296e164 ">
                  <p>The sub period values are same as the rounded period values. That is, the
                    period values are copied into each sub period.</p>
                  <p>For W1, W2, and W3, the values are
                    7, 8, and 8 respectively.</p>
                  <p style="margin-bottom:0;">The rounded sub period values are same as the sub
                    period values. So, for W1, W2, and W3, the values are 7, 8, and 8
                    respectively.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Step No." class="slds-cell-wrap" style="vertical-align:top;" headers="d40296e158 ">4</td>

                <td data-label="Calculation step" class="slds-cell-wrap" style="vertical-align:top;" headers="d40296e161 ">Sub period Carry</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40296e164 ">No carry is generated as the values before and after rounding are the
                  same.</td>

              </tr>
            </tbody>
          </table>
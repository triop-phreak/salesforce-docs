---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6bfaf29baa8cb0970edfc237fa6ddca3410b14cc5d18f01ac1149fecefdfdca
title: "Examples: KPI Value Distribution"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_reference_kpi_distribution_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_reference_kpi_distribution_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 70cb3dadbb2df974bb39c9c04cb32496e1eb5baa915ea93155e56313e8e8c7ab
description: These example show how KPI values are distributed over planning hierarchy and time.
products:
  - Consumer Goods
release: "264"
---
# Examples: KPI Value Distribution

These example show how KPI values are distributed over planning hierarchy and time.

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

Example

An editable KPI has this configuration:

 
| KPI Definition Field | Value |
| --- | --- |
| Distribution Order | Planning Hierarchy -> Time |
| Distribution Type (Planning Hierarchy) | Copy |
| Distribution Type (Time) | Copy |
| Edit Mode | Total |
| Aggregation Rule | Avg |
| Total Calculation Rule | Avg |
| Merge Rule | Avg |
| Object Scope | Promotion |
| Time Scope | Complete |
| Round | 1 |

When 20 is entered in the Total column at the KPI level, here's how the values are distributed.

- The values are copied to the Total column at the product hierarchy levels.
- The total values at the product level are copied to the subweeks included in the promotion.
- The values of subweeks within each promotion week are merged based on the KPI’s merge rule to arrive at the weekly values at the product level.
- The total value is calculated at the product level by applying the KPI’s total calculation rule to the weekly values.
- The weekly values are aggregated to the higher levels of the product hierarchy using the KPI’s aggregation rule.
- The total values at the higher levels of hierarchy are calculated by applying the KPI’s aggregation rule to the total values at the lower levels.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d19051e270">&nbsp;</th>
                <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d19051e272">Total</th>
                <th scope="colgroup" class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" id="d19051e275">Week 1</th>
                <th scope="colgroup" class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" id="d19051e278">Week 2</th>
                <th scope="colgroup" class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" id="d19051e281">Week 3</th>
                <th scope="colgroup" class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" id="d19051e285">Week 4</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" headers="d19051e270 d19051e272 ">Days</td>

                <td data-label="Week 1" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e275 ">1</td>

                <td data-label="Week 2" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e275 ">2</td>

                <td data-label="Week 3" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e275 ">3</td>

                <td data-label="Week 4" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e275 ">4</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e275 ">5</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e275 ">6</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e278 ">1</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e278 ">2</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e278 ">3</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e278 ">4</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e278 ">5</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e278 ">6</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e278 ">7</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e281 ">1</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e281 ">2</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e281 ">3</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e281 ">4</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e281 ">5</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e281 ">6</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e281 ">7</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e285 ">1</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e285 ">2</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e285 ">3</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e285 ">4</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e285 ">5</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e285 ">6</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e285 ">7</td>

              </tr>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e270 ">KPI</td>

                <td data-label="Total" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e272 ">20</td>

                <td data-label="Week 1" class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" headers="d19051e275 ">20</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e278 ">20</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e281 ">20</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e285 ">20</td>

              </tr>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e270 ">Category 1</td>

                <td data-label="Total" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e272 ">20</td>

                <td data-label="Week 1" class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" headers="d19051e275 ">20</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e278 ">20</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e281 ">20</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e285 ">20</td>

              </tr>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" rowspan="2" style="text-align:center;vertical-align:top;" headers="d19051e270 ">Product 1</td>

                <td data-label="Total" class="slds-cell-wrap" rowspan="2" style="text-align:center;vertical-align:top;" headers="d19051e272 ">20</td>

                <td data-label="Week 1" class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" headers="d19051e275 ">20</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e278 ">20</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e281 ">20</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e285 ">20</td>

              </tr>
              <tr class="">
                <td data-label="Week 1" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e275 ">20</td>

                <td data-label="Week 2" class="slds-cell-wrap" colspan="5" style="text-align:center;vertical-align:top;" headers="d19051e275 ">20</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e278 ">20</td>

                <td class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" headers="d19051e278 ">20</td>

                <td class="slds-cell-wrap" colspan="4" style="text-align:center;vertical-align:top;" headers="d19051e281 ">20</td>

                <td class="slds-cell-wrap" colspan="3" style="text-align:center;vertical-align:top;" headers="d19051e281 ">20</td>

                <td class="slds-cell-wrap" colspan="3" style="text-align:center;vertical-align:top;" headers="d19051e285 ">20</td>

                <td class="slds-cell-wrap" colspan="4" style="text-align:center;vertical-align:top;" headers="d19051e285 ">20</td>

              </tr>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" rowspan="2" style="text-align:center;vertical-align:top;" headers="d19051e270 ">Product 2</td>

                <td data-label="Total" class="slds-cell-wrap" rowspan="2" style="text-align:center;vertical-align:top;" headers="d19051e272 ">20</td>

                <td data-label="Week 1" class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" headers="d19051e275 ">20</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e278 ">20</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e281 ">20</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e285 ">20</td>

              </tr>
              <tr class="">
                <td data-label="Week 1" class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" headers="d19051e275 ">20</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e278 ">20</td>

                <td class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" headers="d19051e278 ">20</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e281 ">20</td>

                <td class="slds-cell-wrap" colspan="3" style="text-align:center;vertical-align:top;" headers="d19051e285 ">20</td>

                <td class="slds-cell-wrap" colspan="4" style="text-align:center;vertical-align:top;" headers="d19051e285 ">20</td>

              </tr>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e270 ">Category 2</td>

                <td data-label="Total" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e272 ">20</td>

                <td data-label="Week 1" class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" headers="d19051e275 ">20</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e278 ">20</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e281 ">20</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e285 ">20</td>

              </tr>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" rowspan="2" style="text-align:center;vertical-align:top;" headers="d19051e270 ">Product 3</td>

                <td data-label="Total" class="slds-cell-wrap" rowspan="2" style="text-align:center;vertical-align:top;" headers="d19051e272 ">20</td>

                <td data-label="Week 1" class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" headers="d19051e275 ">20</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e278 ">20</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e281 ">20</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e285 ">20</td>

              </tr>
              <tr class="">
                <td data-label="Week 1" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e275 ">20</td>

                <td data-label="Week 2" class="slds-cell-wrap" colspan="5" style="text-align:center;vertical-align:top;" headers="d19051e275 ">20</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e278 ">20</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e281 ">20</td>

                <td class="slds-cell-wrap" colspan="3" style="text-align:center;vertical-align:top;" headers="d19051e285 ">20</td>

                <td class="slds-cell-wrap" colspan="4" style="text-align:center;vertical-align:top;" headers="d19051e285 ">20</td>

              </tr>
            </tbody>
          </table>

In this example, if the merge rule is set to Sum, the distributed weekly values are overwritten by the sum of the subperiod values. Ensure that the merge rule, total calculation rule, and aggregation rule are configured appropriately to avoid undesirable results.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Example

An editable KPI has this configuration:

 
| KPI Definition Field | Value |
| --- | --- |
| Distribution Order | Planning Hierarchy -> Time |
| Distribution Type (Planning Hierarchy) | Equal |
| Distribution Type (Time) | Equal |
| Edit Mode | Total |
| Aggregation Rule | Sum |
| Total Calculation Rule | Sum |
| Merge Rule | Sum |
| Object Scope | Promotion |
| Time Scope | Complete |
| Round | 1 |

When 400 is entered in the Total column at the KPI level, here's how the values are distributed.

- The values are equally distributed across the planning hierarchy, so each category has a total value of 200. From the category, the total value is equally distributed to the category’s products.
- The total values at the product level are distributed to the subweeks using the equal distribution method. Each subweek gets a value calculated as (Total value at the product level / Total number of days in the promotion) × Number of days in the subweek included in the promotion. For example, from the total value of 200 that is distributed to Product 3, the value of the second split of week 1 is calculated as (200 / 27) × 5 = 37.0.
- The values of subweeks within each promotion week are merged based on the KPI’s merge rule to calculate the weekly values at the product levels.
- The total value is calculated at the product level by applying the KPI’s total calculation rule to the weekly values.
- The weekly values are aggregated to the higher levels of the product hierarchy using the KPI’s aggregation rule.
- The total values at the higher levels of hierarchy are calculated by applying the KPI’s aggregation rule to the total values at the lower levels.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d19051e813">&nbsp;</th>
                <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d19051e815">Total</th>
                <th scope="colgroup" class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" id="d19051e818">Week 1</th>
                <th scope="colgroup" class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" id="d19051e821">Week 2</th>
                <th scope="colgroup" class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" id="d19051e824">Week 3</th>
                <th scope="colgroup" class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" id="d19051e828">Week 4</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" headers="d19051e813 d19051e815 ">Days</td>

                <td data-label="Week 1" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e818 ">1</td>

                <td data-label="Week 2" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e818 ">2</td>

                <td data-label="Week 3" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e818 ">3</td>

                <td data-label="Week 4" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e818 ">4</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e818 ">5</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e818 ">6</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e821 ">1</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e821 ">2</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e821 ">3</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e821 ">4</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e821 ">5</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e821 ">6</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e821 ">7</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e824 ">1</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e824 ">2</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e824 ">3</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e824 ">4</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e824 ">5</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e824 ">6</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e824 ">7</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e828 ">1</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e828 ">2</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e828 ">3</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e828 ">4</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e828 ">5</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e828 ">6</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e828 ">7</td>

              </tr>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e813 ">KPI</td>

                <td data-label="Total" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e815 ">(4-0-0)</td>

                <td data-label="Week 1" class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" headers="d19051e818 ">88.8</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e821 ">103.7</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e824 ">103.7</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e828 ">103.8</td>

              </tr>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e813 ">Category 1</td>

                <td data-label="Total" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e815 ">20-0</td>

                <td data-label="Week 1" class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" headers="d19051e818 ">44.4</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e821 ">51.8</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e824 ">51.8</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e828 ">52</td>

              </tr>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" rowspan="2" style="text-align:center;vertical-align:top;" headers="d19051e813 ">Product 1</td>

                <td data-label="Total" class="slds-cell-wrap" rowspan="2" style="text-align:center;vertical-align:top;" headers="d19051e815 ">10-0</td>

                <td data-label="Week 1" class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" headers="d19051e818 ">22.2</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e821 ">25.9</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e824 ">25.9</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e828 ">26</td>

              </tr>
              <tr class="">
                <td data-label="Week 1" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e818 ">3-.7</td>

                <td data-label="Week 2" class="slds-cell-wrap" colspan="5" style="text-align:center;vertical-align:top;" headers="d19051e818 ">18.5</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e821 ">3-.7</td>

                <td class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" headers="d19051e821 ">22.2</td>

                <td class="slds-cell-wrap" colspan="4" style="text-align:center;vertical-align:top;" headers="d19051e824 ">14.8</td>

                <td class="slds-cell-wrap" colspan="3" style="text-align:center;vertical-align:top;" headers="d19051e824 ">11.1</td>

                <td class="slds-cell-wrap" colspan="3" style="text-align:center;vertical-align:top;" headers="d19051e828 ">11.2</td>

                <td class="slds-cell-wrap" colspan="4" style="text-align:center;vertical-align:top;" headers="d19051e828 ">14.8</td>

              </tr>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" rowspan="2" style="text-align:center;vertical-align:top;" headers="d19051e813 ">Product 2</td>

                <td data-label="Total" class="slds-cell-wrap" rowspan="2" style="text-align:center;vertical-align:top;" headers="d19051e815 ">10-0</td>

                <td data-label="Week 1" class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" headers="d19051e818 ">22.2</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e821 ">25.9</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e824 ">25.9</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e828 ">26</td>

              </tr>
              <tr class="">
                <td data-label="Week 1" class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" headers="d19051e818 ">22.2</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e821 ">3-.7</td>

                <td class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" headers="d19051e821 ">22.2</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e824 ">25.9</td>

                <td class="slds-cell-wrap" colspan="3" style="text-align:center;vertical-align:top;" headers="d19051e828 ">11.2</td>

                <td class="slds-cell-wrap" colspan="4" style="text-align:center;vertical-align:top;" headers="d19051e828 ">14.8</td>

              </tr>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e813 ">Category 2</td>

                <td data-label="Total" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e815 ">20-0</td>

                <td data-label="Week 1" class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" headers="d19051e818 ">44.4</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e821 ">51.9</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e824 ">51.9</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e828 ">51.8</td>

              </tr>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" rowspan="2" style="text-align:center;vertical-align:top;" headers="d19051e813 ">Product 3</td>

                <td data-label="Total" class="slds-cell-wrap" rowspan="2" style="text-align:center;vertical-align:top;" headers="d19051e815 ">20-0</td>

                <td data-label="Week 1" class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" headers="d19051e818 ">44.4</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e821 ">51.9</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e824 ">51.9</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e828 ">51.8</td>

              </tr>
              <tr class="">
                <td data-label="Week 1" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e818 ">7.-4</td>

                <td data-label="Week 2" class="slds-cell-wrap" colspan="5" style="text-align:center;vertical-align:top;" headers="d19051e818 ">37</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e821 ">51.9</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e824 ">51.9</td>

                <td class="slds-cell-wrap" colspan="3" style="text-align:center;vertical-align:top;" headers="d19051e828 ">22.2</td>

                <td class="slds-cell-wrap" colspan="4" style="text-align:center;vertical-align:top;" headers="d19051e828 ">29.6</td>

              </tr>
            </tbody>
          </table>

The subweek values aren’t visible in the Promotion Summary Sheet but are shown here to illustrate how values are distributed.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Example

An editable KPI has this configuration:

 
| KPI Definition Field | Value |
| --- | --- |
| Distribution Order | Planning Hierarchy -> Time |
| Distribution Type (Planning Hierarchy) | Metric |
| Distribution Type (Time) | Metric |
| Distribution (Time) | Base Price |
| Distribution (Planning Hierarchy) | Incremental Volume |
| Edit Mode | Total |
| Aggregation Rule | Sum |
| Total Calculation Rule | Sum |
| Merge Rule | Sum |
| Object Scope | Promotion |
| Time Scope | Complete |
| Round | 1 |

Here are the values of the metric KPIs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d19051e1353">&nbsp;</th>
                <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d19051e1355">Total</th>
                <th scope="colgroup" class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" id="d19051e1358">Week 1</th>
                <th scope="colgroup" class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" id="d19051e1361">Week 2</th>
                <th scope="colgroup" class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" id="d19051e1364">Week 3</th>
                <th scope="colgroup" class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" id="d19051e1368">Week 4</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" headers="d19051e1353 d19051e1355 ">Days</td>

                <td data-label="Week 1" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1358 ">1</td>

                <td data-label="Week 2" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1358 ">2</td>

                <td data-label="Week 3" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1358 ">3</td>

                <td data-label="Week 4" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1358 ">4</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1358 ">5</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1358 ">6</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1361 ">1</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1361 ">2</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1361 ">3</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1361 ">4</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1361 ">5</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1361 ">6</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1361 ">7</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1364 ">1</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1364 ">2</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1364 ">3</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1364 ">4</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1364 ">5</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1364 ">6</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1364 ">7</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1368 ">1</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1368 ">2</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1368 ">3</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1368 ">4</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1368 ">5</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1368 ">6</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1368 ">7</td>

              </tr>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1353 ">Base Price</td>

                <td data-label="Total" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1355 ">36</td>

                <td data-label="Week 1" class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" headers="d19051e1358 ">10</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e1361 ">8</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e1364 ">12</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e1368 ">6</td>

              </tr>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1353 ">Category 1</td>

                <td data-label="Total" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1355 ">36</td>

                <td data-label="Week 1" class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" headers="d19051e1358 ">10</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e1361 ">8</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e1364 ">12</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e1368 ">6</td>

              </tr>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1353 ">Brand</td>

                <td data-label="Total" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1355 ">36</td>

                <td data-label="Week 1" class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" headers="d19051e1358 ">10</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e1361 ">8</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e1364 ">12</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e1368 ">6</td>

              </tr>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" rowspan="2" style="text-align:center;vertical-align:top;" headers="d19051e1353 ">Product 1</td>

                <td data-label="Total" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1355 ">17</td>

                <td data-label="Week 1" class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" headers="d19051e1358 ">3</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e1361 ">5</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e1364 ">6</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e1368 ">3</td>

              </tr>
              <tr class="">
                <td data-label="Total" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1355 ">&nbsp;</td>

                <td data-label="Week 1" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1358 ">1</td>

                <td data-label="Week 2" class="slds-cell-wrap" colspan="5" style="text-align:center;vertical-align:top;" headers="d19051e1358 ">2</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1361 ">1</td>

                <td class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" headers="d19051e1361 ">4</td>

                <td class="slds-cell-wrap" colspan="4" style="text-align:center;vertical-align:top;" headers="d19051e1364 ">4</td>

                <td class="slds-cell-wrap" colspan="3" style="text-align:center;vertical-align:top;" headers="d19051e1364 ">2</td>

                <td class="slds-cell-wrap" colspan="3" style="text-align:center;vertical-align:top;" headers="d19051e1368 ">1</td>

                <td class="slds-cell-wrap" colspan="4" style="text-align:center;vertical-align:top;" headers="d19051e1368 ">2</td>

              </tr>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" rowspan="2" style="text-align:center;vertical-align:top;" headers="d19051e1353 ">Product 2</td>

                <td data-label="Total" class="slds-cell-wrap" rowspan="2" style="text-align:center;vertical-align:top;" headers="d19051e1355 ">19</td>

                <td data-label="Week 1" class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" headers="d19051e1358 ">7</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e1361 ">3</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e1364 ">6</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e1368 ">3</td>

              </tr>
              <tr class="">
                <td data-label="Week 1" class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" headers="d19051e1358 ">7</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1361 ">1</td>

                <td class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" headers="d19051e1361 ">2</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e1364 ">6</td>

                <td class="slds-cell-wrap" colspan="3" style="text-align:center;vertical-align:top;" headers="d19051e1368 ">1</td>

                <td class="slds-cell-wrap" colspan="4" style="text-align:center;vertical-align:top;" headers="d19051e1368 ">2</td>

              </tr>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1353 ">Category 2</td>

                <td data-label="Total" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1355 ">0</td>

                <td data-label="Week 1" class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" headers="d19051e1358 ">0</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e1361 ">0</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e1364 ">0</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e1368 ">0</td>

              </tr>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1353 ">Product 3</td>

                <td data-label="Total" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1355 ">0</td>

                <td data-label="Week 1" class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" headers="d19051e1358 ">0</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e1361 ">0</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e1364 ">0</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e1368 ">0</td>

              </tr>
            </tbody>
          </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d19051e1747">&nbsp;</th>
                <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d19051e1749">Total</th>
                <th scope="colgroup" class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" id="d19051e1752">Week 1</th>
                <th scope="colgroup" class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" id="d19051e1755">Week 2</th>
                <th scope="colgroup" class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" id="d19051e1758">Week 3</th>
                <th scope="colgroup" class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" id="d19051e1762">Week 4</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" headers="d19051e1747 d19051e1749 ">Days</td>

                <td data-label="Week 1" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1752 ">1</td>

                <td data-label="Week 2" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1752 ">2</td>

                <td data-label="Week 3" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1752 ">3</td>

                <td data-label="Week 4" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1752 ">4</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1752 ">5</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1752 ">6</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1755 ">1</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1755 ">2</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1755 ">3</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1755 ">4</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1755 ">5</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1755 ">6</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1755 ">7</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1758 ">1</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1758 ">2</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1758 ">3</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1758 ">4</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1758 ">5</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1758 ">6</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1758 ">7</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1762 ">1</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1762 ">2</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1762 ">3</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1762 ">4</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1762 ">5</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1762 ">6</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1762 ">7</td>

              </tr>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1747 ">Incremental Volume</td>

                <td data-label="Total" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1749 ">80-0</td>

                <td data-label="Week 1" class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" headers="d19051e1752 ">200</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e1755 ">200</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e1758 ">200</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e1762 ">200</td>

              </tr>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1747 ">Category 1</td>

                <td data-label="Total" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1749 ">80-0</td>

                <td data-label="Week 1" class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" headers="d19051e1752 ">200</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e1755 ">200</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e1758 ">200</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e1762 ">200</td>

              </tr>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1747 ">Brand</td>

                <td data-label="Total" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1749 ">80-0</td>

                <td data-label="Week 1" class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" headers="d19051e1752 ">200</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e1755 ">200</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e1758 ">200</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e1762 ">200</td>

              </tr>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" rowspan="2" style="text-align:center;vertical-align:top;" headers="d19051e1747 ">Product 1</td>

                <td data-label="Total" class="slds-cell-wrap" rowspan="2" style="text-align:center;vertical-align:top;" headers="d19051e1749 ">40-0</td>

                <td data-label="Week 1" class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" headers="d19051e1752 ">100</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e1755 ">100</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e1758 ">100</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e1762 ">100</td>

              </tr>
              <tr class="">
                <td data-label="Week 1" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1752 ">14-.3</td>

                <td data-label="Week 2" class="slds-cell-wrap" colspan="5" style="text-align:center;vertical-align:top;" headers="d19051e1752 ">85.7</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1755 ">14-.3</td>

                <td class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" headers="d19051e1755 ">85.7</td>

                <td class="slds-cell-wrap" colspan="3" style="text-align:center;vertical-align:top;" headers="d19051e1758 ">57.1</td>

                <td class="slds-cell-wrap" colspan="4" style="text-align:center;vertical-align:top;" headers="d19051e1758 ">42.9</td>

                <td class="slds-cell-wrap" colspan="3" style="text-align:center;vertical-align:top;" headers="d19051e1762 ">42.9</td>

                <td class="slds-cell-wrap" colspan="4" style="text-align:center;vertical-align:top;" headers="d19051e1762 ">57.1</td>

              </tr>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" rowspan="2" style="text-align:center;vertical-align:top;" headers="d19051e1747 ">Product 2</td>

                <td data-label="Total" class="slds-cell-wrap" rowspan="2" style="text-align:center;vertical-align:top;" headers="d19051e1749 ">40-0</td>

                <td data-label="Week 1" class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" headers="d19051e1752 ">100</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e1755 ">100</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e1758 ">100</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e1762 ">100</td>

              </tr>
              <tr class="">
                <td data-label="Week 1" class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" headers="d19051e1752 ">100</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1755 ">14-.3</td>

                <td class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" headers="d19051e1755 ">85.7</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e1758 ">100</td>

                <td class="slds-cell-wrap" colspan="3" style="text-align:center;vertical-align:top;" headers="d19051e1762 ">42.9</td>

                <td class="slds-cell-wrap" colspan="4" style="text-align:center;vertical-align:top;" headers="d19051e1762 ">57.1</td>

              </tr>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1747 ">Category 2</td>

                <td data-label="Total" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1749 ">0</td>

                <td data-label="Week 1" class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" headers="d19051e1752 ">0</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e1755 ">0</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e1758 ">0</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e1762 ">0</td>

              </tr>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1747 ">Product 3</td>

                <td data-label="Total" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e1749 ">0</td>

                <td data-label="Week 1" class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" headers="d19051e1752 ">0</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e1755 ">0</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e1758 ">0</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e1762 ">0</td>

              </tr>
            </tbody>
          </table>

When 5760 is entered in the Total column at the KPI level, here's how the values are distributed.

- The values are distributed across weeks using Base Price as a metric. Factor is calculated by dividing the manual input (5760) by the corresponding value in the Base Price KPI (36). The weekly values are calculated by multiplying the weekly values of the Base Price KPI with this factor. For example, the value of the week 1 cell at the KPI level is calculated as (5760 / 36) × 10 = 1600.
- After the total value is distributed across weeks, each weekly value is distributed across the planning hierarchy using Incremental Volume as the metric.
- The weekly value of each week is further distributed to subweeks using Base Price as the metric.
- The values of subweeks within each promotion week are merged based on the KPI’s merge rule to calculate the weekly values at the product levels.
- The total value is calculated at the product level by applying the KPI’s total calculation rule to the weekly values.
- The weekly values are aggregated to the higher levels of the product hierarchy using the KPI’s aggregation rule.
- The total values at the higher levels of the hierarchy are calculated by applying the KPI’s aggregation rule to the total values at the lower levels.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
              <col style="width:3.4482758620689653%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d19051e2168">&nbsp;</th>
                <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d19051e2170">Total</th>
                <th scope="colgroup" class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" id="d19051e2173">Week 1</th>
                <th scope="colgroup" class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" id="d19051e2176">Week 2</th>
                <th scope="colgroup" class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" id="d19051e2179">Week 3</th>
                <th scope="colgroup" class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" id="d19051e2183">Week 4</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" headers="d19051e2168 d19051e2170 ">Days</td>

                <td data-label="Week 1" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e2173 ">1</td>

                <td data-label="Week 2" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e2173 ">2</td>

                <td data-label="Week 3" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e2173 ">3</td>

                <td data-label="Week 4" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e2173 ">4</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e2173 ">5</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e2173 ">6</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e2176 ">1</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e2176 ">2</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e2176 ">3</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e2176 ">4</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e2176 ">5</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e2176 ">6</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e2176 ">7</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e2179 ">1</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e2179 ">2</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e2179 ">3</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e2179 ">4</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e2179 ">5</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e2179 ">6</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e2179 ">7</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e2183 ">1</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e2183 ">2</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e2183 ">3</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e2183 ">4</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e2183 ">5</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e2183 ">6</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e2183 ">7</td>

              </tr>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e2168 ">KPI</td>

                <td data-label="Total" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e2170 ">57–60</td>

                <td data-label="Week 1" class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" headers="d19051e2173 ">1600</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e2176 ">1280</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e2179 ">1920</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e2183 ">960</td>

              </tr>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e2168 ">Category 1</td>

                <td data-label="Total" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e2170 ">57–60</td>

                <td data-label="Week 1" class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" headers="d19051e2173 ">1600</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e2176 ">1280</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e2179 ">1920</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e2183 ">960</td>

              </tr>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e2168 ">Brand</td>

                <td data-label="Total" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e2170 ">57–60</td>

                <td data-label="Week 1" class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" headers="d19051e2173 ">1600</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e2176 ">1280</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e2179 ">1920</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e2183 ">960</td>

              </tr>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" rowspan="2" style="text-align:center;vertical-align:top;" headers="d19051e2168 ">Product 1</td>

                <td data-label="Total" class="slds-cell-wrap" rowspan="2" style="text-align:center;vertical-align:top;" headers="d19051e2170 ">28–80</td>

                <td data-label="Week 1" class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" headers="d19051e2173 ">800</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e2176 ">640</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e2179 ">960</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e2183 ">480</td>

              </tr>
              <tr class="">
                <td data-label="Week 1" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e2173 ">26–6.7</td>

                <td data-label="Week 2" class="slds-cell-wrap" colspan="5" style="text-align:center;vertical-align:top;" headers="d19051e2173 ">533.3</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e2176 ">12-8</td>

                <td class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" headers="d19051e2176 ">512</td>

                <td class="slds-cell-wrap" colspan="4" style="text-align:center;vertical-align:top;" headers="d19051e2179 ">640</td>

                <td class="slds-cell-wrap" colspan="3" style="text-align:center;vertical-align:top;" headers="d19051e2179 ">320</td>

                <td class="slds-cell-wrap" colspan="3" style="text-align:center;vertical-align:top;" headers="d19051e2183 ">160</td>

                <td class="slds-cell-wrap" colspan="4" style="text-align:center;vertical-align:top;" headers="d19051e2183 ">320</td>

              </tr>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" rowspan="2" style="text-align:center;vertical-align:top;" headers="d19051e2168 ">Product 2</td>

                <td data-label="Total" class="slds-cell-wrap" rowspan="2" style="text-align:center;vertical-align:top;" headers="d19051e2170 ">28–80</td>

                <td data-label="Week 1" class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" headers="d19051e2173 ">800</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e2176 ">640</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e2179 ">960</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e2183 ">480</td>

              </tr>
              <tr class="">
                <td data-label="Week 1" class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" headers="d19051e2173 ">800</td>

                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e2176 ">21-3.-3</td>

                <td class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" headers="d19051e2176 ">426.7</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e2179 ">960</td>

                <td class="slds-cell-wrap" colspan="3" style="text-align:center;vertical-align:top;" headers="d19051e2183 ">160</td>

                <td class="slds-cell-wrap" colspan="4" style="text-align:center;vertical-align:top;" headers="d19051e2183 ">320</td>

              </tr>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e2168 ">Category 2</td>

                <td data-label="Total" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e2170 ">0</td>

                <td data-label="Week 1" class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" headers="d19051e2173 ">0</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e2176 ">0</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e2179 ">0</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e2183 ">0</td>

              </tr>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e2168 ">Product 3</td>

                <td data-label="Total" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d19051e2170 ">0</td>

                <td data-label="Week 1" class="slds-cell-wrap" colspan="6" style="text-align:center;vertical-align:top;" headers="d19051e2173 ">0</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e2176 ">0</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e2179 ">0</td>

                <td class="slds-cell-wrap" colspan="7" style="text-align:center;vertical-align:top;" headers="d19051e2183 ">0</td>

              </tr>
            </tbody>
          </table>

The subweek values aren’t visible in the Promotion Summary Sheet but are shown here to illustrate how values are distributed.
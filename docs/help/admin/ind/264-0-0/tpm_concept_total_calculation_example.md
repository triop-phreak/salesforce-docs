---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 300490e1a41a60fa681ebb14634995bfcfaa87996b5c9ab3cb00cf2c34576107
title: Examples How Total Value of KPIs are Calculated
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_total_calculation_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_total_calculation_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0caec69612bddd516aef3d55f2a08003200e257092ec0e46334de49117611c20
description: Understand how total values are calculated in a promotion summary sheet or account plan.
products:
  - Consumer Goods
release: "264"
---
# Examples How Total Value of KPIs are Calculated

Understand how total values are calculated in a promotion summary sheet or account plan.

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

![Calculating KPI Values](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Calculating KPI Values

Here’s how KPI values are calculated.

- The total values at product level are calculated using the KPI’s total calculation rule, which is set to Avg.
- The weekly values are aggregated to the tactic and KPI levels using the KPI’s aggregation rule, which is set to Sum.
- The total values are calculated by applying the aggregation rule to the total values at the product level.

    
| KPI | Total | Week 1 | Week 2 | Week 3 |
| --- | --- | --- | --- | --- |
| Sample KPI | 200 | 170 | 20 | 210 |
| Tactic 1 | 50 | 40 | 20 | 40 |
| Product 1 | 15 | 10 | 20 | \- |
| Product 2 | 35 | 30 | \- | 40 |
| Tactic 2 | 150 | 130 | \- | 170 |
| Product 2 | 75 | 60 | \- | 90 |
| Product 3 | 75 | 70 | \- | 80 |

![Effects of Time Granularity](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Effects of Time Granularity The Base Revenue KPI is configured in three different ways to show how time granularity and the total calculation rule affects the calculation.

     
| KPI | Time Granularity | KPI Type | Merge Rule | Total Calculation Rule | Formula |
| --- | --- | --- | --- | --- | --- |
| Baseline | subperiod | Read | Sum | Sum | — |
| Base Price | subperiod | Read | Average | Average | — |
| Base Revenue 1 | subperiod | Calculated | Sum | Sum | Baseline × Base Price |
| Base Revenue 2 | subperiod | Calculated | Sum | Formula | Baseline × Base Price |
| Base Revenue 3 | Period | Calculated | — | Sum | Baseline × Base Price |

In this table, week 1 is divided into four subperiods, and week 2 is divided in to two subperiods.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:14.285714285714285%">
              <col style="width:14.285714285714285%">
              <col style="width:14.285714285714285%">
              <col style="width:14.285714285714285%">
              <col style="width:14.285714285714285%">
              <col style="width:14.285714285714285%">
              <col style="width:14.285714285714285%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17726e346">KPI</th>
                <th scope="colgroup" class="slds-cell-wrap" colspan="4" style="vertical-align:top;" id="d17726e348">Week 1</th>
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d17726e350">Week 2</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="KPI" class="slds-cell-wrap" style="vertical-align:top;" headers="d17726e346 ">Baseline</td>
                <td data-label="Week 1" class="slds-cell-wrap" style="vertical-align:top;" headers="d17726e348 ">10</td>
                <td data-label="Week 2" class="slds-cell-wrap" style="vertical-align:top;" headers="d17726e348 ">20</td>
                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17726e348 ">80</td>
                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17726e348 ">40</td>
                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17726e350 ">50</td>
                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17726e350 ">50</td>
              </tr>
              <tr class="">
                <td data-label="KPI" class="slds-cell-wrap" style="vertical-align:top;" headers="d17726e346 ">Base Price</td>
                <td data-label="Week 1" class="slds-cell-wrap" style="vertical-align:top;" headers="d17726e348 ">1</td>
                <td data-label="Week 2" class="slds-cell-wrap" style="vertical-align:top;" headers="d17726e348 ">1</td>
                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17726e348 ">1</td>
                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17726e348 ">2</td>
                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17726e350 ">2</td>
                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17726e350 ">2</td>
              </tr>
            </tbody>
          </table>

Here’s how the weekly and total values of base revenue and base price are calculated.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:14.716270308453025%">
              <col style="width:12.361667059100542%">
              <col style="width:12.361667059100542%">
              <col style="width:12.361667059100542%">
              <col style="width:0.19621693744604035%">
              <col style="width:14.716270308453025%">
              <col style="width:13.735185621222822%">
              <col style="width:18.248175182481752%">
              <col style="width:1.3028804646417078%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d17726e398">KPI</th>
                <th scope="colgroup" class="slds-cell-wrap" colspan="4" style="text-align:center;vertical-align:top;" id="d17726e400">Week 1</th>
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17726e402">Week 2</th>
                <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d17726e404">Total</th>
                <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d17726e406">Comments</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="KPI" class="slds-cell-wrap" rowspan="2" style="text-align:left;vertical-align:top;" headers="d17726e398 ">Baseline</td>
                <td data-label="Week 1" class="slds-cell-wrap" colspan="4" style="text-align:center;vertical-align:top;" headers="d17726e400 ">150</td>
                <td class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" headers="d17726e402 ">100</td>
                <td class="slds-cell-wrap" rowspan="2" style="text-align:center;vertical-align:top;" headers="d17726e404 ">250</td>
                <td class="slds-cell-wrap" rowspan="2" style="text-align:left;vertical-align:top;" headers="d17726e406 ">
                  <ul>
                    <li>The subperiod values are added to calculate the weekly values.</li>
                    <li>The weekly values are added to calculate the total baseline value</li>
                  </ul>
                </td>
              </tr>
              <tr class="">
                <td data-label="Week 1" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d17726e400 ">10</td>
                <td data-label="Week 2" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d17726e400 ">20</td>
                <td data-label="Total" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d17726e400 ">80</td>
                <td data-label="Comments" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d17726e400 ">40</td>
                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d17726e402 ">50</td>
                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d17726e402 ">50</td>
              </tr>
              <tr class="">
                <td data-label="KPI" class="slds-cell-wrap" rowspan="2" style="text-align:left;vertical-align:top;" headers="d17726e398 ">Base Price</td>
                <td data-label="Week 1" class="slds-cell-wrap" colspan="4" style="text-align:center;vertical-align:top;" headers="d17726e400 ">1.25</td>
                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d17726e402 ">&nbsp;</td>
                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d17726e402 ">&nbsp;</td>
                <td class="slds-cell-wrap" rowspan="2" style="text-align:center;vertical-align:top;" headers="d17726e404 ">1.625</td>
                <td class="slds-cell-wrap" rowspan="2" style="text-align:left;vertical-align:top;" headers="d17726e406 ">
                  <ul>
                    <li>The average of the subperiod values is determined to calculate the weekly values. </li>
                    <li>The average of the weekly values is used to calculate the total base price.</li>
                  </ul>
                </td>
              </tr>
              <tr class="">
                <td data-label="Week 1" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d17726e400 ">1</td>
                <td data-label="Week 2" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d17726e400 ">1</td>
                <td data-label="Total" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d17726e400 ">1</td>
                <td data-label="Comments" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d17726e400 ">2</td>
                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d17726e402 ">2</td>
                <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d17726e402 ">2</td>
              </tr>
            </tbody>
          </table>

Here’s how base revenue is calculated based on the KPI configuration.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:14.86378126772408%">
              <col style="width:0.19557606931215896%">
              <col style="width:9.974379534920107%">
              <col style="width:10.169955604232266%">
              <col style="width:11.930140228041697%">
              <col style="width:12.712444505290332%">
              <col style="width:13.29917271322681%">
              <col style="width:25.620465079892824%">
              <col style="width:1.234084997359723%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17726e480">KPI</th>
                <th scope="colgroup" class="slds-cell-wrap" colspan="4" style="vertical-align:top;" id="d17726e482">Week 1</th>
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d17726e484">Week 2</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17726e486">Total</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17726e488">Comments</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="KPI" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d17726e480 ">Base Revenue 1</td>
                <td data-label="Week 1" class="slds-cell-wrap" colspan="4" style="vertical-align:top;" headers="d17726e482 ">190</td>
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d17726e484 ">200</td>
                <td class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d17726e486 ">190 + 200 = 390</td>
                <td class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d17726e488 ">
                  <ul>
                    <li>The values are calculated for each subperiod.</li>
                    <li> The calculated values of the subperiods are merged to calculate weekly values.</li>
                    <li>The weekly values are added to calculate the total value.</li>
                  </ul>
                </td>
              </tr>
              <tr class="">
                <td data-label="Week 1" class="slds-cell-wrap" style="vertical-align:top;" headers="d17726e482 ">10</td>
                <td data-label="Week 2" class="slds-cell-wrap" style="vertical-align:top;" headers="d17726e482 ">20</td>
                <td data-label="Total" class="slds-cell-wrap" style="vertical-align:top;" headers="d17726e482 ">80</td>
                <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d17726e482 ">80</td>
                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17726e484 ">100</td>
                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17726e484 ">100</td>
              </tr>
              <tr class="">
                <td data-label="KPI" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d17726e480 ">Base Revenue 2</td>
                <td data-label="Week 1" class="slds-cell-wrap" colspan="4" style="vertical-align:top;" headers="d17726e482 ">190</td>
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d17726e484 ">200</td>
                <td class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d17726e486 ">250 × 1.625 = 406.25</td>
                <td class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d17726e488 ">The value is calculated by applying the formula on the total values of
                  the referenced KPIs.</td>
              </tr>
              <tr class="">
                <td data-label="Week 1" class="slds-cell-wrap" style="vertical-align:top;" headers="d17726e482 ">10</td>
                <td data-label="Week 2" class="slds-cell-wrap" style="vertical-align:top;" headers="d17726e482 ">20</td>
                <td data-label="Total" class="slds-cell-wrap" style="vertical-align:top;" headers="d17726e482 ">80</td>
                <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d17726e482 ">80</td>
                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17726e484 ">100</td>
                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17726e484 ">100</td>
              </tr>
              <tr class="">
                <td data-label="KPI" class="slds-cell-wrap" style="vertical-align:top;" headers="d17726e480 ">Base Revenue 3</td>
                <td data-label="Week 1" class="slds-cell-wrap" colspan="4" style="vertical-align:top;" headers="d17726e482 ">150 × 1.25 = 187.5 (Baseline for Week 1 × Base Price for Week
                  1)</td>
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d17726e484 ">100 × 2 = 200 (Baseline for Week 2 × Base Price for Week
                  2</td>
                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17726e486 ">187.5 + 200 = 387.5</td>
                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17726e488 ">
                  <ul>
                    <li>The value of the base revenue is calculated for each week by applying the formula. </li>
                    <li>The values for the 2 weeks are added to calculate the total value.</li>
                  </ul>
                </td>
              </tr>
            </tbody>
          </table>
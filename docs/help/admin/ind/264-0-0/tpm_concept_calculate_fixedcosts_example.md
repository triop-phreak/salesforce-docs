---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e987eacaa300c1e2cdf8fe882b446e2c014b11f7b344c7f556e6142da304ce1
title: Understanding How Helper Functions Calculate KPIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_calculate_fixedcosts_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_calculate_fixedcosts_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f5dc3927efd146f1472840d49b5182876dfae1ac2682b503ba6d36dc89cb2ae
description: This example explains how the helper function calculates KPIs.
products:
  - Consumer Goods
release: "264"
---
# Understanding How Helper Functions Calculate KPIs

This example explains how the helper function calculates KPIs.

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

![calculateFixedCosts](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

calculateFixedCosts

This example explains how the helper function calculates the fixed (lump sum) tactic costs. The function uses volume as a metric for distributing tactic-level fixed costs across products and weeks.

  
| KPI | Description | Formula |
| --- | --- | --- |
| Planned Fixed Spend | Expected fixed costs by the tactics | (PlanTotalVolume, PlanTotalVolume$Tactic$Total, Tactic) => {return cal- cHelper.calculateFixedCosts (PlanTotalVolume, PlanTotalVolume$Tactic$Total, Tactic);} |

In this example, two product groups are part of a tactic:

- Group 1 consists of Product 1 and Product 2
- Group 2 consists of Product 3

The plan total volume (metric) is 2,000 (PlanTotalVolume$Tactic$Total). Here’s how it’s distributed.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37916e134">Product</th>
                <th scope="colgroup" class="slds-cell-wrap" colspan="3" style="vertical-align:top;" id="d37916e137">PlanTotalVolume</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d37916e134 ">&nbsp;</td>

                <td data-label="PlanTotalVolume" class="slds-cell-wrap" style="vertical-align:top;" headers="d37916e137 ">
                  <strong>Week 1</strong>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37916e137 ">
                  <strong>Week 2</strong>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37916e137 ">
                  <strong>Week 3</strong>
                </td>

              </tr>
              <tr class="">
                <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d37916e134 ">Product 1</td>

                <td data-label="PlanTotalVolume" class="slds-cell-wrap" style="vertical-align:top;" headers="d37916e137 ">300</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37916e137 ">500</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37916e137 ">400</td>

              </tr>
              <tr class="">
                <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d37916e134 ">Product 2</td>

                <td data-label="PlanTotalVolume" class="slds-cell-wrap" style="vertical-align:top;" headers="d37916e137 ">200</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37916e137 ">100</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37916e137 ">200</td>

              </tr>
              <tr class="">
                <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d37916e134 ">Product 3</td>

                <td data-label="PlanTotalVolume" class="slds-cell-wrap" style="vertical-align:top;" headers="d37916e137 ">100</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37916e137 ">100</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37916e137 ">100</td>

              </tr>
            </tbody>
          </table>

Here’s how the metric value per cell (per product per week) is calculated.

   
| Product | Week 1 | Week 2 | Week 3 |
| --- | --- | --- | --- |
| Product 1 | 300/2000 = 0.15 | 500/2000= 0.25 | 400/2000 = 0.2 |
| Product 2 | 200/2000 = 0.1 | 100/2000 = 0.05 | 200/2000 = 0.1 |
| Product 3 | 100/2000 = 0.05 | 100/2000 = 0.05 | 100/2000 = 0.05 |

If the total tactic cost is 5,000, here’s how the cost is distributed across per product per week using this metric.

   
| Product | Week 1 | Week 2 | Week 3 |
| --- | --- | --- | --- |
| Product 1 | 5000 × 0.15 = 750 | 5000 × 0.25 = 1250 | 5000 × 0.2 = 1000 |
| Product 2 | 5000 × 0.1 = 500 | 5000 × 0.05 = 250 | 5000 × 0.1 = 500 |
| Product 3 | 5000 × 0.05 = 250 | 5000 × 0.05 = 250 | 5000 × 0.05 = 250 |

Here’s how the values can be aggregated to the product group level (cost per product group per week).

   
| Group | Week 1 | Week 2 | Week 3 |
| --- | --- | --- | --- |
| Group 1 (Product 1 and Product 2) | 1250 | 1500 | 1500 |
| Group 2 (Product 3) | 250 | 250 | 250 |

Here’s how the cost can be aggregated to tactic level (cost per tactic per week).

   
|   | Week 1 | Week 2 | Week 3 |
| --- | --- | --- | --- |
| Tactic | 1500 | 1750 | 1750 |

![calculateVariableCosts](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

calculateVariableCosts

The calculateVariableCosts helper function calculates the variable costs of a tactic product based on the product price, product volume, tactic compensation model, and tactic amount. Variable costs can be volume-dependent (compensation model = per case) or volume- and price-dependent (compensation model = percentage per case).

  
| KPI | Description | Formula |
| --- | --- | --- |
| Planned Variable Spend | Expected variable costs by the tactic | (PlanTotalVolume, BasePrice, Tactic) => {return cal- cHelper.calculateVariableCosts (PlanTotalVolume, BasePrice, Tactic);} |

The tactic percentage is 50%. Based on volume per week and price, here’s how the volume-dependent cost per week is calculated.

   
|   | Week 1 | Week 2 | Week 3 |
| --- | --- | --- | --- |
| Volume | 150 | 800 | 500 |
| Cost | 75 | 400 | 250 |

Here’s how the volume- and price-dependent cost per week is calculated.

   
|   | Week 1 | Week 2 | Week 3 |
| --- | --- | --- | --- |
| Volume | 150 | 800 | 500 |
| Price | 1.5 | 1.5 | 1.0 |
| Cost | 150 × (50/100) × 1.5 = 112.5 | 800 × (50/100) × 1.5 = 600 | 500 × (50/100) × 1.0 = 250 |
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 137f874244bdbdd925f995d976b87a41ec30a8b5c4ba252e4427d85b9a19d8df
title: BOM Scope for Calculated KPIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_considering_bom_scope_for_calculated_kpis.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_considering_bom_scope_for_calculated_kpis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b1e0aae30a1ee5424dd5a488b693ff77fa1f8f4930cf2e3ca4cbef6b8a214be5
description: Understand how the BOM scope impacts the calculation of a calculated KPI.
products:
  - Consumer Goods
release: "264"
---
# BOM Scope for Calculated KPIs

Understand how the BOM scope impacts the calculation of a calculated KPI.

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

Here are the details how the BOM scope impacts the calculation of a calculated KPI.

- If the BOM scope includes Header, then the system calculates KPI values at the BOM header level.
- If the BOM scope includes Product, then the system calculates KPI values for the standard product.
- If the BOM scope includes Component, then the system calculates KPI values at the BOM component level. The resultant values at the BOM header level are calculated based on the aggregation rule of the KPI. If the aggregation rule isn’t defined, system returns null for BOM header. If the aggregation rule is defined, system calculates values at the BOM component level and aggregates these values to return the resultant value at the BOM header level.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note The system uses the details of the product part records to store component-specific writeback values.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Example Here’s a set of data.

![Sample data for considering BOM scope of calculated KPIs](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/tpm_bom_scope_for_calc_kpis_example.png)

Here’s how the system calculates KPI values for the data.<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:19.011406844106464%">
              <col style="width:23.954372623574148%">
              <col style="width:57.03422053231939%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100181e84">KPIs</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100181e86">BOM Scope</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100181e88">Calculations and Results</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="KPIs" class="slds-cell-wrap" style="vertical-align:top;" headers="d100181e84 ">KPI A</td>
                <td data-label="BOM Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d100181e86 ">H,P</td>
                <td data-label="Calculations and Results" class="slds-cell-wrap" style="vertical-align:top;" headers="d100181e88 ">
                  <p>Component isn’t included in the BOM scope. So, the system calculates the header values
                    for BOM products and product values for the standard product based on the defined formula.
                    The KPI values of BOM and standard products are:</p>
                  <ul>
                    <li>Snacks Chocolate 6*128 (H) = 42</li>
                    <li>Lopples Chocolate 6/12*96 (H) = 42</li>
                    <li>Upples Chocolate Coconut (P) = 42</li>
                  </ul>
                </td>
              </tr>
              <tr class="">
                <td data-label="KPIs" class="slds-cell-wrap" style="vertical-align:top;" headers="d100181e84 ">KPI B</td>
                <td data-label="BOM Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d100181e86 ">C</td>
                <td data-label="Calculations and Results" class="slds-cell-wrap" style="vertical-align:top;" headers="d100181e88 ">
                  <p>Component is included in the BOM scope, So, the system calculates the component values
                    based on the defined formula, and then aggregates these values to determine the header
                    values. The KPI values of BOM products are:</p>
                  <ul>
                    <li>Snacks Chocolate 6*128 (H) = 66 + 66 = 132</li>
                    <li>Lopples Chocolate 6/12*96 (H) = 66 + 66 + 66 = 198</li>
                  </ul>
                </td>
              </tr>
              <tr class="">
                <td data-label="KPIs" class="slds-cell-wrap" style="vertical-align:top;" headers="d100181e84 ">KPI C</td>
                <td data-label="BOM Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d100181e86 ">P,C</td>
                <td data-label="Calculations and Results" class="slds-cell-wrap" style="vertical-align:top;" headers="d100181e88 ">
                  <p>Component is included in the BOM scope. So, the system calculates the component values
                    based on the defined formula, and then aggregates these values to determine the header
                    values. The KPI values of BOM products are:</p>
                  <ul>
                    <li>Snacks Chocolate 6*128 (H) = 5 + 5 = 10</li>
                    <li>Lopples Chocolate 6/12*96 (H) = 5 + 5 + 5 = 15</li>
                  </ul>
                  <p style="margin-bottom:0;">Product is also included in the BOM scope. So, the system also calculates the value of
                    the standard product based on the defined formula. So, value of Upples Chocolate Coconut (P)
                    = 5.</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="KPIs" class="slds-cell-wrap" style="vertical-align:top;" headers="d100181e84 ">KPI D</td>
                <td data-label="BOM Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d100181e86 ">H</td>
                <td data-label="Calculations and Results" class="slds-cell-wrap" style="vertical-align:top;" headers="d100181e88 ">
                  <p>Only header is included in the BOM scope. So, the system calculates the KPI values
                    only at the header level based on the defined formula. The KPI values of BOM products are:</p>
                  <ul>
                    <li>Snacks Chocolate 6*128 (H) = 12</li>
                    <li>Lopples Chocolate 6/12*96 (H) = 12</li>
                  </ul>
                </td>
              </tr>
              <tr class="">
                <td data-label="KPIs" class="slds-cell-wrap" style="vertical-align:top;" headers="d100181e84 ">KPI E</td>
                <td data-label="BOM Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d100181e86 ">P</td>
                <td data-label="Calculations and Results" class="slds-cell-wrap" style="vertical-align:top;" headers="d100181e88 ">Only product is included in the BOM scope. So, the system calculates the KPI value
                  only for the standard product based on the defined formula. The value of Upples Chocolate
                  Coconut (P) = -10.</td>
              </tr>
              <tr class="">
                <td data-label="KPIs" class="slds-cell-wrap" style="vertical-align:top;" headers="d100181e84 ">KPI 1</td>
                <td data-label="BOM Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d100181e86 ">H,P</td>
                <td data-label="Calculations and Results" class="slds-cell-wrap" style="vertical-align:top;" headers="d100181e88 ">
                  <p>Based on the defined formula, the resultant value of KPI 1 is sum of the values of KPI
                    A to KPI E. Component isn’t included in the BOM scope. So, the system ignores the component
                    values for KPI 1. So, the resultant KPI values of BOM products are calculated as:</p>
                  <ul>
                    <li>Snacks Chocolate 6*128 (H) = 42 + 132 + 10 + 12 = 196</li>
                    <li>Lopples Chocolate 6/12*96 (H) = 42 + 198 + 15 + 12 = 267</li>
                  </ul>
                  <p>Similarly,</p>
                  <ul>
                    <li>Value of Upples Chocolate Coconut (P) = 42 + 5 + (-10) = 37</li>
                  </ul>
                </td>
              </tr>
              <tr class="">
                <td data-label="KPIs" class="slds-cell-wrap" style="vertical-align:top;" headers="d100181e84 ">KPI 2</td>
                <td data-label="BOM Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d100181e86 ">C</td>
                <td data-label="Calculations and Results" class="slds-cell-wrap" style="vertical-align:top;" headers="d100181e88 ">
                  <p>Based on the defined formula, the resultant value of KPI 1 is sum of the values of KPI
                    A to KPI E. Component is included in the BOM scope. So, calculated values for KPI values are:</p>
                  <ul>
                    <li>Upples Chocolate Coconut (C) = 66 + 5 = 71</li>
                    <li>Lopples Chocolate Wafers (C) = 66 + 5 = 71</li>
                    <li>Snacks Chocolate 6*128 (H) is calculated by applying aggregation rule on the component
                      values = 71 + 71 = 142</li>
                  </ul>
                  <p>Similarly,</p>
                  <ul>
                    <li>Value of Lopples Chocolate 6/12*96 (H) = 213</li>
                  </ul>
                  <p style="margin-bottom:0;">Based on the formula, value of Upples Chocolate Coconut (P) = 42 + 5 + (-10) =
                    37</p>
                </td>
              </tr>
            </tbody>
          </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note Only KPI C and KPI 2 have the complete BOM scope. So, they get KPI values at all levels. Rest of the KPIs don’t have the complete BOM scope and get null values.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e670ca24932b280f874328272f3fd0d018c84cf22ed5dd999079016a1d63ec0a
title: BOM Scope for Read KPIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_considering_bom_scope_for_read_kpis.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_considering_bom_scope_for_read_kpis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f612504c7972ff28c8585d282cfecf6636b4ff5eab564ddd8f66d29be67be899
description: Here’s an example to explain how the BOM scope impacts the computations of read KPIs and uses these KPIs to compute values of a calculated KPI.
products:
  - Consumer Goods
release: "264"
---
# BOM Scope for Read KPIs

Here’s an example to explain how the BOM scope impacts the computations of read KPIs and uses these KPIs to compute values of a calculated KPI.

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

Example The system uses two Read KPIs, Baseline and Adjust BL, to compute the value of a Calculated KPI (Effective BL). It also uses the total header values of a BOM product and also the quantity of BOM components to compute the value of another Calculated KPI.

Here a set of data.

![Sample data for considering BOM scope of Read KPIs](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/tpm_bom_scope_for_read_kpis_example.png)

Here’s how the system determines the KPI values.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note For all KPIs, the system:

- Ignores null values.
- Uses the BOM scope to determine KPI values.
- Uses aggregation rule to determine the values of the higher levels of the product hierarchy.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:19.791666666666664%">
              <col style="width:20.833333333333336%">
              <col style="width:17.36111111111111%">
              <col style="width:42.01388888888889%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d64377e78">KPI</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d64377e80">Record Type</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d64377e82">BOM Scope</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d64377e84">Calculations and Results</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="KPI" class="slds-cell-wrap" style="vertical-align:top;" headers="d64377e78 ">Shipment Actual</td>
                <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d64377e80 ">Read</td>
                <td data-label="BOM Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d64377e82 ">P,C</td>
                <td data-label="Calculations and Results" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d64377e84 ">Based on the BOM scope and BOM Component Source Level, the system reads
                  the values of these KPIs from relevant database tables.</td>
              </tr>
              <tr class="">
                <td data-label="KPI" class="slds-cell-wrap" style="vertical-align:top;" headers="d64377e78 ">Baseline (BL)</td>
                <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d64377e80 ">Read</td>
                <td data-label="BOM Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d64377e82 ">P,H</td>
              </tr>
              <tr class="">
                <td data-label="KPI" class="slds-cell-wrap" style="vertical-align:top;" headers="d64377e78 ">Adjust BL</td>
                <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d64377e80 ">Read</td>
                <td data-label="BOM Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d64377e82 ">P,H</td>
              </tr>
              <tr class="">
                <td data-label="KPI" class="slds-cell-wrap" style="vertical-align:top;" headers="d64377e78 ">Effective BL</td>
                <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d64377e80 ">Calculated</td>
                <td data-label="BOM Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d64377e82 ">P,H</td>
                <td data-label="Calculations and Results" class="slds-cell-wrap" style="vertical-align:top;" headers="d64377e84 ">
                  <p>Formula: Baseline + Adjusted Baseline</p>
                  <p style="margin-bottom:0;">Based on the defined formula, the value of
                    Calculated KPI is determined by adding two Read KPIs.</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="KPI" class="slds-cell-wrap" style="vertical-align:top;" headers="d64377e78 ">Increment</td>
                <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d64377e80 ">Editable</td>
                <td data-label="BOM Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d64377e82 ">P,H</td>
                <td data-label="Calculations and Results" class="slds-cell-wrap" style="vertical-align:top;" headers="d64377e84 ">For Editable KPI, the system edits and recalculates the value of this KPI if manual
                  input changes. You can’t edit values at the component level because the BOM scope doesn’t
                  include component.</td>
              </tr>
              <tr class="">
                <td data-label="KPI" class="slds-cell-wrap" style="vertical-align:top;" headers="d64377e78 ">Total HP (Total Header Product)</td>
                <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d64377e80 ">Calculated</td>
                <td data-label="BOM Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d64377e82 ">P,H</td>
                <td data-label="Calculations and Results" class="slds-cell-wrap" style="vertical-align:top;" headers="d64377e84 ">
                  <p>Formula: Effective Baseline + Incremented</p>
                  <p style="margin-bottom:0;">Based on the defined formula, the value of
                    the Calculated KPI is determined by adding a Calculated KPI and an Editable KPI. The system
                    returns null values at the component level because the BOM scope doesn’t include
                    component.</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="KPI" class="slds-cell-wrap" style="vertical-align:top;" headers="d64377e78 ">Total BC (Total BOM Component)</td>
                <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d64377e80 ">Calculated</td>
                <td data-label="BOM Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d64377e82 ">C</td>
                <td data-label="Calculations and Results" class="slds-cell-wrap" style="vertical-align:top;" headers="d64377e84 ">
                  <p>Formula: TotalHP$BOMHeader × bomcomponent.casesperheader </p>
                  <p>Based on the defined
                    formula, the value of Calculated KPI is a product of the total header values of the total
                    HP KPI and the quantity of BOM components.</p>
                  <p>The total HP value of Lopples Chocolate
                    6/12 * 96 = 350. So, the total BC values of its components are calculated as:</p>
                  <ul>
                    <li>Lopples Crispy Chocolate (6) = 350 × quantity = 350 × 8 = 2800</li>
                    <li>Lopples Chewy Chocolate (6) = 350 × quantity = 350 × 4 = 1400</li>
                    <li>Lopples Crispy Chocolate (12) = 350 × quantity = 350 × 4 = 1400</li>
                  </ul>
                  <p>The system aggregates the values of BOM components to determine the value of the BOM
                    header, 2800 + 1400 + 1400 = 5600. This quantity signifies the cases per header for each
                    BOM component.</p>
                  <p style="margin-bottom:0;">For this KPI, the system returns null value for Lopples Crispy
                    Chocolate (6), Upples Chewy Chocolate (6), and Upples Crispy Chocolate (6). So, the
                    resultant value of this KPI = 5600.</p>
                </td>
              </tr>
            </tbody>
          </table>
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e5939c86d00e91ca13fd5492434f93b68b973d46c0d030c862d2659e94da69c
title: "Example: Calculating KPI Values from Sub Accounts"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_25_1_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_25_1_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4fd760c9160da3550e94b343888ae1201cb83de3e599858bcbb46bde1142fe86
description: This example explains how data is aggregated from sub accounts.
products:
  - Consumer Goods
release: "264"
---
# Example: Calculating KPI Values from Sub Accounts

This example explains how data is aggregated from sub accounts.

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

Example Here’s the data for Promotion ABC.<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23394e62">Object</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23394e64">Valid From</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23394e66">Valid Thru</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23394e68">Configuration</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d23394e62 ">Promotion</td>
                <td data-label="Valid From" class="slds-cell-wrap" style="vertical-align:top;" headers="d23394e64 ">Jan 06, 2020</td>
                <td data-label="Valid Thru" class="slds-cell-wrap" style="vertical-align:top;" headers="d23394e66 ">Jan 06, 2020</td>
                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d23394e68 ">
                  <ul>
                    <li>Customer: Account A</li>
                    <li>Sub Accounts Enabled: Yes</li>
                    <li>Included Sub Accounts: Account B and Account C</li>
                    <li>Products assigned: Product A</li>
                  </ul>
                  <p style="margin-bottom:0;">The Sub Accounts Enabled option is selected for the promotion template. A KPI set is
                    added to this promotion template.</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d23394e62 ">KPI Definitions</td>
                <td data-label="Valid From" class="slds-cell-wrap" style="vertical-align:top;" headers="d23394e64 ">-</td>
                <td data-label="Valid Thru" class="slds-cell-wrap" style="vertical-align:top;" headers="d23394e66 ">-</td>
                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d23394e68 ">
                  <ul>
                    <li>Record Type: Read</li>
                    <li>Object Scope: Promotion</li>
                    <li>Aggregation Rule: Sum</li>
                    <li>Table Name: Daily Measure Real</li>
                    <li>Read Code: SUBA</li>
                    <li>Data Source Consider Sub Accounts: Yes</li>
                  </ul>
                  <p style="margin-bottom:0;">The KPI definition is added to the KPI set related to the promotion template.</p>
                </td>
              </tr>
            </tbody>
          </table>

Here’s the data that’s stored in the Daily Measure Real table.

   
| Account | Product | Measure Code (Read Code) | Day 6 |
| --- | --- | --- | --- |
| Account A | Product A | SUBA | 1 |
| Account B | Product A | SUBA | 2 |
| Account C | Product A | SUBA | 3 |

The expected results in the different scenarios are:

- Case 1: The value for the KPI is the sum of all the included sub accounts = 2 +3 = 5.
- Case 2: If only one sub account is included, then the KPI value = 2.
- Case 3: For the KPI with the same configuration, if the Data Source Consider Sub Accounts option isn’t selected, then the KPI value = 1.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2fd73d352d9a28a3831c5e90b39ad104245ca6b4dad971d3357ac2e8f065e16
title: Rate Adjustment Matrix Variables
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_element_rate_adjustment_matrix_variables.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_element_rate_adjustment_matrix_variables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 698474c0e30f0863598e4026aaa3f44cff4c0cde02f95d44bbcd7c27223f6f47
description: To calculate discounts, use the RateManagementContext context definition and relate it to a custom rate adjustment matrix.
products:
  - Revenue Cloud
release: "264"
---
# Rate Adjustment Matrix Variables

To calculate discounts, use the RateManagementContext context definition and relate it to a custom rate adjustment matrix.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

Map the variables in the lookup table to the relevant context tags.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Based on your custom adjustment matrix, you can have dynamic input and output rule variables. In this task, we’re describing only the fixed input and output variables.

## Input Variables

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d141613e89">Parameter Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d141613e92">Mapped Context Tag</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d141613e95">Context Tag’s Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Parameter Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d141613e89 ">Adjustment Type Field</td>

            <td data-label="Mapped Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d141613e92 ">AttributeKey</td>

            <td data-label="Context Tag’s Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d141613e95 ">The field name refers to the adjustment type column of the selected rate adjustment
              matrix.</td>

          </tr>
          <tr class="">
            <td data-label="Parameter Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d141613e89 ">Adjustment Value Field</td>

            <td data-label="Mapped Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d141613e92 ">AttributeValue</td>

            <td data-label="Context Tag’s Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d141613e95 ">The field name refers to the adjustment value column of the selected rate adjustment
              matrix.</td>

          </tr>
          <tr class="">
            <td data-label="Parameter Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d141613e89 ">Quantity</td>

            <td data-label="Mapped Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d141613e92 ">OverageQuantity</td>

            <td data-label="Context Tag’s Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d141613e95 ">Specify the quantity that’s consumed over the granted quantity.</td>

          </tr>
          <tr class="">
            <td data-label="Parameter Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d141613e89 ">Input Unit Rate</td>

            <td data-label="Mapped Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d141613e92 ">
              <p>NetUnitRate</p>
              <p style="margin-bottom:0;">This context tag is populated based on the output generated from the
                previous element. </p>
            </td>

            <td data-label="Context Tag’s Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d141613e95 ">The rate details of the usage resource.</td>

          </tr>
        </tbody>
      </table>

## Output Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Net Unit Rate | NetUnitRate | The total rate of the usage resource. |
| Subtotal | TotalAmount | The subtotal rate for a usage resource. |
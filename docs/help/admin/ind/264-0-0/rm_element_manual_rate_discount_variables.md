---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ffdaba7a487e253ce1bcb05f31cfe3f8eab5c2534a3aac157536d8d70e09b730
title: Manual Rate Discount Variables
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_element_manual_rate_discount_variables.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_element_manual_rate_discount_variables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 483a45df14eefa64e6c79e590bf471f90e27815ce599fc48b20eb673c9e9b5e4
description: To calculate discounts, use the RateManagementContext context definition and map the variables to the relevant context tags.
products:
  - Revenue Cloud
release: "264"
---
# Manual Rate Discount Variables

To calculate discounts, use the RateManagementContext context definition and map the variables to the relevant context tags.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

Map the variables in the lookup table to the relevant context tags.

## Input Variables

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:22.371364653243845%">
          <col style="width:33.33333333333333%">
          <col style="width:44.29530201342281%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28091e86">Parameter Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28091e89">Mapped Context Tag</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28091e92">Context Tag’s Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Parameter Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28091e86 ">Adjustment Type</td>

            <td data-label="Mapped Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d28091e89 ">Create a custom tag</td>

            <td data-label="Context Tag’s Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28091e92 ">The adjustment type.</td>

          </tr>
          <tr class="">
            <td data-label="Parameter Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28091e86 ">Adjustment Value</td>

            <td data-label="Mapped Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d28091e89 ">Create a custom tag</td>

            <td data-label="Context Tag’s Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28091e92 ">The adjustment value.</td>

          </tr>
          <tr class="">
            <td data-label="Parameter Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28091e86 ">Quantity</td>

            <td data-label="Mapped Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d28091e89 ">OverageQuantity</td>

            <td data-label="Context Tag’s Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28091e92 ">Specify the quantity that’s consumed over the granted quantity.</td>

          </tr>
          <tr class="">
            <td data-label="Parameter Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28091e86 ">Input Unit Rate</td>

            <td data-label="Mapped Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d28091e89 ">
              <p>NetUnitRate</p>
              <p style="margin-bottom:0;">This context tag is populated based on the output generated from the
                previous element. </p>
            </td>

            <td data-label="Context Tag’s Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28091e92 ">The rate details of the usage resource.</td>

          </tr>
        </tbody>
      </table>

## Output Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Net Unit Rate | NetUnitRate | The total rate of the usage resource. |
| Subtotal | TotalAmount | The subtotal rate for a usage resource. |

![Manual Rate Discount element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rate_mgmt/rm_element_manual_rate_discount.jpg)
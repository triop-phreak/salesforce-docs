---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf0b01fee22d4aa6b6b436718a5af13983899b8c3f9932d9d02cc314c78ba81d
title: Volume-Based Rate Discount Variables for Negotiable Rates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_element_volume_based_rate_discount_variables_negotiable_rates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_element_volume_based_rate_discount_variables_negotiable_rates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cbc419f4d5cec58da20a79fc75f22bb57e7f2d8704044061e28f9a9e5f2a63fe
description: To calculate negotiable rates, relate the Volume-Based Rate Discount element with the Volume-based Rate Adjustment by Rate Card Entry ID lookup table.
products:
  - Revenue Cloud
release: "264"
---
# Volume-Based Rate Discount Variables for Negotiable Rates

To calculate negotiable rates, relate the Volume-Based Rate Discount element with the Volume-based Rate Adjustment by Rate Card Entry ID lookup table.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

Map the variables in the lookup table to the relevant context tags.

## Input Rule Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Rate Card Entry | TierRateCardEntry | The ID of the selected rate card entry of type tier. |
| Lower Bound | OverageQuantity | The minimum number of units for a usage product for a tier. |
| Upper Bound | OverageQuantity | The maximum number of units for a usage product for a tier. |

## Output Rule Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Adjustment Type | Create a custom tag | The adjustment type. |
| Adjustment Value | Create a custom tag | The adjustment value. |
| Rate Unit of Measure Name | Create a custom tag | Enter the standard unit of measure related to the rate card entry. |

## Input Variables

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:23.980815347721823%">
          <col style="width:31.654676258992808%">
          <col style="width:44.36450839328538%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d236322e239">Parameter Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d236322e242">Mapped Context Tag</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d236322e245">Context Tag’s Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Parameter Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d236322e239 ">Quantity</td>

            <td data-label="Mapped Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d236322e242 ">OverageQuantity</td>

            <td data-label="Context Tag’s Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d236322e245 ">Specify the quantity that’s consumed over the granted quantity.</td>

          </tr>
          <tr class="">
            <td data-label="Parameter Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d236322e239 ">Input Unit Rate</td>

            <td data-label="Mapped Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d236322e242 ">
              <p>NetUnitRate</p>
              <p style="margin-bottom:0;">This context tag is populated based on the output generated from the
                previous element. </p>
            </td>

            <td data-label="Context Tag’s Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d236322e245 ">The rate details of the usage resource.</td>

          </tr>
        </tbody>
      </table>

## Output Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Net Unit Rate | NetUnitRate | The total rate of the usage resource. |
| Subtotal | TotalAmount | The subtotal rate for a usage resource. |

![\[Volume-based Rate Discount Element for negotiable rates\]](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rate_mgmt/rm_element_volumebased_rate_discount_negotiablerates.png)
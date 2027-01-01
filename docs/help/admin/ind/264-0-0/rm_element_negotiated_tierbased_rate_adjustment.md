---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91d44b8ca432408276f9e3fa897bc16f06ea211c7ae3465bdee60c95b48885f5
title: Negotiated Tier-Based Adjustment Variables
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_element_negotiated_tierbased_rate_adjustment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_element_negotiated_tierbased_rate_adjustment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83a268a8cd9d55550f6140ec7f98a20cc0cfc0ce51e46173c2a08eecbe901104
description: Map the variables in the Asset Tier-Based Rate Adjustment 2 lookup table to the relevant context tags.
products:
  - Revenue Cloud
release: "264"
---
# Negotiated Tier-Based Adjustment Variables

Map the variables in the Asset Tier-Based Rate Adjustment 2 lookup table to the relevant context tags.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

## Input Rule Variables

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:22.371364653243848%">
          <col style="width:25.727069351230426%">
          <col style="width:51.90156599552572%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d79657e80">Parameter Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d79657e83">Mapped Context Tag</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d79657e86">Context
              Tag
              Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Parameter Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d79657e80 ">Asset ID</td>

            <td data-label="Mapped Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d79657e83 ">Asset </td>

            <td data-label="Context Tag Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79657e86 ">The ID of the asset record that's related to the sellable product with which the usage
              resource is associated.</td>

          </tr>
          <tr class="">
            <td data-label="Parameter Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d79657e80 ">Rate Card Entry ID</td>

            <td data-label="Mapped Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d79657e83 ">
              <p>TierRateCardEntry</p>
              <p style="margin-bottom:0;">This context tag is populated based on the output generated from
                the Negotiated Rate Card Entries element.</p>
            </td>

            <td data-label="Context Tag Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79657e86 ">The ID of the Rate Card Entry of type tier.</td>

          </tr>
          <tr class="">
            <td data-label="Parameter Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d79657e80 ">Start Date </td>

            <td data-label="Mapped Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d79657e83 ">RatingDecisionDateTime</td>

            <td data-label="Context Tag Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79657e86 ">The start date of the transaction.</td>

          </tr>
          <tr class="">
            <td data-label="Parameter Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d79657e80 ">End Date</td>

            <td data-label="Mapped Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d79657e83 ">RatingDecisionDateTime</td>

            <td data-label="Context Tag Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79657e86 ">The end date of the transaction.</td>

          </tr>
        </tbody>
      </table>

## Output Rule Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Adjustment Type | Create a custom tag | The adjustment type. |
| Adjustment Value | Create a custom tag | The adjustment value. |
| Rate Unit of Measure Name | Create a custom tag | Enter the standard unit of measure related to the rate card entry. |

## Input Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Quantity | OverageQuantity | Specify the quantity of the line items used in the transaction. |
| Input Unit Rate | NetUnitRate | The rate details of the usage resource. |

## Output Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Net Unit Rate | NetUnitRate | The total rate of the usage resource. |
| Subtotal | TotalAmount | The subtotal rate for a usage resource. |
| Is Tier Negotiated | IsTierNegotiated | Specify if the Rate Card Entry of type tier is negotiated. |

![Negotiated Tier-Based Rate Adjustment Element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rate_mgmt/rm_element_negotiated_tierbased_rate_adjustment.png)
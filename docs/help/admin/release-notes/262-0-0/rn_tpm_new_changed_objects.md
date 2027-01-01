---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7bb289fa6cf1382aecd8c10a4514f92a112eb80e51c6658df83a816e1ccb2bf
title: Changed Objects in Trade Promotion Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_tpm_new_changed_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tpm_new_changed_objects.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b83ad6c4761213fbd10e1cce03c5a2ed5766a457836353e81794993d3271faf2
description: Do more with the updated Trade Promotion Management objects.
products:
  - Cross Cloud
release: "262"
---
# Changed Objects in Trade Promotion Management

Do more with the updated Trade Promotion Management objects.

## New Fields

If you're upgrading to the Consumer Goods Cloud Summer ’26 managed package, add the new fields to the appropriate page layouts.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d108554e53">Existing Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d108554e56">New Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d108554e59">Purpose</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Existing Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108554e53 ">Promotion_Template__c</td>

            <td data-label="New Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108554e56 ">Enable_Clear_All__c</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d108554e59 ">
              <p>Controls the visibility of the Clear All button on the Manage Products page. Applies
                to managing products for a promotion. Possible values: </p>
              <ul>
                <li>Enabled: This is the default value.</li>

                <li>Disabled</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Existing Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108554e53 ">Tactic_Fund__c</td>

            <td data-label="New Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108554e56 ">IsPhseEligForFundAggr__c</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d108554e59 ">Indicates whether the phase is eligible for fund aggregation. Applies to liability
              accruals.</td>

          </tr>
          <tr class="">
            <td data-label="Existing Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108554e53 ">Tactic_Fund__c</td>

            <td data-label="New Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108554e56 ">Phase_Eligible_For_Accruals__c</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d108554e59 ">Indicates whether the phase is eligible for accruals. Applies to liability
              accruals.</td>

          </tr>
          <tr class="">
            <td data-label="Existing Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d108554e53 ">Tactic__c</td>

            <td data-label="New Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d108554e56 ">Is_Final_Liability_Updated__c</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d108554e59 ">Indicates whether the final liability is updated. Applies to liability
              accruals.</td>

          </tr>
        </tbody>
      </table>

## Modified Fields

If you're upgrading to the Consumer Goods Cloud Summer ’26 managed package, add the modified fields to the appropriate page layouts for liability accruals.

  
| Existing Object | Modified Field | Purpose |
| --- | --- | --- |
| Fund\_\_c | Invoice\_Based\_Costs\_\_c | Aggregates invoice-based costs from tactic funds in all phases eligible for fund aggregation, rather than only the Committed phase. |
| Fund\_\_c | LE\_Spend\_Approved\_\_c | Aggregates approved Latest Estimate (LE) spend from tactic funds in all phases eligible for fund aggregation, rather than only the Committed phase. |
| Fund\_\_c | LE\_Spend\_Pending\_\_c | Aggregates pending LE spend from tactic funds in phases not eligible for fund aggregation, rather than excluding only the Committed phase. |
| Fund\_\_c | Liabilities\_Accrued\_\_c | Aggregates accrued liabilities from tactic funds in all phases eligible for fund aggregation, not just the Committed phase. |

## Page Layout Changes

Update your page layouts with these changes.

   
| Existing Page Layout | Object | Field Name | Change Description |
| --- | --- | --- | --- |
| Promotion Template Layout | Promotion\_Template\_\_c | Enable\_Clear\_All\_\_c | Added a new field to the layout. |

## Validation Rule Changes

This validation rule is updated for this release.

  
| Object | Updated Validation Rule | Purpose |
| --- | --- | --- |
| Tactic\_\_c | Tactic\_DateRange\_In\_Promotion\_DateRange | Verifies that the date range of an included tactic falls within the promotion period. Previously, the validation applied to all tactics. The validation rule now evaluates  tactics where the Included\_\_c field is true. |

## Picklist Value Changes

Add new picklist values to activate new features, because they aren’t automatically upgraded when you upgrade the Consumer Goods Cloud managed packages.

To use the new picklist value, add it to the bom\_component\_aggregation record type of the KPI\_Definition\_\_c object.

   
| Existing Object | Existing Picklist Field | New Picklist Value | Purpose |
| --- | --- | --- | --- |
| KPI\_Definition\_\_c | Scope\_\_c | account | Aggregates BOM components at the account level, in addition to the promotion and promotion tactic levels. Default is false. |
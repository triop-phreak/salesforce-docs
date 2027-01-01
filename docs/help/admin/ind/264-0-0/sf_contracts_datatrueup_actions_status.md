---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e89c0657f9fb092f1c500e45c54eeb4aa9ffbab6a4613ebca77554981b5bb6e
title: Data True-Up Actions and Statuses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_datatrueup_actions_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_datatrueup_actions_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8743904c9b7680ad1d8a497bb5247d963af129a70e6f7ec9e07827585f75977a
description: Understand the status indicators and available actions in the Data True-Up panel. Learn how each status reflects the state of your token data and what each button does during the Data True-up sync process.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Data True-Up Actions and Statuses

Understand the status indicators and available actions in the Data True-Up panel. Learn how each status reflects the state of your token data and what each button does during the Data True-up sync process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Token Sync Statuses in Data True-Up

 
| Status | Description |
| --- | --- |
| In Sync | The token value in the document matches the corresponding record field value in Salesforce. |
| Out of Sync | The token value in the document differs from the corresponding record field value in Salesforce. |
| Fetch Failed | The system couldn't fetch the field value from the Salesforce record for the token. This issue can happen due to missing permissions, deleted fields, or temporary API failures. Check if the record still contains the mapped field. |

## Data True-Up Button Labels and Actions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note All actions depend on the user's permissions for the respective records.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39482e134">Label in UI</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39482e137">Function</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Label in UI" class="slds-cell-wrap" style="vertical-align:top;" headers="d39482e134 ">Fetch Values</td>

            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d39482e137 ">Retrieves values from Salesforce into the document tokens.</td>

          </tr>
          <tr class="">
            <td data-label="Label in UI" class="slds-cell-wrap" style="vertical-align:top;" headers="d39482e134 ">Update Record</td>

            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d39482e137 ">
              <p>Writes updated token values from the document back to Salesforce.</p>
              <p style="margin-bottom:0;">At the Data
                True-Up panel level, this option updates all token changes in the document. At the token
                level, this option updates only the individual token value.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label in UI" class="slds-cell-wrap" style="vertical-align:top;" headers="d39482e134 ">Refetch Value</td>

            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d39482e137 ">Refetches the specific token value from the record.</td>

          </tr>
          <tr class="">
            <td data-label="Label in UI" class="slds-cell-wrap" style="vertical-align:top;" headers="d39482e134 ">Edit Value</td>

            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d39482e137 ">Manually modify the document token value.</td>

          </tr>
          <tr class="">
            <td data-label="Label in UI" class="slds-cell-wrap" style="vertical-align:top;" headers="d39482e134 ">Delete Token</td>

            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d39482e137 ">Removes the token reference from your document.</td>

          </tr>
          <tr class="">
            <td data-label="Label in UI" class="slds-cell-wrap" style="vertical-align:top;" headers="d39482e134 ">Delete Line Item</td>

            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d39482e137 ">Removes all the associated tokens in the line item from your document.</td>

          </tr>
        </tbody>
      </table>
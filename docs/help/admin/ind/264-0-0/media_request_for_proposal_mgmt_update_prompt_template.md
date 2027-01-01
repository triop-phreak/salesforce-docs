---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5c8a110dc2439471cc0e0598e71b25c1cf573021662c0052ee2d5734b6779f4
title: Update the AI Prompt Template for Request for Proposal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_request_for_proposal_mgmt_update_prompt_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_request_for_proposal_mgmt_update_prompt_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06dacf5efbacea02387c290f6be78c60b6361b78ca5000f56e3a011ae556fa70
description: Add each custom field to the Request for Proposal Summary prompt. The AI then identifies and extracts the corresponding data point from the uploaded Request for Proposal (RFP).
products:
  - Media
release: "264"
---
# Update the AI Prompt Template for Request for Proposal

Add each custom field to the Request for Proposal Summary prompt. The AI then identifies and extracts the corresponding data point from the uploaded Request for Proposal (RFP).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud — Growth and Media Cloud — Advanced.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d111099e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d111099e60 ">To update an AI prompt template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d111099e60 ">
              <p style="margin-bottom:0;">Manage Prompt Templates or Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

After you create the new custom field, instruct the AI to extract the new data point. Edit the prompt template in Prompt Builder and referencing the field by its API name.

1. From Setup, open **Prompt Builder**.
2. Open the **Request for Proposal Summary** template.
3. Create a version of the template so that you can make edits.
4. Enter the API name and description of the field that you want to add in the temporary scratchpad.
5. In the prompt's JSON output section, add each new field by its API name, with an instruction telling the AI what to extract.
    
    For example:
    
    ```json
    "Target_Audience__c": "Extract the primary audience for this proposal."
    ```
6. Save the new prompt version, and then activate it.

The active prompt now instructs the AI to extract the new data points into your custom fields.
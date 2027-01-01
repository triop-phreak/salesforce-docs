---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be05a5d683fff1da0ab14447f4aa59412a8082aa09779a74512ccb6c2f282401
title: Manufacturing | Create Asset Appraisal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_mfg_create_asset_appraisal.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_create_asset_appraisal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a5425bd68130068a755861da0aa9107fdf1b521275adc2c5d695874dfe22dfb
description: Creates an appraisal record for an asset and an associated appraisal item based on the customer's selected asset that they want to trade-in and opportunity context. The action captures the opportunity ID, the specific record ID of the customer's trade-in asset, and the asset's condition status.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Manufacturing | Create Asset Appraisal

Creates an appraisal record for an asset and an associated appraisal item based on the customer's selected asset that they want to trade-in and opportunity context. The action captures the opportunity ID, the specific record ID of the customer's trade-in asset, and the asset's condition status.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Manufacturing add-on license or included in Agentforce 1 Manufacturing Edition. Requires each user to have the Agentforce for Manufacturing add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d192695e67">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d192695e67 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">CreaAssetAppraisal</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Flow</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note This flow requires an opportunity ID as an input. Ensure that an active Opportunity is available in the conversation context (either created earlier in the chat or by the user initiating the agent from an Opportunity record page).
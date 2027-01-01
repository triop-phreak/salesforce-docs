---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c758ae99af15d72f2fa7ff6c5f15bdeffeb8d44f38e2a5cbe140647b358dcd15
title: Automotive | Create Asset Appraisal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_auto_crea_asset_appraisal.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_auto_crea_asset_appraisal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b906839f51e5fb587b389a29508cf99aeaa3cd51c5a5e835a9242d7e5b944f6c
description: Creates an appraisal record for an asset and an appraisal item associated with it based on an input that defines the trade-in and opportunity context for the flow, capturing the opportunity ID, the specific record ID of the customer's trade-in asset, and the condition status of that asset.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Automotive | Create Asset Appraisal

Creates an appraisal record for an asset and an appraisal item associated with it based on an input that defines the trade-in and opportunity context for the flow, capturing the opportunity ID, the specific record ID of the customer's trade-in asset, and the condition status of that asset.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Automotive add-on or included in Agentforce 1 Automotive Edition. Requires each user to have the Agentforce for Automotive add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d80510e70">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d80510e73">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d80510e70 d80510e73 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">CreaAssetAppraisal</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Flow</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note The usage type of this flow is Manufacturing by default. For customers utilizing asset trade-in features for automotive use-cases, the flow must be overridden to update the usage type to Automotive. For organizations supporting both types, replace the static Constant with a Formula. This formula should dynamically assign either Manufacturing or Automotive based on the running user's context.
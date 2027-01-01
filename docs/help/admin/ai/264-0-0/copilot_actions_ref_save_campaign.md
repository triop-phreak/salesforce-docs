---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c0bd0eb8d4c3127a9363e64757166a7fc2a9af78a835723eabb5c21cc3cc346
title: Marketing | Save Campaign
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/copilot_actions_ref_save_campaign.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_save_campaign.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e36eada29bb8786ec9ed7e30ca2ca8d3193bfe89861249c27e9c818fb1ab9843
description: Saves the campaign and its draft components. Use in conjunction with the Create a Campaign from a Brief action.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Marketing | Save Campaign

Saves the campaign and its draft components. Use in conjunction with the Create a Campaign from a Brief action.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Einstein for Sales, Einstein for Service, or Einstein Platform add-ons, and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Marketing Cloud.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d159254e73">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d159254e76">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d159254e73 d159254e76 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
                Actions</a>.</td>

          </tr>
        </tbody>
      </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">saveCampaign</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Save Campaign</p>
              <p style="margin-bottom:0;">(saveCampaign)</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">No</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_setup_einstein.htm&amp;type=5&amp;language=en_US" target="_blank">
                <u>Enable AI Features in
                  Marketing Cloud </u>
              </a>
            </td>

          </tr>
        </tbody>
      </table>

## Considerations

- This action is intended for use only with marketing briefs in conjunction with Marketing Cloud campaigns.
- This action works with Create a Campaign from a Brief standard action.
- If you use required custom fields in your campaign, you must modify the flow that supports this action to provide the correct values for the custom fields.
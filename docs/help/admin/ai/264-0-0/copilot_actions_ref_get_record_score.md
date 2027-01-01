---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb4ff558f7e70bb4e60e00db6f6454f35808f04de1af66b8c1da94935cb4bc4b
title: Marketing | Get Score for Record ID
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/copilot_actions_ref_get_record_score.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_get_record_score.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 045fc34df396d8e22f779b03af7141f79fd216d9dd4bec740d3fdbec68977ffe
description: Retrieve marketing scores from Data Cloud for account, contact, lead, and prospect records.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Marketing | Get Score for Record ID

Retrieve marketing scores from Data Cloud for account, contact, lead, and prospect records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud <strong class="uicontrol">Growth</strong> or <strong class="uicontrol">Advanced</strong> Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d194753e64">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d194753e67">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d194753e64 d194753e67 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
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

            <td class="slds-cell-wrap" style="vertical-align:top;">GetRecordIdScore</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Action Type</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Marketing Cloud: Get Score for Record ID</p>
              <p style="margin-bottom:0;">(GetRecordIdScore)</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">No</td>

          </tr>
        </tbody>
      </table>

## Considerations

- This action requires that you have already configured individual and account scoring rules.
- A user can retrieve a score only from records they can access.

#### See Also

- [](https://help.salesforce.com/s/articleView?id=mktg.mktg_data_scoring_parent.htm&language=en_US)_[_Salesforce Help_](https://developer.salesforce.com/docs/atlas.en-us.api_console.meta/api_console/sforce_api_console_lightning_lowerAgentWorkFlag.htm):_ Score People and Accounts in Marketing Cloud
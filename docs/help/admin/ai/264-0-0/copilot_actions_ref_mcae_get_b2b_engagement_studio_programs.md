---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a179a1827f5985cd59dcef857c2ed29dab8c2884c60d9b142cb6c00aced1166
title: Marketing | Get B2B Engagement Studio Programs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/copilot_actions_ref_mcae_get_b2b_engagement_studio_programs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_mcae_get_b2b_engagement_studio_programs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57238007caea2b379d7dcde9c08e65425bf7904902588fca835640d2241ead70
description: Retrieve all Engagement Studio programs, also known as nurture campaigns.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Marketing | Get B2B Engagement Studio Programs

Retrieve all Engagement Studio programs, also known as nurture campaigns.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations, or <strong>Agentforce 1</strong> or <strong>Einstein 1</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d92923e77">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92923e80">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d92923e77 d92923e80 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">Account_Engagement_Get_B2B_Engagement_Studio_Programs</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td><td class="slds-cell-wrap" style="vertical-align:top;">getB2BEngagementStudioPrograms</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=mktg.mcae_agentforce_setup.htm&amp;language=en_US" target="_blank">Set Up Agentforce for Account Engagement</a></td></tr></tbody></table>

## Guidelines and Considerations

- Account Engagement actions return only 1,000 records, sorted by the most recently updated.

#### See Also

- [_Salesforce Help_: Using Agentforce with Account Engagement](https://help.salesforce.com/s/articleView?id=mktg.mcae_agentforce_parent.htm&language=en_US)
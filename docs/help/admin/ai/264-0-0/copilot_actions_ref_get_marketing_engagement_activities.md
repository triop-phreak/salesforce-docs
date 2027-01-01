---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c176632ae0b8b1d0e7d5d1ffdc9ac466e0761ae77d7550527a9cf0e845d3048f
title: Marketing | Get Marketing Engagement Activities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/copilot_actions_ref_get_marketing_engagement_activities.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_get_marketing_engagement_activities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7cacd293bc0208ee783c32c590591c9af2bee22a8278ebad2c7612ccaace5c5d
description: Retrieves engagement history for up to five leads or contacts to help non-marketing users personalize outreach and follow-ups. Each result includes recent activities such as email opens, clicks, and web visits with timestamps.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Marketing | Get Marketing Engagement Activities

Retrieves engagement history for up to five leads or contacts to help non-marketing users personalize outreach and follow-ups. Each result includes recent activities such as email opens, clicks, and web visits with timestamps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud <strong class="uicontrol">Growth</strong> or <strong class="uicontrol">Advanced</strong> Edition and the Distributed Marketing and Alerts add-on and the Einstein for Sales, Einstein for Service, or Einstein Platform add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d191520e64">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d191520e67">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d191520e64 d191520e67 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">GetEngagementActivites</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_setup_einstein.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Enable AI Features in Marketing Cloud</u></a></td></tr></tbody></table>
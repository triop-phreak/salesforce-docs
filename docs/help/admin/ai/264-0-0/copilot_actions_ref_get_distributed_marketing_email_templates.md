---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 14d5cef74b5519d3ab6defe7505384efb42334b29dbe151a14a6e9db98c627d0
title: Marketing | Get Distributed Marketing Email Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/copilot_actions_ref_get_distributed_marketing_email_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_get_distributed_marketing_email_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48732a742b612a9f432102ddf3e181c1ddebd363e62f6263d6a7f4dc9fcf29f1
description: Retrieves relevant Distributed Marketing and Alerts email templates so non-marketing users can personalize and send approved campaigns. Each template includes the campaign name, subject line, preheader, content, and campaign start and end dates.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Marketing | Get Distributed Marketing Email Templates

Retrieves relevant Distributed Marketing and Alerts email templates so non-marketing users can personalize and send approved campaigns. Each template includes the campaign name, subject line, preheader, content, and campaign start and end dates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud <strong class="uicontrol">Growth</strong> or <strong class="uicontrol">Advanced</strong> Edition and the Distributed Marketing and Alerts add-on and the Einstein for Sales, Einstein for Service, or Einstein Platform add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d90541e64">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d90541e67">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d90541e64 d90541e67 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">GetEmailTemplates</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_setup_einstein.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Enable AI Features in Marketing Cloud</u></a></td></tr></tbody></table>
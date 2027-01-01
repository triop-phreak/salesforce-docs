---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb120bf5e1db0212bd52eff537315b8d8f826f9b8d460a0a5883581fa5704179
title: Security | Get Security Alerts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/copilot_actions_ref_get_security_alerts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_get_security_alerts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05c400187ce8be240bd63ebcec6fbb215a14ad2b9d6d62f20bf8d0ca81ac9776
description: Cut through Salesforce notification overload by providing conversational, proactive security posture alerts with the Get Security Alerts agent action.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Security | Get Security Alerts

Cut through Salesforce notification overload by providing conversational, proactive security posture alerts with the Get Security Alerts agent action.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Security Center add-on and Foundations or <strong>Agentforce 1</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d38085e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38085e75 ">To view Security Center pages</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38085e75 ">View Security Center</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38085e75 ">To create and edit security policies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38085e75 ">Manage Security Center</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d38085e75 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
                Actions</a>.</td>

          </tr>
        </tbody>
      </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">GetSecurityAlerts</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr></tbody></table>

## Considerations

Alerts notify you by email or in the Salesforce app when a setting in your Security Center tenant exceeds a threshold that you set. Create as many alerts as you want to stay informed about your tenant’s security posture. If no date range is provided by the user request or the subagent instructions, the last 7 days of alert data are returned.
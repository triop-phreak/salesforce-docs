---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2becc1f8cbf773b0262fba9a09c661663c035f7c70a2610308450c4e6fa4e36
title: Security | Summarize User Activity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/copilot_actions_ref_summarize_user_activity.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_summarize_user_activity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb5bc343c582d495836445b3dfba1ddf64fa2be305fb9db4a8f39c8c68d3dcf4
description: Identify potential security threats and anomalies by analyzing user activity data. Use the generated risk analysis summary and proposed remediation steps to effectively respond to security issues.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Security | Summarize User Activity

Identify potential security threats and anomalies by analyzing user activity data. Use the generated risk analysis summary and proposed remediation steps to effectively respond to security issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Security Center add-on and Foundations or <strong>Agentforce 1</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55873e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55873e75 ">To view Security Center pages</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55873e75 ">View Security Center</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55873e75 ">To create and edit security policies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55873e75 ">Manage Security Center</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d55873e75 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
                Actions</a>.</td>

          </tr>
        </tbody>
      </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">Summarize User Activity</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td></tr></tbody></table>

## Considerations

This action calls the Summarize User Activity prompt template. The prompt template retrieves activity for a particular user to identify and summarize potential threats. The action assumes that security posture data is available in the conversation context via a previous agent response or action output.
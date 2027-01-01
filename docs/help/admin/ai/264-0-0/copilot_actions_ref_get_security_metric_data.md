---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ae596006f207459e745c1a0fe24fc6b6ddb03644ccd785b633379e5869d0fac
title: Security | Get Security Metric Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/copilot_actions_ref_get_security_metric_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_get_security_metric_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb01bd4b1aa59d83b2ad0e05abc1d855acaed4cb0c8af8e97aecf9a6b60e96f1
description: Translate your security posture into natural language with the Get Security Metric Data agent action. Ask questions, get answers, and spot threats before they strike – all through simple conversation.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Security | Get Security Metric Data

Translate your security posture into natural language with the Get Security Metric Data agent action. Ask questions, get answers, and spot threats before they strike – all through simple conversation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Security Center add-on and Foundations or <strong>Agentforce 1</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d163944e73">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d163944e73 ">To view Security Center pages</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d163944e73 ">View Security Center</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d163944e73 ">To create and edit security policies:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d163944e73 ">Manage Security Center</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d163944e73 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">GetSecurityMetricData</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr></tbody></table>

## Considerations

Security Center captures selected security, compliance, and governance metrics for all tenants. Ensure that you designate a parent tenant to see security information for multiple tenants. If no date range is provided by the user request or the subagent instructions, the last 7 days of data are returned.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ff45503888fdfd04c0925322c0f5c229db05e6f23dad5bf0d4e213cee87b46c
title: Security | Anomaly Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_anomaly_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_anomaly_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec85889261a847e4e25985f26faae6d145052cee08cd3f08cc26f4f2984a10dc
description: Provides detailed analysis of security anomalies, including user activity patterns and security implications.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Security | Anomaly Details

Provides detailed analysis of security anomalies, including user activity patterns and security implications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Security Center add-on and Foundations or <strong>Agentforce 1</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d106597e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d106597e75 ">To view Security Center pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106597e75 ">View Security Center</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d106597e75 ">To create and edit security policies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106597e75 ">Manage Security Center</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d106597e75 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
                Actions</a>.</td>

          </tr>
        </tbody>
      </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">AnomalyDetails</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this tool run one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required setup</td><td class="slds-cell-wrap" style="vertical-align:top;">Turn on Security Center and Security Agent with View Security Center or Manage Security Center user permission.</td></tr></tbody></table>

## AnomalyDetails and Prompt Templates

This tool runs the Anomaly Details prompt template. The prompt template acts as a security analyst building on previous anomaly detection results. It provides a comprehensive analysis covering:

- Alert summary and security explanation
- Specific users or entities involved
- Historical activity patterns
- Potential security risks
- Context for why the alert was triggered

## Guidelines and Considerations

`AnomalyDetails` provides deeper context about specific anomalies including user behavior patterns.

- `AnomalyDetails` builds on results from the `IdentifyAnomalies` tool and should be called after identifying anomalies.
- Differentiates between Security Center alerts and Threat Detection events with tailored analysis.
- Includes Event Monitoring data for users who triggered alerts.
- Delivers actionable, specific output that avoids generic recommendations.
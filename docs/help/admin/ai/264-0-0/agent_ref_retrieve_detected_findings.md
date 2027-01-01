---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 270650795df2f4e2625b94657f502c720c5d6cd0fceb365b304d545839178be5
title: Security | Retrieve Detected Findings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_retrieve_detected_findings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_retrieve_detected_findings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c48e069eca2002fc01734d9d2b0ddb5f520caee40f00436622f930490dd40a76
description: Retrieves detected findings based on the start date and end date. Optionally, filters by userId or category. Returns all findings that match the time frame.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Security | Retrieve Detected Findings

Retrieves detected findings based on the start date and end date. Optionally, filters by userId or category. Returns all findings that match the time frame.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Security Center add-on and Foundations or <strong>Agentforce 1</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d224078e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d224078e75 ">To view Security Center pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d224078e75 ">View Security Center</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d224078e75 ">To create and edit security policies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d224078e75 ">Manage Security Center</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d224078e75 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
                Actions</a>.</td>

          </tr>
        </tbody>
      </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">RetrieveDetectedFindings</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this tool run one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required setup</td><td class="slds-cell-wrap" style="vertical-align:top;">Turn on Security Center and Security Agent with View Security Center or Manage Security Center user permission.</td></tr></tbody></table>

## Guidelines and Considerations

`RetrieveDetectedFindings` retrieves detected findings within the specified time frame.

- Requires a Start date and End date to define the search period.
- Returns findings associated with multiple investigations.
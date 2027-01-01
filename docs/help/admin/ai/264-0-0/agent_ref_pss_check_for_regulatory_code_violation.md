---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b9ec9ca5be0fcc3b90a9c488f97d2aa276d60e85dbc5e6f47ebce662ca344e0
title: Public Sector | Check For Regulatory Code Violation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_pss_check_for_regulatory_code_violation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_pss_check_for_regulatory_code_violation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 872263b7ee14b4c0914c9f18812cb213b6ffae1265ee024a35a06bede60a88bc
description: Evaluates user input against regulatory code documents to determine violations. Cross-references the input with relevant code sections and provides a clear, concise determination, including specific clause references and supporting explanations.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Public Sector | Check For Regulatory Code Violation

Evaluates user input against regulatory code documents to determine violations. Cross-references the input with relevant code sections and provides a clear, concise determination, including specific clause references and supporting explanations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Public Sector add-on or included in Public Sector for Agentforce 1 Service Edition. Requires each user to have the Agentforce for Public Sector add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d115805e70">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d115805e70 ">To execute actions in the Compliance Management agent:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d115805e70 ">Public Sector Access</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d115805e70 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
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
            <td class="slds-cell-wrap" style="vertical-align:top;">ChkForRegulatoryCodeViolation</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td>
            <td class="slds-cell-wrap" style="vertical-align:top;">Prompt Template</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Summarize Regulatory Code Violation</p>
              <p style="margin-bottom:0;">(SummarizeRegulatoryCodeViolation)</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td>
            <td class="slds-cell-wrap" style="vertical-align:top;">Yes</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>
            <td class="slds-cell-wrap" style="vertical-align:top;">Compliance Management with Agentforce</td>
          </tr>
        </tbody>
      </table>

## Check For Regulatory Code Violation and Prompt Templates

This agent action calls the Summarize Regulatory Code Violation prompt template to generate a summary of the regulatory code violation details that it extracts from the violation documents.
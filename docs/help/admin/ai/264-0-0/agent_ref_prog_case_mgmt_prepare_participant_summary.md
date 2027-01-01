---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1ef6121a517eb696335bb3085f9cb5530f949cada6cc1fb1e4a02609ddce265c
title: Program and Case Management | Prepare Participant Summary
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_prog_case_mgmt_prepare_participant_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_prog_case_mgmt_prepare_participant_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a91085d904938be5bb1fe93d627ffcf664f37df4a1ffa784bc27c932f6bcf87
description: Generates a summary about a participant by using the participant record and related records.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Program and Case Management | Prepare Participant Summary

Generates a summary about a participant by using the participant record and related records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Nonprofit add-on or included in Agentforce 1 Nonprofit Edition. Requires each user to have the Agentforce for Nonprofit add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d211561e70">Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d211561e70 ">To execute actions in Employee Agent agents:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d211561e70 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;language=en_US" target="_blank">SEE THIS PAGE FOR DETAILS</a></td>

        </tr>
        <tr class="">
          <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d211561e70 ">To run flows:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d211561e70 ">Run Flows</td>

        </tr>
        <tr class="">
          <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d211561e70 ">To run prompt templates:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d211561e70 ">Execute Prompt Templates</td>

        </tr>
        <tr class="">
          <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d211561e70 ">To generate the summary:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d211561e70 ">Programs Assistive AI</td>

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

            <td class="slds-cell-wrap" style="vertical-align:top;">PrepareParticipantSummary</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Prompt Template</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Reference
              Action</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Prepare Participant Summary</p>
              <p style="margin-bottom:0;">(prepareParticipantSummary</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Yes </p>
              <p style="margin-bottom:0;">Prepare Participant Summary prompt template</p>
            </td>

          </tr>
        </tbody>
      </table>

## Guidelines and Considerations

- Include key words in your requests to the agent, such as summarize, tell me about, overview, or how is \[person\] doing.
- Clear your agent conversation history between participants to avoid confusion.
- If a field's API name differs from its label, add it to the list of fields in the instructions.
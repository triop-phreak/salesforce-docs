---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ab1e4acab885dab210fce35f00e1f870f9dbb465adb2c1e5b9a72f7d24e9eab
title: Program and Case Management | Create Participant Benefits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_prog_case_mgmt_create_participant_benefits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_prog_case_mgmt_create_participant_benefits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 093f0db156f354d83970300b3c0e076003b451211c85b1d3e1d83c453c560a3f
description: Generate a benefit disbursement record that includes all required records for program enrollment and benefit assignment. If any related records are missing, the flow creates them as needed.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Program and Case Management | Create Participant Benefits

Generate a benefit disbursement record that includes all required records for program enrollment and benefit assignment. If any related records are missing, the flow creates them as needed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Nonprofit add-on or included in Agentforce 1 Nonprofit Edition. Requires each user to have the Agentforce for Nonprofit add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d43594e70">Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43594e70 ">To execute actions in Employee Agent agents:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43594e70 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;language=en_US" target="_blank">SEE THIS PAGE FOR DETAILS</a></td>

        </tr>
        <tr class="">
          <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43594e70 ">To run flows:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43594e70 ">Run Flows</td>

        </tr>
        <tr class="">
          <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43594e70 ">To turn on Nonprofit Cloud AI Settings:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43594e70 ">Customize Applications</td>

        </tr>
        <tr class="">
          <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43594e70 ">To use the Program Management assistive AI features:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43594e70 ">Programs Assistive AI</td>

        </tr>
        <tr class="">
          <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43594e70 ">To use the Create Participant Benefits action:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43594e70 ">Advanced Program Management permission</td>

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

            <td class="slds-cell-wrap" style="vertical-align:top;">CreateParticipantBenefits</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Flow</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Get Participant Goal</p>
              <p style="margin-bottom:0;">(createParticipantBenefits)</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">No</td>

          </tr>
        </tbody>
      </table>

## Guidelines and Considerations

- Include key words in your requests to the agent, such as benefit or goal, especially if you have benefits and goals with similar names.
- Clear your agent conversation history between participants to avoid confusion.
- When confirming the new benefit disbursement, the user sees the fields from the compact layout. Modify the fields on the Benefit or Person Account page layouts to show different fields.
- If a field's API name differs from its label, add it to the list of fields in the instructions.
- The flow behind this action is an overridable flow. Copy and customize the flow to better fit your organization’s needs.
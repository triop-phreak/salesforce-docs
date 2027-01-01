---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a87b2e7805d3cac8f24376dba596bab6dd13ea3a894c4fcea23c801e02a6d0f
title: "Subagent: Complaint Handling"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_subagent_complaint_handling.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_subagent_complaint_handling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9f0fe14a98e8cd0f867ff239f5e9e0e78a84dadbd4754f178a9c3554f32f795
description: Complaint handlers can use the Complaint Handling subagent to manage the full lifecycle of a customer complaint from investigation to resolution. The agent helps handlers analyze current complaint details and search for similar historical complaints to identify proven resolution strategies. Handlers can also generate audit-ready complaint resolution notes, update complaint records, and draft customer responses.
products:
  - Financial Services
release: "264"
---
# Subagent: Complaint Handling

Complaint handlers can use the Complaint Handling subagent to manage the full lifecycle of a customer complaint from investigation to resolution. The agent helps handlers analyze current complaint details and search for similar historical complaints to identify proven resolution strategies. Handlers can also generate audit-ready complaint resolution notes, update complaint records, and draft customer responses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition. Requires each user to have the Agentforce for Financial Services add-on to access the action.</td></tr></tbody></table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_example.png)

Example

Here’s how complaint handlers at financial institutions can investigate and resolve complaints by using Agentforce.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d255273e75">Instructions</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d255273e78">Example Utterance or User Input</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d255273e81">Agent Response</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d255273e84">Standard Action Engaged</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d255273e75 ">Locate a specific complaint or case records and determine the appropriate
            object.</td>

          <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d255273e78 ">How did we resolve complaint PC-000001234?</td>

          <td data-label="Agent Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d255273e81 ">The agent extracts the object name, identifies the object type, and retrieves the
            specific Salesforce record ID matching the provided name.</td>

          <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d255273e84 ">
            <ul>
              <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_identify_object_by_name.htm&amp;language=en_US" target="_blank">Identify Object by Name</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_identify_record_by_name.htm&amp;language=en_US" target="_blank">Identify Record by Name</a></li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d255273e75 ">Gather the complete context of the current complaint.</td>

          <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d255273e78 ">Analyze this complaint.</td>

          <td data-label="Agent Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d255273e81 ">The agent verifies the record ID (e.g., prefix 500) and retrieves the full details of
            the current complaint record.</td>

          <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d255273e84 "><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_get_record_details.htm&amp;language=en_US" target="_blank">Get Record Details</a></td>

        </tr>
        <tr class="">
          <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d255273e75 ">Retrieve specific complaint records based on defined criteria and conditions.</td>

          <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d255273e78 ">Show me similar open complaints that were in the past 3 months.</td>

          <td data-label="Agent Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d255273e81 ">The agent queries the database by using the specified field conditions and returns a
            list of matching records.</td>

          <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d255273e84 "><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_query_records.htm&amp;language=en_US" target="_blank">Query Records</a></td>

        </tr>
        <tr class="">
          <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d255273e75 ">Search for similar historical complaints by using semantic search.</td>

          <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d255273e78 ">Are there any past complaints similar to this complaint?</td>

          <td data-label="Agent Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d255273e81 ">The agent searches historical records and returns a ranked list of relevant similar
            complaints, showing specific fields as clickable links while excluding the current
            record.</td>

          <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d255273e84 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_cmplnt_assst_find_similar_cmplnt.htm&amp;language=en_US" target="_blank">Find Similar Complaints</a></td>

        </tr>
        <tr class="">
          <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d255273e75 ">Identify common resolution patterns and derive the next steps.</td>

          <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d255273e78 ">For this complaint, what is the next step for resolving it?</td>

          <td data-label="Agent Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d255273e81 ">The agent extracts actionable insights from similar resolved cases and suggests next
            steps based strictly on the historical resolution summaries.</td>

          <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d255273e84 ">*Agent Reasoning</td>

        </tr>
        <tr class="">
          <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d255273e75 ">Generate an audit-ready resolution summary.</td>

          <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d255273e78 ">Generate a value for the resolution summary field for this complaint.</td>

          <td data-label="Agent Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d255273e81 ">The agent creates a concise, factual, and audit-ready summary highlighting key actions,
            status, and next steps.</td>

          <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d255273e84 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_cmplnt_assst_gnrte_res_note.htm&amp;language=en_US" target="_blank">Generate Resolution Note</a></td>

        </tr>
        <tr class="">
          <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d255273e75 ">Update the public complaint record with the generated resolution summary.</td>

          <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d255273e78 ">Update the resolution summary field for this complaint with the note you
            generated.</td>

          <td data-label="Agent Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d255273e81 ">The agent extracts the target field from the user input and updates the specified field
            on the public complaint record with the resolution note that it generated in the previous
            step.</td>

          <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d255273e84 ">
            <ul>
              <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_extract_fields_values.htm&amp;language=en_US" target="_blank">Extract Fields And Values From User Input</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_update_record.htm&amp;language=en_US" target="_blank">Update Record</a></li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d255273e75 ">Draft a compliant customer resolution letter or email.</td>

          <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d255273e78 ">Draft a formal complaint resolution letter to send to this customer.</td>

          <td data-label="Agent Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d255273e81 ">The agent aggregates complaint details and drafts a response focused on the resolution
            summary, making sure that it appends all mandatory regulatory disclaimers at the end.</td>

          <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d255273e84 ">
            <ul>
              <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_cmplnt_asst_draft_cust_rspns.htm&amp;language=en_US" target="_blank">Draft Customer Response</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_draft_or_revise_email.htm&amp;language=en_US" target="_blank">Draft or Revise Email</a></li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_example.png)

Example

\* Indicates that the agent relies on the underlying Large Language Model (LLM) and its instructions to process information, rather than calling a specific, prebuilt action. For example, when identifying common resolution patterns, the agent reads the retrieved historical records and uses natural language processing to derive logical next steps.

## Examples of Utterances That Trigger This Subagent

- Are there any past complaints similar to this complaint?
- Show me how we have handled similar complaints in the past.
- Did we get any ‘attempts to collect debt which isn't owed’ type of complaints in the past?
- Are there any complaints similar to PC-0000007890?
- Who resolved a similar complaint recently and how?
- For this complaint, what is the next step for resolving it?
- Are there any recommended steps for resolving this complaint?
- How did we resolve the complaint PC-0000001234?
- Can you provide a complaint resolution summary for this complaint?
- Can you provide a complaint resolution summary for the complaint PC-0000007890?
- Generate a value for the resolution summary field for this complaint. Be concise.
- Draft a formal complaint resolution letter to send to this customer.
- Generate a complaint closure email for this complaint.
- Can you update the complaint status to Resolved?
- Update the cause type and cause subtype for this complaint.
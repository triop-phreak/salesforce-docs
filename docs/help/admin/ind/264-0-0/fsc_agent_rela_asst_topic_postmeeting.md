---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7fdc5b7336d0173d6bf007075d48254506184c9d8eca0c0f08d340c414bde368
title: "Subagent: Post-Meeting Assistance for Relationship Management"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_rela_asst_topic_postmeeting.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_rela_asst_topic_postmeeting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e9ce7e20d478ec8c8bd8b5652c847e0f23ded12b08e90deb3400ed32a4ffdb8
description: Helps relationship managers manage post-meeting activities at the banks. Organizes meeting notes according to the user’s inputs and creates records for interaction, interaction summary, and interaction attendee. Shows meeting interest tags, logs relevant opportunities, updates account plans, sends emails, and defines follow-up tasks based on meeting discussions.
products:
  - Financial Services
release: "264"
---
# Subagent: Post-Meeting Assistance for Relationship Management

Helps relationship managers manage post-meeting activities at the banks. Organizes meeting notes according to the user’s inputs and creates records for interaction, interaction summary, and interaction attendee. Shows meeting interest tags, logs relevant opportunities, updates account plans, sends emails, and defines follow-up tasks based on meeting discussions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition. Requires each user to have the Agentforce for Financial Services add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d194551e58">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d194551e58 ">To configure post-meeting assistance:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d194551e58 ">Access Banking Relationship Assistance</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d194551e58 ">To use Agentforce Employee Agent:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d194551e58 ">Manage AI Agents and Manage Agentforce Employee Agents</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d194551e58 ">To run prompt templates:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d194551e58 ">Execute Prompt Templates user permission</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d194551e58 ">To run flows associated with agent actions</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d194551e58 ">Run Flows app permission</td>

        </tr>
      </tbody>
    </table>

## Subagent Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">PostMeetingAssistance</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_query_records.htm&amp;language=en_US" target="_blank">Query Records</a>
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_identify_record_by_name.htm&amp;language=en_US" target="_blank">Identify Record by Name</a>
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_create_a_to_do.htm&amp;language=en_US" target="_blank">Create a To-Do</a>
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_update_record.htm&amp;language=en_US" target="_blank">Update Record</a>
              </p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_draft_or_revise_email.htm&amp;language=en_US" target="_blank">Draft or Revise Email</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_create_interaction.htm&amp;language=en_US" target="_blank">Create Interaction</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_create_interactionsum.htm&amp;language=en_US" target="_blank">Create Interaction Summary</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_create_accountplanobj.htm&amp;language=en_US" target="_blank">Create Account Plan Objective</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_create_interactionattendee.htm&amp;language=en_US" target="_blank">Create Interaction Attendee</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_create_accountplanobjmeas.htm&amp;language=en_US" target="_blank">Create Account Plan Objective Measure</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_restruct_meeting_notes.htm&amp;language=en_US" target="_blank">Restructure Meeting Notes</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_create_meeting_opportunity.htm&amp;language=en_US" target="_blank">Create Opportunity Based on Meeting Notes</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_get_interactions_range.htm&amp;language=en_US" target="_blank">Get Interactions By Date Range</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_interest_tag.htm&amp;language=en_US" target="_blank">Create Interest Tag</a></p>
            </td>

          </tr>
        </tbody>
      </table>

## Examples of Utterances That Trigger This Subagent

- “I just finished a meeting with Acme Inc. Please structure the details and create interaction summary.”
- “Add Carole White as one of the attendee.”
- “Identify potential opportunities from this meeting and create records.”

## Guidelines and Considerations

- To use agent actions associated with the Post-Meeting Assistance subagent, make sure that you have permission to create Interaction, Interaction Summary, Interaction Attendee, Account Plan Objective, Account Plan Objective Measure, and Opportunity records.
- The Banking Relationship Assistance agent actions are built using Salesforce flows which includes only necessary fields. You can customize these actions to include additional fields. To tailor the flow's business logic to your needs, clone the standard agent actions available in Agentforce Assets.
- The actions create records automatically to keep the conversation smooth. If you need user confirmation for record creation, clone the actions and add the necessary confirmation steps.
- LLMs don't know the user's timezone. So, when performing actions that involve date and time, like Create Interaction, include the time along with the timezone. For example: The meeting was at 2:30 PM PST.
- To maintain context, timezone information is automatically passed between actions when they are run sequentially. For example, the timezone from the Restructure Meeting Notes action is used by the subsequent Create Interaction action.
- Users can access Create Interest Tag action with Access Banking Relationship Assistance and Einstein for Financial Services permissions.
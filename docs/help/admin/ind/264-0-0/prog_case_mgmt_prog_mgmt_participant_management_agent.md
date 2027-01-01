---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c2cc47879742c04dca1154de42dc3714f7b2e602204ad0db663b4202f48919e7
title: Participant Management Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prog_case_mgmt_prog_mgmt_participant_management_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_participant_management_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50325f2ab3fdf03400381b7fb5d3aa634a45f29409c339e140cef33a7d6dc032
description: Create benefit disbursements, referrals, tasks, and interaction summaries, participant summaries, and update participant goals for program management with an assistive AI agent. Deploy the Agent in your Slack workspace.
products:
  - Industry Solutions
  - Education
  - Nonprofit
  - Public Sector
release: "264"
---
# Participant Management Agent

Create benefit disbursements, referrals, tasks, and interaction summaries, participant summaries, and update participant goals for program management with an assistive AI agent. Deploy the Agent in your Slack workspace.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with an Agentforce or Einstein for Sales, Service, Platform, or Industry add-on license, where Program Management is enabled. Requires each user to have the Agentforce or Einstein add-on to access the actions.</td></tr></tbody></table>

With the Participant Management Agent, case managers, service providers, and program staff members can complete these tasks.

- Create and update referral records
- Create benefit disbursements
- Update participant goals
- Prepare and create notes
- Create tasks related to program participants
- Summarize a participant and their program engagement

## Agentforce Participant Management Permissions

Review the required permissions for using the Participant Management Agent.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2532e104">Task</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2532e107">Required Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d2532e104 ">To use Program Management:</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d2532e107 ">See <a href="https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Program Management. Then learn about how your product handles permissions and how to assign them.">Program
                Management Editions and Permissions</a></td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d2532e104 ">To use Program Management generative AI features:</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d2532e107 ">Programs Assistive AI permission set</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d2532e104 ">To create and manage the prompt template to build and activate new
              agents</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d2532e107 ">Prompt Template Manager permission set</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d2532e104 ">To run and use the prompt template</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d2532e107 ">Prompt Template User permission set</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d2532e104 ">To manage referrals:</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d2532e107 ">Case Referral permission set</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d2532e104 ">To manage interactions and interaction summaries:</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d2532e107 ">Interaction Summary permission set</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d2532e104 ">To view the intake checklist</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d2532e107 ">
              <p>Form Framework User permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Form Framework Manager permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d2532e104 ">To view Application Form objects and fields:</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d2532e107 ">Track Applications permission set</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d2532e104 ">To access all complaint objects and fields:</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d2532e107 ">Complaints Management Access</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d2532e104 ">To access care plans, care barriers, care barrier types, and care plan
              details:</td>

            <td data-label="Required Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d2532e107 ">Care Plans Access</td>

          </tr>
        </tbody>
      </table>

## Participant Management Agent Template, Subagents, and Actions

Use the Participant Management agent template to create benefit disbursements, referrals, and interaction summaries, and update participant goals with an assistive AI agent. The agent template contains the subagents and actions needed to accomplish the agent’s jobs.

To refine and craft a structured client note from rough meeting notes, use these agent components.

- Prepare Participant Notes prompt template
- Participant Notes subagent
- Prepare Participant Notes action

To create a summary of a participant and their program engagement during a specified date range, use these agent components.

- Prepare Participant Summary prompt template
- Participant Summary subagent
- Prepare Participant Summary action

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/images/icon_note.png)

Note Beginning in April 2026, agent topics are now called subagents. There are no changes to functionality. During this transition, you may see a mix of the new and previous terms in our documentation.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2532e269">Subagent</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2532e272">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2532e275">Included Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Subagent" class="slds-cell-wrap" style="vertical-align:top;" headers="d2532e269 ">Participant Benefit Management</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d2532e272 ">Logs participant benefit disbursements when the user conveys the intent to
              create a record by using words such as “record,” “log,” “apply,” and
              “disburse”.</td>

            <td data-label="Included Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d2532e275 ">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_prog_case_mgmt_create_participant_benefits.htm&amp;language=en_US" target="_blank">Create Participant Benefits</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_identify_record_by_name.htm&amp;language=en_US" target="_blank">Identify Record by Name</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_get_record_details.htm&amp;&amp;language=en_US" target="_blank">Get Record Details</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_query_records.htm&amp;language=en_US" target="_blank">Query Records</a></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Subagent" class="slds-cell-wrap" style="vertical-align:top;" headers="d2532e269 ">Participant Goal Management</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d2532e272 ">Updates goals when the user includes keywords such as “started,” “completed,”
              or “update” a goal in the request. For example, “Jane Doe started her goal . .
              .”.</td>

            <td data-label="Included Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d2532e275 ">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_prog_case_mgmt_get_participant_goal.htm&amp;language=en_US" target="_blank">Get Participant Goal</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_identify_record_by_name.htm&amp;language=en_US" target="_blank">Identify Record by Name</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_get_record_details.htm&amp;&amp;language=en_US" target="_blank">Get Record Details</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_update_record.htm&amp;language=en_US" target="_blank">Update Record</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_extract_fields_values.htm&amp;language=en_US" target="_blank">Extract Fields and Values from User
                    Input</a></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Subagent" class="slds-cell-wrap" style="vertical-align:top;" headers="d2532e269 ">Participant Referral Management</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d2532e272 ">Assists case managers in creating internal or outbound referral
              records.</td>

            <td data-label="Included Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d2532e275 ">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_prog_case_mgmt_create_referral.htm&amp;language=en_US" target="_blank">Create Referral</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_identify_record_by_name.htm&amp;language=en_US" target="_blank">Identify Record by Name</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_get_record_details.htm&amp;&amp;language=en_US" target="_blank">Get Record Details</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_update_record.htm&amp;language=en_US" target="_blank">Update Record</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_extract_fields_values.htm&amp;language=en_US" target="_blank">Extract Fields and Values from User
                    Input</a></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Subagent" class="slds-cell-wrap" style="vertical-align:top;" headers="d2532e269 ">Participant Notes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d2532e272 ">Clean up informal notes by formatting them and identifying and requesting
              missing details from the user. Prepare them for official documentation in a new or
              existing interaction record. Create interaction and interaction summary records to
              save the finalized notes.</td>

            <td data-label="Included Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d2532e275 ">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_prog_case_mgmt_prepare_participant_notes.htm&amp;language=en_US" target="_blank">Prepare Participant Notes</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_create_interaction.htm&amp;language=en_US" target="_blank">Create Interaction</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_create_interactionsum.htm&amp;language=en_US" target="_blank">Create Interaction Summary</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_identify_record_by_name.htm&amp;language=en_US" target="_blank">Identify Record by Name</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_query_records.htm&amp;language=en_US" target="_blank">Query Records</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_update_record.htm&amp;language=en_US" target="_blank">Update Record</a></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Subagent" class="slds-cell-wrap" style="vertical-align:top;" headers="d2532e269 ">Participant Task Management</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d2532e272 ">Creates tasks or reminders to follow up with a participant when the user
              explicitly requests a task to be created. For example, if the user uses phrases such
              as “remind me,” “set a reminder,” or “create a follow-up”.</td>

            <td data-label="Included Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d2532e275 ">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_create_a_to_do.htm&amp;language=en_US" target="_blank">Create a To-Do</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_identify_record_by_name.htm&amp;language=en_US" target="_blank">Identify Record by Name</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_get_record_details.htm&amp;&amp;language=en_US" target="_blank">Get Record Details</a></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Subagent" class="slds-cell-wrap" style="vertical-align:top;" headers="d2532e269 ">Participant Summary</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d2532e272 ">Assist staff working with program participants by generating an overall summary
              for a participant, including related records, or by providing summaries of related
              records. The subagent doesn’t provide answers to general Salesforce or FAQ-style
              questions or provide a list of goal statuses.</td>

            <td data-label="Included Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d2532e275 ">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_prog_case_mgmt_prepare_participant_summary.htm&amp;language=en_US" target="_blank">Prepare Participant Summary</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_identify_record_by_name.htm&amp;language=en_US&amp;type=5" target="_blank">Identify Record by Name</a></li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

SEE ALSO:

- [Set Up Your Agent](https://help.salesforce.com/s/articleView?id=ai.agent_parent_setup.htm&language=en_US)
- [Configure Your Agent](https://help.salesforce.com/s/articleView?id=ai.agent_parent_configure.htm&language=en_US)
- [Add a Subagent to Your Agent from the Asset Library](https://help.salesforce.com/s/articleView?id=ai.agent_topics_add_asset.htm&language=en_US)
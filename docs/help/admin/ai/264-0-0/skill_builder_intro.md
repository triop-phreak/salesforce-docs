---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4388f6647c9db0d3ed6af4b5f77ad21a2dcbbc44bccf7a8b4a82dd40e845529a
title: Skills Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/skill_builder_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.skill_builder_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fdc1a2baa5d1ca4b9f2736fa0b0d07de50f5a6faaeada1ba784178caf5ded30f
description: Create, test, publish, and share skills in Skill Builder so an AI agent can complete a repeatable task.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Skills Builder

Create, test, publish, and share skills in Skill Builder so an AI agent can complete a repeatable task.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Einstein for Sales add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d230462e67">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d230462e67 ">To create, edit, run, and share your own skills in Skill Builder:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d230462e67 ">
            <p>AI Skill User permission set</p>
            <ul>
              <li>Skill User</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d230462e67 ">To create, edit, run, and share all skills in Skill Builder:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d230462e67 ">
            <p>AI Skill Manager permission set</p>
            <ul>
              <li>Skill User</li>

              <li>Skill Manager</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

A skill is a reusable workflow that gives an Agentforce agent or Agentforce Coworker guidance for a repeatable task. Unlike a prompt template, which generates text in one pass, a skill can also run tools as part of the same task, such as creating or updating records, sending email, or posting to Slack.

Each skill includes these parts:

- Instructions: Markdown that tells the large language model (LLM) what to do and in what order.
- Tools: What the skill can run in Salesforce or connected systems, such as querying, updating, or creating records, or sending email.
- Context: Reference data that grounds the skill in your org, such as a policy document or a competitor list.
- Inputs: Record IDs or values the skill needs at run time. Page context supplies inputs when possible.

Get started in this order.

1. Assign AI Skill User or AI Skill Manager so that Skills appear in the App Launcher, Agentforce Studio, and Agentforce Coworker.
2. Create a skill with instructions and, if needed, tools and context.
3. Publish and share the skill. Recipients add it to My Skills from Browse.
4. Run from My Skills, with /, or by describing the task using Coworker.

#### See Also

- [Get to Know Skills and Skill Builder](https://help.salesforce.com/s/articleView?id=ai.skill_builder_get_to_know.htm&release=264.0.0&type=5 "Learn what a skill is, how Skill Builder is organized, and when to use a skill.")
- [Create a Skill in Agentforce Studio](https://help.salesforce.com/s/articleView?id=ai.skill_builder_create_studio.htm&release=264.0.0&type=5 "Create a skill in Skill Builder, and then add instructions and context.")
- [Create a Skill from Agentforce Coworker](https://help.salesforce.com/s/articleView?id=ai.skill_builder_create_coworker.htm&release=264.0.0&type=5 "Create a skill from Agentforce Coworker by describing it in Ask mode.")
- [Manage Skills](https://help.salesforce.com/s/articleView?id=ai.skill_builder_manage.htm&release=264.0.0&type=5 "Share skills and choose which published skills appear in My Skills.")
- [Skill Builder Considerations](https://help.salesforce.com/s/articleView?id=ai.skill_builder_considerations.htm&release=264.0.0&type=5 "Considerations for building, sharing, running, and deploying skills.")
- [How Users Work with a Skill](https://help.salesforce.com/s/articleView?id=ai.skill_builder_how_users_work.htm&release=264.0.0&type=5 "After you publish a skill, users run it from Use in chat, from a slash command, or by describing a task.")
- [Skill Builder Examples](https://help.salesforce.com/s/articleView?id=ai.skill_builder_examples.htm&release=264.0.0&type=5 "Copy a sample skill into Skill Builder, and then adapt the name, description, and instructions for your org. The Daily Briefing sample returns a salesperson’s meetings, pipeline, cases, and Slack highlights.")
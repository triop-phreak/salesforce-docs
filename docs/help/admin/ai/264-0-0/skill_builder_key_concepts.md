---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15acbab71c4fafe8f65ee7aa50d56df1795cf3261f9eca4afda0e05352ad9dfe
title: Key Concepts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/skill_builder_key_concepts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.skill_builder_key_concepts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 639e5b76f269f2fffe817730133cf0b8559dacd4d91be0d452d9e2e0cb9f8a65
description: Learn the key terms used in Skills and Skill Builder.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Key Concepts

Learn the key terms used in Skills and Skill Builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Einstein for Sales add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d64845e67">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64845e67 ">To create, edit, run, and share your own skills in Skill Builder:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64845e67 ">
            <p>AI Skill User permission set</p>
            <ul>
              <li>Skill User</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64845e67 ">To create, edit, run, and share all skills in Skill Builder:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64845e67 ">
            <p>AI Skill Manager permission set</p>
            <ul>
              <li>Skill User</li>

              <li>Skill Manager</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

## Skill

A reusable workflow that can generate text and run agent actions as part of a repeatable task. A skill isn’t an Agentforce subagent. Skills are private by default until shared.

## Skill Builder

The editor where you create, configure, and publish skills. Open it from Agentforce Studio, the App Launcher, or Coworker.

## My Skills

The list of skills a user can run in Coworker. A skill is added to My Skills when the user creates it or the skill is added from Browse.

## Browse

The list of skills the user can access that aren’t in My Skills. From Browse, click **Add to My Skills**. Removing a skill from My Skills doesn’t revoke access.

## Instructions

Markdown that tells the AI model what to do, in what order, and how to use agent actions and context. The canvas uses Objective, Steps, Guidelines, Data & Tools, and Examples in the instructions.

## Tools

In Skill Builder, under Resources, Tools lists agent actions a skill can run. Examples include Record Query, Record Update, Record Create, Send Email, and Send Slack Message.

## Context

The reference data that grounds the skill in your org, such as a competitor list, a policy document, or a mapping table. To add context in the instructions canvas, click **Insert Resource** or type `@`.

## Skill Version

A snapshot of the skill’s instructions and configuration. The published version is the one that runs.

## Publish and Unpublish

Publish a version to run a skill. Unpublish a skill to stop the skill from being run. Unpublishing removes the skill from My Skills, but doesn’t remove access to the skill.

## Standard Skill and Custom Skill

A standard skill is provided by Salesforce. A custom skill is created in the org.

## Skills vs. Prompt Templates

A prompt template gathers inputs, resolves merge fields, and sends one completed prompt to the AI model. A skill reads instructions, collects inputs, can run agent actions, and returns a result.

Use a prompt template when you need one response, such as a summary, email draft, or field value. Use a skill when you need a multi-step task that can run agent actions.

#### See Also

- [Enable Skill Builder](https://help.salesforce.com/s/articleView?id=ai.skill_builder_enable.htm&release=264.0.0&type=5 "Assign the AI Skill User or AI Skill Manager permission set to access Skill Builder in the App Launcher, Agentforce Studio, and Agentforce Coworker.")
- [Create a Skill in Agentforce Studio](https://help.salesforce.com/s/articleView?id=ai.skill_builder_create_studio.htm&release=264.0.0&type=5 "Create a skill in Skill Builder, and then add instructions and context.")
- [Create a Skill from Agentforce Coworker](https://help.salesforce.com/s/articleView?id=ai.skill_builder_create_coworker.htm&release=264.0.0&type=5 "Create a skill from Agentforce Coworker by describing it in Ask mode.")
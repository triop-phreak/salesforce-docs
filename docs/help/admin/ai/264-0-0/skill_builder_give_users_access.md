---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27e37401401268b6e672c0c42c435402cd243d6a0602e009ba0a88bf1a1b39e8
title: Give Users Access to Skills
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/skill_builder_give_users_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.skill_builder_give_users_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad4f3a37b2554d167c14c7e01b91a13e948dfee86ce34aa377f8272412fcb200
description: Assign AI Skill User or AI Skill Manager, and then decide who can use each skill.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Give Users Access to Skills

Assign AI Skill User or AI Skill Manager, and then decide who can use each skill.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Einstein for Sales add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d187946e67">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d187946e67 ">To create, edit, run, and share your own skills in Skill Builder:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d187946e67 ">
            <p>AI Skill User permission set</p>
            <ul>
              <li>Skill User</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d187946e67 ">To create, edit, run, and share all skills in Skill Builder:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d187946e67 ">
            <p>AI Skill Manager permission set</p>
            <ul>
              <li>Skill User</li>

              <li>Skill Manager</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

## Assign a Permission Set

1. Identify who creates skills and who governs all skills in the org.
2. Assign the AI Skill User permission set to people who create, share, and run skills.
3. Assign the AI Skill Manager permission set to people who govern all skills in the org.
4. Confirm that those users see Skills in Agentforce Studio, the App Launcher, or Agentforce Coworker.
5. Confirm that users can run a published, shared skill.

Assigning AI Skill User lets the user run skills they can access. For the slash command, the skill is published, in My Skills, and in scope.

## Who Can Access a Skill

Skills use the Salesforce sharing model. By default, only the skill owner can use and edit a skill. Other users get access in these ways.

- Sharing: The skill owner or a Salesforce admin shares the skill with specific users, roles, or groups.
- Role hierarchy: When **Grant Access Using Role Hierarchies** is turned on, users in roles above the skill owner can view the skill.
- AI Skill Manager permission set: Users with this permission set can manage all skills in the org.

Skills are private by default until shared. Share grants access to the skill. Recipients see the skill in **Browse** and can add it to **My Skills**.

## Turn On Grant Access Using Role Hierarchies

1. From Setup, select **Einstein**, and then select **Einstein Setup**.
2. Scroll to Skill Settings.
3. Turn on **Grant Access Using Role Hierarchies**.

Users in roles above the skill owner can view skills that the owner can access.

#### See Also

- [Enable Skill Builder](https://help.salesforce.com/s/articleView?id=ai.skill_builder_enable.htm&release=264.0.0&type=5 "Assign the AI Skill User or AI Skill Manager permission set to access Skill Builder in the App Launcher, Agentforce Studio, and Agentforce Coworker.")
- [Manage Skills](https://help.salesforce.com/s/articleView?id=ai.skill_builder_manage.htm&release=264.0.0&type=5 "Share skills and choose which published skills appear in My Skills.")
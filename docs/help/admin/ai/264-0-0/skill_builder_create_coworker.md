---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9d22377594b096ebce8d7a1bc6484a7c81f9609ad7d82059eac72aa22461382
title: Create a Skill from Agentforce Coworker
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/skill_builder_create_coworker.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.skill_builder_create_coworker.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f66e693c7767123211b77f49bf530c37804a17b0484eb1e5a07794db643edb00
description: Create a skill from Agentforce Coworker by describing it in Ask mode.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Create a Skill from Agentforce Coworker

Create a skill from Agentforce Coworker by describing it in Ask mode.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Einstein for Sales add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d119400e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119400e69 ">To create, edit, run, and share your own skills in Skill Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119400e69 ">
              <p>AI Skill User permission set</p>
              <ul>
                <li>Skill User</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119400e69 ">To create, edit, run, and share all skills in Skill Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119400e69 ">
              <p>AI Skill Manager permission set</p>
              <ul>
                <li>Skill User</li>

                <li>Skill Manager</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

In Ask mode, describe the skill and Agentforce Coworker drafts it for you.

1. Click **Ask** to go to Ask mode in Agentforce Coworker.
2. Open the **Skills** tab.
3. Click **New**.
4. In **Conversational Create**, describe the skill.
    
    Include the objective, the instructions, and the context the skill uses.
5. Review the generated skill in the skill card.
6. Click **Confirm**.
    
    To change the draft, click **Ask a follow-up question**. To discard the draft, click **Cancel**.
7. Refresh the page so that the new skill appears in **My Skills**.

The skill stays private until you share it.

If the **Skills** tab doesn’t appear, then confirm that you have the AI Skill User or AI Skill Manager permission set.

#### See Also

- [Turn On Agentforce Coworker](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-turn-on-infrastructure.html)
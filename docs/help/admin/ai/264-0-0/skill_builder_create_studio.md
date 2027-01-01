---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6211ed66693a468bc85971d3070c251e645a3fc5a2808711467d1d8d6c22990
title: Create a Skill in Agentforce Studio
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/skill_builder_create_studio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.skill_builder_create_studio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75939432ae01776debffa3ee863360e62c61ce94ad27a55d03a30393ee0e5f40
description: Create a skill in Skill Builder, and then add instructions and context.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Create a Skill in Agentforce Studio

Create a skill in Skill Builder, and then add instructions and context.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Einstein for Sales add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22637e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22637e69 ">To create, edit, run, and share your own skills in Skill Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22637e69 ">
              <p>AI Skill User permission set</p>
              <ul>
                <li>Skill User</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22637e69 ">To create, edit, run, and share all skills in Skill Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22637e69 ">
              <p>AI Skill Manager permission set</p>
              <ul>
                <li>Skill User</li>

                <li>Skill Manager</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Create a skill from Agentforce Studio.

1. From the App Launcher, open Agentforce Studio.
2. In the left navigation, select **Skills**.
3. Click **New**.
4. Enter a name and description.
5. Choose where the skill is available: Agentforce Coworker or an Agentforce employee agent.
6. Write the skill instructions. See [Write Skill Instructions](https://help.salesforce.com/s/articleView?id=ai.skill_builder_write_instructions.htm&release=264.0.0&type=5 "Write Markdown instructions that tell the AI model what to do, in what order, and how to use agent actions and context.").
7. Add context. See [Add Context to a Skill](https://help.salesforce.com/s/articleView?id=ai.skill_builder_add_context.htm&release=264.0.0&type=5 "Add reference data so the skill is grounded in your org at run time.").
8. If the skill changes or queries records, add an agent action to the skill.
9. Click **Save**.
10. Click **Publish**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note Skills are private by default until shared. If Skills don’t appear, then confirm that you have the AI Skill User or AI Skill Manager permission set.
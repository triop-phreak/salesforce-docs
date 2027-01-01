---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9a8a857cf7a36bc76631234a2491d6bdf5c11bbda165edd20fe8af73193bfa9
title: Add Context to a Skill
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/skill_builder_add_context.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.skill_builder_add_context.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 913ce4d38b1063cdc98fff972067c9dae53c7f1e68941c31d5eea34d9aac11c6
description: Add reference data so the skill is grounded in your org at run time.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Add Context to a Skill

Add reference data so the skill is grounded in your org at run time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Einstein for Sales add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d209831e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d209831e69 ">To create, edit, run, and share your own skills in Skill Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d209831e69 ">
              <p>AI Skill User permission set</p>
              <ul>
                <li>Skill User</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d209831e69 ">To create, edit, run, and share all skills in Skill Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d209831e69 ">
              <p>AI Skill Manager permission set</p>
              <ul>
                <li>Skill User</li>

                <li>Skill Manager</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Context is reference data beyond the record, such as a competitor list, a policy document, or a mapping table.

1. In the instructions, click **Insert Resource** or type `@`.
2. Select the resource.
3. In Steps or Data & Tools, describe how to use that context.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note If the skill is available in Agentforce Coworker, then its connections such as Slack or Google Drive can also supply context when those connections are configured.
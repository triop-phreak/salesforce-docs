---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e387c4e2a16036e93a00fe5723eaf53ebd90e33d3792c54fedff4e4d61709ff
title: Write Skill Instructions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/skill_builder_write_instructions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.skill_builder_write_instructions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0b8cb3592ea75f924bfc81e7eed785f9dcb7c12e7e38cef9e039366c52f7e54
description: Write Markdown instructions that tell the AI model what to do, in what order, and how to use agent actions and context.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Write Skill Instructions

Write Markdown instructions that tell the AI model what to do, in what order, and how to use agent actions and context.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Einstein for Sales add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d134302e67">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d134302e67 ">To create, edit, run, and share your own skills in Skill Builder:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d134302e67 ">
            <p>AI Skill User permission set</p>
            <ul>
              <li>Skill User</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d134302e67 ">To create, edit, run, and share all skills in Skill Builder:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d134302e67 ">
            <p>AI Skill Manager permission set</p>
            <ul>
              <li>Skill User</li>

              <li>Skill Manager</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

When you open a new skill, choose a starting method on the Instructions canvas. The canvas uses this structure: Objective, Steps, Guidelines, Data & Tools, and Examples.

## Start with Outline

Start from a guided template.

1. In Skill Builder, click **New** **Start with Outline**.
2. Edit the prefilled instructions to fit your use case.
3. Complete Steps, Guidelines, Data & Tools, and Examples.

## Start with AI

Describe the skill in plain language and generate a draft.

1. Click **Start with AI**.
2. In the chat panel, describe what the skill does. For example, Create a skill that opens Salesforce cases including what’s new for the top 3 cases that need me today. Pull the latest comment or email on each so I have context. Include numbered steps, and an output format. Keep it concise.
3. Review the generated instructions in the canvas.
4. To keep the generated instructions, click **Accept change**.
5. To revise them, enter the change in the text box.
6. To discard them and start over, click **Undo**.
7. Edit the draft in the canvas, or continue in the chat to refine it.

Start with Outline and Start with AI use the same instruction structure: Objective, Steps, Guidelines, Data & Tools, and Examples.

## Write instructions for the AI model

1. In Objective, state the goal.
2. In Steps, number each task. Reference agent actions by name.
3. In Guidelines, state what not to do, especially when agent actions change data.
4. In Data & Tools, name the records or sources the skill uses and the agent actions it runs.
5. In Examples, show a user request and the expected result.
6. To add context, click **Insert Resource** or type @.

## Example instruction structure

```
Objective
You are a support specialist and your goal is to update a case category and type based on the policy document.

Steps
1. Query the case.
2. Compare the case details to the policy document.
3. Update category and type.
4. Pause for approval before writing the changes.

Guidelines
- Don’t close the case.
- Don’t change the case owner.
- Follow the policy document when you set category and type.

Data & Tools
- Use the case record and the policy document.
- Record Query, Record Update

Examples
- When a user says to update this case from the policy, set category and type, then pause for approval.
```

#### See Also

- [Add Context to a Skill](https://help.salesforce.com/s/articleView?id=ai.skill_builder_add_context.htm&release=264.0.0&type=5 "Add reference data so the skill is grounded in your org at run time.")
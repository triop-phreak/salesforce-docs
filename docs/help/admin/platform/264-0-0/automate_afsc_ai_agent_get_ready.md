---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d370115c17dd29d8abcad3240b41d830c33eaf2d8d7136cf1217150ea573deca
title: Get AI Agent Tasks Ready for Run Time in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_ai_agent_get_ready.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agent_get_ready.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 888ff9bce661bc992c00aafcfe0e43ea29dc390e4c6920a06e6b2bbd0ae9a4f8
description: Before you publish a blueprint, make sure that your AI agent tasks are tested and producing reliable results. This section walks you through how plans work, how to test them, and how to lock them for consistent run-time behavior in Regrello.
products:
  - Cross Cloud
release: "264"
---
# Get AI Agent Tasks Ready for Run Time in Regrello

Before you publish a blueprint, make sure that your AI agent tasks are tested and producing reliable results. This section walks you through how plans work, how to test them, and how to lock them for consistent run-time behavior in Regrello.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d13229e41">License Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d13229e41 ">
              <p>This feature is a workspace that’s external to your Salesforce org and requires
                a Regrello license. </p>
              <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
                executive.</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d13229e75">Role or Access Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13229e75 ">To manage tasks in Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13229e75 ">Admin role or Creator role</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Troubleshoot AI Agent Tasks in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agent_troubleshooting.htm&release=264.0.0&type=5 "Use this guide to diagnose and fix common AI agent issues in Regrello.")
- [Create an Automation Template with a Blueprint in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_create_blueprint.htm&release=264.0.0&type=5 "Use AI to generate a blueprint by describing your process and optionally uploading supporting documents. You can also build a blueprint from scratch or import one from another workspace. Anyone with the Creator role can generate blueprints in Regrello.")

## How the AI Agents Plan Their Work

AI agents in Regrello create a plan to complete a task and reuse that plan on all subsequent workflow runs.

### AI Agents Require a Plan

Tasks assigned to AI agents must have a plan to complete work. For example, an information searching task plan can include steps like searching for a supplier name in a data source, getting its information, then cross-referencing it with provided data to make sure that it matches. When a plan is locked, the agent follows the same steps in the same order on every subsequent workflow run, rather than reasoning from scratch each time. You can't publish a blueprint if it has a task that’s assigned to an AI agent without a plan.

### How Plans Are Generated

There are two ways to generate a plan:

- Test tab: Open the task and run a test from the Test tab. Using the Test tab is the recommended way to generate and validate a plan before publishing.
- Run a test workflow: Run a workflow from the draft blueprint. If the task doesn't have a saved plan, the AI agent generates one during the workflow run.

### Reviewing the Plan

You can review the plan in different places depending on how the plan generated. If you used the Test tab, the plan appears in the AI Agent Activity area of the Test tab. If the plan was generated during a workflow run from a draft blueprint, it's recorded in the task's Activity tab.

### What Erases a Plan

Sometimes the plan doesn’t work as expected and you need the agent to use a different plan. Other times, changes you make can accidentally erase a plan. These are the ways a saved plan can be erased.

- Editing anything in the task editor.
- Deleting fields from upstream tasks or the blueprint intake that are referenced in the AI agent task.
- Editing fields through the Fields page that are referenced in the AI agent task.
- Any failure when running the task in a test workflow. For example, the agent plan expects one date format, but you provide a different format.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-agentforce_operations-264-0-0-production-enus/5deff087-c30e-4bac-914d-a5e32d5960a8/images/icon_note.png)

Note You can erase and save a new plan only in a draft blueprint. To save a new plan in a published blueprint, create a new version of the blueprint, and then make your adjustments.

## Test Your AI Agent Tasks

Test AI agent tasks in Regrello with realistic sample data, hone instructions, and validate plans and results before publishing blueprints.

Reliable results require testing with realistic field values and files, and then improving the instructions for the AI agent based on the results. If you test with placeholder data, such as a task named Test Task, the AI agent can give misleading results.

1. In the navigation sidebar, click **Blueprints**.
2. Click the **Draft blueprints** tab.
3. Click **Edit** on the blueprint with the AI agent task to test.
4. Click the AI agent task that you want to test.
5. Click the **Test** tab.
6. Click **Run test** and review the generated values and activity history.
7. If the task completes, but the results are incorrect, go back to the **Configure** tab.
    
    For .docx output tasks, verify that template variables exactly match the requested field names, such as `{{ supplier_name }}` and `{{ renewal_date }}`.
    
    1. Refine your instructions or other parts of the task.
    2. Run the test again.
8. If the task has a problem, open the task.
    
    1. Click **Resolve problem**.
    2. Select **Re-run AI Agent**.
    3. Decide whether to try the AI agent plan again or generate a new plan.
    
    - To try again with the same plan, click **Confirm**.
    - To try again with a new plan for testing, select **Generate a new plan**, and then click **Confirm**. You can save this plan if the results are accurate.
9. If the task completes correctly, create and run a workflow with sample data from the draft blueprint to validate task interactions.
10. After results are consistently accurate, save the plan for each AI agent task, then publish the blueprint to lock plans.

## Locking an AI Agent's Plan

Publishing a blueprint locks the AI agent's plan in Regrello so it follows the same steps every time the workflow runs.

When you're happy with the AI agent's results and you're ready to lock the plan, publish your blueprint. The AI agent follows the locked plan every time the workflow runs.

If a locked plan fails, the agent reports a problem instead of trying a new approach. The agent reporting the problem makes failures visible and predictable so you can investigate and fix them.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-agentforce_operations-264-0-0-production-enus/5deff087-c30e-4bac-914d-a5e32d5960a8/images/icon_note.png)

Note You can't publish a blueprint if an AI agent task is missing a saved plan. AI agent tasks without a saved plan show a **Missing plan** badge on the task card. Test each AI agent task and confirm it has a saved plan before you publish.

If you change a blueprint, such as renaming a requested field, the saved plan can become invalid. Re-test the task before publishing again to make sure that the plan is still accurate.

To learn more about publishing a blueprint, see [Publish a Blueprint in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_publish.htm&release=264.0.0&type=5 "Publish a blueprint to make it available for others to use in Regrello.").
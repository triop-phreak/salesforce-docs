---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4e4a6739696aa9ca380c36edb9a00fdffd18fd0c8b99cc545bde4bf5f492d66
title: Create and Test a Bridget Task
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_bridget_create_test_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_bridget_create_test_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4b253293709c6853648ef622f54442b37a19f1b15ff985593d8e74e49dd33c8
description: Create a Bridget task by recording work you already know how to do, reviewing what Bridget learned, and testing it before you use it in a live workflow.
products:
  - Cross Cloud
release: "264"
---
# Create and Test a Bridget Task

Create a Bridget task by recording work you already know how to do, reviewing what Bridget learned, and testing it before you use it in a live workflow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d3155e39">License Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d3155e39 ">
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d3155e73">Role or Access Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3155e73 ">To manage integrations in Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3155e73 ">Admin role or Integration Admin role</td>

          </tr>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3155e73 ">To edit a blueprint in Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3155e73 ">Admin role, Creator role, or a user with Edit access for the blueprint</td>

          </tr>
        </tbody>
      </table>

Before you get started, confirm:

- An administrator has set up Bridget and the target system appears under **Validated** in Bridget **Systems**.
- You have a clear, repeatable task that reads or writes information in a system of record.
- You have access to a sandbox for the target system.
- [Record a Task for Bridget](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_bridget_record_task.htm&release=264.0.0&type=5 "Show Bridget how to complete one repeatable task by recording yourself completing it in a test environment.").

In Regrello:

1. Navigate to **Blueprints** and **Open** an existing blueprint or **Create** a new blueprint.
2. In a stage, select **Automation** and then **Bridget**.
3. Select an administrator-approved system.
4. Optional: Add guided instructions to explain what success looks like, including the information to use and the result to expect.
5. Upload the task recording.
6. Wait for Bridget to learn the task from your recording.
7. Review the generated task before you publish.
    
    Confirm the task name, when it starts, the information it needs, the information it returns, and how it handles exceptions. Match values already in your blueprint to the task inputs, and select outputs that later blueprint steps need.
8. Test the task with safe sample data that is similar to the work it handles later.
    
    Verify the result in the target system, the task outputs, and activity evidence. Update the task or recording and test again if results aren't correct.
9. (Optional) Go to Bridget to configure advanced functionality such as healing, timeouts, loops, and more.
10. Publish the blueprint after the Bridget task passes testing.
    
    Monitor task status and activity when the blueprint runs.

**Next Steps:**

- [Troubleshoot Bridget](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_bridget_troubleshooting.htm&release=264.0.0&type=5 "Fix common problems when you set up, teach, or run Bridget tasks.").
- [Build a Content Approval Workflow in Regrello](https://help.salesforce.com/s/articleView?id=platform.afo_workflow_example.htm&release=264.0.0&type=5 "Build a content approval blueprint in Regrello to automate your team's review and sign-off process. This example walks you through creating fields, configuring stages and tasks, testing the workflow end to end, and publishing the blueprint.").
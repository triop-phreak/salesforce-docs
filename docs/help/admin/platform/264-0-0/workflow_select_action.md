---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d6f4d1a3e29d94142bb14a5e611bd73612ef32ac1c6596ff9b8ba5b8451c619
title: Associate Actions with Workflow Rules or Approval Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/workflow_select_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.workflow_select_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44f7a8e883182101697b407ff651f9d80bf5c3d15230258ae0c05322d6c230fb
description: Associate actions that have already been created in your organization with a workflow rule and approval processes.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Associate Actions with Workflow Rules or Approval Processes

Associate actions that have already been created in your organization with a workflow rule and approval processes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d313029e73">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d313029e73 ">To select existing actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d313029e73 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important Support and updates for Workflow Rules have ended as of December 31, 2025. This means that support won't be provided for any workflow rules and bugs in the Workflow Rules product won't be fixed. See [Workflow Rules & Process Builder End of Support](https://help.salesforce.com/s/articleView?id=001096524&type=1&language=en_US).

After December 31, 2025, existing workflow rules continue to run, and you can activate, deactivate, and edit them; however we recommend using Flow Builder. To migrate existing workflow rules, plan your [switch to Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow_migrate_to_flow_learning_map.htm&release=264.0.0&type=5 "Flow Builder combines the capabilities of workflow rules and Process Builder in a single point-and-click tool, making it easier to create a triggered process. If you created triggered processes with workflow rules or Process Builder, use the Migrate to Flow tool to move them to Flow Builder. Start by migrating and testing in a sandbox environment before moving your new flows to production.") and use the [Migrate to Flow](https://help.salesforce.com/s/articleView?id=platform.flow_migrate_to_flow.htm&release=264.0.0&type=5 "Use the Migrate to Flow tool to convert your Process Builder processes and workflow rules into Flow Builder, including scheduled actions. The tool also supports partial migration of processes for most actions.") tool. For new automations, create flows in [Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&release=264.0.0&type=5 "Automation reduces repetitive work and helps your team complete tasks faster and more accurately. With Flow Builder, you can build simple or complex automations, forms, and guided experiences with no code. You can add forms to Salesforce pages and Experience sites, and launch flows using buttons, record triggers, or schedules.").

1. To associate existing workflow actions with a workflow rule:
    1. From Setup, enter Workflow Rules in the Quick Find box, then select **Workflow Rules**.
    2. Select the workflow rule.
    3. Click **Edit** in the Workflow Actions section.
    4. Click **Add Workflow Action** in either the Immediate Workflow Actions or Time-Dependent Actions section, depending on when you want the action to occur, and choose **Select Existing Action**.
    5. Select the type of action to associate with the workflow rule.
    6. Select the actions in the **Available Actions** box and use the right arrow to move them to the **Selected Actions** box. If necessary, select the left arrow to remove actions from the **Available Actions** box.
    7. Save your changes.
2. To associate existing workflow actions with an approval process:
    1. From Setup, enter Approval Processes in the Quick Find box, then select **Approval Processes**.
    2. Click the name of an approval process.
    3. To have the action occur during the initial submission, final approval, final rejection , or recall, click **Add Existing** in the Initial Submission Actions, Final Approval Actions, Final Rejection Actions, or Recall Actions section.
    4. To have the action occur during the approval steps, click **Show Actions** in the Approval Steps section, then click **Add Existing** in the Approval, Rejection, or Recall Actions section. See [Add an Existing Automated Action to Your Approval Process](https://help.salesforce.com/s/articleView?id=platform.approvals_selecting_approval_actions.htm&release=264.0.0&type=5 "If you’ve already created an automated action, you can add it to your classic approval process.")
    5. Select the type of action you want to associate with the approval process. The **Available Actions** box lists all existing actions of the selected type.
    6. Enter the name of a specific action in the text field and click **Find**.
    7. Select the actions in the **Available Actions** box that you want to associate with the approval process, and use the right arrow to move the actions to the **Selected Actions** box. If necessary, select the left arrow to remove actions from the **Available Actions** box.
    8. Save your changes.

#### See Also

- [Manage Automated Actions in Workflow Rules](https://help.salesforce.com/s/articleView?id=platform.managing_workflow_actions.htm&release=264.0.0&type=5 "Edit existing automated actions.")
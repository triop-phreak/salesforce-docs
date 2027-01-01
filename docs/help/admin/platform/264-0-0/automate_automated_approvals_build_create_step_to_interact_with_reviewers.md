---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64de62a8925a3bd934f3ecce31361e805a1767650018ba9751e7a543d0ba9210
title: Create a Step to Interact with Approvers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_build_create_step_to_interact_with_reviewers.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_build_create_step_to_interact_with_reviewers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb223895f7ff21674731f785051ebec2fabe17fde51323d0fb3b1460a01f13d2
description: Create approval steps to assign flow approval processes to specific people, groups, or queues. Approval steps generate work items that assigned approvers can approve or reject with or without running the associated flow. Approvers can complete approval work items via email when you enable email approval response in Process Automation Settings.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Create a Step to Interact with Approvers

Create approval steps to assign flow approval processes to specific people, groups, or queues. Approval steps generate work items that assigned approvers can approve or reject with or without running the associated flow. Approvers can complete approval work items via email when you enable email approval response in Process Automation Settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Approval Processes.">View supported editions for Flow Approval Processes.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d182567e61">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d182567e61 ">To open, edit, or create a flow approval process in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d182567e61 "><span>Manage Flow</span></td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d182567e61 ">To see the Manage All Flow Approval Processes tile:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d182567e61 "><span>Approval
                Designer</span></td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d182567e61 ">To complete assigned approval work items in the Work Guide or from the Approval
              Work Items list view:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d182567e61 "><span>Run Flows</span></td>

          </tr>
        </tbody>
      </table>

An orchestration run associated with an approval submission creates an approval work item for each approval step that it runs.

A screen flow called by an approval step requires a text output variable named `approvalDecision`. Valid values for this output variable are `Approve` or `Reject`. See Select an Action to Run in [Approval Steps](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_concepts_approval_step.htm&release=264.0.0&type=5 "Approval steps require user interaction and create approval actions that assigned approvers or delegates can complete asynchronously. Approvers can complete reviews without running the associated flow, so include only actions directly relevant to the approval work item. Use a background step after the approval step to update related records or send other notifications.").

The User field for an approval step’s assigned user includes internal users and credentialed site visitor, verify that they have the required access to the record under review.

To use Omni-Channel routing with Flow Approval Processes, set up Omni-Channel and associate queue to notify assigned approvers with the Omni-Channel widget based on your routing logic.

Create, test, and activate the screen flow that your approval step calls. If you use evaluation flows to control when steps start or complete, also create, test, and activate those evaluation flows.

When an orchestration run that's associated with a parent approval submission runs and it starts an approval step, it creates an approval work item. On work item creation, assigned approvers and their delegates receive a default email notification. For approvers and their delegates to receive notification emails, select Send Approval Work Item Assignment Emails to Approvers. See [Manage Approval Email Notifications](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_control_email_notifications.htm&release=264.0.0&type=5 "By default, a flow approval process sends email notifications to assigned approvers, their delegates, and approval submitters. Use approval email settings to manage emails sent to these groups.").

1. Determine which stage to add the approval step to.
2. In the stage element, click **\+ Add Step**, and select **Approval Step**.
3. Enter a label, API name, and description.
4. (Optional) Under Select When to Start the Step, select a condition.
    - To automatically start the step when the stage starts, select **When the stage starts, the step starts**.
    - To start the step after another step is completed, select **When another step is marked Completed, the step starts**. Then enter the name of the step to be completed first.
    - To specify up to 10 requirements to meet before the step can start, select **When the specified requirements are met, the step starts**. Then configure the requirements.
    - To use complex requirements to determine when the step starts, select **When the specified evaluation flow returns True, the step starts**. Then select an active evaluation flow.
5. Under Select an Action to Run, select an active screen flow that contains a text output variable named `approvalDecision` to run for the step. Provide values or the API names of resources for the selected flow’s required inputs. See Select an Action to Run in [Approval Steps](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_concepts_approval_step.htm&release=264.0.0&type=5 "Approval steps require user interaction and create approval actions that assigned approvers or delegates can complete asynchronously. Approvers can complete reviews without running the associated flow, so include only actions directly relevant to the approval work item. Use a background step after the approval step to update related records or send other notifications.").
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_tip.png)
    
    Tip Approvers can approve or reject approval work items without running the associated screen flow. Because the screen flow might not run, include only information needed for the approval decision. To perform other actions, use a background step after the approval step.
6. Under Select an Approver, select an assignment type.
    - To specify a user, select **User**.
    - To specify a regular public group, select **Group**.
    - To specify a group that’s a queue, select **Queue**.
    - To specify a resource that contains a user’s username, a group’s API name, or a queue’s API name when the orchestration run associated with an approval submission runs, select **Resource**.
7. Specify the assigned user, group, or queue.
    
    - If you selected User, search for the name of an internal user or a credentialed Experience Cloud site visitor, and select it from the list.
    - If you selected Group, search for a group’s label, and select it from the list.
    - If you selected Queue, search for a queue’s label, and select it from the list.
    - If you selected Resource, select the API name of the variable that contains the assignee’s username, group’s API name, or the queue’s API name when the orchestration run associated with an approval submission runs.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)
    
    Important Don’t select $User for Resource. The $User global variable evaluates to the system user when the flow approval process is running in system context. An approval step can’t be assigned to the system user.
8. (Optional) To send a custom email notification to approvers and their delegates when an approval work item is created for this step, select **Customize notification email**. Create text templates for a personalized email subject and body and enter their API names for **Subject** and **Body**. Or enter text for the email’s subject and body.
9. (Optional) To send a custom email notification to approvers and their delegates when an approval work item is created for this step, select **Customize notification email**. Create text templates for a personalized email subject and body and enter their API names for **Subject** and **Body**. Or enter text for the email’s subject and body.
10. Under Select Where to Complete the Action, select the API name of the variable that contains the ID of the record to be approved.
    1. To lock the record under review when the orchestration run associated with an approval submission runs and the approval step starts, select **Lock the record**. The record is automatically unlocked when the approver or their delegate completes the approval step.
    2. To allow the approver to update the record under review when it’s locked, select **Allow approver to edit the locked record**.
11. (Optional) Under Select When to Complete the Step, select a condition.
    - To complete the step when an approver or their delegate has completed the associated work item, select **When the assigned user has completed the screen flow, the step is marked Completed**.
    - To specify up to 10 requirements to meet before the step is completed, select **When the specified requirements are met, the step is marked Completed**. Then configure the requirements.
    - To use complex requirements to meet before the step is completed, select **When the specified evaluation flow returns True, the step is marked Completed**. Then select an evaluation flow that you’ve created, tested, and activated.
12. Save your work.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3e43470202ccb21580aa9f8ec528616876be5392f2225e696e05a9725154248
title: Debug a Flow Approval Process and Keep Data Changes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_troubleshoot_debug_flow_approval_process_default_mode.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_troubleshoot_debug_flow_approval_process_default_mode.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aae58bc79e3f7db3455cae982182664c19fdeddb55079bc191b8942fb462f2b8
description: Test and troubleshoot your flow approval process with database updates. Set a start point to skip earlier stages, an end point to stop before later stages, or both to isolate a middle segment. You can also set mock outputs for steps. A step that uses mock output doesn't run its referenced flow or make changes to the Salesforce database. You're the assigned user for all approval steps without defined mock output that meet their entry conditions.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Debug a Flow Approval Process and Keep Data Changes

Test and troubleshoot your flow approval process with database updates. Set a start point to skip earlier stages, an end point to stop before later stages, or both to isolate a middle segment. You can also set mock outputs for steps. A step that uses mock output doesn't run its referenced flow or make changes to the Salesforce database. You're the assigned user for all approval steps without defined mock output that meet their entry conditions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Approval Processes.">View supported editions for Flow Approval Processes.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d160810e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d160810e63 ">To debug a flow approval process</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d160810e63 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

Add the Orchestration Work Guide component to the record page layouts that are used by the records referenced by the flow approval process’s interactive steps. See [Make Assigned Approval Work Items Accessible on a Record Page](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_build_add_work_guide.htm&release=264.0.0&type=5 "Add the Orchestration Work Guide component to the record page layouts for record types referenced by approval steps. Configure the component so that assigned users can access and complete their approval work items.") or [Make Assigned Approval Work Items Accessible on an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_build_add_work_guide_external.htm&release=264.0.0&type=5 "Add the Orchestration Work Guide component to the related record page in your Aura and LWR sites for record types referenced by approval steps.").

To test completing approval work items using email, make sure that approval work item assignment emails are sent to approvers and that approvers can complete approval work items via email. See [Manage Approval Email Notifications](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_control_email_notifications.htm&release=264.0.0&type=5 "By default, a flow approval process sends email notifications to assigned approvers, their delegates, and approval submitters. Use approval email settings to manage emails sent to these groups.") and [Control Email Completion of Flow Approval Processes Approval Work Items](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_control_email_responses_to_approval_work_items.htm&release=264.0.0&type=5 "By default, assigned approvers and their delegates receive email notifications when an approval work item is created or reassigned. When approvers and their delegates receive email notifications, you can make it possible for them to complete approval work items associated with Flow Approval Processes approval submissions by replying to their email notifications."). If the Don’t send approver notifications advanced setting is selected for the flow approval process you’re debugging, you can’t complete approval work items via email. See [Control Approver Emails for a Flow Approval Process](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_control_approver_emails_for_specific_approval_orchestration.htm&release=264.0.0&type=5 "To stop sending email notifications to approvers and their delegates for approval submissions based on a specific flow approval process, use the advanced setting Don’t send approver notifications.").

You can debug an activated flow approval process, but we recommend testing it before you deploy and activate it in production.

## Open the Flow Approval Process from the Approvals App

Open the Flow Approval Processes list view from the Approvals Lightning app.

1. On the navigation bar, click ![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/resources-global/_corporate/images/app_launcher_icon.png).
2. In the search box, enter approvals, and then select **Approvals**.
    
    The Approvals app opens.
3. In the Approvals app, select **Manage All Flow Approval Processes**.
    
    The Flow Approval Processes list view opens.
4. Click the label of the flow approval process, and then click **View in Flow Builder**.
    
    The flow approval process opens in Flow Builder.

## Open the Flow Approval Process from Setup

In Setup, flow approval processes are shown on the Flows list view.

1. Click ![Gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/resources-global/_corporate/images/gear.png), and then select **Setup**.
2. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
3. Click the label of the flow approval process.
    
    The flow approval process opens in Flow Builder.

## Manage Start Points and End Points

Set a start point to skip earlier stages, an end point to stop before later stages, or both to isolate a middle segment. Set start points and end points only on Stage elements. To test a single stage, set it as both the start point and the end point. Steps in skipped stages don’t produce output values, even when they have configured test output, so configure test input for steps that rely on their output. Use multiple end points when testing decision paths. These settings don't persist when you save the flow approval process.

Saving a flow approval process also saves mock input. Clicking **Reset Debug Settings** doesn't affect mock input.

1. (Optional) Set a start point and configure test input for the steps that rely on output from stages that didn’t run.
    1. Hover over a stage.
    2. Click ![The actions icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/actions_icon.png).
    3. Select **Select as Start Point**.
        
        The
        
        ![start point icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow_builder_stage_start_point.png)
        
        appears on the stage element.
    4. Select a step that relies on output from a stage that didn’t run.
    5. In the Step panel’s Configure Test Input tab, enter the necessary values for the step.
        
        When you enter a test value, its toggle is set to Included.
    6. To configure test input for more steps that rely on output from stages that didn't run, repeat steps 1d and 1e.
2. (Optional) Remove a start point and ignore test input for steps.
    1. Hover over a stage.
    2. Click ![The actions icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/actions_icon.png).
    3. Select **Selected as Start Point**.
    4. Select a step with configured test input.
    5. In the Step panel's Configure Test Input tab, set the toggle to **Not Included** for the input values you want to ignore.
    6. To ignore configured test input values for more steps, repeat steps 2d and 2e.
3. (Optional) Set an end point.
    
    1. Hover over a stage.
    2. Click ![The actions icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/actions_icon.png).
    3. Select **Select as End Point**.
    
    The
    
    ![end point icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow_builder_stage_end_point.png)
    
    appears on the stage element.
4. (Optional) Remove an end point.
    1. Hover over a stage.
    2. Click ![The actions icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/actions_icon.png).
    3. Select **Selected as End Point**.

## Configure the Triggering Record for a Record-Triggered Flow Approval Process

To debug a record-triggered flow approval process, set the triggering record. This setting persists for the current Flow Builder session. Trigger a record-triggered orchestration in one of three ways: only when a record is created, only when a record is changed, or when a record is either created or updated.

Flow Builder preserves the selected triggering record value and setup option when you switch between Edit mode and Debug mode. Refreshing your browser or closing Flow Builder clears these selections.

1. On the Button Bar, click **Debug**.
    
    The Debug panel opens with the Setup tab selected.
2. For a flow approval process that’s triggered when a record is either created or updated, select the type of trigger to debug for.
    - To debug a trigger on a new record, for Run the automation As If The Record Is, select **Created**.
    - To debug a trigger on a record change, for Run the automation As If The Record Is, select **Updated**.
3. In the text box, select the record to use for the debug run’s triggering record.
4. Deselect **Run automation in rollback mode**.
5. To manually clear debug settings, click **Reset Debug Settings**.

## Set Input Variables for an Autolaunched Flow Approval Process

To debug an autolaunched flow approval process, set values for all of its input variables. The debug run fails if any input variable is missing or invalid. The values you specify persist for the current Flow Builder session.

Flow Builder preserves the input variable values and setup option when you switch between Edit mode and Debug mode. Refreshing your browser or closing Flow Builder clears these debug settings.

1. On the Button Bar, click **Debug**.
    
    The Debug panel opens with the Setup tab selected.
2. On the Setup tab, enter values for each relevant input variable.
3. Deselect **Run automation in rollback mode**.
4. To manually clear debug settings, click **Reset Debug Settings**.

## Manage Mock Output for Steps

Control the steps that the orchestration run associated with a flow approval process executes in debug mode. Set Define Test Output Values to Off to run a step’s referenced flow. Set mock output for any step that you don’t want to run while debugging. A step with Define Test Output Values set to On uses the defined mock output instead of running its referenced flow. Steps with defined mock output don’t make changes to the Salesforce database.

Saving a flow approval process also saves mock output. Clicking **Reset Debug Settings** doesn't affect mock output.

1. In the Debug panel, click the **Stages** tab.
2. Turn off mock output for each step in the flow approval process that you want to run.
    1. On the Stages tab of the Debug panel, for a step, click **Edit**.
        
        The Step properties panel opens to the Configure Test Output tab.
    2. On the Configure Test Output tab of the Step properties panel, set Define Test Output Values to **Off**.
3. Define mock output for each step in the flow approval process that you don’t want to run.
    1. On the Stages tab of the Debug panel, for a step, click **Edit**.
        
        The Step properties panel opens to the Configure Test Output tab.
    2. On the Configure Test Output tab of the Step properties panel, set Define Test Output Values to **On**.
    3. Enter values for the step’s output values.
4. Save the flow approval process.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)
    
    Note If you’re debugging an activated flow approval process you can save the automation only as a new flow approval process.

## Start an Orchestration Run for the Flow Approval Process

Debug a flow approval process and view its associated orchestration run results in the Details tab of the Debug pane. The orchestration run pauses for each asynchronous step with Manually Set Output Values set to Off. For background asynchronous steps, the orchestration run resumes after the background step is completed. For approval steps, the orchestration run resumes after you complete the associated approval work item.

1. On the Debug panel, click the **Setup** tab, and then click **Run**.
    
    The Details tab of the Debug panel shows cards for the orchestration run details.
2. Review the debug details. To see more information about a card, in the card, click **Details**.
3. For each approval step that pauses the orchestration run, complete the associated approval work item.
    
    - To complete the approval work item by running the approval step’s screen flow, open the record page of the record being approved, and then complete the screen flow in the Orchestration Work Guide.
    - To complete the approval work item from its email notification instead of running the approval step’s screen flow, reply to the email, enter APPROVED or REJECTED on the first line, and then send the reply.
    - To complete the approval work item from the Approval Work Items list view, click the quick menu for the approval work item, select **Review**, and then complete the default screen flow. The Review action runs the managed Approvals WorkFlow: Process Approval Submission screen flow, not the approval step’s screen flow. You can’t edit or customize this managed flow.
    
    The information in the Details tab of the Debug panel automatically updates.
4. To make and save changes to the flow approval process, click **Edit Flow**.
    
    The Debug pane closes.

## Complete Approval Work Items in Flow Builder

Complete approval work items during a debug run without leaving Flow Builder. Open the work item from the approval step card in the Debug pane and complete it in the Work Guide tab. After you complete a work item, the debug run resumes. You can still complete approval work items from the Orchestration Work Guide on record pages. Completing approval work items via email or by using the Review option from the Approval Work Items quick menu is unchanged.

1. In the Debug pane, select the **Details** tab.
2. On the approval step card, click **Continue in Work Guide**.
    
    The approval work item opens in the Work Guide tab on the canvas in Flow Builder.
3. To complete approval work items for more approval steps, repeat step 2.
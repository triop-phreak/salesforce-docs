---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ae99874ee04f627e4addf4e27a3831a515be9074b2732fd95758e5735fbb2e7
title: Debug an Orchestration and Keep Data Changes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/orchestrator_troubleshoot_debug_orchestration_default_mode.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.orchestrator_troubleshoot_debug_orchestration_default_mode.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 707bee4dcc7270c6b8a91f2a48ac65cb203f0743f411b54a445488b9d11a0358
description: Test and troubleshoot your orchestration with database updates. Set a start point to skip earlier stages, an end point to stop before later stages, or both to isolate a middle segment. You can also set mock outputs for steps. A step that uses mock output doesn't run its referenced flow or make changes to the Salesforce database. You’re the assigned user for all interactive steps that meet their entry conditions.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Debug an Orchestration and Keep Data Changes

Test and troubleshoot your orchestration with database updates. Set a start point to skip earlier stages, an end point to stop before later stages, or both to isolate a middle segment. You can also set mock outputs for steps. A step that uses mock output doesn't run its referenced flow or make changes to the Salesforce database. You’re the assigned user for all interactive steps that meet their entry conditions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_orchestrator_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Orchestration.">View supported editions for Flow Orchestration.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d209361e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d209361e63 ">To debug an orchestration</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d209361e63 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

Add the Orchestration Work Guide component to the record page layouts that are used by the records referenced by the orchestration’s interactive steps. See [Make Assigned Work Items Accessible on a Record Page](https://help.salesforce.com/s/articleView?id=platform.orchestrator_build_add_work_guide.htm&release=264.0.0&type=5 "Add the Orchestration Work Guide component to the record page layouts for record types referenced by interactive steps. Configure the component so that assigned users can access and complete their work items.") or [Make Assigned Work Items Accessible on an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=platform.orchestrator_build_add_work_guide_external.htm&release=264.0.0&type=5 "Add the Orchestration Work Guide component to object detail pages in your Aura and LWR Experience Cloud sites for record types related to interactive steps. Configure the component so that assigned credentialed site visitors can access and complete their work items.").

## Open the Orchestration from the Automation App

Open an orchestration from the Orchestration page in the Automation Lightning app.

1. On the navigation bar, click ![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/resources-global/_corporate/images/app_launcher_icon.png).
2. In the search box, enter automation, and then select **Automation**.
    
    The Automation app opens.
3. In the Automation app, select the **Orchestrations** tab.
    
    The Orchestrations list view opens.
4. Click the label of the orchestration, and then click **View in Flow Builder**.
    
    The orchestration opens in Flow Builder.

## Open the Orchestration from Setup

In Setup, open an orchestration from the Flows list view.

1. Click ![Gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/resources-global/_corporate/images/gear.png), and then select **Setup**.
2. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
3. Click the label of the orchestration.
    
    The orchestration opens in Flow Builder.

## Manage Start Points and End Points

Set a start point to skip earlier stages, an end point to stop before later stages, or both to isolate a middle segment. Set start points and end points only on Stage elements. To test a single stage, set it as both the start point and the end point. Steps in skipped stages don’t produce output values, even when they have configured test output, so configure test input for steps that rely on their output. Use multiple end points when testing decision paths. These settings don't persist when you save the orchestration.

Saving an orchestration also saves mock input. Clicking **Reset Debug Settings** doesn't affect mock input.

1. (Optional) Set a start point and configure test input for the steps that rely on output from stages that didn’t run.
    1. Hover over a stage.
    2. Click ![The actions icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/actions_icon.png).
    3. Select **Select as Start Point**.
        
        A
        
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

## Configure the Triggering Record for a Record-Triggered Orchestration

To debug a record-triggered orchestration, set the triggering record. This setting persists for the current Flow Builder session. Trigger a record-triggered orchestration in one of three ways: only when a record is created, only when a record is changed, or when a record is either created or updated.

Flow Builder preserves the selected triggering record value and setup option when you switch between Edit mode and Debug mode. Refreshing your browser or closing Flow Builder clears these selections.

1. On the Button Bar, click **Debug**.
    
    The Debug panel opens with the Setup tab selected.
2. For an orchestration that’s triggered when a record is either created or updated, select the type of trigger to debug for.
    - To debug a trigger on a new record, for Run the automation As If The Record Is, select **Created**.
    - To debug a trigger on a record change, for Run the automation As If The Record Is, select **Updated**.
3. In the text box, select the record to use for the debug run’s triggering record.
4. Deselect **Run automation in rollback mode**.
5. To manually clear debug settings, click **Reset Debug Settings**.

## Set Input Variables for an Autolaunched Orchestration

To debug an autolaunched orchestration, set values for all of its input variables. The debug run fails if any input variable is missing or invalid. The values you specify persist for the current Flow Builder session.

Flow Builder preserves the input variable values and setup option when you switch between Edit mode and Debug mode. Refreshing your browser or closing Flow Builder clears these debug settings.

1. On the Button Bar, click **Debug**.
    
    The Debug panel opens with the Setup tab selected.
2. On the Setup tab, enter values for each relevant input variable.
3. Deselect **Run automation in rollback mode**.
4. To manually clear debug settings, click **Reset Debug Settings**.

## Manage Mock Output for Steps

Control the steps that the orchestration run executes in debug mode. Set Define Test Output Values to Off to run a step’s referenced flow. Set mock output for any step that you don’t want to run while debugging. A step with Define Test Output Values set to On uses the defined mock output instead of running its referenced flow. Steps with defined mock output don’t make changes to the Salesforce database.

Saving an orchestration also saves mock output. Clicking **Reset Debug Settings** doesn't affect mock output.

1. In the Debug panel, click the **Stages** tab.
2. Turn off mock output for each step in the orchestration that you want to run.
    1. On the Stages tab of the Debug panel, for a step, click **Edit**.
        
        The Step properties panel opens to the Configure Test Output tab.
    2. On the Configure Test Output tab of the Step properties panel, set Define Test Output Values to **Off**.
3. Define mock output for each step in the orchestration that you don’t want to run.
    1. On the Stages tab of the Debug panel, for a step, click **Edit**.
        
        The Step properties panel opens to the Configure Test Output tab.
    2. On the Configure Test Output tab of the Step properties panel, set Define Test Output Values to **On**.
    3. Enter values for the step’s output values.
4. Save the orchestration.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)
    
    Note If you’re debugging an activated orchestration you can save the automation only as a new orchestration.

## Start the Orchestration Run

Debug the orchestration run and view its results in the Details tab of the Debug pane. The orchestration run pauses for each asynchronous step with Manually Set Output Values set to Off. For background asynchronous steps, the orchestration run resumes after the background step is completed. For interactive steps, the orchestration run resumes after you complete the associated orchestration work item.

1. On the Debug panel, click the **Setup** tab, and then click **Run**.
    
    The Details tab of the Debug panel shows cards for the orchestration run details.
2. Review the debug details. To see more information about a card, in the card, click **Details**.
3. For each interactive step that pauses the orchestration run, complete the associated orchestration work item.
    
    1. Open the relevant record page.
    2. In the Orchestration Work Guide, complete the work item.
    
    The information in the Details tab of the Debug panel automatically updates.
4. To make and save changes to the orchestration, click **Edit Flow**.
    
    The Debug pane closes.

## Complete Orchestration Work Items in Flow Builder

Complete orchestration work items during a debug run without leaving Flow Builder. Open the work item from the interactive step card in the Debug pane and complete it in the Work Guide tab. After you complete a work item, the debug run resumes. You can still complete orchestration work items from the Orchestration Work Guide on record pages.

1. In the Debug pane, select the **Details** tab.
2. On the interactive step card, click **Continue in Work Guide**.
    
    The orchestration work item opens in the Work Guide tab on the canvas in Flow Builder.
3. To complete orchestration work items for more interactive steps, repeat step 2.
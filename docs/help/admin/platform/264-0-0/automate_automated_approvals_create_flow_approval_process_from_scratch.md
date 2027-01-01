---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f4111e3dbbd4cb239976a952262c99184a8c40ef3592b154659115bff195eeb6
title: Create a Flow Approval Process from Scratch
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_create_flow_approval_process_from_scratch.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_create_flow_approval_process_from_scratch.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88222a8fbd987425aeb88cad12dda9bff66b0b2a8dbc758147db4aa1c815733c
description: You can create flow approval processes in Flow Builder, including autolaunched flow approval processes from the Approvals app and autolaunched or record-triggered flow approval process from Setup.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Create a Flow Approval Process from Scratch

You can create flow approval processes in Flow Builder, including autolaunched flow approval processes from the Approvals app and autolaunched or record-triggered flow approval process from Setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Approval Processes.">View supported editions for Flow Approval Processes.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d225150e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d225150e61 ">To open, edit, or create a flow approval process in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d225150e61 "><span>Manage Flow</span></td>

          </tr>
        </tbody>
      </table>

## Use the Approvals Lightning App to Create an Autolaunched Flow Approval Process

Open the Approvals app to create a new autolaunched flow approval process from scratch.

1. On the navigation bar, click ![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/resources-global/_corporate/images/app_launcher_icon.png).
2. In the search box, enter approvals, and then select **Approvals**.
    
    The Approvals app opens.
3. From the Approvals app, click **Create Flow Approval Process**, and then click **Start from Scratch**.
    
    Flow Builder opens.

Add elements and resources to your flow approval process.

## Create a Flow Approval Process in Setup

Create autolaunched or record-triggered flows by clicking the New Flow button in Flows in Setup.

1. Click ![Gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/resources-global/_corporate/images/gear.png), and then select **Setup**.
2. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
3. In the Flows window, click **New Flow**.
4. From the New Automation window, select the type of flow approval process to create.
    
    - To create a flow approval process that runs when a user manually submits a record for approval, search for and select **Autolaunched Flow Approval Process (No Trigger)**.
    - To create a flow approval process that runs automatically after a record is added or changed, search for and select **Record-Triggered Flow Approval Process**.
    
    Flow Builder opens.

Add elements and resources to your autolaunched flow approval process. Or configure the start element of your record-triggered flow approval process.

## Configure the Trigger for a Record-Triggered Flow Approval Process

Configure the Start element to control when a record-triggered flow approval process runs.

When a new record-triggered flow approval process opens, the Start element is selected, and the Configure Start panel is open.

1. Under Select Object, select the object with records that trigger the flow approval process.
2. Under Configure Trigger, select an option.
    - To trigger the flow approval process only when a record is created, select **A record is created**.
    - To trigger the flow approval process only when a record is updated, select **A record is updated**.
    - To trigger the flow approval process when a record is either created or updated, select **A record is created or updated**.
3. Set up condition requirements to limit when the flow approval process runs.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col style="width:50%">
                <col style="width:50%">
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d225150e305">Condition Requirements</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d225150e308">When the Flow Approval Process Runs When</th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Condition Requirements" class="slds-cell-wrap" style="vertical-align:top;" headers="d225150e305 "><strong class="uicontrol">None</strong></td>

                  <td data-label="When the Flow Approval Process Runs When" class="slds-cell-wrap" style="vertical-align:top;" headers="d225150e308 ">Always</td>

                </tr>
                <tr class="">
                  <td data-label="Condition Requirements" class="slds-cell-wrap" style="vertical-align:top;" headers="d225150e305 "><strong class="uicontrol">All Conditions Are Met (AND)</strong></td>

                  <td data-label="When the Flow Approval Process Runs When" class="slds-cell-wrap" style="vertical-align:top;" headers="d225150e308 ">All conditions are true.</td>

                </tr>
                <tr class="">
                  <td data-label="Condition Requirements" class="slds-cell-wrap" style="vertical-align:top;" headers="d225150e305 "><strong class="uicontrol">Any Condition Is Met (OR)</strong></td>

                  <td data-label="When the Flow Approval Process Runs When" class="slds-cell-wrap" style="vertical-align:top;" headers="d225150e308 ">At least one condition is true.</td>

                </tr>
                <tr class="">
                  <td data-label="Condition Requirements" class="slds-cell-wrap" style="vertical-align:top;" headers="d225150e305 "><strong class="uicontrol">Custom Condition Logic Is Met </strong></td>

                  <td data-label="When the Flow Approval Process Runs When" class="slds-cell-wrap" style="vertical-align:top;" headers="d225150e308 ">
                    <p>The custom condition is true. </p>
                    <p>If you select this option, provide the
                      condition logic by entering up to 1,000 characters. Use: </p>
                    <ul>
                      <li>Numbers to refer to each condition</li>

                      <li><kbd>AND</kbd>, <kbd>OR</kbd>, or
                        <kbd>NOT</kbd> to identify which combination of conditions
                        must be true
                      </li>

                      <li>Parentheses to group parts of the string together</li>

                    </ul>
                    <p>If you enter <kbd>AND</kbd>, it’s the same as if you selected
                      <strong class="uicontrol">All Conditions Are Met</strong>. If you enter
                      <kbd>OR</kbd>, it’s the same as if you selected <strong class="uicontrol">Any
                        Condition Is Met</strong>. If you enter any other logic, make sure that
                      you include a number for each condition.
                    </p>
                    <p style="margin-bottom:0;">For example, for <kbd>1 AND
                        NOT(2 OR 3)</kbd>, the flow evaluates whether the first condition is
                      <code>true</code> and neither the second nor third condition is
                      <code>true</code>.
                    </p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Condition Requirements" class="slds-cell-wrap" style="vertical-align:top;" headers="d225150e305 "><strong class="uicontrol">Formula Evaluates to True</strong></td>

                  <td data-label="When the Flow Approval Process Runs When" class="slds-cell-wrap" style="vertical-align:top;" headers="d225150e308 ">
                    <p>The formula evaluates to true.</p>
                    <p style="margin-bottom:0;">If you select this option, use
                      resources, functions, and operators to build a formula. See <cite>Create
                        Formulas in the Flow Start Element Formula Builder </cite> in <a href="https://help.salesforce.com/s/articleView?id=platform.flow_formula_builder.htm&amp;release=264.0.0&amp;type=5" title="You can use Flow Formula Builder to build an expression in Formula-type resources or in the Collection Filter or Start elements of a record-triggered flow. To build your expression, select from a list of functions and operators. To catch errors as you work, check the formula syntax for each expression.">Creating Flow Formulas with Flow Formula Builder</a>
                    </p>
                  </td>

                </tr>
              </tbody>
            </table>
4. Save your work.

Add elements and resources to flow approval process.

## Create a Flow Approval Process

Flow approval processes are made up of stage elements and decision elements. Stages contain at least 1 step. Approval and background steps call flows. Each stage can have a connected fault path that handles errors that the stage or steps within the stage encounters. Each flow approval process can also have a recall path that contains a single stage with background steps in it.

Every flow approval process requires at least 1 approval step. If a flow approval process contains no approval steps, approval submissions based on it are always approved. See [Flow Approval Processes](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_concept_approval_orchestrations.htm&release=264.0.0&type=5 "A flow approval process contains stages, steps, and decisions to organize complex approval sequences. Create flow approval processes by using the Flow Approval Process tiles in the New Automation window. Create autolaunched flow approval processes in the Approval app. Build flow approval processes in Flow Builder.").

The structure of a flow approval process depends on whether its approval steps run consecutively or concurrently. See [Record Locking in Flow Approval Processes](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_concept_record_locking.htm&release=264.0.0&type=5 "Record locking controls who can change a record associated with an in-progress approval submission. The way you implement record locking depends on whether the approval steps in a flow approval process stage run consecutively or concurrently.").

Configure error handling for a flow approval process to prevent approval submissions from failing. For information about strategies to use for error handling in flow approval processes, see [Error Handling in Flow Approval Processes](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_error_handling.htm&release=264.0.0&type=5 "Error handling addresses how to manage unexpected issues that can occur when a flow approval process runs. Configure fault paths for stages to define actions to take if issues occur, ensuring that approval submissions are approved or rejected instead of failing.").

1. To add an element to a flow approval process, click ![Add element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/orchestration/orchestrator_fbuilder_circleplus.png), select the element, and then enter a label, API name, and description.
    - To add an element that stores steps in your flow approval process, select **Stage**.
    - To add an element that determines which path to route the flow approval process to, select **Decision**. For information on configuring a Decision element, see [Decision Flow Approval Processes Resource](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_ref_elements_decision.htm&release=264.0.0&type=5 "Evaluate a set of conditions, and then route users through the flow approval process based on the outcomes of those conditions. This element performs the equivalent of an if-then statement.").
2. To add steps to a stage, click **Add Step**, select the step type, and then enter a label, API name and description.
    - To add a step that interacts with approvers and their delegates, select **Approval Step**.
    - To add a step that has no user interaction, select **Background Step**.
3. Elements in a flow approval process are automatically connected to the next element. A flow approval process can contain Decision elements and Stage elements, but there’s no Loop element like there is for a flow. To repeat a sequence of one or more elements in a flow approval process or to change which element runs next, use Go To connectors.
    1. To connect to a different element, after a decision or stage element, click ![Add element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/orchestration/orchestrator_fbuilder_circleplus.png), and then click **Connect to element**.
    2. Click ![plus sign on an element in the connect to element mode](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow_builder_element_plus_sign_for_connector.png) on the element to go to.
4. (Optional) To run steps when an in-progress flow approval process is recalled, add a Recall path.
    1. Select the Start element, and then click **Add Recall Path (Optional)**.
    2. In the Configure Start panel, click **Add Recall Path**.
5. (Optional) To minimize failed approval submissions, use fault paths to add error handing to your flow approval process.
    1. To add a fault path to a stage, on the stage card, click ![Actions icon for flow approval process stage card](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/actions_icon.png), and then select **Add Fault Path**.
    2. Add stage and decision elements to the fault path. Stage elements on a fault path in a flow approval process can contain approval steps and background steps.
    3. (Optional) By default, a fault path finishes with an end element. To connect a fault path or a decision outcome within a fault path to a stage or decision in the main flow approval process, use Go To connectors. Click ![Add element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/orchestration/orchestrator_fbuilder_circleplus.png), and then click **Connect to element**, and then click ![plus sign on an element in the connect to element mode](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow_builder_element_plus_sign_for_connector.png) on the element to go to.
6. Save your work.

After you create a flow approval process, test it to make sure that it’s working as you expect.

Add the Orchestration Work Guide component to the record page layout for the object with approvals managed by the flow approval process.

Activate your flow approval process.

A record-triggered flow approval process is now ready to go. For an autolaunched flow approval process, add a way for users to submit records for approval by using your flow approval process. See [Make Autolaunched Flow Approval Processes Available to Users](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_deploy_allow_users_to_submit_approval.htm&release=264.0.0&type=5 "Approvals based on an active, record-triggered flow approval process automatically run when a record is added or updated and meets the flow approval process’s entry criteria. However, approvals based on an active, autolaunched flow approval process aren’t run automatically. Before a user can manually submit an approval, create a button that calls an active autolaunched flow approval process and add the button to the relevant record page.").
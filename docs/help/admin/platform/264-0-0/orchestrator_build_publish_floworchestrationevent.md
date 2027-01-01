---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f0fb543ecb42559e08a2591f625ba7b995e1a8bf75090a66a3ecc907bba126c
title: Publish an Orchestration Event
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/orchestrator_build_publish_floworchestrationevent.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.orchestrator_build_publish_floworchestrationevent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f19a177a0fdfd34b17633508131b8f1f37629b2190a64a270d6c4bca7d24ead
description: To allow an external system to make a paused orchestration evaluate its stage and step conditions, add a custom field to the affected object, configure a background step that calls the external system, and then use a record-triggered flow to publish an orchestration event.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Publish an Orchestration Event

To allow an external system to make a paused orchestration evaluate its stage and step conditions, add a custom field to the affected object, configure a background step that calls the external system, and then use a record-triggered flow to publish an orchestration event.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This feature is supported in Government Cloud and Government Cloud Plus.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d207576e78">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d207576e78 ">To open, edit, or create an orchestration in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d207576e78 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [_Extend Salesforce with Clicks, Not Code_ : Create Custom Fields](https://help.salesforce.com/s/articleView?id=platform.adding_fields.htm&language=en_US)
- [_Automate Your Business Processes_ : Flow Resource: Variable](https://help.salesforce.com/s/articleView?id=platform.flow_ref_resources_variable.htm&language=en_US)

## Add a Custom Field to the Affected Object

Add a custom field to the affected object to hold the orchestration run ID.

1. In Object Manager in Setup, select the object that the external system is changing, and then select **Fields & Relationships**.
2. Click **New**, then select **Text**, and then click **Next**.
3. For label, enter Orchestration Run ID.
4. For description, enter Stores an orchestration run ID to publish an Orchestration Event for.
5. Click **Next**.
6. Click **Next**.
7. Click **Next**.
8. Save your work.

Next, create an autolaunched flow that accepts an orchestration run ID and passes it to an action that invokes the external system to interact with.

## Update the External System Action

Add an input to the action that you use to interact with your external system and add logic to set the custom field on the affected offect when the action is successful.

Make sure you have defined a custom field on the affected object that can store an orchestration run ID.

1. Add an input parameter to the action that accepts an orchestration run ID.
2. Add logic at the end of the action that determines whether the action completed its task.
    1. If the task completed and the action affects only one record, set the custom Orchestration Run ID field on the affected record to the value of the orchestration run ID input parameter that you added to the action in step 1.
    2. If the task completed and the action affects multiple records, set the custom Orchestration Run ID field of each affected record to the value of the orchestration run ID input parameter that you added in step 1.

Call the external system action from a background step.

## Call an External System from an Autolaunched Flow

Create an autolaunched flow with an input variable that contains an orchestration run ID. In the flow, call an action that invokes the external system you want input from, and pass the orchestration run ID to the action.

You must have an action that interacts with your external service and accepts an orchestration run ID as an input parameter.

1. Create an **Autolaunched Flow (No Trigger)** type flow.
2. To store the ID of the orchestration run associated with an approval submission, add an input variable.
    
    1. In Toolbox Manager, click **New Resource**, and then from the Resource Type dropdown, select **Variable**.
    2. For API name, enter orchestrationRunId.
    3. For description, enter Stores the ID of the current orchestration run and is passed into the flow.
    4. For Data Type, select **Text**.
    5. Select **Available for input**, and then click **Done**.
        
        ![The New Resource window for the orchestrationRunId input variable.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/orchestration/orchestrationRunIdVariableModal.png)
    
    The variable is added to the Variables list under the Resources heading in Toolbox Manager.
3. Add an Action element to the flow.
    1. Search for and select the external system action that accepts an orchestration run ID as an input parameter.
    2. Set the action’s orchestration run ID input parameter to the `orchestrationRunId`input variable.
4. Save and activate the flow.

Call the autolaunched flow you just created from a background step in your orchestration.

## Call the Autolaunched Flow from a Background Step

To interact with the external system, call the active, autolaunched flow that invokes your updated external system action from your orchestration.

You must have an active, autolaunched flow that calls an external system action with an input parameter that accepts an orchestration run ID.

1. Add a background step to your orchestration.
2. Enter a label, API name, and description for the step.
3. For Action, search for and select the name of the active, autolaunched flow you created in [Call an External System from an Autolaunched Flow](https://help.salesforce.com/s/articleView?id=platform.orchestrator_build_publish_floworchestrationevent.htm&release=264.0.0&type=5 "Create an autolaunched flow with an input variable that contains an orchestration run ID. In the flow, call an action that invokes the external system you want input from, and pass the orchestration run ID to the action.").
4. Save your work.

Create a record-triggered flow to run when the custom field changes on an affected record.

## Create a Record-Triggered Flow

Create a record-triggered flow that publishes an orchestration event when the value stored in the custom Orchestration Run ID field of a record changes. If you have records of more than one object affected by an external system, create a record-triggered flow for each object.

You must have a background step in your orchestration that updates the value of the custom orchestration run ID field on a record when an external system action has been completed.

1. Create a record-triggered flow that runs when the custom orchestrator run ID field is updated on a record.
    
    ![The Properties panel of a start element in a record-triggered flow that’s configured to run when the Orchestration Run ID of an account record is updated.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/orchestration/orchestration_configure_start_element_for_changed_orchestration_run_id_field.png)
2. Add a Create Records element to the record-triggered flow.
3. Enter a label, API name, and description for the element.
4. For How to set record field values, select **Manually**.
5. Create an orchestration event.
    1. For Object, search for and select Orchestration Event. Orchestration Run ID is automatically selected for Field.
    2. For Value, search for Triggering and select the triggering record. Then, search for and select the name of the custom Orchestration Run ID field on the triggering record.
        
        For example, if your flow is triggered by a change to the custom Orchestration Run ID field of an account, select **Triggering Account**. Then, search for Orchestration and select **Orchestration Run ID** on the triggering record.
        
        ![The Properties panel for a create records element that publishes an orchestration event with the value of the custom Orchestration Run ID field of the triggering account record.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/orchestration/orchestration_configure_create_records_to_publish_orchestration_event.png)
6. Save and activate the new record-triggered flow.
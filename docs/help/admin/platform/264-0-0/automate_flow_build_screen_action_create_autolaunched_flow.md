---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d94ddcd764b8bb375e93cc5d59e37f7c7189b0c4f3a1f1b94c70beae7c17c34c
title: Create the Autolaunched Flow and Set Up the Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_screen_action_create_autolaunched_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_screen_action_create_autolaunched_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c15f12b96f8c1e4c88723de789d86cfea9bdbb92008af98387264cba34234989
description: Create and activate the autolaunched flow that you want to be triggered by a screen action. You want to create the autolaunched flow before configuring the screen action because you select the active autolaunched flow when you set up the screen action.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Create the Autolaunched Flow and Set Up the Action

Create and activate the autolaunched flow that you want to be triggered by a screen action. You want to create the autolaunched flow before configuring the screen action because you select the active autolaunched flow when you set up the screen action.

1. From the Automation app, click **New**.
2. Click **Autolaunched**.
3. Click **Autolaunched Flow (No Trigger)**.
4. Click **Create**.
    
    The new autolaunched flow opens in Flow Builder
5. Create input variables to collect any needed information from the screen flow and make them available for input.
    
    When you pass a variable to a subflow input, the variable API name can be up to 40 characters long.
    
    1. Open Toolbox.
    2. Click **New Resource**.
    3. Select the type of resource.
    4. Configure the resource.
    5. For Availability Outside the Flow, select **Available for input**.
    6. Click **Done**.
        
        ![New text resource that's available for input](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_new_input_resource.png)
6. Create output variables to send back to the screen flow and make them available for output.
    1. Open Toolbox.
    2. Click **New Resource**.
    3. Select the type of resource.
    4. Configure the resource.
    5. For Availability Outside the Flow, select **Available for output**.
    6. Click **Done**.
        
        ![New collection ressource that's available for output](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_new_output_resource.png)
7. Configure the autolaunched flow to get or process data.
8. Use data from your input variables to get or process data. For example, use a Get Records element to get cases for an account with an ID passed into the flow and stored in a text input variable.
9. Populate your output variables to send back to the screen flow. For example, store the case records you retrieved in a record collection variable.
10. Save, test, and activate your flow.

## Create Inputs for the Screen Action to Send to the Autolaunched Flow

Create the inputs for the screen action to send to the associated autolaunched flow, so that the autolaunched flow can get or process relevant data.

1. From the Automation app, click **New**.
2. Click **Screen**.
3. Click **Screen Flow**.
4. Click **Create**.
    
    The new screen flow opens in Flow Builder
5. Add a Screen element.
    
    1. Click the plus icon and select **Screen**
    2. Add components from the Components menu to collect input data from running users. For example, add a Lookup component to allow a user to find and select an account record.
    
    ![Lookup screen component that searches for an account](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_screen_flows_screen_actions_lookup_component.png)

## Set Up the Screen Action

Set up the screen action on a screen element so that it triggers the autolaunched flow and sends in the input data. Before setting up the screen action, decide how you want to trigger the screen action. The user can trigger it by clicking a button, or it can automatically trigger when the inputs change. For example, when the running user enters a value into the input that you set up on the screen.

1. Open the screen element that you want to use the screen action with.
2. Add a screen action.
    
    - To add a screen action that’s triggered automatically when screen events happen, in Screen Properties, click **Configure Screen Actions**. For Flow, select the associated autolaunched flow.
    - To add a screen action that’s triggered when a button is clicked, in the Components menu, click **Action Button**. For Flow, select the associated autolaunched flow.
    
    The Configure Screen Action panel opens.
3. Enter a label and API name for the screen action.
4. Set input values to send to the associated autolaunched flow.
    
    1. In the Set Action Run Settings section, click the switch to include the inputs that you want to send.
    2. For each input, select a resource that contains the values to use when sending inputs to the associated autolaunched flow.
    
    ![Set Action Run Settings section with input selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/automate_screen_flows_screen_action_inputs.png)
5. For automatically triggered screen actions, optionally set additional run settings and conditions.
    
    1. To run the screen action only the first time that the screen loads, click **Only the first time the screen loads**.
    2. To set conditions to limit when the screen action runs, open the **Set Action Run Conditions** section. Then add your conditions.
    
    ![Set Action Run Conditions section open showing a condition](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/automate_screen_flows_screen_action_automatically_triggered.png)

## Use Autolaunched Flow Data in Screen Flows

Show and work with autolaunched flow data in your screen flow components for a seamless user experience.

1. Open the screen element where the screen action is triggered.
2. From the Components menu, add a component to use or show the data from the autolaunched flow.
3. For the value that you want to use the autolaunched flow data for, click the screen action’s API name, then click **Results**, and then click the autolaunched flow’s output variable’s API name.
    
    ![A Data Table component that uses the output of the screen action for the source collection](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_screen_action_results_in_data_table.png)

## Screen Action Considerations

When using screen actions, keep these considerations in mind.

### Providing the Best User Experience

- If too much data is sent to the screen flow, loading times are slower. To reduce loading times, limit the data sent back to the screen flow to only the information that you need. For example, limit the number of records retrieved or the number of fields stored in a Get Records element. Or only store the fields you need for the screen action. For more information about data security in screen flows, see [Data Safety When Running Screen and Autolaunched Flows in System Context](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_context_data_safety_system_context.htm&type=5&language=en_US)
- Error messages help users fix problems with their screen flow entries. Error messages are automatically displayed for screen actions triggered by an action button. To display error messages for automatically triggered screen actions, create a fault path in your autolaunched flow that sets a text variable to the $Flow.FaultMessage global variable. Then, add the $Flow.FaultMessage global variable to a Display Text component’s text box in your screen flow.

### Other Considerations

- The autolaunched flow associated with the screen action doesn't inherit the permissions of the screen flow that calls it. Set the permissions on the autolaunched flow separately.
- Screen actions don't run if the screen is revisited by the user clicking the Previous button on the next screen.
- If a screen action’s outputs are configured in a way that triggers the same screen action to run again, or any change on the screen causes a screen action to run again, the flow prevents the screen action from running again to save flow resources.
- If a new flow transaction starts while a screen action's autolaunched flow is running, the autolaunched flow is paused.
- At run time, screen actions are subject to the client payload data limit described in [Lightning Aura Components Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/controllers_server_actions_call.htm#:~:text=The%20framework%20batches%20the%20actions%20in%20the%20queue%20into%20one%20server%20request.%20The%20request%20payload%20includes%20all%20of%20the%20actions%20and%20their%20data%20serialized%20into%20JSON.%20The%20request%20payload%20limit%20is%204%20MB). If you exceed this limit, the flow returns a generic error message. For example, if you send too much data back to the screen flow, the flow fails. To avoid a flow failure, only send the information that you need from the autolaunched flow to the screen flow.
- We don't support using Blob fields in elements such as Get Records elements and Apex action elements in the associated autolaunched flow. For example, you can’t use the VersionData field to filter ContentVersion records in a Get Records element. For more information about Blob objects, see [Insert or Update Blob Data](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/dome_sobject_insert_update_blob.htm).
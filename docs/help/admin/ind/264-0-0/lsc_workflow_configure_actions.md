---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5408180de42ec8a284b313809d98fe8453e795f6e817bebf2a2af34443ab8f2c
title: Configure Life Sciences Workflow Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_workflow_configure_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_workflow_configure_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d110cf7ee71f56c8f3fd83caa7a6ec5a97c907250f5e995104e1baaae51bc00a
description: Before you configure a workflow path, create the actions that users can perform on an object. When you define the workflow path, you can assign these actions at each stage in the workflow.
products:
  - Life Sciences
release: "264"
---
# Configure Life Sciences Workflow Actions

Before you configure a workflow path, create the actions that users can perform on an object. When you define the workflow path, you can assign these actions at each stage in the workflow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d146879e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d146879e66 ">To create workflow actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d146879e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

You can create four types of workflow actions.

- Update Record actions edit records in some way, for example, by moving the record to a new status.
- Platform Event actions trigger real-time processes. For example, a platform event can launch a flow. Platform Event actions aren't available in the Life Sciences Cloud mobile app.
- Component actions invoke a Lightning web component. For example, you can open a component that shows a list of available document templates. Salesforce-provided components are supported in the Life Sciences Cloud mobile app, but custom components that you create aren't.
- Custom Actions support custom functionality, such as opening an external URL. You create custom actions from the Quick and Custom Action Administration page in the Admin Console. Actions require the Stage Path entity type and the URL action type. See [Quick and Custom Action Management](https://help.salesforce.com/s/articleView?id=ind.lsc_quick_action_management.htm&release=264.0.0&type=5 "Quick Actions and Custom Actions are shortcuts that provide fast access to key features in the Life Sciences Cloud mobile app. These actions are available directly from record pages, the home page, and custom components.").

For a Managed Event status transition, use an Update Record action on Managed Event and set Status to the destination value. Assign the action only to the stages and operations where it should be available. The destination must match the configured stored Status value.

An action called Approve is a configured workflow action; its name doesn't create a native Salesforce approval process or work item. Configure native approval separately if your business process requires it.

An integration that writes the same field value doesn't automatically invoke this action or run its custom scripts. Implement required transition and readiness checks on the integration write path.

The Update Record or Platform Event actions also support merge variables to set default field values in the Target Object and Platform Event Parameters sections. See [Merge Variables for Life Sciences Workflow Actions](https://help.salesforce.com/s/articleView?id=ind.lsc_workflow_action_merge_variables.htm&release=264.0.0&type=5 "The Life Sciences Update Record and Platform Event workflow actions support merge variables. Merge variables can set default values for target object fields and platform event parameters with data from the record on which a workflow path runs. Select the merge variable that matches the action configuration and the data that you want to use.").

These fields are for the action's edit dialog. They aren't key fields displayed in the workflow progress component. Configure information displayed on a Managed Event record through the record page and its layouts.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Workflow Configuration**, and then select **Workflow Actions**.
    
    To see and search for available actions, select the tabs for each action type.
3. To create an action, click **New**, and select the action type that you want to create.
4. Enter the action’s basic information, such as its name, the button label, and the object on which it’s available.
5. For an Update Record action, enter these details.
    1. Select the field on this object that the action updates, and enter the field’s default value.
    2. In the Target Object section, select an additional object. Add the fields to update, and enter the default field values as plain text or as merge variables.
        
        When this action is triggered, a window opens where users can review, update, and save changes to these fields.
    3. In the Platform Event Parameters section, select a platform event to publish as part of this action. Add the fields to include, and specify the default values as plain text or as merge variables.
        
        The platform event details are sent as parameters to workflows, Apex processes, or other asynchronous processes that are subscribed to this platform event.
6. For a Platform Event action, enter these details.
    
    Platform Event actions aren't available in the Life Sciences Cloud mobile app.
    
    1. In the Target Object section, select an additional object. Add the fields to update, and enter the default field values as plain text or as merge variables.
        
        When this action is triggered, a window opens where users can review, update, and save changes to these fields.
    2. In the Platform Event Parameters section, select a platform event to publish as part of this action, add the fields to include, and specify the default values as plain text or as merge variables.
        
        The platform event details are sent as parameters to workflows, Apex processes, or other asynchronous processes that are subscribed to this platform event.
7. For a Component action, enter these details.
    
    Only Salesforce-provided components are supported in the Life Sciences Cloud mobile app.
    
    1. In the Component Parameters section, enter the name of the Lightning web component to open from this action.
    2. To populate field values when the component loads, enter component parameters.
        
        For example, for an action that opens a component to capture a signature, add these parameters to set these values when the component loads: "status":"Signed","disclaimerText":"Disclaimer Text".
8. For a Custom Action, select a custom URL action to open an external link.
9. Save your changes.

After you create actions, you can see action details and parameters on the Workflow Actions page. You can also edit, clone, or delete actions.

#### See Also

- [Define and Manage Platform Events](https://help.salesforce.com/s/articleView?id=platform.platform_events.htm&language=en_US)
- [_Lightning Web Components Developer Guide_: Create Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-introduction.html)
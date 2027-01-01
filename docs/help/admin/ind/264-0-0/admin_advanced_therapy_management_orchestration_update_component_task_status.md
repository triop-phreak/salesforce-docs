---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ed87dabb272f6c7affa7a85a0595f5aa696f3bb9b7d5c3b9182dd1e948fe758
title: Update Component Task Status with Lightning Message Channel
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_advanced_therapy_management_orchestration_update_component_task_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_orchestration_update_component_task_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9f5cc54bf8ccb35cecb77f22cf2f0d8c2b70eee1781098ca0684b41052fdfe3
description: To change the status of a component task, publish a message through a Lightning message channel and create a Lightning aura component.
products:
  - Life Sciences
release: "264"
---
# Update Component Task Status with Lightning Message Channel

To change the status of a component task, publish a message through a Lightning message channel and create a Lightning aura component.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d153010e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d153010e66 ">To access Assessment Tasks:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d153010e66 ">Industries Visit permission set</td>

          </tr>
        </tbody>
      </table>

To change a component task’s status, publish to the `lightning__industries_componentTaskInput` lightning message channel. You must add values to these input parameters.

- `assessmentTaskId`: Represents the current assessment task.
- `requestedStatus`: Represents the status you want to update. The valid status values are NotStarted, InProgress, and Completed.
- `updatedStatus`: Represents the status of the tasks that are updated manually. Use this parameter to refresh the component task.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note The `assessmentTaskId` input parameter is mandatory, but you also must enter a value for one of the other two parameters.

1. [Publish a message](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/message_channel_publish.htm) to `lightning__industries_componentTaskInput` Lightning message channel with this structure.
    
    ```
    var message = {
    assessmentTaskId: "0x00",
    requestedStatus: "InProgress",
    };
    ```
2. When the status is updated, a success message is published in the `lightning__industries_componentTaskOutput` lightning message channel with this structure.
    
    ```
    outputObject = {
    assessmentTaskId: "0x000",
    result: "Success"
    }
    ```
3. Create a Lightning aura component. Use the sample code in these steps to create your code. Change the status of the task as required.
    1. Click ![Gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/advanced_therapy_user_gear.png), and click **Developer Console**.
    2. Click **File** | **New** | **Lightning Component**.
    3. Enter a name for your aura component.
    4. Click **Submit**.
    5. In the Component tab, replace the auto-generated code with this sample code.
        
        ```
        <aura:component description="Work Order Step progression"
        implements="flexipage:availableForRecordHome,lightning:isUrlAddressable">
        
        <lightning:messageChannel type="lightning__industries_componentTaskInput"
        aura:id="ComponentTaskInputChannel"/>
        <lightning:button label="Send Message" title="Send Message" onclick="{!c.sendMessage }"/>
        
        </aura:component>
        ```
    6. In the Controller tab, replace the auto-generated code with this sample code.
        
        ```
        ({
            sendMessage : function(cmp, event, helper) {
                
                 var payload = {
                    assessmentTaskId : "0egxx00000000MbAAI", // update the assessment Task ID.
                    requestedStatus  : "Completed"
                };
                cmp.find("ComponentTaskInputChannel").publish(payload);
            }
        })
        ```
4. Save your changes.
    
    Use the Lightning aura component in the component task.

#### See Also

- [_Lightning Aura Components Developer Guide_: Create a Message Channel](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/message_channel_create.htm)
- [_Lightning Aura Components Developer Guide_: Publish on a Message Channel](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/message_channel_publish.htm)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72e1f5605b89e0d449fd374133ad01d5cfabd767a2485576fef42777bdd33d45
title: Set Up Context Passing for Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_agentforce_setup_context_passing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_agentforce_setup_context_passing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf170cc39faffb2847258236e0deebce7161ab99aa3d00e8a89aa59c8d6cecb7
description: Help your agents work faster and with greater accuracy by analyzing contextual data in the Consumer Goods Cloud mobile app. You can define how the app builds and sends this context by setting up process and business logic contracts in your customization project.
products:
  - Consumer Goods
release: "264"
---
# Set Up Context Passing for Agentforce

Help your agents work faster and with greater accuracy by analyzing contextual data in the Consumer Goods Cloud mobile app. You can define how the app builds and sends this context by setting up process and business logic contracts in your customization project.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7515e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7515e60 ">To configure context passing for Agentforce</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7515e60 ">Developer, Customizer</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note Context passing works when you use Agentforce in the Consumer Goods Cloud mobile app on a physical mobile device. It doesn't work in the Modeler simulator app.

For example, to pass the visit ID from the store cockpit, perform these steps:

1. Open your customization project in Visual Studio Code based Modeler.
2. If needed, define an `Action` logic in a process contract.
    
    1. Open the relevant process contract.
    2. Implement a logic to pass data to `Action` or fetch data from an already available object. In this example, create a logic `Action` that uses the object name and record ID as input parameters to call the custom business logic.
        
        ```
        <Action actionType="LOGIC" name="LaunchAgentforce" call="ProcessContext::CardController.launchAgentforce">
           <Parameters>
                <Input name="objectName" type="Literal" value="Visit" />
                <Input name="recordId" type="Binding" value="ProcessContext::mainBO.PKey" />
           </Parameters>
        </Action>
        ```
    3. Add the [`agentforceLaunchEvent`](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_process_externalevents.htm&type=5&language=en_US) external event and bind it to the action.
        
        ```
        <ExternalEvent name="agentforceLaunchEvent" action="LaunchAgentforce" />
        ```
    
    Here’s a sample of the process contract configuration:
    
    ```
    <!-- Define the Action to call the Business Logic function -->
    <Action actionType="LOGIC" name="LaunchAgentforce" call="ProcessContext::CardController.launchAgentforce">
       <Parameters>
          <!-- Pass the Object API Name -->
          <Input name="objectName" type="Literal" value="Visit" />
          <!-- Pass the Record ID dynamically from the current Business Object -->
          <Input name="recordId" type="Binding" value="ProcessContext::mainBO.PKey" />
       </Parameters>
    </Action>
          
    <!-- Define the External Event to intercept the header button click -->
    <ExternalEvent name="agentforceLaunchEvent" action="LaunchAgentforce" />
    ```
3. Implement the logic to construct the payload and call the native facade.
    
    1. Open the business logic contract referenced in your process action.
    2. Implement the function matching the name defined in your `Action` call.
    3. Construct the JSON payload containing the `objectApiName` and attributes.
    4. Invoke the [`Facade.launchAgentForce()`](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_launchagentforce.htm&language=en_US) function.
    
    Here’s a sample of the business logic implementation:
    
    ```
    function launchAgentforce(objectName, recordId){
          var me = this;
    
    //////////////////////////////////////////////////////////////////////////////               
    //                 Add your customizing javaScript code below.              //  
    //////////////////////////////////////////////////////////////////////////////
          var promise;
    
          let payload = {
            "objectAPIName": objectName,
            "attributes": {
            "recordId": recordId
        }
    };
    
    Facade.launchAgentForce(payload);
    promise = Promise.resolve();
    
    //////////////////////////////////////////////////////////////////////////////               
    //                 Add your customizing javaScript code above.              //
    ////////////////////////////////////////////////////////////////////////////// 
          return promise;
     }
    ```

Sample payload structure for a specific visit record that is marked as urgent.

```
{
    "objectApiName": "Visit",
    "attributes": {
      "recordId": "a00xx0000012345AAA",
      "pageType": "standard_recordPage",
      "actionName": "view"
    },
    "additionalAttributes": [
      {
        "name": "customStatus",
        "value": "urgent",
        "type": "String"
      }
    ]
}
```

Parameter Details:

- `objectApiName`: (String) Required. The API name of the Salesforce object context.
- `attributes`: (Object) Required. A container for record identifiers, specifically recordId.
- `additionalAttributes`: (Array) Optional. Key-value pairs for extra context.
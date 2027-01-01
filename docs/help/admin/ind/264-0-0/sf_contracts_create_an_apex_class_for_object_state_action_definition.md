---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 101df1cfa25e1ecfeba2f74571189c9c2190966ecbd6e031a0d294629be09aba
title: Create an Apex Class for Object State Action Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_create_an_apex_class_for_object_state_action_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_an_apex_class_for_object_state_action_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b586f3ce0aca11e1af6a404d134b97de1c027f9f9240832bd4c37a351940b4b
description: Create an invocable Apex class in the Developer Console for each of the object state action definitions (custom actions).
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Create an Apex Class for Object State Action Definition

Create an invocable Apex class in the Developer Console for each of the object state action definitions (custom actions).

1. Click the quick access menu (![Setup gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_setting_icon.png)), then click **Developer Console**.
2. Select **File** | **New****Apex Class**.
3. Enter a name and click **OK**.
4. Paste the sample code into the dialog box.
    
    See [Sample Apex Invocation Class for Object State Action Definition](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_an_apex_class_for_object_state_action_definition.htm&release=264.0.0&type=5 "Here are some sample apex classes for creating object state action definitions. Modify the sample code to suit your requirements").
5. Save your changes.

See Also

[Apex Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.242.0.apexcode.meta/apexcode/apex_dev_guide.htm)

## Sample Apex Invocation Class for Object State Action Definition

Here are some sample apex classes for creating object state action definitions. Modify the sample code to suit your requirements

Method Signature includes these mandatory parameters:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:35%">
            <col style="width:65%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d63044e128">Parameter</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d63044e131">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d63044e128 ">
                <samp class="parmname">Map &lt; String, Object &gt; inputMap</samp>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d63044e131 ">
                <p>Contains two keys:</p>
                <ul>
                  <li>
                    <p><samp class="parmname">contractId</samp>: The SObjectId</p>
                  </li>
                  <li>
                    <p><samp class="parmname">objectStateActionDefinition</samp>: A record for the called action.</p>
                  </li>
                  <li>
                    <p><samp class="parmname">actionData</samp>: An action-specific data that contains additional details from API or default actions of type Map &lt;String, String&gt;.</p>
                  </li>
                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d63044e128 ">
                <samp class="parmname">Map &lt; String, Object &gt; outMap</samp>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d63044e131 ">
                <ul>
                  <li>
                    <p><samp class="parmname">outMap.put('isSuccess', true)</samp>: The Apex actions fail if the isSuccess parameter wasn't returned, or the isSuccess parameter is returned as false.</p>
                  </li>

                  <li>
                    <p><samp class="parmname">outMap.put('finalStatusValue', '&lt;abc&gt;')</samp>: If multiple object state transitions with the same “From” state and a different “To” states are possible for the called action, the Apex class won’t change the “To” state of the contract. You must define the finalStatusValue.</p>
                  </li>

                </ul>
              </td>

            </tr>
          </tbody>
        </table>

### Sample RestartContract Apex Class

Restart a terminated contract by using a custom action.

```java
global class RestartContract implements industries_clm.OpenInterface { 
    public Boolean invokeMethod(String methodName, Map<String, Object> request, Map<String, Object> outMap) {
        Boolean success = true;
        if (methodName == 'executeAction') {
            makeCallout(request, outMap);
        }
        return success;
    }
    public static void makeCallout(Map < String, Object > inputMap, Map < String, Object > outMap) {
        String ContractId = (String) inputMap.get('contractId');
        List<Contract> contract = [SELECT Id, Name, Status FROM Contract WHERE Id =:contractId];
        contract[0].Status = 'Draft';
        update(contract); 
            outMap.put('isSuccess', true);
        }
    }
}
```

### Sample ApprovalAction Apex Class

Implement additional logic that runs concurrently with the standard Salesforce approval process.

```java
global class ApprovalAction implements industries_clm.OpenInterface { 
    public Boolean invokeMethod(String methodName, Map<String, Object> request, Map<String, Object> outMap) {
        Boolean success = true;
        if (methodName == 'executeAction') {
            executeAction(request, outMap);
        }
        return success;
    }
    private void executeAction(Map < String, Object > inputMap, Map < String, Object > outMap) {
		Approval.ProcessSubmitRequest req1 = 
            new Approval.ProcessSubmitRequest();
        req1.setComments('Submitting request for approval.');
        String contractId = (String) inputMap.get('contractId');
        req1.setObjectId(contractId);
        
        // Submit the record to specific process and skip the criteria evaluation
        req1.setProcessDefinitionNameOrId('ContractApprovalProcessName');
        req1.setSkipEntryCriteria(true);
        
        // Submit the approval request for the account
        Approval.ProcessResult result = Approval.process(req1);
        
              outMap.put('isSuccess', true);
    }
}
```

### Sample EndContract Apex Class

For a called action, if multiple object state transitions are possible for a From state because multiple To states are available, Apex won’t change the state of the contract. For example, on an activated contract, there is a custom action called Endcontract that is configured to move the contract to two states: canceled and terminated. For the Apex call to succeed, the finalStatusValue parameter is required.

```java
global class EndContract implements industries_clm.OpenInterface { 

    public Boolean invokeMethod(String methodName, Map<String, Object> request, Map<String, Object> outMap) {
        Boolean success = true;
        if (methodName == 'executeAction') {
            executeAction(request, outMap);
        }
        return success;
    }
    private void executeAction(Map < String, Object > inputMap, Map < String, Object > outMap) {   
		String contractId = (String) inputMap.get('contractId');
        
        outMap.put('isSuccess', true);
		outMap.put('finalStatusValue', 'Canceled');
    }
}
```
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36c320f8f80c2c910fd3624a747f50ce1b2c412482716bff38f50fe9fc570f45
title: Creating Contract and Contract Line Items Based on Custom Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_creating_contract_and_contract_line_items_based_on_custom_objects_368206.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_creating_contract_and_contract_line_items_based_on_custom_objects_368206.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92cb62850c24a5022c267a3044be4830382328da1c8b0156926dce5988d188cd
description: You can map custom objects to Contract objects. In this example, Custom_Object1__c is the parent object, which maps to Contract, and Custom_Object2__c is the child object, which maps to ContractLineItem.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Creating Contract and Contract Line Items Based on Custom Objects

You can map custom objects to Contract objects. In this example, Custom\_Object1\_\_c is the parent object, which maps to Contract, and Custom\_Object2\_\_c is the child object, which maps to ContractLineItem.

To create contract and contract line items based on a custom object:

1. Create field mappings from the Custom\_Object1\_\_c object to the Contract object.
    
    ![In the Field Mapper, Custom\_Object1\_\_c is the source object and Contract is the destination object. In the Fields Map, AccountId\_\_c is mapped to AccountId, and Name is mapped to Contract Name.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/create_contract_and_contract.jpg)
2. Create field mappings from the Custom\_Object2\_\_c object to the ContractLineItem object.
    
    ![In the Field Mapper, Custom\_Object2\_\_c is the source object and ContractLineItem is the destination object. In the Fields Map, Name is mapped to Name, and Product2Id\_\_c is mapped to Product2Id\_\_c.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/create_contract_and_contract_1.jpg)
3. Create the GetItemsListInterfaceImplementation.
    
    Use the code in GetItemsListInterfaceImplementation.
    
    For more information, see [Adding a New Interface Implementation](https://help.salesforce.com/s/articleview?id=ind.v_dev_t_adding_a_new_interface_implementation_658122.htm&type=5).
4. In **Custom\_Object1\_\_c**, create a **Create Contract** button.
    
    ![In the New Button or Link page, the Label is Create Contract, the Display Type is Detail Page Button, the Behavior is Execute JavaScript, and the Content Source is OnClick JavaScript.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/create_contract_and_contract_2.jpg)
    
    1. From the management settings for the custom object, go to Buttons, Links, and Actions.
    2. Click **New Button or Link**.
    3. Enter the following information:
        
        - **Label** is Create Contract.
        - **Name** is Create Contract.
        - For the **Display Type**, select **Detail Page Button**.
        - From the **Behavior** picklist, select **Execute JavaScript**.
        - From the **Content Source** picklist, select **OnClick JavaScript**.
    4. Enter the following code:
        
        ```
        {!REQUIRESCRIPT("/soap/ajax/30.0/connection.js")} 
        {!REQUIRESCRIPT("/soap/ajax/30.0/apex.js")} 
        var result = sforce.apex.execute("vlocity_cmt.ContractServiceResource","createContractWithTemplate", {contextId: '{!vlocity_contrt__Custom_Object1__c.Id}'}); 
        window.location.href = '/' + result + '/e?retURL=%2F' + result;
        ```
    5. Click **Save**.
5. Add the button to the page. For more information, see [Customize Detail Page Buttons](https://help.salesforce.com/apex/htviewhelpdoc?id=customizing_detail_page_buttons.htm&language=en_US).
6. Update the interface implementation.
    
    For more information, see [Setting an Implementation](https://help.salesforce.com/s/articleview?id=ind.v_dev_t_adding_a_new_interface_implementation_658122.htm&type=5).
    
    ![In the Interface Implementation page for GetItemsListInterface, getCustomObject2 is listed as the Active implementation.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/create_contract_and_contract_3.jpg)
    
    **GetItemsListInterfaceImplementation**
    
    ```
    global with sharing class getCustomObject2 implements 
    vlocity_cmt.VlocityOpenInterface{
        public Boolean invokeMethod(String methodName, Map<String,Object> inputMap, Map<String,Object> outMap, Map<String,Object> options) { 
          Boolean success = true; 
          if(methodName == 'getItemsList')
          { 
             getItemsList(inputMap, outMap, options); 
          }
          return success; 
          }
       private void getItemsList (Map<String,Object> inputMap, Map<String,Object> outMap, Map<String,Object> options){ 
          String objectName;
          Id contextId = (Id) inputMap.get('contextObjId');
          List<SObject> items = [Select Id, Name from vlocity_contrt__Custom_Object2__c where vlocity_contrt__CustomObject1Id__c =:contextId];
          outMap.put('itemsList', items); 
       }
    }
    ```
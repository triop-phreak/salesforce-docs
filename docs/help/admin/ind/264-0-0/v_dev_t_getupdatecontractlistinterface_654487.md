---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 41d4e9739b17da1270c4a488e98549e87a96555799b531f9161b0c73a5904dca
title: GetUpdateContractListInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_getupdatecontractlistinterface_654487.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_getupdatecontractlistinterface_654487.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d6f7e376965102e798009f04ec1954679f67338b29f1830adc3045a41d170e5
description: When an opportunity, order, or quote is updated by adding or removing line items, contracts can be updated by clicking the Update Contract button. The GetUpdateContractListInterface gets the list of contracts to be updated.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# GetUpdateContractListInterface

When an opportunity, order, or quote is updated by adding or removing line items, contracts can be updated by clicking the **Update Contract** button. The GetUpdateContractListInterface gets the list of contracts to be updated.

**Type**

Loosely typed

**Triggered When**

The GetUpdateContractListInterface is triggered when the user clicks the **Update Contract** button on the Opportunity, Order, or Quote record detail pages.

**Called In**

The ContractDocumentService class getContractList method calls the GetUpdateContractListInterface.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d95211e86">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d95211e92">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d95211e86 ">
            <p style="margin-bottom:0;">global</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d95211e92 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">Boolean invokeMethod(String methodName, Map inputMap, Map outMap, Map options)</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

**Default Implementation**

The DefaultGetUpdateContractListImplDefaultGetUpdateContractListImpl retrieves the list of contracts to be updated. Only contracts that are in draft status and are not customized are included.

**Other Implementations**

None

**Input Parameters**

methodName

Required

Type: String

The method to execute, for example, getUpdateContractList

contextObjId

Provided

Type: Id

The ID of the object associated with the contract—Opportunity, Order, or Quote, for example:

```
String contextId = (String) inputMap.get('contextObjId');
```

**Output Parameters**

contractList

Required

Type: List<sObject>

The list of contracts to be updated, for example, `outMap.put('contractList', objList);`

**Sample Implementation**

```
global with sharing class getContractUpdateList implements vlocity_cmt.VlocityOpenInterface
{
   public Boolean invokeMethod(string methodName, Map<string, object> inputMap, Map<string, object> outMap, Map<string, object> options)
   {
      Boolean success = true;
      if(methodName == 'getUpdateContractList')
      {
         getUpdateContractList(inputMap, outMap, options);
      }
      return success;
   }
   private void getUpdateContractList(Map<string, object> inputMap, Map<string, object> outMap, Map<string, object> options)
   {
      string nameSpacePrefix = 'vlocity_contrt__';
      string contextId = (string)inputMap.get('contextObjId');
      Schema.SObjectType contextObjType = Id.valueOf(contextId).getSObjectType();
      string contextObjName = contextObjType.getDescribe().getName();
      List<string> statusList = new  List<string>();
      statusList.add('Draft');
      string queryStr = 'Select Id, Name from Contract where ';
      queryStr += nameSpaceprefix + 'CustomObject1Id__c=:contextId AND Status IN :statusList AND vlocity_cmt__IsNonStandard__c=false' + ' Order by Name LIMIT 50000';
      System.debug(' getContractUpdateList: queryStr is ' + queryStr);
      List<SObject> objList;
      try
      {
         objList = database.query(queryStr);
      }
      catch(Exception e)
      {
         throw e;
      }
      outMap.put('contractList', objList);
   }
}
```
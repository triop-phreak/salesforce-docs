---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 290b235b943a0c025e750335e57e4a57d2b559fe0133efc8aa1eabe24d6c7951
title: GetItemsListInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_getitemslistinterface_654076.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_getitemslistinterface_654076.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d175d11502d6ebab589dbfb4ba8f905539a7fc8fd065c05fe62bb0953b1ab87
description: When a contract is created for an opportunity, order, or quote, the GetItemsListInterface selectively copies the opportunity, order, or quote line items to the contract line items.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# GetItemsListInterface

When a contract is created for an opportunity, order, or quote, the GetItemsListInterface selectively copies the opportunity, order, or quote line items to the contract line items.

**Type**

Loosely typed

**Triggered When**

The GetItemsListInterface is triggered when the contract and contract line items are created. The items it returns are the source from which to create contract line items.

**Called In**

When the **Create Contract** button on the Opportunity, Order, or Quote detail page is clicked, the ContractDocumentService class getConditionalItems method calls the GetItemsListInterface.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d246479e83">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d246479e89">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d246479e83 ">
            <p style="margin-bottom:0;">global</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d246479e89 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">Boolean invokeMethod(String methodName, Map inputMap, Map outMap, Map options)</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

**Default Implementation**

The DefaultGetItemsImplementationDefaultGetItemsImplementation copies all opportunity, order, or quote line items to contract line items.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

DefaultGetItemsImplementation is not documented because it is a public class.

**Other Implementations**

The GetItemsBasedOnTrackAgreementFlag implementation copies only the products marked as TrackAgreement line items to contract line items.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

The GetItemsBasedOnTrackAgreementFlag implementation is not documented because it is a public class.

**Input Parameters**

methodName

Required

Type: String

The method name to execute, for example, getItemsList

contextObjId

Provided

Type: Id

The ID of the object for which the contract is created— Opportunity, Order, or Quote, for example:

```
Id contextId = (Id) inputMap.get('contextObjId');
```

contextObjName

Provided

Type: String

The name of the object for which to create a contract—Opportunity, Order, or Quote, for example:

```
String contextObjName = (String) inputMap.get('contextObjName');
```

**Output Parameters**

itemsList

Required

The list of items from which contract line items were created, for example:

```
outMap.put('itemsList', items);
```

**Sample Implementation**

```
global with sharing class getCustomItems implements vlocity_cmt.VlocityOpenInterface
{
   public Boolean invokeMethod(string methodName, Map<string, object> inputMap, Map<string, object> outMap, Map<string, object> options)
   {
      Boolean success = true;
      System.debug('In getCustomObject2 class');
      if(methodName == 'getItemsList')
      {
         getItemsList(inputMap, outMap, options);
      }
      return success;
   }
   private void getItemsList(Map<string, object> inputMap, Map<string, object> outMap, Map<string, object> options)
   {
      string objectName;
      Id contextId = (Id)inputMap.get('contextObjId');
      List<SObject> items = [SELECT
         Id,
         Name
      FROM
         vlocity_contrt__Custom_Object2__c
      WHERE
         vlocity_contrt__CustomObject1Id__c = : contextId];
      outMap.put('itemsList', items);
   }
}
```
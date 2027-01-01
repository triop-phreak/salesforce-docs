---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3892453f9724c10cba9c9ca7b4235b3cc8b9ae5b151c2afcaab7501b2ffd0b0
title: OrderContractFlagRollupInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_ordercontractflagrollupinterface_655764.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_ordercontractflagrollupinterface_655764.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05b1b3fa6996644737d70b7b63cb5492a59857c114d06548d4836836424cd3ce
description: Determine when to flag an Order as contract-required. If there is no implementation for this interface, the Order is not flagged.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# OrderContractFlagRollupInterface

Determine when to flag an Order as contract-required. If there is no implementation for this interface, the Order is not flagged.

**Type**

Loosely typed

**Triggered When**

The OrderContractFlagRollupInterface is triggered when an Order item is inserted or deleted, or when a Product track as agreement flag is updated. If an implementation is not available, then no action occurs.

**Called In**

The OrderContractFlagRollupInterface is called in the Order item trigger and the Product2 trigger.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d378664e71">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d378664e77">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d378664e71 ">
            <p style="margin-bottom:0;">global</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d378664e77 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">Boolean invokeMethod(String methodName, Map inputMap, Map outMap, Map options)</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

**Default Implementation**

Using the DefaultOrderItemRollupContractFlag implementation, if at least one Order Product line item is set to `Track as Agreement=true`, set the Order as contract-required.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

The DefaultOrderItemRollupContractFlag implementation is not documented because it is a public class.

**Other Implementations**

None

**Input Parameters**

methodName

Required

Type: String

The method to execute, rollupContractFlag

IdsToUpdate

Type: List<Id>

The Order line item IDs to update, for example:

```
List<Id> orderToUpdateIds = (List<Id>) inputMap.get('IdsToUpdate');
```

**Output Parameters**

None

**Sample Implementation**

```
global with sharing class CustomOrderItemRollupContractFlag implements vlocity_cmt.VlocityOpenInterface
{
   public Boolean invokeMethod(string methodName, Map<string, object> inputMap, Map<string, object> outMap, Map<string, object> options)
   {
      Boolean success = true;
      if(methodName == 'rollupContractFlag')
      {
         rollupContractFlag(inputMap, outMap, options);
      }
      return success;
   }
   private static void rollupContractFlag(Map<string, object> inputMap, Map<string, object> outMap, Map<string, object> options)
   {
      List<Id> orderToUpdateIds = (List<Id>)inputMap.get('IdsToUpdate');
      if(orderToUpdateIds != null && orderToUpdateIds.size() > 0)
      {
         Map<Id, order> orderMap = new  Map<Id, order>([SELECT
            Id,
            vlocity_cmt__IsContractRequired__c
         FROM
            Order
         WHERE
            Id in: orderToUpdateIds]);
         List<OrderItem> orderItemList = [SELECT
            Id,
            OrderId,
            vlocity_cmt__IsProductTrackAgreement__c
         FROM
            OrderItem
         WHERE
            OrderId in: orderToUpdateIds
         ORDER BY
            OrderId];
         List<order> orderToUpdate = new  List<order>();
         if(orderMap != null && orderItemList != null && orderMap.size() > 0)
         {
            //update order to have flag to false
            for(Id orderId: orderMap.keySet())
            {
               Order;
               orderObj = orderMap.get(orderId);
               orderObj.vlocity_cmt__IsContractRequired__c = false;
               orderToUpdate.add(orderObj);
            }
            if(orderItemList.size() > 0)
            {
               for(OrderItem item: orderItemList)
               {
                  if(item.IsProductTrackAgreement__c == true)
                  {
                     Order;
                     orderObj2 = orderMap.get(item.OrderId);
                     orderObj2.IsContractRequired__c = true;
                  }
               }
            }
         }
         Update orderToUpdate;
      }
   }
}
```
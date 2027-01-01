---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 760cbe9e936e21562abbf48d6f63de02eb9e39559c784c6c9ff260ec72cdf844
title: OpportunityContractFlagRollupInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_opportunitycontractflagrollupinterface_655658.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_opportunitycontractflagrollupinterface_655658.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e634fa3b3926061200ae9283fead81e067a5858387b3ae42bf010f5474880ad
description: Determine when to flag the Opportunity as contract-required. If there is no implementation for this interface, the Opportunity is not flagged.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# OpportunityContractFlagRollupInterface

Determine when to flag the Opportunity as contract-required. If there is no implementation for this interface, the Opportunity is not flagged.

**Type**

Loosely typed

**Triggered When**

The OpportunityContractFlagRollupInterface is called when an Opportunity is inserted or deleted or when a Product track as agreement flag is updated. If an implementation is not available, then no action occurs.

**Called In**

The OpportunityContractFlagRollupInterface is called in the Opportunity line item trigger handler and the Product2 trigger handler.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65828e71">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65828e77">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d65828e71 ">
            <p style="margin-bottom:0;">global</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d65828e77 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">Boolean invokeMethod(String methodName, Map inputMap, Map outMap, Map options)</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

**Default Implementation**

Using the DefaultOpportunityRollupContractFlag implementation, if at least one Opportunity Product line item is set to `Track as Agreement=true`, the Opportunity is set as contract-required.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

The DefaultOpportunityRollupContractFlag is not documented because it is a public class.

**Other Implementations**

None

**Input Parameters**

methodName

Required

Type: String

The method to execute, for example, rollupContractFlag

IdsToUpdate

Type: List<Id>

The Opportunity line item IDs to update, for example:

```
List<Id> optyToUpdateIds = (List<Id>) inputMap.get('IdsToUpdate');
```

**Output Parameters**

None

**Sample Implementation**

```
global with sharing class DefaultOpportunityItemRollupContractFlag implements vlocity_cmt.VlocityOpenInterface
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
      List<Id> optyToUpdateIds = (List<Id>)inputMap.get('IdsToUpdate');
      if(optyToUpdateIds != null && optyToUpdateIds.size() > 0)
      {
         Map<Id, Opportunity> optyMap = new  Map<Id, Opportunity>([SELECT
            Id,
            vlocity_cmt__IsContractRequired__c
         FROM
            Opportunity
         WHERE
            Id in: optyToUpdateIds]);
         List<OpportunityLineItem> optyItemList = [SELECT
            Id,
            OpportunityId,
            vlocity_cmt__IsProductTrackAgreement__c
         FROM
            OpportunityLineItem
         WHERE
            OpportunityId in: optyToUpdateIds
         ORDER BY
            OpportunityId];
         List<Opportunity> optyToUpdate = new  List<Opportunity>();
         if(optyMap != null && optyItemList != null && optyMap.size() > 0)
         {
            //update order to have flag to false
            for(Id optyId: optyMap.keySet())
            {
               Opportunity optyObj = optyMap.get(optyId);
               optyObj.vlocity_cmt__IsContractRequired__c = false;
               optyToUpdate.add(optyObj);
            }
            if(optyItemList.size() > 0)
            {
               for(OpportunityLineItem item: optyItemList)
               {
                  if(item.IsProductTrackAgreement__c == true)
                  {
                     Opportunity optyObj2 = optyMap.get(item.OpportunityId);
                     optyObj2.vlocity_cmt__IsContractRequired__c = true;
                  }
               }
            }
         }
         Update optyToUpdate;
      }
   }
}
```
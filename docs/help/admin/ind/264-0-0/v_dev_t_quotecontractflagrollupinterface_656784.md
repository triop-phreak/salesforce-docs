---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72a16720bed558751ff106adc5894833ce5a25078cf85b59265bab2848f2a44f
title: QuoteContractFlagRollupInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_quotecontractflagrollupinterface_656784.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_quotecontractflagrollupinterface_656784.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: afd32adbf980a6cc2ed055dbde690e7d4f5c275743ebd1b6bc419c5283d0b10f
description: Determine when to flag a Quote as contract-required. If there is no implementation for this interface, the Quote is not flagged.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# QuoteContractFlagRollupInterface

Determine when to flag a Quote as contract-required. If there is no implementation for this interface, the Quote is not flagged.

**Type**

Loosely typed

**Triggered When**

The QuoteContractFlagRollupInterface is triggered when a Quote line item is inserted or deleted and when a Product Track As Agreement flag is updated. If an implementation is not available, then no action occurs.

**Called In**

The QuoteLineItem trigger and the Product2 trigger call the QuoteContractFlagRollupInterface.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d323114e71">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d323114e77">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d323114e71 ">
            <p style="margin-bottom:0;">global</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d323114e77 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">Boolean invokeMethod(String methodName, Map inputMap, Map outMap, Map options)</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

**Default Implementation**

Using the DefaultQuoteLineItemRollupContractFlag implementation, if at least one Quote Product line item is set to `Track as Agreement=true`, set the Quote as contract required.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

The DefaultQuoteLineItemRollupContractFlag is not documented because it is a public class.

**Other Implementations**

None

**Input Parameters**

methodName

Required

Type: String

The name of the method to execute, for example, rollupContractFlag

IdsToUpdate

Type: List<Id>

The Quote line item IDs to update, for example:

```
List<Id> quoteToUpdateIds = (List<Id>) inputMap.get('IdsToUpdate');
```

**Output Parameters**

None

**Sample Implementation**

```
global with sharing class CustomQuoteLineItemRollupContractFlag implements vlocity_cmt.VlocityOpenInterface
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
      List<Id> quoteToUpdateIds = (List<Id>)inputMap.get('IdsToUpdate');
      if(quoteToUpdateIds != null && quoteToUpdateIds.size() > 0)
      {
         Map<Id, Quote> quoteMap = new  Map<Id, Quote>([SELECT
            Id,
            vlocity_cmt__IsContractRequired__c
         FROM
            Quote
         WHERE
            Id in: quoteToUpdateIds]);
         List<QuoteLineItem> quoteLineItemList = [SELECT
            Id,
            QuoteId,
            vlocity_cmt__IsProductTrackAgreement__c
         FROM
            QuoteLineItem
         WHERE
            QuoteId in: quoteToUpdateIds
         ORDER BY
            QuoteId];
         List<Quote> quoteToUpdate = new  List<Quote>();
         if(quoteMap != null && quoteLineItemList != null && quoteMap.size() > 0)
         {
            //update quote to have flag to false
            for(Id quoteId: quoteMap.keySet())
            {
               Quote quoteObj = quoteMap.get(quoteId);
               quoteObj.IsContractRequired__c = false;
               quoteToUpdate.add(quoteObj);
            }
            if(quoteLineItemList.size() > 0)
            {
               for(QuoteLineItem item: quoteLineItemList)
               {
                  if(item.IsProductTrackAgreement__c == true)
                  {
                     Quote quoteObj2 = quoteMap.get(item.QuoteId);
                     quoteObj2.vlocity_cmt__IsContractRequired__c = true;
                  }
               }
            }
         }
         Update quoteToUpdate;
      }
   }
}
```
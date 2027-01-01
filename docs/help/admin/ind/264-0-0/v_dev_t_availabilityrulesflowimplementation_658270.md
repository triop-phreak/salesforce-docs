---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb212d7007f3f5d1eb5ad4ed386a54aa47e1e27bffcb2ad9706d856927a5b188
title: AvailabilityRulesFlowImplementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_availabilityrulesflowimplementation_658270.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_availabilityrulesflowimplementation_658270.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc1f7785b9e2c893e367736f0ad5f817450e4a14e0d045efb49c9f58e970b364
description: The AvailabilityRulesFlowImplementation runs the active availability rules that are defined in the Availability Rules flow. The AvailabilityRulesFlowImplementation and the Availability Rules flow are included in the unmanaged package.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# AvailabilityRulesFlowImplementation

The AvailabilityRulesFlowImplementation runs the active availability rules that are defined in the Availability Rules flow. The AvailabilityRulesFlowImplementation and the Availability Rules flow are included in the unmanaged package.

Use the AvailabilityRulesFlowImplementation to filter products that are not available to the user based on availability rules. The unavailable products are filtered out, so users cannot see them or add them to the cart.

The AvailabilityRulesFlowImplementation invokes the Availability Rules flow, which includes one rule action that invokes an availability rule. The availability rule is passed Price Book Entry objects and evaluates them for availability. Qualified price book entries are available to the user.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

The AvailabilityFlowOpenImplementation requires the Availability Rules flow. Only unmanaged packages can contain flows. You can install the latest source code for this implementation, along with an inactive flow definition, from the CMT unmanaged package.

## Interface

ProductAvailabilityInterfaceProductAvailabilityInterface

## Sample Code

```
global with sharing class AvailabilityRulesFlowImplementation implements vlocity_cmt.GlobalInterfaces.ProductAvailabilityInterface
{
   global Flow.Interview.AvailabilityRulesFlow myFlow
   {
      get;set;
   }
   global List<PriceBookEntry> getAvailableProducts(SObject item, List<PriceBookEntry> retval)
   {
      Map<Id, vlocity_cmt.ItemWrapper> pricebookIdToItemWrapper = new  Map<Id, vlocity_cmt.ItemWrapper>();
      for(integer index = 0; index < retval.size(); index++)
      {
         pricebookIdToItemWrapper.put(retval[index].Id, new  vlocity_cmt.ItemWrapper(retval[index]));
      }
      // Query for the line items based on the parent type: Quote, Order, or Opportunity
      string objectName = string.valueOf(item.getSObjectType());
      Id headerId = item.Id;
      List<Sobject> sobjectsList = new  List<Sobject>();
      if(objectName == 'Order')
      {
         sobjectsList = [SELECT
            Id
         FROM
            OrderItem
         WHERE
            OrderId = : headerId];
      }
      else if(objectName == 'Quote')
      {
         sobjectsList = [SELECT
            Id
         FROM
            QuoteLineItem
         WHERE
            QuoteId = : headerId];
      }
      else if(objectName == 'Opportunity')
      {
         sobjectsList = [SELECT
            Id
         FROM
            OpportunityLineItem
         WHERE
            OpportunityId = : headerId];
      }
      // Initialize the parameters required in the flow actions
      vlocity_cmt.FlowStaticMap.flowMap.put('itemList', new List<SObject>{item});
      vlocity_cmt.FlowStaticMap.flowMap.put('parentObjectList', new List<SObject>{item});
      vlocity_cmt.FlowStaticMap.flowMap.put('childItemsList', sobjectsList);
      vlocity_cmt.FlowStaticMap.flowMap.put('pricebookIdToItemWrapper', pricebookIdToItemWrapper);
      Map<string, object> myMap = new  Map<string, object>();
      myFlow = new  Flow.Interview.AvailabilityRulesFlow(myMap);
      try
      {
         myFlow.start();
         Map<Id, vlocity_cmt.ItemWrapper> pbMap = (Map<Id, vlocity_cmt.ItemWrapper>)vlocity_cmt.FlowStaticMap.flowMap.get('pricebookIdToItemWrapper');
         List<vlocity_cmt.ItemWrapper> pbWrappers = pbMap.values();
         List<PriceBookEntry> filteredPricebookEntries = new  List<PriceBookEntry>();
         // Filter out not available products by checking the isQualified flag. False means not available.
         for(Integer index = 0; index < pbWrappers.size(); index++)
         {
            if(pbWrappers[index].isQualified == false)
            {
               continue;
            }
   filteredPricebookEntries.add((PricebookEntry)pbWrappers[index].itemSObject);
         }
         return filteredPricebookEntries;
      }
      catch(System.FlowException e)
      {
         System.debug(LoggingLevel.ERROR, 'exception::::' + e);
         return null;
      }
   }
}
```

## Related Implementations

- AvailabilityFlowOpenImplementationAvailabilityFlowOpenImplementation
- DefaultAvailabilityOpenImplementationDefaultAvailabilityOpenImplementation
- DefaultProductAvailabilityImplementationDefaultProductAvailabilityImplementation
- FilterAvailabilityImplementationFilterAvailabilityImplementation
- LocaleProductAvailabilityLocaleProductAvailability
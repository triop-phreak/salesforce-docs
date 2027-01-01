---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e787756917c624daff34bde5403378ee47b2715d6f09ea0a089f640b2f629e6
title: AvailabilityFlowOpenImplementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_availabilityflowopenimplementation_658226.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_availabilityflowopenimplementation_658226.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1222ab1161e2c876217b3350742cf9df2f2543fdd7570b69a4a4f81e82fda3bb
description: The AvailabilityFlowOpenImplementation uses the Availability Rules flow to evaluate defined availability rules. The method getAllAvailabilityProducts returns all products with the reasons for availability or unavailability. The AvailabilityFlowOpenImplementation and availability rules flow are included in the unmanaged package.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# AvailabilityFlowOpenImplementation

The AvailabilityFlowOpenImplementation uses the Availability Rules flow to evaluate defined availability rules. The method getAllAvailabilityProducts returns all products with the reasons for availability or unavailability. The AvailabilityFlowOpenImplementation and availability rules flow are included in the unmanaged package.

The AvailabilityFlowOpenImplementation calls the availability rules flow. The Availability Rules flow includes one rule action that invokes an availability rule. The availability rule is passed each Price Book Entry object and evaluates them for availability. Qualified Price Book Entry objects are available to the user.

Use the AvailabilityFlowOpenImplementation to filter, but still display, products that are not available to the user based on availability rules. The AvailabilityFlowOpenImplementation returns unavailable products to the UI with the **Add** button disabled, so the user can see the products, but cannot add them to the cart.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

The AvailabilityFlowOpenImplementation requires the Availability Rules flow. Only unmanaged packages can contain flows. You can install the latest source code for this implementation, along with an inactive flow definition, from the CMT unmanaged package.

## Interface

ProductAvailabilityOpenInterfaceProductAvailabilityOpenInterface

## Sample Code

```
global with sharing class AvailabilityFlowOpenImplementation implements VlocityOpenInterface
{
   global Flow.Interview.AvailabilityRulesFlow myFlow
   {
      get;set;
   }
   global Boolean invokeMethod(string methodName, Map<string, object> inputMap, Map<string, object> outputMap, Map<string, object> options)
   {
      Boolean success = true;
      try
      {
         if(outputMap == null)
         {
            outputMap = new  Map<string, object>();
         }
         if(methodName == 'getAllAvailabilityProducts')
         {
            doAvailability(inputMap, outputMap, true);
         }
         else if(methodName == 'getAvailableProducts')
         {
            doAvailability(inputMap, outputMap, false);
         }
      }
      catch(Exception e)
      {
         success = false;
         outputMap.put('error', e.getMessage());
         outputMap.put('itemWrapperList', new  List<ItemWrapper>());
      }
      return success;
   }
   private void doAvailability(Map<string, object> inputMap, Map<string, object> outputMap, Boolean returnAll)
   {
      SObject item = (SObject)inputMap.get('parentItem');
      List<PriceBookEntry> pricebookEntryList = (List<PricebookEntry>)inputMap.get('pricebookEntryList');
      Map<Id, ItemWrapper> pricebookIdToItemWrapper = new  Map<Id, ItemWrapper>();
      for(integer index = 0; index < pricebookEntryList.size(); index++)
      {
         pricebookIdToItemWrapper.put(pricebookEntryList[index].Id, new  ItemWrapper(pricebookEntryList[index]));
      }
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
      FlowStaticMap.flowMap.put('itemList', new List<SObject>{item});
      FlowStaticMap.flowMap.put('parentObjectList', new List<SObject>{item});
      FlowStaticMap.flowMap.put('childItemsList', sobjectsList);
      FlowStaticMap.flowMap.put('pricebookIdToItemWrapper', pricebookIdToItemWrapper);
      Map<string, object> myMap = new  Map<string, object>();
      myFlow = new  Flow.Interview.AvailabilityRulesFlow(myMap);
      try
      {
         myFlow.start();
         Map<Id, ItemWrapper> pbMap = (Map<Id, ItemWrapper>)FlowStaticMap.flowMap.get('pricebookIdToItemWrapper');
         List<ItemWrapper> pbWrappers = pbMap.values();
         List<ItemWrapper> result;
         if(returnAll)
         {
            result = new  List<ItemWrapper>(pbWrappers);
         }
         else
         {
            result = new  List<ItemWrapper>();
            for(Integer index = 0; index < pbWrappers.size(); index++)
            {
               if(pbWrappers[index].isQualified == false)
               {
                  continue;
               }
               result.add(pbWrappers[index]);
            }
         }
         outputMap.put('itemWrapperList', result);
      }
      catch(System.FlowException e)
      {
         System.debug(LoggingLevel.ERROR, 'exception::::' + e);
         outputMap.put('error', e.getMessage());
         outputMap.put('itemWrapperList', new  List<ItemWrapper>());
      }
   }
}
```

## Related Implementations

- AvailabilityRulesFlowImplementationAvailabilityRulesFlowImplementation
- DefaultAvailabilityOpenImplementationDefaultAvailabilityOpenImplementation
- DefaultProductAvailabilityImplementationDefaultProductAvailabilityImplementation
- FilterAvailabilityImplementationFilterAvailabilityImplementation
- LocaleProductAvailabilityLocaleProductAvailability
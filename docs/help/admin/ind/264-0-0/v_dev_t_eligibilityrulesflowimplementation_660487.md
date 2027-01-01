---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f9909056bf77af0ee8ea6facebef29840517c96a67d6871fee8cceeadc53f19
title: EligibilityRulesFlowImplementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_eligibilityrulesflowimplementation_660487.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_eligibilityrulesflowimplementation_660487.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 659cf42f1d3638b6a91116a7e442d7d01ed5f6d712d87766acc2fb9eb3e9650d
description: Filter products based on eligibility rules. It invokes the Eligibility Rules flow, which has rule actions that invoke eligibility rules. The EligibilityRulesFlowImplementation and the Eligibility Rules flow are included in the unmanaged package. To use the EligibilityRulesFlowImplementation, the Eligibility Rules flow must exist in the org.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# EligibilityRulesFlowImplementation

Filter products based on eligibility rules. It invokes the Eligibility Rules flow, which has rule actions that invoke eligibility rules. The EligibilityRulesFlowImplementation and the Eligibility Rules flow are included in the unmanaged package. To use the EligibilityRulesFlowImplementation, the Eligibility Rules flow must exist in the org.

The EligibilityRulesFlowImplementation is the strongly typed counterpart of EligibilityFlowOpenImplementationEligibilityFlowOpenImplementation.

**Interface**

ProductEligibilityInterfaceProductEligibilityInterface

**Sample Code**

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

The CMT unmanaged package includes the code for the EligibilityRulesFlowImplementation, as well as a sample Eligibility Rules flow.

```
global with sharing class EligibilityRulesFlowImplementation implements GlobalInterfaces.ProductEligibilityInterface
{
   global Flow.Interview.EligibilityRulesFlow myFlow
   {
      get;set;
   }
   global List<PriceBookEntry> getEligibleProducts(SObject item, List<PriceBookEntry> retval)
   {
      Map<Id, ItemWrapper> pricebookIdToItemWrapper = new  Map<Id, ItemWrapper>();
      for(integer index = 0; index < retval.size(); index++)
      {
         pricebookIdToItemWrapper.put(retval[index].Id, new  ItemWrapper(retval[index]));
      }
      // Get the parent type and query for its child items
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
      // Set up the parameters required in the flow
      FlowStaticMap.flowMap.put('itemList', new List<SObject>{item});
      FlowStaticMap.flowMap.put('parentObjectList', new List<SObject>{item});
      FlowStaticMap.flowMap.put('childItemsList', sobjectsList);
      FlowStaticMap.flowMap.put('pricebookIdToItemWrapper', pricebookIdToItemWrapper);
      Map<string, object> myMap = new  Map<string, object>();
      myFlow = new  Flow.Interview.EligibilityRulesFlow(myMap);
      try
      {
         myFlow.start();
         Map<Id, ItemWrapper> pbMap = (Map<Id, ItemWrapper>)FlowStaticMap.flowMap.get('pricebookIdToItemWrapper');
         List<ItemWrapper> pbWrappers = pbMap.values();
         List<PriceBookEntry> filteredPricebookEntries = new  List<PriceBookEntry>();
         for(Integer index = 0; index < pbWrappers.size(); index++)
         {
            // Filter out ineligible products which means isQualified is false.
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

**Related Implementations**

- AccountTypeProductEligibilityImplementationAccountTypeProductEligibilityImplementation
- DefaultEligibilityOpenImplementationDefaultEligibilityOpenImplementation
- DefaultProductEligibilityImplementationDefaultProductEligibilityImplementation
- EligibilityFlowOpenImplementationEligibilityFlowOpenImplementation
- FilterEligibilityImplementationFilterEligibilityImplementation
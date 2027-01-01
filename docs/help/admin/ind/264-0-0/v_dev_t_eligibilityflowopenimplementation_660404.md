---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1027bf14b9510fbca1dad99a7987102dadee289c7750c192c4fbf720bd577fa3
title: EligibilityFlowOpenImplementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_eligibilityflowopenimplementation_660404.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_eligibilityflowopenimplementation_660404.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb7952e4a511e18665df7f8e8122a96a6a3fa532d636955758fefa8cace0cae4
description: The EligibilityFlowOpenImplementation uses the Eligibility Rules flow, which executes defined eligibility rules. The method getAllEligibilityProducts returns all products with the reasons for eligibility or ineligibility. The EligibilityFlowOpenImplementation and the Eligibility Rules flow are included in the unmanaged package.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# EligibilityFlowOpenImplementation

The EligibilityFlowOpenImplementation uses the Eligibility Rules flow, which executes defined eligibility rules. The method getAllEligibilityProducts returns all products with the reasons for eligibility or ineligibility. The EligibilityFlowOpenImplementation and the Eligibility Rules flow are included in the unmanaged package.

The Eligibility Rules flow includes one rule action that invokes an eligibility rule. The rule is passed Price Book Entry objects, which it evaluates for qualification. The user is eligible for qualified price book entries.

**Interface**

ProductEligibilityOpenInterfaceProductEligibilityOpenInterface

**Sample Code**

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

The EligibilityFlowOpenImplementation requires the Eligibility Rules flow. Flows can be included only in unmanaged packages. You can install the latest source code for this implementation, along with an inactive definition of the flow, from the CMT unmanaged package.

```
global with sharing class EligibilityFlowOpenImplementation implements vlocity_cmt.VlocityOpenInterface
{
   public Flow.Interview.EligibilityRulesFlow myFlow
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
         // This method returns both eligible and ineligible products with eligibility messages
         if(methodName == 'getAllEligibilityProducts')
         {
            doEligibility(inputMap, outputMap, true);
         }
         // This method returns only eligible products with eligibility messages
         else if(methodName == 'getEligibleProducts')
         {
            doEligibility(inputMap, outputMap, false);
         }
      }
      catch(Exception e)
      {
         success = false;
         outputMap.put('error', e.getMessage());
         outputMap.put('itemWrapperList', new  List<vlocity_cmt.ItemWrapper>());
      }
      return success;
   }
   private void doEligibility(Map<string, object> inputMap, Map<string, object> outputMap, Boolean returnAll)
   {
      SObject item = (SObject)inputMap.get('parentItem');
         List<PriceBookEntry> pricebookEntryList = (List<PricebookEntry>)inputMap.get('pricebookEntryList');
      Map<Id, vlocity_cmt.ItemWrapper> pricebookIdToItemWrapper = new  Map<Id, vlocity_cmt.ItemWrapper>();
      for(integer index = 0; index < pricebookEntryList.size(); index++)
      {
         pricebookIdToItemWrapper.put(pricebookEntryList[index].Id, new  vlocity_cmt.ItemWrapper(pricebookEntryList[index]));
      }
      // Get the parent object name (i.e. Quote, Order, or Opportunity) and query for its child line items.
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
      vlocity_cmt.FlowStaticMap.flowMap.put('itemList', new List<SObject>{item});
      vlocity_cmt.FlowStaticMap.flowMap.put('parentObjectList', new List<SObject>{item});
      vlocity_cmt.FlowStaticMap.flowMap.put('childItemsList', sobjectsList);
      vlocity_cmt.FlowStaticMap.flowMap.put('pricebookIdToItemWrapper', pricebookIdToItemWrapper);
      Map<string, object> myMap = new  Map<string, object>();
      myFlow = new  Flow.Interview.EligibilityRulesFlow(myMap);
      try
      {
         myFlow.start();
         Map<Id, vlocity_cmt.ItemWrapper> pbMap = (Map<Id, vlocity_cmt.ItemWrapper>)vlocity_cmt.FlowStaticMap.flowMap.get('pricebookIdToItemWrapper');
         List<vlocity_cmt.ItemWrapper> pbWrappers = pbMap.values();
         List<vlocity_cmt.ItemWrapper> result;
         if(returnAll)
         {
            result = new  List<vlocity_cmt.ItemWrapper>(pbWrappers);
         }
         else
         {
            result = new  List<vlocity_cmt.ItemWrapper>();
            for(Integer index = 0; index < pbWrappers.size(); index++)
            {
               // For getEligibleProducts method, filter out non-qualified items which means these items are ineligible.
               if(pbWrappers[index].isQualified == false)
               {
                  continue;
               }
               result.add(pbWrappers[index]);
            }
         }
         // List of ItemWrapper objects returned in the output map
         outputMap.put('itemWrapperList', result);
      }
      catch(System.FlowException e)
      {
         System.debug(LoggingLevel.ERROR, 'exception::::' + e);
         outputMap.put('error', e.getMessage());
         outputMap.put('itemWrapperList', new  List<vlocity_cmt.ItemWrapper>());
      }
   }
}
```

**Related Implementations**

- AccountTypeProductEligibilityImplementationAccountTypeProductEligibilityImplementation
- DefaultEligibilityOpenImplementationDefaultEligibilityOpenImplementation
- DefaultProductEligibilityImplementationDefaultProductEligibilityImplementation
- EligibilityMatrixFlowImplementationEligibilityMatrixFlowImplementation
- EligibilityRulesFlowImplementationEligibilityRulesFlowImplementation
- FilterEligibilityImplementationFilterEligibilityImplementation
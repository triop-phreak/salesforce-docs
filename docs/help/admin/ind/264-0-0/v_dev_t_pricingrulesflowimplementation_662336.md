---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 777327c57050a1b8e8532e52031c5c704d9e85d1e3f5670c6c0f09ac94a76287
title: PricingRulesFlowImplementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_pricingrulesflowimplementation_662336.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_pricingrulesflowimplementation_662336.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d1993e4734a5e7a04aa32b2ce9d8ec5ce1170894e74a07705f9c228ab27b8c7
description: Calls the Pricing Rules flow to price line items. The Pricing Rules flow includes custom rule actions that invoke defined pricing rules. Pricing rules may, in turn, invoke classes or calculation procedures that set prices on the line items of the parent sObject passed into the flow.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# PricingRulesFlowImplementation

Calls the Pricing Rules flow to price line items. The Pricing Rules flow includes custom rule actions that invoke defined pricing rules. Pricing rules may, in turn, invoke classes or calculation procedures that set prices on the line items of the parent sObject passed into the flow.

The PricingRulesFlowImplementation and the Pricing Rules flow are included in the unmanaged package.

**Required CPQ Configuration**

Before using this implementation, ensure that the following key-value pair is specified in CPQ configuration setup, which you access using the Vlocity CMT Administration tool:

```
PopulateAllActionVariants = True
```

For more information on CPQ configuration setup, see Adding CPQ Configuration Setup SettingsAdding CPQ Configuration Setup Custom Settings.

**Interface**

PricingInterfacePricingInterface

**Sample Code**

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

You can install the latest source code for this implementation, along with a definition of the flow, from the CMT unmanaged package.

```
global with sharing class PricingRulesFlowImplementation implements vlocity_cmt.GlobalInterfaces.PricingInterface
{
   global Flow.Interview.PricingRulesFlow myFlow
   {
      get;set;
   }
   global void priceLineItems(SObject parent, List<SObject> itemList)
   {
      if(itemList == null || itemList.isEmpty())
      {
         // nothing to price
         return;
      }
      // Set up the parameters needed by the flow
      vlocity_cmt.FlowStaticMap.flowMap.put('parent', parent);
      vlocity_cmt.FlowStaticMap.flowMap.put('itemList', itemList);
      Map<string, object> myMap = new  Map<string, object>();
      // Set the parent type needed to determin branch logic in the flow
      if(parent  instanceof  Opportunity)
      {
         myMap.put('parentType', 'Opportunity');
      }
      if(parent  instanceof  order)
      {
         myMap.put('parentType', 'Order');
      }
      if(parent  instanceof  Quote)
      {
         myMap.put('parentType', 'Quote');
      }
      myFlow = new  Flow.Interview.PricingRulesFlow(myMap);
      try
      {
         myFlow.start();
      }
      catch(System.FlowException e)
      {
         System.debug(LoggingLevel.ERROR, 'exception::::' + e);
      }
   }
}
```

**Related Implementations**

DefaultPricingImplementationDefaultPricingImplementation
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a82253f9f3c11aec3befb544596dac4a7aa65c9fbc56af08ec7ddb7b62151c78
title: ValidationRulesFlowImplementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_validationrulesflowimplementation_662665.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_validationrulesflowimplementation_662665.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 605135f66cd3ac8b660dc48b74f7ac444aa893b827af974abd8e9d743be6be77
description: Run the active compatibility rules that are defined in the Validation Rules flow. The flow includes rule actions that invoke compatibility rules. The ValidationRulesFlowImplementation and the Validation Rules flow are included in the managed package.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# ValidationRulesFlowImplementation

Run the active compatibility rules that are defined in the Validation Rules flow. The flow includes rule actions that invoke compatibility rules. The ValidationRulesFlowImplementation and the Validation Rules flow are included in the managed package.

Compatibility rules determine whether products in the cart are compatible with, require, or exclude other products.

**Interface**

ProductValidationInterfaceProductValidationInterface

**Sample Code**

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

You can install the latest source code for this implementation, along with a definition of the flow, from the CMT managed package.

```
global with sharing class ValidationRulesFlowImplementation implements vlocity_cmt.GlobalInterfaces.ProductValidationInterface
{
   global Flow.Interview.ValidationRulesFlow myFlow
   {
      get;set;
   }
   global void validateLineItems(List<vlocity_cmt.ItemWrapper> itemsList)
   {
      List<SObject> itemList = new  List<SObject>();
      Map<Id, vlocity_cmt.ItemWrapper> masterObjectIdToItemWrapper = new  Map<Id, vlocity_cmt.ItemWrapper>();
      for(vlocity_cmt.ItemWrapper item: itemsList)
      {
         itemList.add(item.itemSObject);
         masterObjectIdToItemWrapper.put(item.itemSObject.Id, item);
      }
      // Set up the parameters required in the flow
      vlocity_cmt.FlowStaticMap.flowMap.put('itemList', itemList);
      vlocity_cmt.FlowStaticMap.flowMap.put('parentObjectList', itemList);
      vlocity_cmt.FlowStaticMap.flowMap.put('childItemsList', itemsList);
      vlocity_cmt.FlowStaticMap.flowMap.put('masterObjectIdToItemWrapper', masterObjectIdToItemWrapper);
      Map<string, object> myMap = new  Map<string, object>();
      myFlow = new  Flow.Interview.ValidationRulesFlow(myMap);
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

- DefaultProductValidationImplementationDefaultProductValidationImplementation
- ValidationRulesImplementationValidationRulesImplementation
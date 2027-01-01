---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53d422e031bbd30d3f10b5bb276f7744b7142eca72e043165867570fa5557b90
title: PricingRulesImplementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_pricingrulesimplementation_662356.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_pricingrulesimplementation_662356.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62cbcc377fac5ab6496ddbd98dafb543f0340cee00f5b61101b5217bc6f1fb4e
description: Runs all of the active rules for the line item type after running the default pricing implementation. The pricing rules include actions that could invoke classes or calculation procedures that set prices on line items of the parent sObject passed into the implementation.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# PricingRulesImplementation

Runs all of the active rules for the line item type after running the default pricing implementation. The pricing rules include actions that could invoke classes or calculation procedures that set prices on line items of the parent sObject passed into the implementation.

**Interface**

PricingInterfacePricingInterface

**Sample Code**

```
global with sharing class PricingRulesImplementation implements vlocity_cmt.GlobalInterfaces.PricingInterface {
   global void priceLineItems(SObject parent, List<SObject> itemList) {
      if(itemList.isEmpty())return;
      DefaultPricingImplementation defaultPricing = new DefaultPricingImplementation();
      defaultPricing.priceLineItems(parent, itemList);
      String objectName = String.valueOf(itemList[0].getSObjectType());
      List<Id> ruleIds = new List<Id>();
      for(Rule__c rule : [SELECT Id FROM Rule__c WHERE Type__c = 'Pricing' AND ObjectName__c =: objectName AND IsActive__c = true]){
         ruleIds.add(rule.Id);
      }
      Map<String, Object> input = new Map<String, Object>();
      Map<String, Object> output = new Map<String, Object>();
      input.put('ruleIdentifierType', 'Id');
      input.put('ruleIdentifiersList', ruleIds);
      //input.put('ruleIdentifiersList', new List<String>{'test rule'});
      FlowStaticMap.flowMap.put('parent', parent);
      FlowStaticMap.flowMap.put('itemList', itemList);
      input.put('isTriggeredByFlow', false);
      input.put('flowMap', FlowStaticMap.flowMap);
      RuleSupport ruleSupport = new RuleSupport();
      RuleSupport.invokeMethod('executeRules',input, output, null);
   }
}
```

**Related Implementations**

DefaultPricingImplementationDefaultPricingImplementation
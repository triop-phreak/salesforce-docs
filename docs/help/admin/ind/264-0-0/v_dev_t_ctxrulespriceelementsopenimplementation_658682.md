---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56dc8a94002ebe32cf7057d26cf140798598aef84292c7bf9181b0160f225cd9
title: CtxRulesPriceElementsOpenImplementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_ctxrulespriceelementsopenimplementation_658682.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_ctxrulespriceelementsopenimplementation_658682.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9369ecf28f1049b38a47ccb54772f28fd57f7c3086dd2f0ddaec6dec25ea7d08
description: The CtxRulesPriceElementsOpenImplementation gets the qualified pricing elements based on the current context and the rule sets defined for a set of pricing elements.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# CtxRulesPriceElementsOpenImplementation

The CtxRulesPriceElementsOpenImplementation gets the qualified pricing elements based on the current context and the rule sets defined for a set of pricing elements.

**Interface**

VlocityOpenInterface

**Sample Code**

```
Map<String, Object> inputMap = new Map<String, Object>();
   inputMap.put('ProductIds', prodIds);
   inputMap.put('PriceListIds', new List<Id>{priceListId});
   inputMap.put('EffectiveFromDate', pricingDateTime);
   inputMap.put('PromotionIds', promoIds);
   Map<String, Object> options = new Map<String, Object>();
Map<Id, SObject> initialPLEs = PricingComponentSelector.getPriceListEntries(inputMap, options);
// Filter the pricing elements by context rules
CtxRulesPriceElementsOpenImplementation ctxRuleService = new CtxRulesPriceElementsOpenImplementation();
Map<String, Object> ruleInput = new Map<String, Object>();
Map<String, Object> ruleOutput = new Map<String, Object>();
Map<String, Object> ruleOptions = new Map<String, Object>();
ruleInput.put('ObjectId', parent.Id);
ruleInput.put('ObjectList', initialPLEs.values());
ctxRuleService.doEligiblePricingElements(ruleInput, ruleOutput, ruleOptions);
return (List<SObject>)ruleOutput.get('PassList');
```

**Related Implementations**

None
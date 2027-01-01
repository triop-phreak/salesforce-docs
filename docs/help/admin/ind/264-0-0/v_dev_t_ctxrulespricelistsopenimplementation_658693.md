---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e76e59996fd7cb2f20fbd7f67fce6fea169b03d24a10ded51550969e895fa34a
title: CtxRulesPriceListsOpenImplementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_ctxrulespricelistsopenimplementation_658693.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_ctxrulespricelistsopenimplementation_658693.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2387d904edce4d1cad324a7a5a1c10f0b9a2ddb951330b869a2b177d63fff77c
description: The CtxRulesPriceListsOpenImplementation get the qualified price lists based on the current context and the rule sets defined for a set of price lists.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# CtxRulesPriceListsOpenImplementation

The CtxRulesPriceListsOpenImplementation get the qualified price lists based on the current context and the rule sets defined for a set of price lists.

**Interface**

VlocityOpenInterface

**Sample Code**

```
Map<String,Object> input = new Map<String,Object>();
Map<String,Object> output = new Map<String,Object>();
Map<String,Object> options = new Map<String,Object>();
input.put('ObjectId', orderId[0].Id);
input.put('ObjectList', pls);
Type t = Type.forName('CtxRulesPriceListsOpenImplementation');
VlocityOpenInterface ctxp = (VlocityOpenInterface)t.newInstance();
ctxp.invokeMethod('getAllEligibilityPriceLists', input, output, options);
return (List<SObject>)ruleOutput.get('PassList');
```

**Related Implementations**

None
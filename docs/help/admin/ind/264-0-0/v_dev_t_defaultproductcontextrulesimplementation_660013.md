---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 227d41b76355cb1bfd718ee1c6afd1d55eb228ab86ef23a94e66bd876833591c
title: DefaultProductContextRulesImplementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_defaultproductcontextrulesimplementation_660013.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultproductcontextrulesimplementation_660013.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 736ddf210b36f61215c2987b122d51cae6f50957bb153600c8b8910677a3cf49
description: Get the qualified products based on the current context and the rule sets defined for a set of products. This implementation returns the disqualified list as well.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# DefaultProductContextRulesImplementation

Get the qualified products based on the current context and the rule sets defined for a set of products. This implementation returns the disqualified list as well.

**Interface**

VlocityOpenInterface

**Sample Code**

```
DefaultProductContextRulesImplementation defaultProductContextRulesImplementation = new DefaultProductContextRulesImplementation();
Map<String, Object> input = new Map<String, Object>();
Map<String, Object> output = new Map<String, Object>();
Map<String, Object> options = new Map<String, Object>();
input.put('parentItem', order);
defaultProductContextRulesImplementation.invokeMethod('getAvailableProducts', input, output, options);
List<Object> QualifiedList = (List<Object>)output.get('QualifiedList');
```

**Related Implementations**

CtxRulesProductsOpenImplementationCtxRulesProductsOpenImplementation
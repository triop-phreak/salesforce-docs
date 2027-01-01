---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d45e34858919074daae7d30173a25bdc36faee59b8f29d0e581ed5b2203c7272
title: CtxRulesProductsOpenImplementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_ctxrulesproductsopenimplementation_658704.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_ctxrulesproductsopenimplementation_658704.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fba5bb38818485cbb076d1fa0505884488be45f55eaaca03634cc1a73d727d2c
description: Gets the qualified products based on the current context and the rule sets defined for a set of products.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# CtxRulesProductsOpenImplementation

Gets the qualified products based on the current context and the rule sets defined for a set of products.

**Interface**

VlocityOpenInterface

**Sample Code**

```
Map<String,Object> input = new Map<String,Object>();
Map<String,Object> output = new Map<String,Object>();
Map<String,Object> options = new Map<String,Object>();
input.put('ObjectId', orderId[0].Id);
input.put('ObjectList', pbe);
Type t = Type.forName('CtxRulesProductsOpenImplementation');
VlocityOpenInterface ctxp = (VlocityOpenInterface)t.newInstance();
ctxp.invokeMethod('getAvailableProducts', input, output, options);
```

**Related Implementations**

DefaultProductContextRulesImplementationDefaultProductContextRulesImplementation
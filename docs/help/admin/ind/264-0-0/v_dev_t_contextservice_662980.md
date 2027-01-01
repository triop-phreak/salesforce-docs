---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1ceff6680119c36b59462b5c2976623697f52108a942846b860985549b82e80e
title: ContextService
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_contextservice_662980.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_contextservice_662980.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0731760b50d23aef8b60e89fa538be4077510433eb711f8ea33211ba0ff620b9
description: Set the current user context so rules can be evaluated based on the current value of the context dimensions.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# ContextService

Set the current user context so rules can be evaluated based on the current value of the context dimensions.

**Interface**

VlocityOpenInterface

**Sample Code**

```
Map<String, Object> inputMap = new Map<String, Object> ();
Map<String, Object> outputMap = new Map<String, Object> ();
Map<String, Object> optionsMap = new Map<String, Object> ();
Map<String, Object> argsMap = new Map<String, Object> ();
optionsMap.put(EventMessage.EVENT_NAME, 'pushevent');
optionsMap.put(EventMessage.EVENT_TYPE, 'Context');
String userId = u1.Id;
argsMap.put(EventMessage.EVENT_CTX_KEY, userId);
argsMap.put(EventMessage.EVENT_SCOPE, 'Context');
argsMap.put(EventMessage.EVENT_STAGE, 'Pricing');
argsMap.put('ObjectId', u1.Id);
inputMap.put(EventMessage.EVENT_ARGS, argsMap);
Test.startTest();
Type t = Type.forName('ContextService');
VlocityOpenInterface vpsi = (VlocityOpenInterface)t.newInstance();
vpsi.invokeMethod(mthName, inputMap, outputMap, optionsMap);
```

**Related Implementations**

None
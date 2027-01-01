---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b295d62f46ccf66c87765d947ed21fbf08f16086fcb3f5c6a316219aa01d8c45
title: ContextRuleService
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_contextruleservice_662969.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_contextruleservice_662969.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5d8436d8a76a6e91d626a5d1c1faafccc07e734f17c08153512f8773bfdcb78
description: Evaluate rule conditions through the FormulaParser to qualify objects like Promotions and Products or to identify action sets when a penalty action occurs.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# ContextRuleService

Evaluate rule conditions through the FormulaParser to qualify objects like Promotions and Products or to identify action sets when a penalty action occurs.

**Interface**

VlocityOpenInterface

**Sample Code**

```
AppContext appCtx = AppContext.get(sUserId);
ContextRuleService ctxRuleSvc = new ContextRuleService();
Map<String, Object> inputs = new Map<String,Object>();
Map<String, Object> options = new Map<String,Object>();
Map<String, Object> outputs = new Map<String,Object>();
String NSP  = ApplicationUtilities.getNameSpacePrefix();
   inputs.put('ContextKey', sUserId);
   inputs.put('ObjectList', idList);
   options.put('orderBy', 'Name');
   options.put('whereClause', NSP+'IsActive__c = true');
   Boolean ruleRes = ctxRuleSvc.getQualified(inputs, outputs, options);
```

**Related Implementations**

None
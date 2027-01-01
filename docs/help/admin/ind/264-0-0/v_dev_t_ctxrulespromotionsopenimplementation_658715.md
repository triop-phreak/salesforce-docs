---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f10cda3bcf47941bb9fe857047dd3e5fe2773f7379171a141fe32627635475b
title: CtxRulesPromotionsOpenImplementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_ctxrulespromotionsopenimplementation_658715.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_ctxrulespromotionsopenimplementation_658715.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4a97bf59e7929f8b0116581c1c1e79ea1b2bb67f473f50c86bea6ec5a2af970
description: Gets the qualified promotions based on the current context and the rule sets defined for a set of promotions.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# CtxRulesPromotionsOpenImplementation

Gets the qualified promotions based on the current context and the rule sets defined for a set of promotions.

**Interface**

VlocityOpenInterface

**Sample Code**

```
// now run the context rules
Map<String, Object> ctxSvcinput = new Map<String,Object>();
Map<String, Object> ctxSvcoption = new Map<String,Object>();
Map<String, Object> ctxSvcoutput = new Map<String,Object>();
ctxSvcinput.put('ObjectList', appliedPromotions);
ctxSvcinput.put('OrderId', cartId);
CtxRulesPromotionsOpenImplementation ctxPromoSvc = new CtxRulesPromotionsOpenImplementation();
ctxPromoSvc.doEligiblePromotions(ctxSvcinput, ctxSvcoutput, ctxSvcoption);
if(ctxSvcoutput.get('PassList') != null)
qualifiedPromoList.addAll((List<Object>)ctxSvcoutput.get('PassList'));
if(ctxSvcoutput.get('HardFailList') != null)
disqualifiedPromoList.addAll((List<Object>)ctxSvcoutput.get('HardFailList'));
if(ctxSvcoutput.get('SoftFailList') != null)
disqualifiedPromoList.addAll((List<Object>)ctxSvcoutput.get('SoftFailList'));
if(ctxSvcoutput.get('SoftPassList') != null)
disqualifiedPromoList.addAll((List<Object>)ctxSvcoutput.get('SoftPassList'));
```

**Related Implementations**

None
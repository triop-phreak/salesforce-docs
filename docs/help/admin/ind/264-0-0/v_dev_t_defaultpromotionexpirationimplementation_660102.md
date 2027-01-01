---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fdbdc13fb10a3dba56b5b43e34e8606debc1073306b807e1270da8023f806f71
title: DefaultPromotionExpirationImplementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_defaultpromotionexpirationimplementation_660102.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultpromotionexpirationimplementation_660102.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e901fddc11fd54cbf7b410746958ed8cde192a419bc5b5001fa2c5fb22641d74
description: Process expiring promotions for manual opt-in and follow-on promotions. Used by the PromotionExpirationBatch class. The qualifiedPromos parameter is required and must be specified as a list of AccountAppliedPromotion__c objects.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# DefaultPromotionExpirationImplementation

Process expiring promotions for manual opt-in and follow-on promotions. Used by the PromotionExpirationBatch class. The qualifiedPromos parameter is required and must be specified as a list of AccountAppliedPromotion\_\_c objects.

**Interface**

VlocityOpenInterface

**Sample Code**

```
    String pImpl = CustomSettingsUtilities.getCustomClassImplemenationName(name);
    Type t = Type.forName(pImpl);
    VlocityOpenInterface promExpirationImpl = (VlocityOpenInterface)t.newInstance();
    Map<String, Object> input = new Map<String, Object>();
        Map<String, Object> output = new Map<String, Object>();
            input.put('qualifiedPromos', accountAppliedList);
            promExpirationImpl.invokeMethod('processExpiredPromotions',input, output, null);
```

**Related Implementations**

None

**See Also**

Activate a Follow-on Promotion
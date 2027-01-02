---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c81aba1931d0b4971097f5fc7c79e1ede27da85800084db0e6703ef5cd1030ec
title: VPL-UpdateBasketUrlOnCartObject
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpl-updatebasketurloncartobject.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl-updatebasketurloncartobject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1682a4c88dba8b6548dc03b549aa124aa3b269388e6441dd8b85e36cc5062c5d
products:
  - Media
---

# VPL-UpdateBasketUrlOnCartObject

This Omnistudio Data Mapper loads or updates the basket key or cart URL on cart objects, and returns the IDs of the updates records.

## Sample Input


```nolang
{
  "AccountId": "0014W00002BvqD1QAJ",
  "BasketKey": "basket4bc31f5a8d888b"
}
```

|Parameter|Required/Optional|
|---------|-----------------|
|AccountId|Required|
|BasketKey|Required|

## Sample Output


```nolang
1- vlocity_cmt__Cart__c: a0s4W00000fzmzSQAQ
```

## Called By

-   Workflow: Self care Shopping; Shop Addon or Shop Basepack


    -   LWC: VPLS360SelfCareSelectedAddons.js

    -   LWC: VPLS360SelfCareShopAddonBundles.js

    -   LWC: VPLS360SelfCareShopAddonsChannels.js

    -   LWC: vplS360SelfCareSubscriptionBasePack.js

    -   LWC: vplS360SelfCareChangePackage.js

    -   LWC: vplS360SelfCareConfirmCheckOut.js


        -   Integration Procedure: VPL360_UpdateBasketOnCart



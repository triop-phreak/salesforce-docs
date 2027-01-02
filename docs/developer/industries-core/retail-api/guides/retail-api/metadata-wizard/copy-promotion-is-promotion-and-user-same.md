---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 52d6e05ae89308d2cc537d69744a4b18e8b608c878b1eaaf843a105e43a1bfc4
title: isPromotionAndUserSameSalesOrg
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/metadata-wizard/copy-promotion-is-promotion-and-user-same.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/copy-promotion-is-promotion-and-user-same.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e1527c7b5fdbc1f9ab4982c1382ce5be9ec3b27080802e9a84d2175678bf04a9
products:
  - Consumer Goods
---

# isPromotionAndUserSameSalesOrg

This method validates if the given promotion belongs to the same Salesorg where the user exists.

## Input Parameters

|Name|Type|Required|Description|
|----|----|--------|-----------|
|promotionId|String|YES|ID of the promotion.|

## Input Sample


```nolang
"source": {
    "class": "CopyPromotionWizardCallable",
    "method": "isPromotionAndUserSameSalesOrg",
    "cache": true,
    "params": {
        "promotionId": "{! promotionId }"
    }
}
```


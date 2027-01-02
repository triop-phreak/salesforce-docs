---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 56447ed8f5cb0c90e440f5d9d8675bb540cd9e57a7b7afc4db00a1deff7d3079
title: isPromotionCommitted
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/metadata-wizard/derive-promo-ispromotioncommitted.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/derive-promo-ispromotioncommitted.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4403cbedb760785bf9c3904792afaa56045c5bcbac7ce3569389e80859b2ed84
products:
  - Consumer Goods
---

# isPromotionCommitted

This method validates if the given promotion is on Committed phase.

## Input Parameters

|Name|Type|Required|Description|
|----|----|--------|-----------|
|promotionId|String|YES|ID of the promotion.|

## Input Sample


```nolang
"source": {
    "class": "DerivePromotionWizardCallable",
    "method": "isPromotionCommitted",
    "cache": false,
    "params": {
        "promotionId": "{! promotionId }"
    }
}
```


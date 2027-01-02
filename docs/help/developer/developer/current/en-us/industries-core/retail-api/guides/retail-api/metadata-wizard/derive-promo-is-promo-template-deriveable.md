---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 81c9e3afd65e04a875675a9b8883d1239001bb19aba3eb30f9f84622b5561029
title: isPromotionTemplateDerivable
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/metadata-wizard/derive-promo-is-promo-template-deriveable.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/derive-promo-is-promo-template-deriveable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e5df53a7a224a78810b0038f7ed5f7a0f8b1dba1f25cf382a042e72c789ec65b
products:
  - Consumer Goods
---

# isPromotionTemplateDerivable

This method validates if the given promotion has a derivable promotion template.

## Input Parameters

|Name|Type|Required|Description|
|----|----|--------|-----------|
|promotionId|String|YES|ID of the promotion.|

## Input Sample


```nolang
"source": {
    "class": "DerivePromotionWizardCallable",
    "method": "isPromotionTemplateDerivable",
    "cache": true,
    "params": {
        "promotionId": "{! promotionId }"
    }
}
```


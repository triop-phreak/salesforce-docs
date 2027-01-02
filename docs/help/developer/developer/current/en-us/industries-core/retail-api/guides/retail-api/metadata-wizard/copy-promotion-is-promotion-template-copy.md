---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8bde0bb69f353eb95b063226beec70cbd006c29aecbc97a39a2c735298b74fa1
title: IsPromotionTemplateCopyable
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/metadata-wizard/copy-promotion-is-promotion-template-copy.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/copy-promotion-is-promotion-template-copy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b5b09a29bb6b3553767123656c475e506c6c23fe3d3f9f6a3aca87f1395cbbce
products:
  - Consumer Goods
---

# IsPromotionTemplateCopyable

This method validates the given promotion has a promotion template that can be copied.

## Input Parameters

|Name|Type|Required|Description|
|----|----|--------|-----------|
|promotionId|String|YES|ID of the promotion.|

## Input Sample


```nolang
"source": {
    "class": "CopyPromotionWizardCallable",
    "method": "isPromotionTemplateCopyable",
    "cache": true,
    "params": {
        "promotionId": "{! promotionId }"
    }
}
```


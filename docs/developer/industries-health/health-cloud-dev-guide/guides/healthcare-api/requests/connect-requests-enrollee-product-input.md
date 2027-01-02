---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9cf2a9d79971be66491d5eeba5d451ea8001bd430209908f824e2be72d4acfdd
title: Enrollee Product Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-enrollee-product-input.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-enrollee-product-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c84383189ac0c67c849a98c697d09ddcce47313d76095fa32197758c5b4e6d2
products:
  - Life Sciences
---

# Enrollee Product Input

Data for a single enrollee product.

## Root XML tag

`<careProgramProductData>`

## JSON example


```javascript
{
          "providerId": "provider3",
          "productId": "product4"
        }
```

## Properties

|Name|Type|Description|Required|Available Version|
|----|----|-----------|--------|-----------------|
|`productId`|String|ID of the `Product2` object as configured in the Care System Field Mapping.|Yes|46.0|
|`providerId`|String|ID of the provider’s account as configured in the Care System Field Mapping.|No|46.0|


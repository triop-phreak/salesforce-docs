---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 72431809c31916d229a2f353edeacd3ef22b7b4831b95539d2523148a14c0b98
title: virtual commerce_ordermanagement.ProductExpandService
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v67.0/commerce-apex-reference/commerce_ordermanagement/ProductExpandService.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/ProductExpandService.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 76e70bad4b387bbb45cfc7d03c33210c2f5b2ba9051574065f7d1451ab6eb4a7
products:
  - B2B Commerce
---
# virtual commerce_ordermanagement.ProductExpandService

## Methods

### `global virtual ProductExpandResponse returnReasons(ProductExpandRequest request)`

The Return Reasons is a wrapper for the expand service which can return reasons

#### Parameters

| Param     | Description                     |
| --------- | ------------------------------- |
| `request` | The ProductExpandRequest object |

#### Returns

| Type                    | Description                                                                                     |
| ----------------------- | ----------------------------------------------------------------------------------------------- |
| `ProductExpandResponse` | [commerce_ordermanagement.ProductExpandResponse](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/ProductExpandResponse.md) with dto contract. |

**GovernorLimits** (limits = GovernorLimits.LimitType.READONLY)

---

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e54c7414356f8ac6e0b7f20acfa5e3092aba7306ba86263ae68a4da5406a5f97
title: commerce_ordermanagement.ProductData
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v66.0/commerce-apex-reference/commerce_ordermanagement/ProductData.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/ProductData.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 925ab0f185d588a6a2fac174814e9fd0462c1924496548e3c8879b14c951774b
products:
  - B2B Commerce
---
# commerce_ordermanagement.ProductData

Product Data

**Since** 246

## Constructors

### `global ProductData()`

Instantiates a new Product Data. Including the java reference Dto

### `global ProductData(sfdc productDataDto)`

Internal constructor to set the java reference Dto

#### Parameters

| Param            | Description          |
| ---------------- | -------------------- |
| `productDataDto` | the product data dto |

---

## Methods

### `global String getProduct()`

Gets product.

#### Returns

| Type   | Description |
| ------ | ----------- |
| String | the product |

### `global void setProduct(String product)`

Sets product.

#### Parameters

| Param     | Description |
| --------- | ----------- |
| `product` | the product |

### `global List<Reason> getReturnReasons()`

Gets return reasons.

#### Returns

| Type         | Description        |
| ------------ | ------------------ |
| List<Reason> | the return reasons |

### `global void setReturnReasons(List<Reason> returnReasons)`

Sets return reasons.

#### Parameters

| Param           | Description        |
| --------------- | ------------------ |
| `returnReasons` | the return reasons |

---

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ece39bcf75a73d2c1b589dbd622525ecc9bfd88371e8b592b3664b7d9bf1b275
title: commerce_ordermanagement.ProductExpandResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v62.0/commerce-apex-reference/commerce_ordermanagement/ProductExpandResponse.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/ProductExpandResponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1466fc7bdfaa2d2daaa2e31cc3d2d4a7dfee681e5ff6eeed9b4313a6bc8e306e
products:
  - B2B Commerce
---
# commerce_ordermanagement.ProductExpandResponse

## Methods

### `global String getErrorCode()`

Gets error code.

#### Returns

| Type     | Description    |
| -------- | -------------- |
| `String` | the error code |

### `global void setErrorCode(String errorCode)`

Sets error code.

#### Parameters

| Param       | Description    |
| ----------- | -------------- |
| `errorCode` | the error code |

### `global String getErrorMessage()`

Gets error message.

#### Returns

| Type     | Description       |
| -------- | ----------------- |
| `String` | the error message |

### `global void setErrorMessage(String errorMessage)`

Sets error message.

#### Parameters

| Param          | Description       |
| -------------- | ----------------- |
| `errorMessage` | the error message |

### `global Boolean getSucceed()`

Gets succeed.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Boolean` | the succeed |

### `global void setSucceed(Boolean succeed)`

Sets succeed.

#### Parameters

| Param     | Description |
| --------- | ----------- |
| `succeed` | the succeed |

### `global List<ProductData> getProductList()`

Get productList epn product data.

#### Returns

| Type                | Description          |
| ------------------- | -------------------- |
| `List<ProductData>` | the epn product data |

### `global void setProductList(List<ProductData> productList)`

Sets product list.

#### Parameters

| Param         | Description      |
| ------------- | ---------------- |
| `productList` | the product list |

---

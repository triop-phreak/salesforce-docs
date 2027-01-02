---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9e959be5d4979bf79d4db9f8ffa946a70c390b06b3ca8bdadc9ac078ae0155a
title: commercestorepricing.TransactionalPricingRequestItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v67.0/commerce-apex-reference/commercestorepricing/TransactionalPricingRequestItem.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TransactionalPricingRequestItem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20459f2e6a63c1f3894eea6bb70343952f393b25f60c961067973ac5465aa8a5
products:
  - B2B Commerce
---
# commercestorepricing.TransactionalPricingRequestItem

Represents an item with in the TransactionalPricingRequest containing product information

## Constructors

### `global TransactionalPricingRequestItem(String lineId, String productId, Decimal quantity)`

Constructs a TransactionalPricingRequestItem by delegating call to internal POJO class

### `global TransactionalPricingRequestItem(String lineId, String productId, String productSellingModelId, Integer subscriptionTerm, Decimal quantity)`

Constructs a TransactionalPricingRequestItem with product related information

#### Throws

| Exception           | Description                                                           |
| ------------------- | --------------------------------------------------------------------- |
| `NoAccessException` | If the organization does not have Commerce Subscription Plus enabled. |

---

## Methods

### `global getProductId()`

Returns the product Id

#### Returns

| Type   | Description |
| ------ | ----------- |
| String | Product Id  |

### `global getLineId()`

Returns product line Id

#### Returns

| Type   | Description     |
| ------ | --------------- |
| String | Product line Id |

### `global getProductSellingModelId()`

Retrieves the ID of the product selling model

#### Returns

| Type   | Description               |
| ------ | ------------------------- |
| String | Product selling model ID. |

#### Throws

| Exception           | Description                                                  |
| ------------------- | ------------------------------------------------------------ |
| `NoAccessException` | If the org does not have Commerce Subscription Plus enabled. |

### `global getSubscriptionTerm()`

Returns the subscription term of the product

#### Returns

| Type    | Description       |
| ------- | ----------------- |
| Integer | Subscription term |

#### Throws

| Exception           | Description                                                  |
| ------------------- | ------------------------------------------------------------ |
| `NoAccessException` | If the org does not have Commerce Subscription Plus enabled. |

### `global getQuantity()`

Returns the quantity of the product associated to the request

#### Returns

| Type    | Description             |
| ------- | ----------------------- |
| Decimal | Quantity of the product |

### `global setProductId(String productId)`

Sets product id for the request item

#### Parameters

| Param       | Description |
| ----------- | ----------- |
| `productId` | Product ID  |

### `global setLineId(String lineId)`

Sets product line id for the request item

#### Parameters

| Param    | Description     |
| -------- | --------------- |
| `lineId` | Product line ID |

### `global setProductSellingModelId(String productSellingModelId)`

Sets product selling model id for the request item

#### Parameters

| Param                   | Description              |
| ----------------------- | ------------------------ |
| `productSellingModelId` | Product selling model id |

### `global setSubscriptionTerm(Integer subscriptionTerm)`

Sets the subscription term of the product

#### Parameters

| Param              | Description                      |
| ------------------ | -------------------------------- |
| `subscriptionTerm` | subscription term of the product |

### `global setQuantity(Decimal quantity)`

Sets the product quantity for the request item

#### Parameters

| Param      | Description             |
| ---------- | ----------------------- |
| `quantity` | Quantity of the product |

### `global equals(Object obj)`

Compares the argument with this TransactionalPricingRequestItem object and returns true if they are equal

### `global hashCode()`

Returns hashCode for this TransactionalPricingRequestItem object

---

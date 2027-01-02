---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6adf493da9802b4364ad9e01932c79c1eb53a9c05749794ae2bbdf3016979d2b
title: commercestorepricing.TxnPricingResponseItemCollection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v65.0/commerce-apex-reference/commercestorepricing/TxnPricingResponseItemCollection.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TxnPricingResponseItemCollection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 390b1fb193f88742a03bce801a312aa363a269bbc4a2229c057b77ea9c301fe1
products:
  - B2B Commerce
---
# commercestorepricing.TxnPricingResponseItemCollection

Represents a wrapper class for list of transactional pricing response items

## Methods

### `global get(Integer index)`

Returns the [commercestorepricing.TransactionalPricingResponseItem](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TransactionalPricingResponseItem.md) at given index in the list

#### Parameters

| Param   | Description                   |
| ------- | ----------------------------- |
| `index` | Index of the item to retrieve |

### `global iterator()`

Returns an iterator over the collection of [commercestorepricing.TransactionalPricingResponseItem](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TransactionalPricingResponseItem.md) objects.

#### Returns

| Type                                       | Description                                                                                                                                                               |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Iterator<TransactionalPricingResponseItem> | An iterator that can be used to iterate through the collection of [commercestorepricing.TransactionalPricingResponseItem](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TransactionalPricingResponseItem.md) objects. |

### `global indexOf(TransactionalPricingResponseItem txnPricingResponseItem)`

Returns the index of a [commercestorepricing.TransactionalPricingResponseItem](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TransactionalPricingResponseItem.md) in the list

#### Returns

| Type    | Description                                                |
| ------- | ---------------------------------------------------------- |
| Integer | index of the specified item or -1 if the item is not found |

### `global size()`

Returns number of elements in the list

#### Returns

| Type    | Description                    |
| ------- | ------------------------------ |
| Integer | Number of elements in the list |

### `global isEmpty()`

Checks if there are elements in the list

#### Returns

| Type    | Description                                                |
| ------- | ---------------------------------------------------------- |
| Boolean | True if there are no elements in the list, false otherwise |

### `global equals(Object obj)`

Compares the argument with the underlying [commercestorepricing.PricingCollection](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/PricingCollection.md) object and returns true if they are equal

### `global hashCode()`

Returns the hashCode for this pricingCollection object

---

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aac8960201418e7a298ea71272d7c51a360e9f73fdeb41dd7c5bf613ef0ce244
title: commercestorepricing.TxnPricingRequestItemCollection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v67.0/commerce-apex-reference/commercestorepricing/TxnPricingRequestItemCollection.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TxnPricingRequestItemCollection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bfe46a6d345a26a81cbc62e67c84dfd11b905a9bc49f8640a4cfec2945ed4f49
products:
  - B2B Commerce
---
# commercestorepricing.TxnPricingRequestItemCollection

Represents a wrapper class for list of transactional pricing request items

## Methods

### `global get(Integer index)`

Returns the [commercestorepricing.TransactionalPricingRequestItem](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TransactionalPricingRequestItem.md) at given index in the list of items

#### Parameters

| Param   | Description                   |
| ------- | ----------------------------- |
| `index` | Index of the item to retrieve |

### `global iterator()`

Returns an iterator over the collection of [commercestorepricing.TransactionalPricingRequestItem](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TransactionalPricingRequestItem.md) objects.

#### Returns

| Type                                      | Description                                                                                                                                                             |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Iterator<TransactionalPricingRequestItem> | An iterator that can be used to iterate through the collection of [commercestorepricing.TransactionalPricingRequestItem](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TransactionalPricingRequestItem.md) objects. |

### `global indexOf(TransactionalPricingRequestItem txnPricingRequestItem)`

Returns the index of a [commercestorepricing.TransactionalPricingRequestItem](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TransactionalPricingRequestItem.md)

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

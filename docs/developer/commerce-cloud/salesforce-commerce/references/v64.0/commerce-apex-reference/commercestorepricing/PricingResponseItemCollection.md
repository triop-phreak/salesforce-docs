---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 83af86b697ebddbbd9d347a0dd7da30f2dd6351e059e65b22a456d096dbd6dc3
title: commercestorepricing.PricingResponseItemCollection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v64.0/commerce-apex-reference/commercestorepricing/PricingResponseItemCollection.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/PricingResponseItemCollection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 42fa584e976283fb4b3f3bed294ded2281c9fd36b7f1dc0c0df0e6b7ed0e595f
products:
  - B2B Commerce
---
# commercestorepricing.PricingResponseItemCollection

Class providing methods to retrieve and manipulate PricingResponseItem collection

## Methods

### `global get(Integer index)`

Returns the [commercestorepricing.PricingResponseItem](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/PricingResponseItem.md) at given index in the collection

#### Parameters

| Param   | Description                   |
| ------- | ----------------------------- |
| `index` | Index of the item to retrieve |

### `global iterator()`

Returns an iterator over the collection of [commercestorepricing.PricingResponseItem](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/PricingResponseItem.md) objects.

#### Returns

| Type                          | Description                                                                                                                                     |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Iterator<PricingResponseItem> | An iterator that can be used to iterate through the collection of [commercestorepricing.PricingResponseItem](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/PricingResponseItem.md) objects. |

### `global indexOf(PricingResponseItem dto)`

Returns the index of a PricingResponseItem in pricingResponseItemList

#### Parameters

| Param | Description                                                          |
| ----- | -------------------------------------------------------------------- |
| `dto` | [commercestorepricing.PricingResponseItem](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/PricingResponseItem.md) |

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

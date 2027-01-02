---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f38524531c427d7f79a1a072ec66b42d5ef23cb910b1dd5bb7147dd20e8074a8
title: commercestorepricing.PricingRequestItemCollection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v67.0/commerce-apex-reference/commercestorepricing/PricingRequestItemCollection.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/PricingRequestItemCollection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a9604978a5abb228a401d83880e33059aba7c13aacab5cb5ec21bdc35891b01
products:
  - B2B Commerce
---
# commercestorepricing.PricingRequestItemCollection

Class providing methods to retrieve and manipulate PricingRequestItem collection

## Methods

### `global get(Integer index)`

Returns the [commercestorepricing.PricingRequestItem](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/PricingRequestItem.md) at given index in the collection

#### Parameters

| Param   | Description                   |
| ------- | ----------------------------- |
| `index` | Index of the item to retrieve |

#### Returns

| Type               | Description        |
| ------------------ | ------------------ |
| PricingRequestItem | PricingRequestItem |

### `global iterator()`

Returns an iterator over the collection of [commercestorepricing.PricingRequestItem](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/PricingRequestItem.md) objects.

#### Returns

| Type                         | Description                                                                                                                                   |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Iterator<PricingRequestItem> | An iterator that can be used to iterate through the collection of [commercestorepricing.PricingRequestItem](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/PricingRequestItem.md) objects. |

### `global indexOf(PricingRequestItem dto)`

Returns the index of a [commercestorepricing.PricingRequestItem](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/PricingRequestItem.md) in the collection

#### Parameters

| Param | Description        |
| ----- | ------------------ |
| `dto` | PricingRequestItem |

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

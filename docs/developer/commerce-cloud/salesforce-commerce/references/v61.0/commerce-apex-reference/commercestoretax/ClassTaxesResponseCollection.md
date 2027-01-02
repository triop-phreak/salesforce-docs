---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a7ce8cbce99ba5022f0ea62585e1bf92855a99c16b59d0b0700dbefb1633fb0
title: commercestoretax.ClassTaxesResponseCollection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v61.0/commerce-apex-reference/commercestoretax/ClassTaxesResponseCollection.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/ClassTaxesResponseCollection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 25cd8da0f1a09edb226d1fb406c793ec910f450bcc19b6580af80efe458db2a2
products:
  - B2B Commerce
---
# commercestoretax.ClassTaxesResponseCollection

Collection wrapper class for [commercestoretax.ClassTaxesResponse](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/ClassTaxesResponse.md) List

## Methods

### `global get(Integer index)`

Returns the list element stored at the specified index. return [commercestoretax.ClassTaxesResponse](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/ClassTaxesResponse.md)

### `global iterator()`

Returns an instance of an iterator for this list.

#### Returns

| Type                         | Description |
| ---------------------------- | ----------- |
| Iterator<ClassTaxesResponse> |             |

### `global indexOf(ClassTaxesResponse lineItem)`

Returns the index of the first occurrence of the specified element in this list. If this list does not contain the element, returns -1.

#### Returns

| Type    | Description |
| ------- | ----------- |
| Integer |             |

### `global size()`

Returns the number of elements in the list.

#### Returns

| Type    | Description |
| ------- | ----------- |
| Integer |             |

### `global isEmpty()`

Returns true if the list has zero elements.

#### Returns

| Type    | Description |
| ------- | ----------- |
| Boolean |             |

### `global equals(Object obj)`

### `global hashCode()`

---

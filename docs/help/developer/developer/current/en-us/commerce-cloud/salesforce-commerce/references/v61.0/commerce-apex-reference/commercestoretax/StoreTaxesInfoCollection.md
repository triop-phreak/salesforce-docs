---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 47bbd5004782092995079d21afe5c870e662c0c07933adb1af7cf512410ff1e4
title: commercestoretax.StoreTaxesInfoCollection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v61.0/commerce-apex-reference/commercestoretax/StoreTaxesInfoCollection.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/StoreTaxesInfoCollection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 090c5f0055a2f82ec8f95d8fba0524669767e76e74f756d26e91880f45a6d676
products:
  - B2B Commerce
---
# commercestoretax.StoreTaxesInfoCollection

Collection wrapper class for [commercestoretax.StoreTaxesInfo](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/StoreTaxesInfo.md)

## Methods

### `global get(Integer index)`

Returns the list element stored at the specified index. return [commercestoretax.StoreTaxesInfo](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/StoreTaxesInfo.md)

### `global iterator()`

Returns an instance of an iterator for this list.

#### Returns

| Type                     | Description |
| ------------------------ | ----------- |
| Iterator<StoreTaxesInfo> |             |

### `global indexOf(StoreTaxesInfo storeTaxesInfo)`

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

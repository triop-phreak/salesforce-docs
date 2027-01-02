---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb3a232300cc039cf8e38637f73e38f65b29b8961b488b0bbea7867047d5968b
title: commercestoretax.TaxInfoCollection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v62.0/commerce-apex-reference/commercestoretax/TaxInfoCollection.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TaxInfoCollection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f2ac87399c6d1db47bd9890021d26b40f8351b5594b59064ba74246374b9046
products:
  - B2B Commerce
---
# commercestoretax.TaxInfoCollection

Collection wrapper class for [commercestoretax.TaxInfo](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TaxInfo.md) List

## Methods

### `global get(Integer index)`

Returns the list element stored at the specified index. return [commercestoretax.TaxInfo](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TaxInfo.md)

### `global iterator()`

Returns an instance of an iterator for this list.

#### Returns

| Type              | Description |
| ----------------- | ----------- |
| Iterator<TaxInfo> |             |

### `global indexOf(TaxInfo taxInfo)`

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

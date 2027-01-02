---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dbd059b29d082dc5037cd5fcdd683f3d410b7c4c85df6d0684345834812186ad
title: commercestoretax.LineAdjustmentCollection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v61.0/commerce-apex-reference/commercestoretax/LineAdjustmentCollection.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/LineAdjustmentCollection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 88ed57b39e4a65e7d5c5c681fca73ba2257f665aa63931aab32c5370543825e0
products:
  - B2B Commerce
---
# commercestoretax.LineAdjustmentCollection

Collection wrapper class for [commercestoretax.LineAdjustment](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/LineAdjustment.md) wrapper

## Methods

### `global get(Integer index)`

Returns the list element stored at the specified index. return [commercestoretax.LineAdjustment](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/LineAdjustment.md)

### `global iterator()`

Returns an instance of an iterator for this list.

#### Returns

| Type                     | Description |
| ------------------------ | ----------- |
| Iterator<LineAdjustment> |             |

### `global indexOf(LineAdjustment lineAdjustment)`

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

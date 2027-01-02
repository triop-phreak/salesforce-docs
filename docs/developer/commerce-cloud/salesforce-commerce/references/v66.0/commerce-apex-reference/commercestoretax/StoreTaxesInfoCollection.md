---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f14522b239a63fbcd359bc6c5abb0de1677bb3140c2447733c97c7301da587bb
title: commercestoretax.StoreTaxesInfoCollection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v66.0/commerce-apex-reference/commercestoretax/StoreTaxesInfoCollection.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/StoreTaxesInfoCollection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f2f21f3a26a4f94699e15876ebca72fc3b1766ec86c29c454370a55b7667a1a7
products:
  - B2B Commerce
---
# commercestoretax.StoreTaxesInfoCollection

Collection wrapper class for [commercestoretax.StoreTaxesInfo](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/StoreTaxesInfo.md)

## Methods

### `global StoreTaxesInfo get(Integer index)`

Returns the list element stored at the specified index. return [commercestoretax.StoreTaxesInfo](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/StoreTaxesInfo.md)

### `global Iterator<StoreTaxesInfo> iterator()`

Returns an instance of an iterator for this list.

#### Returns

| Type                       | Description |
| -------------------------- | ----------- |
| `Iterator<StoreTaxesInfo>` |             |

### `global Integer indexOf(StoreTaxesInfo storeTaxesInfo)`

Returns the index of the first occurrence of the specified element in this list. If this list does not contain the element, returns -1.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Integer` |             |

### `global Integer size()`

Returns the number of elements in the list.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Integer` |             |

### `global Boolean isEmpty()`

Returns true if the list has zero elements.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Boolean` |             |

### `global Boolean equals(Object obj)`

### `global Integer hashCode()`

---

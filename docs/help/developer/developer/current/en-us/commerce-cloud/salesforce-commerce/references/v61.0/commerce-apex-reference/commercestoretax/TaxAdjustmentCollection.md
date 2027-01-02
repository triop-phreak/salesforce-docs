---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fee3826f9456ec2f0a71ad238c8f1cbf77f084d26eaaaa911fb845873829da09
title: commercestoretax.TaxAdjustmentCollection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v61.0/commerce-apex-reference/commercestoretax/TaxAdjustmentCollection.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TaxAdjustmentCollection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d49bac6cb0b58369d6a8983e1bfa9d61777d03c6dc4929e114be6cab0b5f418
products:
  - B2B Commerce
---
# commercestoretax.TaxAdjustmentCollection

Collection wrapper class for [commercestoretax.TaxAdjustment](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TaxAdjustment.md)

## Methods

### `global get(Integer index)`

Returns the list element stored at the specified index. return [commercestoretax.TaxAdjustment](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TaxAdjustment.md)

### `global iterator()`

Returns an instance of an iterator for this list.

#### Returns

| Type                    | Description |
| ----------------------- | ----------- |
| Iterator<TaxAdjustment> |             |

### `global indexOf(TaxAdjustment taxAdjustment)`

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

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7808d9be28d17ed60418b0805a8e0588d4d04bfb86481fab1422905ec2947610
title: commercestoretax.ClassTaxesResponseCollection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v63.0/commerce-apex-reference/commercestoretax/ClassTaxesResponseCollection.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/ClassTaxesResponseCollection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fac23e23466c2d7ae33ad532a4facf56f9d3697d6db20de1e67d4d5b37191e7c
products:
  - B2B Commerce
---
# commercestoretax.ClassTaxesResponseCollection

Collection wrapper class for [commercestoretax.ClassTaxesResponse](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/ClassTaxesResponse.md) List

## Methods

### `global ClassTaxesResponse get(Integer index)`

Returns the list element stored at the specified index. return [commercestoretax.ClassTaxesResponse](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/ClassTaxesResponse.md)

### `global Iterator<ClassTaxesResponse> iterator()`

Returns an instance of an iterator for this list.

#### Returns

| Type                           | Description |
| ------------------------------ | ----------- |
| `Iterator<ClassTaxesResponse>` |             |

### `global Integer indexOf(ClassTaxesResponse lineItem)`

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

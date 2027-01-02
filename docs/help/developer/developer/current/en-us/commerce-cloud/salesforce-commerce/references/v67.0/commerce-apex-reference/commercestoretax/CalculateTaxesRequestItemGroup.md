---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62c9b247e0edbb04781430ff0ee2c02d4638cf9814f516f22f65ae08588968ee
title: commercestoretax.CalculateTaxesRequestItemGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v67.0/commerce-apex-reference/commercestoretax/CalculateTaxesRequestItemGroup.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CalculateTaxesRequestItemGroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8233fcc7247a4af1365fe96bb8b4602d46b512aa4af7eda57f1d750132c0280e
products:
  - B2B Commerce
---
# commercestoretax.CalculateTaxesRequestItemGroup

Apex class for CalculateTaxesRequestItemGroup representation

## Constructors

### `global CalculateTaxesRequestItemGroup()`

Constructor for `CalculateTaxesRequestItemGroup` object. No-Arg Constructor.

---

## Methods

### `global void setShipToAddress(Address shipToAddress)`

Sets the Ship-to-Address representation

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Address getShipToAddress()`

Returns the Ship-to-Address representation return [commercestoretax.Address](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/Address.md)

### `global CalculateTaxesRequestLineItemCollection getLineItems()`

Returns the list of CalculateTaxesRequestLineItem return [commercestoretax.CalculateTaxesRequestLineItem](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CalculateTaxesRequestLineItem.md)

### `global void removeCalculateTaxesRequestLineItem(CalculateTaxesRequestLineItem lineItemsToRemove)`

Removes one element from a list of CalculateTaxesRequestLineItem

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global void addCalculateTaxesRequestLineItem(CalculateTaxesRequestLineItem lineItemsToAdd)`

Adds one element from a list of CalculateTaxesRequestLineItem

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Boolean equals(Object obj)`

### `global Integer hashCode()`

---

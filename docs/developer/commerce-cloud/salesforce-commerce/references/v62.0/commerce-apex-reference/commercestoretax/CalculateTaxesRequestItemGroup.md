---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 067c5fb931473d654f62b44a3ef5830c2aecaa2cfb67ecf6213487d1d7e663a9
title: commercestoretax.CalculateTaxesRequestItemGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v62.0/commerce-apex-reference/commercestoretax/CalculateTaxesRequestItemGroup.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CalculateTaxesRequestItemGroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 630afeb4b9c8adb1507733d512ffdee5a8f7adb4c6a7691cb0c8300fe9834fec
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

### `global setShipToAddress(Address shipToAddress)`

Sets the Ship-to-Address representation

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global getShipToAddress()`

Returns the Ship-to-Address representation return [commercestoretax.Address](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/Address.md)

### `global getLineItems()`

Returns the list of CalculateTaxesRequestLineItem return [commercestoretax.CalculateTaxesRequestLineItem](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CalculateTaxesRequestLineItem.md)

### `global removeCalculateTaxesRequestLineItem(CalculateTaxesRequestLineItem lineItemsToRemove)`

Removes one element from a list of CalculateTaxesRequestLineItem

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global addCalculateTaxesRequestLineItem(CalculateTaxesRequestLineItem lineItemsToAdd)`

Adds one element from a list of CalculateTaxesRequestLineItem

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global equals(Object obj)`

### `global hashCode()`

---

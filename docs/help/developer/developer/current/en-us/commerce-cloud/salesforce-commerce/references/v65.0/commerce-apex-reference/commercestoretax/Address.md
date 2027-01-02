---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cfd5653b46132b4dbde701db1fdabdcc44b5fbe61de10688e69f66f3dd7fbea4
title: commercestoretax.Address
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v65.0/commerce-apex-reference/commercestoretax/Address.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/Address.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc9579eab2ec53c5e1ba013bafddb337b32c85f36746c31912bfb9d5c756307e
products:
  - B2B Commerce
---
# commercestoretax.Address

This Apex object represents a Ship-to-Address for an item.

## Constructors

### `global Address(String country)`

Constructor for `Address` object. All arguments are required.

#### Parameters

| Param     | Description                          |
| --------- | ------------------------------------ |
| `country` | Initial value for `Address.Country`. |

---

## Methods

### `global String getCountry()`

Get 'Address.Country'.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setCountry(String country)`

Set 'Address.Country'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global String getState()`

Get 'Address.State'.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setState(String state)`

Set 'Address.State'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Boolean equals(Object obj)`

### `global Integer hashCode()`

---

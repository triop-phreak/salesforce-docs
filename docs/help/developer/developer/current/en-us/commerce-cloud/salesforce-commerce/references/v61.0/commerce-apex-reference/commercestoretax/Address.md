---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30457e3247e3b872958346224641622d35e4bc8a7aeb6a82fb873555ae7b3336
title: commercestoretax.Address
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v61.0/commerce-apex-reference/commercestoretax/Address.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/Address.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f4d2cf38b11374f1d9e32142638fa22186f94d2459b8c5c87e99d78bc67506bc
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

### `global getCountry()`

Get 'Address.Country'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| String |             |

### `global setCountry(String country)`

Set 'Address.Country'.

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global getState()`

Get 'Address.State'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| String |             |

### `global setState(String state)`

Set 'Address.State'.

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global equals(Object obj)`

### `global hashCode()`

---

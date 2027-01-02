---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e07c19f468b69f054eed8a109713da91bf15303a3258f795429548b10bc30d4f
title: CartExtension.CartTax
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v65.0/commerce-apex-reference/cartextension/CartTax.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartTax.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b1d099ea82f2365078048ab67c5500484c8c5239a8c3e296609c45c200a43d8
products:
  - B2B Commerce
---
# CartExtension.CartTax

This Apex object represents an in-memory `CartTax` record and its relationships with other records. All formula and roll-up summary standard fields are updated at runtime.<br />Loading and saving this object is not possible in Apex but is done by Salesforce.
<br />See [Object Reference: CartTax](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_carttax.htm)

## Constructors

### `global CartTax(TaxTypeEnum taxType, Decimal amount, String name)`

Constructor for `CartTax` object. All arguments are required.

#### Parameters

| Param     | Description                          |
| --------- | ------------------------------------ |
| `taxType` | Initial value for `CartTax.TaxType`. |
| `amount`  | Initial value for `CartTax.Amount`.  |
| `name`    | Initial value for `CartTax.Name`.    |

---

## Methods

### `global Decimal getAmount()`

Get `CartTax.Amount`.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global void setAmount(Decimal amount)`

Set `CartTax.Amount`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global String getDescription()`

Get `CartTax.Description`.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setDescription(String description)`

Set `CartTax.Description`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global TaxTypeEnum getTaxType()`

Get `CartTax.TaxType`.

#### Returns

| Type          | Description                                   |
| ------------- | --------------------------------------------- |
| `TaxTypeEnum` | [CartExtension.TaxTypeEnum](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TaxTypeEnum.md) |

### `global void setTaxType(TaxTypeEnum taxType)`

Get `CartTax.TaxType`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global String getTaxRate()`

Get `CartTax.TaxRate`.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setTaxRate(String taxRate)`

Set `CartTax.TaxRate`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global String getName()`

Get `CartTax.Name`.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setName(String name)`

Set `CartTax.Name`.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global ID getId()`

Get `Id`.

#### Returns

| Type | Description |
| ---- | ----------- |
| `ID` |             |

### `global Datetime getCreatedDate()`

Get `System Field CreatedDate`.

#### Returns

| Type       | Description |
| ---------- | ----------- |
| `Datetime` |             |

### `global Datetime getLastModifiedDate()`

Get `System Field LastModifiedDate`.

#### Returns

| Type       | Description |
| ---------- | ----------- |
| `Datetime` |             |

### `global ID getCreatedById()`

Get `System Field CreatedById`.

#### Returns

| Type | Description |
| ---- | ----------- |
| `ID` |             |

### `global ID getLastModifiedById()`

Get `System Field LastModifiedById`.

#### Returns

| Type | Description |
| ---- | ----------- |
| `ID` |             |

### `global Object getCustomField(String fieldName)`

Get value of the given custom field (needs to be api name)

#### Returns

| Type     | Description |
| -------- | ----------- |
| `Object` |             |

### `global void setCustomField(String fieldName, Object fieldValue)`

Set the value of the given custom field (needs to be api name)

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `public Boolean equals(Object obj)`

### `public Integer hashCode()`

---

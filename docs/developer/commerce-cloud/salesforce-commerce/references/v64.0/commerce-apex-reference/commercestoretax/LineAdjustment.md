---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a726a5f6827d7df9657043d174447733d6b8502010294314c4396650772ed0fc
title: commercestoretax.LineAdjustment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v64.0/commerce-apex-reference/commercestoretax/LineAdjustment.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/LineAdjustment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41e8ff5126d378a8455447bd85ae9f281bd4e1baa97d802f2f0c8659e6bf928a
products:
  - B2B Commerce
---
# commercestoretax.LineAdjustment

Apex class for LineAdjustment representation

## Constructors

### `global LineAdjustment(commercestoretax adjustmentType)`

Constructor for `LineAdjustment` object. All arguments are required.

#### Parameters

| Param            | Description                                           |
| ---------------- | ----------------------------------------------------- |
| `adjustmentType` | Initial value for `LineAdjustment.TaxAdjustmentType`. |

---

## Methods

### `global String getId()`

Get 'LineAdjustment.Id'.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setId(String id)`

Set 'LineAdjustment.Id'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Decimal getAmount()`

Get 'LineAdjustment.Amount'.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Decimal` |             |

### `global void setAmount(Decimal amount)`

Set 'LineAdjustment.Amount'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global String getType()`

Get 'LineAdjustment.Type'.

#### Returns

| Type     | Description |
| -------- | ----------- |
| `String` |             |

### `global void setType(TaxAdjustmentType adjustmentType)`

Set 'LineAdjustment.Type'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global Boolean equals(Object obj)`

### `global Integer hashCode()`

---

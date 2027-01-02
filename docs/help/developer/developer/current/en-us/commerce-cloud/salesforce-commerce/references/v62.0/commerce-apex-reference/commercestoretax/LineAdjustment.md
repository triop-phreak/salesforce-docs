---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 40b67d516c733497e88ca8c2701a5363a8f9f32eb17005edb32ff2a057fa74e4
title: commercestoretax.LineAdjustment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v62.0/commerce-apex-reference/commercestoretax/LineAdjustment.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/LineAdjustment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0db11cb9b1f6029aa15eb6ed15d83b2622cb764ee084d42bf5ee985f066e7a2a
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

### `global getId()`

Get 'LineAdjustment.Id'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| String |             |

### `global setId(String id)`

Set 'LineAdjustment.Id'.

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global getAmount()`

Get 'LineAdjustment.Amount'.

#### Returns

| Type    | Description |
| ------- | ----------- |
| Decimal |             |

### `global setAmount(Decimal amount)`

Set 'LineAdjustment.Amount'.

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global getType()`

Get 'LineAdjustment.Type'.

#### Returns

| Type   | Description |
| ------ | ----------- |
| String |             |

### `global setType(TaxAdjustmentType adjustmentType)`

Set 'LineAdjustment.Type'.

#### Returns

| Type | Description |
| ---- | ----------- |
| void |             |

### `global equals(Object obj)`

### `global hashCode()`

---

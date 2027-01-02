---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 899f96ebd6219e14c45420941e97f37be4041cb337a0b19e9b6dddef9d0328cd
title: commercestoretax.TaxReversalResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v68.0/commerce-apex-reference/commercestoretax/TaxReversalResult.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TaxReversalResult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4c5939498d6aef2ff540da9b91ca8dd47ef90cc96c53db425c8804c73e340a4e
products:
  - B2B Commerce
---
# commercestoretax.TaxReversalResult

Output representation for Record Tax Reversal invocable action.

## Constructors

### `global TaxReversalResult()`

---

## Properties

### `global errorMessage` → `String`

`AURAENABLED`

Error message, in case of error, for Tax Reversal invocable action.

### `global resultItems` → `List<TaxReversalResultItem>`

`AURAENABLED`

Result items representing success or failure against each order item summary.

### `global success` → `Boolean`

`AURAENABLED`

Flag representing success or failure of Tax Reversal invocable action.

---

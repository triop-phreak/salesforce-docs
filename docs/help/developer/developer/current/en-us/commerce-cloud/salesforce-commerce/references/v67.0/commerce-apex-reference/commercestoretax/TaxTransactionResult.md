---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 97c0c4f18a2df9bdca82df4ada802e2a9e38ed4e723a254486f0df49a60d45a9
title: commercestoretax.TaxTransactionResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v67.0/commerce-apex-reference/commercestoretax/TaxTransactionResult.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TaxTransactionResult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ee91ae786f173d59e09201de500817bef04bad1f3da1e8e3f2c0efa7d276943
products:
  - B2B Commerce
---
# commercestoretax.TaxTransactionResult

Output representation for Record Tax Transaction invocable action.

## Constructors

### `global TaxTransactionResult()`

### `global TaxTransactionResult(String orderSummaryId, Boolean success, String errorMessage, List<TaxTransactionResultItem> resultItems)`

---

## Properties

### `global errorMessage` → `String`

`AURAENABLED`

Error message, in case of error, for Tax Reversal invocable action.

### `global orderSummaryId` → `String`

`AURAENABLED`

Order summary ID for which Record Tax Transaction invocable action is invoked.

### `global resultItems` → `List<TaxTransactionResultItem>`

`AURAENABLED`

Result items representing success or failure against each order item summary.

### `global success` → `Boolean`

`AURAENABLED`

Flag representing success or failure of Tax Reversal invocable action.

---

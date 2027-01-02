---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd10112b3bc5788a46ce0852e953a34f5b4f308ceb895dd6921c331e15c70653
title: commercestoretax.TaxTransactionResultItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v68.0/commerce-apex-reference/commercestoretax/TaxTransactionResultItem.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TaxTransactionResultItem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: af2b16c893b0b5e403f816d2de509a34e6fe09136c6f523a83d013888e2b068f
products:
  - B2B Commerce
---
# commercestoretax.TaxTransactionResultItem

Output representation of each order item summary for Record Tax Transaction invocable action.

## Constructors

### `global TaxTransactionResultItem()`

### `global TaxTransactionResultItem(String orderItemSummaryId, Boolean success, String errorMessage, String calculationReferenceNumber, String transactionReferenceNumber)`

---

## Properties

### `global calculationReferenceNumber` → `String`

`AURAENABLED`

Calculation Reference Number for this item.

### `global errorMessage` → `String`

`AURAENABLED`

Error message, in case of error, for this item.

### `global orderItemSummaryId` → `String`

`AURAENABLED`

Order item summary ID for this item.

### `global success` → `Boolean`

`AURAENABLED`

Flag representing success or failure for this item.

### `global transactionReferenceNumber` → `String`

`AURAENABLED`

Transaction Reference Number for this item.

---

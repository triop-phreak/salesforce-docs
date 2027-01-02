---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30c52b221c45a1deaf87fc0811176dca0f7e832d5cd10ed77684de0f2d86664c
title: TransactionStatus Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/apex-reference/ns-revsignaling/transactionstatus/apex-enum-revsignaling-transactionstatus.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-enum-revsignaling-transactionstatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 244e7d5c7e0ae0dfa73dbaf83ee0f32b5b2a0feba3b834da32bb392b2fbbe6ea
products:
  - Revenue Cloud
---

# TransactionStatus Enum

Specifies the status of the transaction request.

## Enum Values

The `RevSignaling.TransactionStatus` enum includes these values.

|Value|Description|
|-----|-----------|
|`FAILED`|The transaction request has failed.|
|`SUCCESS`|The transaction request was successful.|

Example `FAILED`:

```apex
RevSignaling.TransactionStatus, FAILED
```

Example `SUCCESS`:

```apex
RevSignaling.TransactionStatus, SUCCESS
```


---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 870e53caff53a87a164eb0394e420a8101df967f2f5fc4e1b3523cd999d10cf8
title: ConnectApi.AbstractBaseSequenceInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-abstract-base-sequence.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-abstract-base-sequence.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e384d8bab2e8bf7a87e9ade722e8c821253326d564e4dd008fbb61ad46ac7a46
products:
  - Salesforce Platform
---

# ConnectApi.AbstractBaseSequenceInputRepresentation

The sequence for refunds and payment credits.

This class is abstract.

Superclass of:

-   [ConnectApi.RefundSequenceItemInputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-refund-sequence-item.md)
-   [ConnectApi.PaymentCreditSequenceItemInputRepresentation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-payment-credit-sequence-item.md)

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`amount`|Double|The amount being refunded.|Required|65.0|
|`orderPaymentSummaryId`|String|The order payment summary’s ID.|Required|65.0|


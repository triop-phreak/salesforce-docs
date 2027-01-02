---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b9f9cebc1d89fa3265fbc62e500794c545019f4382002d6fb5f6787fa2bb9ea
title: ConnectApi.AbstractBaseSequenceInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-abstract-base-sequence.md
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


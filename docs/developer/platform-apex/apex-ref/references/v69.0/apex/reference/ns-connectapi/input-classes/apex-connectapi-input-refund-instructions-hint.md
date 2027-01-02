---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 61078f1b7dd594ad283f5d052b761dd47892e195de3cf6aae544267951e69706
title: ConnectApi.RefundInstructionsHintInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-refund-instructions-hint.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-refund-instructions-hint.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a1f36843cd0418ff25fba8bd5bb05711467c4c1d6597fa957f5b4948cd1a9ba
products:
  - Salesforce Platform
---

# ConnectApi.RefundInstructionsHintInputRepresentation

The payment credit sequence, credit types, and refund sequence that provide information for optimal refund processing.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`paymentCreditSequenceItems`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.PaymentCreditSequenceItemInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-payment-credit-sequence-item.md)>|The Order Payment Summary ID, credit amount, and credit type for individual payment credit items. Each item represents a specific payment method and the amount of credit to be applied to it.|Required|65.0|
|`refundSequenceItems`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.RefundSequenceItemInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-refund-sequence-item.md)>|The Order Payment Summary ID and amount for the individual refund items in a sequence. Each item has a payment method and refund amount to be processed for that method.|Required|65.0|


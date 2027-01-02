---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c15ed2fa137f7ee7a44d8c9db093ea7dcd3bbbc6cbea3899145d90bb1ad7c992
title: ConnectApi.RefundInstructionsHintOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-refund-instructions-hint-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-refund-instructions-hint-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 517ccb3299b83a5c29a1b344322f37697bd188472990917015ac967dfe564f3c
products:
  - Salesforce Platform
---

# ConnectApi.RefundInstructionsHintOutputRepresentation

Instructions showing the sequence in which credits and refunds were issued to the customer.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`paymentCreditSequence`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.PaymentCreditSequenceItemOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-payment-credit-sequence-item-output.md)>|The representation of individual payment credit items. Each item represents a specific payment method and the amount of credit to be applied to it.|65.0|
|`refundSequence`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.RefundSequenceItemOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-refund-sequence-item-output.md)>|The order payment summary ID and value of the processed refund items.|65.0|


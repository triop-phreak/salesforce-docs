---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ae9e4a4496a72bfbe2389f553bac9b5219fb302ad8a97a49de777f760ca194e0
title: ConnectApi.PaymentCreditOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-payment-credit-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-payment-credit-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d95c1a1bbc03bbffeb3634e7603a0bfa7b69740e0d03d2a4e3eca0813a5109f
products:
  - Salesforce Platform
---

# ConnectApi.PaymentCreditOutputRepresentation

The payment credit ID, amount, and order payment summary ID for a newly created payment credit. Represents a single credit transaction that was applied to a specific payment method with the generated credit ID for tracking.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`amount`|Double|The amount in the payment credit.|65.0|
|`orderPaymentSummaryId`|String|The order payment summary’s ID.|65.0|
|`paymentCreditId`|String|The created payment credit’s ID.|65.0|


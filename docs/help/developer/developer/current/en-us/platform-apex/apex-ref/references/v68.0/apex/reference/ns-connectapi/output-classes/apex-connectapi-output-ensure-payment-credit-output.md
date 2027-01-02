---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c186b1d08d50d0e8c3320b45601e453f41b9815c067d7d6529afc67b4adc4ff
title: ConnectApi.EnsurePaymentCreditOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-ensure-payment-credit-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-ensure-payment-credit-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2b2dc14c3fac587d571d0c346191eacf4f17ce0db148e19b25997bee3b63857f
products:
  - Salesforce Platform
---

# ConnectApi.EnsurePaymentCreditOutputRepresentation

A list of payment credits created from the credit memo with success status and error information. Shows all payment credits successfully issued to the customer's payment methods and any errors encountered during processing.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`paymentCredits`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.PaymentCreditOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-payment-credit-output.md)>|The list of payment credits that were created.|65.0|


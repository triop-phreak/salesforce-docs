---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f89ce6ada5c83b3e2d500621ae9a08f08b7beed3c912cf0ef56b278c3f5dba70
title: ConnectApi.PaymentCreditSequenceItemInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-payment-credit-sequence-item.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-payment-credit-sequence-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc26482c2b8e46a6da193348ffa27d0ab5563b9331894738d490db11cf35391e
products:
  - Salesforce Platform
---

# ConnectApi.PaymentCreditSequenceItemInputRepresentation

Order Payment Summary ID, credit amount, and credit type for individual payment credit items. Each item represents a specific payment method and the amount of credit to be applied to it with the type of credit transaction.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`creditType`|String|The type of payment credit that will be issued. Must be a valid value on the Credit Type picklist.|Required|65.0|


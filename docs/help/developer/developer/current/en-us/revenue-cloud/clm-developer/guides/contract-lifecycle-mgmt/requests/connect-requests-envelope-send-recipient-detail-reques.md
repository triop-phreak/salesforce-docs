---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c50d3429a886ffed6fadd900582b74e609cc3441e6b403f3409d6f4c76675c21
title: Envelope Recipient Details Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/requests/connect-requests-envelope-send-recipient-detail-reques.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-requests-envelope-send-recipient-detail-reques.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ae32e00eb566b1780ad83f384d53e160aa6338c6d11da72efbb792b77840f70
products:
  - Salesforce Contracts
---

# Envelope Recipient Details Input

Input to get recipient details.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`accessCode`|String|Specifies the access code a recipient has to enter to validate identity.|Optional|56.0|
|`email`|String|Email address of the recipients.|Required|56.0|
|`emailNotification`|[EnvelopeSendEmail​NotificationRequest](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-requests-envelope-send-email-notification-reques.md)|Complex type that has information for setting the language for the recipients email information (if provided for one recipient it overrides the emailSubject and emailBody, also you must provide emailNotification for all recipients).|Optional|56.0|
|`id`|String|Recipient Id.|Optional|56.0|
|`name`|String|Name of the document.|Required|56.0|
|`parentSignerName`|String|Parent signer name for in person signers.|Optional|56.0|
|`phone`|String|Phone number of the signer.|Optional|56.0|
|`recipientId`|String|Recipient Id.|Required|56.0|
|`recipientLocale`|String|Recipient locale.|Optional|56.0|
|`recipientType`|String|Recipient type.|Required|56.0|
|`routingNumber`|Integer|Routing number.|Optional|56.0|
|`routingOrder`|Integer|Specifies the routing order of the recipient in the envelope.|Required|56.0|
|`signerRole`|Integer|Indicates the index or order of the signer in the signature tabs.|Required|56.0|
|`title`|String|Title of the signer.|Optional|56.0|


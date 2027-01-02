---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f278a6b6d9c7f6843ecc27368a15904d888a47268088e0befe3f6f9a856e4380
title: PaymentGatewayLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-paymentgatewaylog.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-paymentgatewaylog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b7b80abb2358e365f8f4e25970ed1eb2ad2d97fb78f3270d39d004fa49cb6da
products:
  - Salesforce Platform
---

# PaymentGatewayLog

Stores information exchanged between the Salesforce payments platform and external payment gateways. Gateway logs can also record payloads from external payment entities. This object is available in API version 48.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PaymentGatewayLog](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentgatewaylog.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`GatewayAuthCode`|Gateway Auth Code|string| |64| | |
|`GatewayAvsCode`|Gateway Avs Code|string| |64| | |
|`GatewayDate`|Gateway Date|datetime| | | | |
|`GatewayMessage`|Gateway Message|string| |255| | |
|`GatewayRefNumber`|Gateway Reference Number|string| |255| | |
|`GatewayResultCode`|Gateway Result Code|string| |64| | |
|`GatewayResultCodeDescription`|Gateway Result Code Description|string| |255| | |
|`Id`|Payment Gateway Log ID|id| |18| | |
|`InteractionStatus`|Status|picklist| |255| | |
|`InteractionType`|Interaction Type|picklist| |255| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsNotification`|Is Notification|picklist| |255| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`OrderPaymentSummaryId`|Order Payment Summary ID|reference| |18| | |
|`PaymentGatewayId`|Payment Gateway ID|reference| |18| | |
|`PaymentGatewayLogNumber`|Payment Gateway Log Number|string| |255| | |
|`ReferencedEntityId`|Referenced Entity ID|reference| |18| | |
|`Request`|Request|textarea| |131072| | |
|`Response`|Response|textarea| |131072| | |
|`RetryCategory`|Retry Category|picklist| |255| | |
|`RetryDecision`|Retry Decision|picklist| |255| | |
|`SfRefNumber`|Salesforce Reference Number|string| |255| | |
|`SfResultCode`|Salesforce Result Code|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |


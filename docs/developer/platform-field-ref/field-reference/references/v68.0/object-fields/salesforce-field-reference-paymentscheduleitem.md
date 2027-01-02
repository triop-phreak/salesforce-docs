---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3442478fed85359c18e69dcd3f26a1167b2c5bb7fa492c8a75dc0ea5e3755007
title: PaymentScheduleItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-paymentscheduleitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-paymentscheduleitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b5dfbae4d9a8c641fe80f51165a3eab77207edc58c9d13278dec8619814f4ab5
products:
  - Salesforce Platform
---

# PaymentScheduleItem

A payment schedule contains one or more payment schedule items, where each item represents one payment to be processed. Each of a schedule’s items can have different payment configuration fields, such as payment methods, payment dates, and payment accounts. When a payment scheduler launches a payment run, the run evaluates active payment schedule items, and picks them up for payment processing if they align with the scheduler’s payment criteria. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PaymentScheduleItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_paymentscheduleitem.htm) in the *Billing Guide* and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AppliedAmount`|Applied Amount|currency| | |18|2|
|`Comments`|Comments|textarea| |1000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Payment Schedule Item ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRetriableAsSameRequest`|Is Retriable|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastPaymentGatewayLogId`|Payment Gateway Log ID|reference| |18| | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MaximumRetryCount`|Maximum Retry Count|int|9| | | |
|`NextPaymentRetryTime`|Next Payment Retry Time|datetime| | | | |
|`PaymentAccountId`|Payment Account ID|reference| |18| | |
|`PaymentBatchRunId`|Payment Batch Run ID|reference| |18| | |
|`PaymentGatewayErrorCategory`|Payment Gateway Error Category|picklist| |255| | |
|`PaymentGatewayErrorCode`|Payment Gateway Error Code|string| |40| | |
|`PaymentGatewayRespStatus`|Payment Gateway Response Status|picklist| |255| | |
|`PaymentId`|Payment ID|reference| |18| | |
|`PaymentInitiationSourceId`|Payment Initiation Source ID|reference| |18| | |
|`PaymentMethodId`|Payment Method ID|reference| |18| | |
|`PaymentProcessingMessage`|Payment Processing Message|string| |1000| | |
|`PaymentRetryCount`|Payment Retry Count|int|9| | | |
|`PaymentRunMatchingValue`|Payment Run Matching Value|picklist| |40| | |
|`PaymentScheduleId`|Payment Schedule ID|reference| |18| | |
|`PaymentScheduleItemNumber`|Payment Schedule Item Number|string| |255| | |
|`PaymentSource`|Payment Source|picklist| |255| | |
|`PaymentsReceived`|Payments Received|currency| | |18|2|
|`ProcessedAmount`|Processed Amount|currency| | |18|2|
|`RequestedAmount`|Requested Amount|currency| | |18|2|
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TargetPaymentProcessingDate`|Target Payment Processing Date|date| | | | |
|`UsageType`|Usage Type|picklist| |255| | |


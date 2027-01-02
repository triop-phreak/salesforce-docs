---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 68b4a957e2999d858b5f44a6c3e1789144adf6b840bb2cedad33ccc13b3d9cb5
title: OrderPaymentSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-orderpaymentsummary.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-orderpaymentsummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 295ff294d4b1330daa4fdaa4c1dd9aff80dedf8d5296152e1dc6be290256cd6d
products:
  - Salesforce Platform
---

# OrderPaymentSummary

Represents the current properties and state of payments using a single payment method that are applied to one OrderSummary. This object is available in API version 48.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [OrderPaymentSummary](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderpaymentsummary.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AuthorizationAmount`|Authorized|currency| | |18|2|
|`AuthorizationReversalAmount`|Authorization Reversed|currency| | |18|2|
|`AvailableToCaptureAmount`|Available to Capture|currency| | |18|2|
|`AvailableToRefundAmount`|Available to Refund|currency| | |18|2|
|`BalanceAmount`|Balance|currency| | |18|2|
|`CapturedAmount`|Captured|currency| | |18|2|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`FullName`|Full Name|string| |255| | |
|`Id`|Order Payment Summary ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastPaymentGatewayLogId`|Payment Gateway Log ID|reference| |18| | |
|`LastPaymentGatewayMessage`|Last Payment Gateway Message|string| |1000| | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Method`|Method|string| |255| | |
|`OrderSummaryId`|Order Summary ID|reference| |18| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PaymentCreditedAmount`|Payment Credited|currency| | |18|2|
|`PaymentMethodId`|Payment Method ID|reference| |18| | |
|`PendingAuthorizationAmount`|Pending Authorization|currency| | |18|2|
|`PendingCaptureAmount`|Pending Capture|currency| | |18|2|
|`PendingRefundAmount`|Pending Refund|currency| | |18|2|
|`PendingReverseAuthAmount`|Pending Authorization Reversal|currency| | |18|2|
|`RefundedAmount`|Refunded|currency| | |18|2|
|`ReservedBalanceTotalAmount`|Total Reserved Balance|currency| | |18|2|
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|string| |255| | |

## OrderPaymentSummaryFeed

Feed tracking for OrderPaymentSummary.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Feed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BestCommentId`|Best Comment ID|reference| |18| | |
|`Body`|Body|textarea| |10000| | |
|`CommentCount`|Comment Count|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Feed Item ID|id| |18| | |
|`InsertedById`|InsertedBy ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRichText`|Is Rich Text|boolean| | | | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LikeCount`|Like Count|int|9| | | |
|`LinkUrl`|Link URL|url| |1000| | |
|`NetworkScope`|Network Scope|picklist| |40| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |
|`Visibility`|Visibility|picklist| |40| | |

## OrderPaymentSummaryShare

Sharing for OrderPaymentSummary.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Share](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessLevel`|Custom Object Access|picklist| |40| | |
|`Id`|Custom Object Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |


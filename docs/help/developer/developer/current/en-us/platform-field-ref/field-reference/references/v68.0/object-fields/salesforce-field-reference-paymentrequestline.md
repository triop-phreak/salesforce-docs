---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bfa199f9935db769243ded23093669d87b4c80d4e3dcf3ebdf61b6a597c0158d
title: PaymentRequestLine
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-paymentrequestline.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-paymentrequestline.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 07aeff01268b9e07f9de458fb0df873a933bb642410f4a7cd81f8f08bc92e11c
products:
  - Salesforce Platform
---

# PaymentRequestLine

Represents the line item details of the financial compensation request. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see PaymentRequestLine in the *Developer Guide* and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdjustmentAmount`|Adjustment Amount|currency| | |18|2|
|`AdjustmentReason`|Adjustment Reason|multipicklist| |4099|0| |
|`BenefitName`|Benefit Name|string| |255| | |
|`ClaimItemId`|Claim Item ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DiagnosticCodeId`|DiagnosticCode ID|reference| |18| | |
|`EndDateTime`|End Date Time|datetime| | | | |
|`FacilityId`|Facility ID|reference| |18| | |
|`Id`|Payment Request Line ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`PaymentRequestId`|Payment Request ID|reference| |18| | |
|`Quantity`|Quantity|int|9| | | |
|`QuantityUnitOfMeasure`|Quantity Unit Of Measure|picklist| |40| | |
|`RequestedAmount`|Requested Amount|currency| | |18|2|
|`ServiceAmount`|Service Amount|currency| | |18|2|
|`ServiceCodeId`|ServiceCode ID|reference| |18| | |
|`ServiceProviderId`|ServiceProvider ID|reference| |18| | |
|`ServiceType`|Service Type|picklist| |40| | |
|`StartDateTime`|Start Date Time|datetime| | | | |
|`Status`|Status|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UnitPrice`|Unit Price|currency| | |18|2|

## PaymentRequestLineFeed

Feed tracking for PaymentRequestLine.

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
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |

## PaymentRequestLineHistory

History for tracked fields of PaymentRequestLine.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Payment Request Line History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`PaymentRequestLineId`|Payment Request Line ID|reference| |18| | |


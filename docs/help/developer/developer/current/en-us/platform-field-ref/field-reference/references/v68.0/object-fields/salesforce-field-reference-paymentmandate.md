---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 24f4ea67abcf7e951a15cb2ab8fc47171a28a752bc9fceb61cf0e9b81e4d970d
title: PaymentMandate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-paymentmandate.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-paymentmandate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c1ccc0e55b79d1876710933caf2cabce49784337285b95c33b828ce9ba74b2c1
products:
  - Salesforce Platform
---

# PaymentMandate

Represents information about the payment mandates given by a customer to their bank or financial institution to authorize a third party to collect payments from their account. This object is available in API version 61.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see PaymentMandate in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApplicantId`|Applicant ID|reference| |18| | |
|`ApplicationFormId`|Application Form ID|reference| |18| | |
|`ApplicationFormProductId`|Application Form Product ID|reference| |18| | |
|`AuthorizationType`|Authorization Type|picklist| |40| | |
|`BankAccountNumber`|Bank Account Number|string| |255| | |
|`BankAccountType`|Account Type|picklist| |40| | |
|`BankBranchAddress`|Bank Branch Address|address| | | | |
|`BankBranchCity`|Bank Branch City|string| |40| | |
|`BankBranchCountry`|Bank Branch Country|string| |80| | |
|`BankBranchGeocodeAccuracy`|Bank Branch Geocode Accuracy|picklist| |40| | |
|`BankBranchLatitude`|Bank Branch Latitude|double| | |18|15|
|`BankBranchLongitude`|Bank Branch Longitude|double| | |18|15|
|`BankBranchName`|Bank Branch Name|string| |50| | |
|`BankBranchPostalCode`|Bank Branch Postal Code|string| |20| | |
|`BankBranchState`|Bank Branch State|string| |80| | |
|`BankBranchStreet`|Bank Branch Street|textarea| |255| | |
|`BankName`|Bank Name|string| |40| | |
|`BankRoutingNumber`|Bank Routing Number|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DisbursementAddress`|Disbursement Address|address| | | | |
|`DisbursementCity`|Disbursement City|string| |40| | |
|`DisbursementCountry`|Disbursement Country|string| |80| | |
|`DisbursementGeocodeAccuracy`|Disbursement Geocode Accuracy|picklist| |40| | |
|`DisbursementLatitude`|Disbursement Latitude|double| | |18|15|
|`DisbursementLongitude`|Disbursement Longitude|double| | |18|15|
|`DisbursementPostalCode`|Disbursement Postal Code|string| |20| | |
|`DisbursementState`|Disbursement State|string| |80| | |
|`DisbursementStreet`|Disbursement Street|textarea| |255| | |
|`Id`|Payment Mandate ID|id| |18| | |
|`IsAccountValidated`|Account Validated|boolean| | | | |
|`IsActive`|Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MandateAmount`|Mandate Amount|currency| | |18|2|
|`MandateEffectiveDate`|Mandate Effective date|date| | | | |
|`MandateEndDate`|Mandate End Date|date| | | | |
|`MandateExternalIdentifier`|Mandate External Identifier|string| |255| | |
|`MandateFrequency`|Mandate Frequency|picklist| |40| | |
|`MandateInternalIdentifier`|Mandate Internal Identifier|string| |255| | |
|`MandateStatus`|Mandate Status|picklist| |40| | |
|`MandateSubmissionDate`|Mandate Submission Date|date| | | | |
|`MandateType`|Mandate Type|picklist| |40| | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PersonAccountId`|Account ID|reference| |18| | |
|`Ratio`|Ratio|percent| | |5|2|
|`SystemModstamp`|System Modstamp|datetime| | | | |

## PaymentMandateFeed

Feed tracking for PaymentMandate.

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

## PaymentMandateHistory

History for tracked fields of PaymentMandate.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Payment Mandate History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`PaymentMandateId`|Payment Mandate ID|reference| |18| | |

## PaymentMandateShare

Sharing for PaymentMandate.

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


---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 22dea13ef00ecb97efbcf769ee7936a7fa173424fb246c2a1aeeff44205436f7
title: BillingAccount
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-billingaccount.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-billingaccount.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8419e7f39c4a54a08aa6786bf5a8d8dfb67cddb1c5498d8341ec79c4d7d7182d
products:
  - Salesforce Platform
---

# BillingAccount

Represents the customer's billing controls in the backend system. Used to set up and maintain details such as bill frequency, bill format, and autopay details. This object is available in API version 67.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see BillingAccount in the *Communications, Media, Energy and Utilities (CME) Developer Guide* and *Energy and Utilities Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`AddTaxIdentificationDetails`|Additional Tax Identification Detail|string| |255| | |
|`BillCopiesRequested`|Bill Copies Requested|int|9| | | |
|`BillToContactId`|Contact ID|reference| |18| | |
|`BillingEmailAddress`|Billing Email Address|email| |80| | |
|`BillingResumptionDate`|Billing Resumption Date|date| | | | |
|`BillingSuspensionDate`|Billing Suspension Date|date| | | | |
|`ContactPreferenceType`|Contact Preference Type|multipicklist| |4099|0| |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CreditRating`|Credit Rating|string| |255| | |
|`CreditScore`|Credit Score|int|3| | | |
|`CustomerClass`|Customer Class|picklist| |40| | |
|`DeliveryTerms`|Delivery Terms|picklist| |40| | |
|`DoesSkipAutomaticPayments`|Skip Automatic Payment|boolean| | | | |
|`EmailTemplateId`|Email Template ID|reference| |18| | |
|`ExtlBillCycle`|External Bill Cycle|picklist| |40| | |
|`ExtlBillDeliveryMethod`|External Bill Delivery Method|picklist| |40| | |
|`ExtlBillFormat`|External Bill Format|picklist| |40| | |
|`ExtlBillFrequency`|External Bill Frequency|picklist| |40| | |
|`ExtlReferenceIdentifier`|External Reference Identifier|string| |120| | |
|`ExtlTaxExmpEndDate`|External Tax Exemption End|date| | | | |
|`ExtlTaxExmpPercentage`|External Tax Exemption Percentage|percent| | |3|0|
|`ExtlTaxExmpStartDate`|External Tax Exemption Start|date| | | | |
|`ExtlTaxExmpType`|External Tax Exemption Type|picklist| |40| | |
|`ExtlTaxIdentifier`|External Tax Identifier|string| |255| | |
|`Id`|Billing Account ID|id| |18| | |
|`IsAutopayEnabled`|Autopay Enabled|boolean| | | | |
|`IsBillingHold`|Billing On Hold|boolean| | | | |
|`IsDefaultBillingProfile`|Default Billing Profile|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PrimaryBillAddr`|Primary Billing Address|address| | | | |
|`PrimaryBillAddrCity`|Primary Billing City|string| |40| | |
|`PrimaryBillAddrCountry`|Primary Billing Country|string| |80| | |
|`PrimaryBillAddrGeocodeAccuracy`|Primary Billing Geocode Accuracy|picklist| |40| | |
|`PrimaryBillAddrLatitude`|Primary Billing Latitude|double| | |18|15|
|`PrimaryBillAddrLongitude`|Primary Billing Longitude|double| | |18|15|
|`PrimaryBillAddrPostalCode`|Primary Billing Postal Code|string| |20| | |
|`PrimaryBillAddrState`|Primary Billing State|string| |80| | |
|`PrimaryBillAddrStreet`|Primary Billing Street|textarea| |255| | |
|`SavedPaymentMethodId`|Saved Payment Method ID|reference| |18| | |
|`ShouldAttachInvoiceDocToEmail`|Attach Invoice Document To Email|boolean| | | | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TaxExemptionExpirationDate`|Tax Exemption Expiration Date|date| | | | |
|`TaxExemptionNumber`|Tax Exemption Number|string| |255| | |
|`TaxExemptionStatus`|Tax Exemption Status|picklist| |40| | |
|`TaxIdentificationNumber`|Tax Identification Number|string| |255| | |
|`TmpBillingAddr`|Temporary Billing Address|address| | | | |
|`TmpBillingAddrCity`|Temporary Billing City|string| |40| | |
|`TmpBillingAddrCountry`|Temporary Billing Country|string| |80| | |
|`TmpBillingAddrEndDate`|Temporary Billing Address End Date|date| | | | |
|`TmpBillingAddrGeocodeAccuracy`|Temporary Billing Geocode Accuracy|picklist| |40| | |
|`TmpBillingAddrLatitude`|Temporary Billing Latitude|double| | |18|15|
|`TmpBillingAddrLongitude`|Temporary Billing Longitude|double| | |18|15|
|`TmpBillingAddrPostalCode`|Temporary Billing Postal Code|string| |20| | |
|`TmpBillingAddrStartDate`|Temporary Billing Address Start Date|date| | | | |
|`TmpBillingAddrState`|Temporary Billing State|string| |80| | |
|`TmpBillingAddrStreet`|Temporary Billing Street|textarea| |255| | |

## BillingAccountFeed

Feed tracking for BillingAccount.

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

## BillingAccountHistory

History for tracked fields of BillingAccount.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BillingAccountId`|Billing Account ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Billing Account History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## BillingAccountShare

Sharing for BillingAccount.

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


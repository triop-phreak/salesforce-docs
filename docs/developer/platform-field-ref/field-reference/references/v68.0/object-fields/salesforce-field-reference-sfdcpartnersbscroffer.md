---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d4d707bde416529a283e84832ac8f4dca99d18a01871f061664b55fd9a54ee80
title: SfdcPartnerSbscrOffer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-sfdcpartnersbscroffer.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-sfdcpartnersbscroffer.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d96c070f941231bc17caf785c69952532a1d927fcc997eae01e12bcfcdeb7c28
products:
  - Salesforce Platform
---

# SfdcPartnerSbscrOffer

Represents a partner offer as seen by the customer in their subscriber org. Synced from Partner Business Org SfdcPartnerOffer record. This object is available in API version 66.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [SfdcPartnerSbscrOffer](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_sfdcpartnersbscroffer.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BillingFrequency`|Billing Frequency (Months)|picklist| |255| | |
|`ContractTerm`|Contract Term (Months)|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`CustBillingAddress`|Customer Billing Address|address| | | | |
|`CustBillingCity`|Customer Billing City|string| |40| | |
|`CustBillingCountry`|Customer Billing Country|string| |80| | |
|`CustBillingGeocodeAccuracy`|Customer Billing Geocode Accuracy|picklist| |40| | |
|`CustBillingLatitude`|Customer Billing Latitude|double| | |18|15|
|`CustBillingLongitude`|Customer Billing Longitude|double| | |18|15|
|`CustBillingPostalCode`|Customer Billing Postal Code|string| |20| | |
|`CustBillingState`|Customer Billing State|string| |80| | |
|`CustBillingStreet`|Customer Billing Street|textarea| |255| | |
|`CustShippingAddress`|Customer Shipping Address|address| | | | |
|`CustShippingCity`|Customer Shipping City|string| |40| | |
|`CustShippingCountry`|Customer Shipping Country|string| |80| | |
|`CustShippingGeocodeAccuracy`|Customer Shipping Geocode Accuracy|picklist| |40| | |
|`CustShippingLatitude`|Customer Shipping Latitude|double| | |18|15|
|`CustShippingLongitude`|Customer Shipping Longitude|double| | |18|15|
|`CustShippingPostalCode`|Customer Shipping Postal Code|string| |20| | |
|`CustShippingState`|Customer Shipping State|string| |80| | |
|`CustShippingStreet`|Customer Shipping Street|textarea| |255| | |
|`CustomerBillingEmailAddress`|Billing Email Address|email| |80| | |
|`CustomerEmailAddress`|Offer Recipient Email Address|email| |80| | |
|`CustomerName`|Customer Name|string| |255| | |
|`CustomerPaymentTerms`|Customer Payment Terms|picklist| |255| | |
|`CustomerPurchaseOrderNumber`|Customer PO Number|string| |255| | |
|`ExpirationDate`|Valid Until|date| | | | |
|`Id`|Partner Subscriber Offer ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Offer Number|string| |255| | |
|`OfferType`|Offer Type|picklist| |255| | |
|`OrderPrebillDays`|Billing Lead Time (Days)|int|9| | | |
|`PartnerCompanyName`|Provider Name|string| |255| | |
|`PartnerOffer`|Partner Offer|string| |18| | |
|`PartnerOrg`|Partner Org|string| |18| | |
|`PaymentMethod`|Payment Method|picklist| |255| | |
|`RespondingUserId`|User ID|reference| |18| | |
|`ServiceEndDate`|Service End Date|date| | | | |
|`ServiceStartDate`|Service Start Date|date| | | | |
|`ServiceTerm`|Service Term|double| | |18|2|
|`Status`|Status|picklist| |255| | |
|`SubTotal`|Subtotal|currency| | |18|2|
|`SyncToPboError`|Sync To PBO Error|string| |1333| | |
|`SyncToPboLastUpdate`|Sync To PBO Last Updated|datetime| | | | |
|`SyncToPboStatus`|Sync To PBO Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TermsAndConditions`|Terms and Conditions|textarea| |32000| | |

## SfdcPartnerSbscrOfferHistory

History for tracked fields of SfdcPartnerSbscrOffer.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Partner Subscriber Offer History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`SfdcPartnerSbscrOfferId`|Partner Subscriber Offer ID|reference| |18| | |

## SfdcPartnerSbscrOfferShare

Sharing for SfdcPartnerSbscrOffer.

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


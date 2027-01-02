---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 118542d3400ad663becbd92d854b9a438c203ba3a0368d63d34b0719c4bdb35d
title: ServiceContract
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-servicecontract.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-servicecontract.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b04467e1760cf1f7eb99d197f3316437dcd6cc244b54af841143178b9499e1d4
products:
  - Salesforce Platform
---

# ServiceContract

Represents a customer support contract (business agreement). This object is available in API version 18.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ServiceContract](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_servicecontract.htm) in the *Field Service Developer Guide* and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`ActivationDate`|Activation Date|datetime| | | | |
|`AdditionalDiscount`|Additional Discount|percent| | |5|2|
|`ApprovalStatus`|Approval Status|picklist| |40| | |
|`BillingAddress`|Billing Address|address| | | | |
|`BillingCity`|Billing City|string| |40| | |
|`BillingCountry`|Billing Country|string| |80| | |
|`BillingGeocodeAccuracy`|Billing Geocode Accuracy|picklist| |40| | |
|`BillingLatitude`|Billing Latitude|double| | |18|15|
|`BillingLongitude`|Billing Longitude|double| | |18|15|
|`BillingPostalCode`|Billing Zip|string| |20| | |
|`BillingState`|Billing State|string| |80| | |
|`BillingStreet`|Billing Street|textarea| |255| | |
|`ContactId`|Contact ID|reference| |18| | |
|`ContractNumber`|Contract Number|string| |30| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Description`|Description|textarea| |32000| | |
|`Discount`|Discount|percent| | |5|2|
|`EndDate`|End Date|date| | | | |
|`GrandTotal`|Grand Total|currency| | |18|2|
|`Id`|Service Contract ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LineItemCount`|Line Items|int|9| | | |
|`Name`|Contract Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ParentServiceContractId`|Parent Service Contract ID|reference| |18| | |
|`Pricebook2Id`|Price Book ID|reference| |18| | |
|`RootServiceContractId`|Root Service Contract ID|reference| |18| | |
|`ShippingAddress`|Shipping Address|address| | | | |
|`ShippingCity`|Shipping City|string| |40| | |
|`ShippingCountry`|Shipping Country|string| |80| | |
|`ShippingGeocodeAccuracy`|Shipping Geocode Accuracy|picklist| |40| | |
|`ShippingHandling`|Shipping and Handling|currency| | |18|2|
|`ShippingLatitude`|Shipping Latitude|double| | |18|15|
|`ShippingLongitude`|Shipping Longitude|double| | |18|15|
|`ShippingPostalCode`|Shipping Zip|string| |20| | |
|`ShippingState`|Shipping State|string| |80| | |
|`ShippingStreet`|Shipping Street|textarea| |255| | |
|`SpecialTerms`|Special Terms|textarea| |32000| | |
|`StartDate`|Start Date|date| | | | |
|`Status`|Status|picklist| |255| | |
|`Subtotal`|Subtotal|currency| | |18|2|
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Tax`|Tax|currency| | |18|2|
|`Term`|Term (months)|int|9| | | |
|`TotalPrice`|Total Price|currency| | |18|2|

## ServiceContractFeed

Feed tracking for ServiceContract.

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

## ServiceContractHistory

History for tracked fields of ServiceContract.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Service Contract History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ServiceContractId`|Service Contract ID|reference| |18| | |

## ServiceContractShare

Sharing for ServiceContract.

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


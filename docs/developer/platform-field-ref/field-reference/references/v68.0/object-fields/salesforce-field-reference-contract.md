---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 34e6455b703ffb541c197f02207797c2859165a062732b18f4c2cf6e6e34a7b7
title: Contract
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-contract.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-contract.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 284806866df9cee931554b71ca5a7762356ff0950a1ef3aa1f78c6bf7ee8b6ef
products:
  - Salesforce Platform
---

# Contract

Represents a contract (a business agreement) associated with an Account.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Contract](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contract.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`ActivatedById`|Activated By ID|reference| |18| | |
|`ActivatedDate`|Activated Date|datetime| | | | |
|`ActivityMetricId`|Activity Metric ID|reference| |18| | |
|`ActivityMetricRollupId`|Activity Metric Rollup ID|reference| |18| | |
|`BillingAddress`|Billing Address|address| | | | |
|`BillingCity`|Billing City|string| |40| | |
|`BillingCountry`|Billing Country|string| |80| | |
|`BillingGeocodeAccuracy`|Billing Geocode Accuracy|picklist| |40| | |
|`BillingLatitude`|Billing Latitude|double| | |18|15|
|`BillingLongitude`|Billing Longitude|double| | |18|15|
|`BillingPostalCode`|Billing Zip/Postal Code|string| |20| | |
|`BillingState`|Billing State/Province|string| |80| | |
|`BillingStreet`|Billing Street|textarea| |255| | |
|`CompanySignedDate`|Company Signed Date|date| | | | |
|`CompanySignedId`|Company Signed By ID|reference| |18| | |
|`ContractNumber`|Contract Number|string| |30| | |
|`ContractTerm`|Contract Term|int|4| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`CustomerSignedDate`|Customer Signed Date|date| | | | |
|`CustomerSignedId`|Customer Signed By ID|reference| |18| | |
|`CustomerSignedTitle`|Customer Signed Title|string| |40| | |
|`Description`|Description|textarea| |32000| | |
|`EndDate`|Contract End Date|date| | | | |
|`Id`|Contract ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsPricingContract`|Is Pricing Contract|boolean| | | | |
|`LastActivityDate`|Last Activity|date| | | | |
|`LastApprovedDate`|Last Approved Date|datetime| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Contract Name|string| |80| | |
|`OwnerExpirationNotice`|Owner Expiration Notice|picklist| |40| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`Pricebook2Id`|Price Book ID|reference| |18| | |
|`PricingSource`|Pricing Source|picklist| |40| | |
|`RenewalTerm2`|Renewal Term|double| | |18|2|
|`RenewalTermUnit`|Renewal Term Unit|picklist| |40| | |
|`ShippingAddress`|Shipping Address|address| | | | |
|`ShippingCity`|Shipping City|string| |40| | |
|`ShippingCountry`|Shipping Country|string| |80| | |
|`ShippingGeocodeAccuracy`|Shipping Geocode Accuracy|picklist| |40| | |
|`ShippingLatitude`|Shipping Latitude|double| | |18|15|
|`ShippingLongitude`|Shipping Longitude|double| | |18|15|
|`ShippingPostalCode`|Shipping Zip/Postal Code|string| |20| | |
|`ShippingState`|Shipping State/Province|string| |80| | |
|`ShippingStreet`|Shipping Street|textarea| |255| | |
|`SourceOpportunityId`|Opportunity ID|reference| |18| | |
|`SpecialTerms`|Special Terms|textarea| |4000| | |
|`StartDate`|Contract Start Date|date| | | | |
|`Status`|Status|picklist| |100| | |
|`StatusCode`|Status Category|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UnitPriceUplift`|Unit Price Uplift|percent| | |5|2|

## ContractFeed

Feed tracking for Contract.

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

## ContractHistory

History for tracked fields of Contract.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ContractId`|Contract ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Contract History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |


---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b6d5885a7c059a0f53f405e89c18c705a8a5c47db2b3879b5a0c30ab8bd6ca79
title: Quote
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-quote.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-quote.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c1fc27f46833dfa0c0dfd47ab86186e4e428b9cfd28c067f75eaca14aec18a89
products:
  - Salesforce Platform
---

# Quote

Represents a quote, which is a record showing proposed prices for products and services. Available in API version 18.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Quote](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_quote.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`AdditionalAddress`|Additional To|address| | | | |
|`AdditionalCity`|Additional To City|string| |40| | |
|`AdditionalCountry`|Additional To Country|string| |80| | |
|`AdditionalGeocodeAccuracy`|Additional To Geocode Accuracy|picklist| |40| | |
|`AdditionalLatitude`|Additional To Latitude|double| | |18|15|
|`AdditionalLongitude`|Additional To Longitude|double| | |18|15|
|`AdditionalName`|Additional To Name|string| |255| | |
|`AdditionalPostalCode`|Additional To Zip/Postal Code|string| |20| | |
|`AdditionalState`|Additional To State/Province|string| |80| | |
|`AdditionalStreet`|Additional To Street|textarea| |255| | |
|`AdjustmentDistributionLogic`|Adjustment Distribution Logic|picklist| |255| | |
|`AppliedDiscount`|Applied Discount|percent| | |12|2|
|`AppliedDiscountAmount`|Applied Discount Amount|currency| | |18|2|
|`BillToContactId`|Contact ID|reference| |18| | |
|`BillingAddress`|Bill To|address| | | | |
|`BillingCity`|Bill To City|string| |40| | |
|`BillingCountry`|Bill To Country|string| |80| | |
|`BillingGeocodeAccuracy`|Bill To Geocode Accuracy|picklist| |40| | |
|`BillingLatitude`|Bill To Latitude|double| | |18|15|
|`BillingLongitude`|Bill To Longitude|double| | |18|15|
|`BillingName`|Bill To Name|string| |255| | |
|`BillingPostalCode`|Bill To Zip/Postal Code|string| |20| | |
|`BillingState`|Bill To State/Province|string| |80| | |
|`BillingStreet`|Bill To Street|textarea| |255| | |
|`CalculationStatus`|Calculation Status|picklist| |255| | |
|`CanCreateQuoteLineItems`|Can Create Quote Line Items|boolean| | | | |
|`ContactId`|Contact ID|reference| |18| | |
|`ContractId`|Contract ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Description`|Description|textarea| |32000| | |
|`Discount`|Discount|percent| | |5|2|
|`Email`|Email|email| |80| | |
|`ExpirationDate`|Expiration Date|date| | | | |
|`Fax`|Fax|phone| |40| | |
|`GrandTotal`|Grand Total|currency| | |18|2|
|`Id`|Quote ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsLargeDeal`|Large Deal|boolean| | | | |
|`IsSyncing`|Syncing|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastPricedDate`|Last Priced Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LegalEntityId`|Legal Entity ID|reference| |18| | |
|`LineGroupCount`|Line Groups|int|9| | | |
|`LineItemCount`|Line Items|int|9| | | |
|`Name`|Quote Name|string| |255| | |
|`OpportunityId`|Opportunity ID|reference| |18| | |
|`OriginalActionType`|Original Action Type|picklist| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PartnerAccountId`|Partner Account ID|reference| |18| | |
|`Phone`|Phone|phone| |40| | |
|`Pricebook2Id`|Price Book ID|reference| |18| | |
|`PricingContractId`|Contract ID|reference| |18| | |
|`QuoteAccountId`|Account ID|reference| |18| | |
|`QuoteNumber`|Quote Number|string| |30| | |
|`QuoteToAddress`|Quote To|address| | | | |
|`QuoteToCity`|Quote To City|string| |40| | |
|`QuoteToCountry`|Quote To Country|string| |80| | |
|`QuoteToGeocodeAccuracy`|Quote To Geocode Accuracy|picklist| |40| | |
|`QuoteToLatitude`|Quote To Latitude|double| | |18|15|
|`QuoteToLongitude`|Quote To Longitude|double| | |18|15|
|`QuoteToName`|Quote To Name|string| |255| | |
|`QuoteToPostalCode`|Quote To Zip/Postal Code|string| |20| | |
|`QuoteToState`|Quote To State/Province|string| |80| | |
|`QuoteToStreet`|Quote To Street|textarea| |255| | |
|`RelatedQuoteId`|Quote ID|reference| |18| | |
|`RelatedQuoteType`|Related Quote Type|picklist| |255| | |
|`RelatedWorkId`|Work Order ID|reference| |18| | |
|`SalesTransactionTypeId`|Sales Transaction Type ID|reference| |18| | |
|`ServiceDocumentTemplate`|Service Document Template|string| |18| | |
|`ShippingAddress`|Ship To|address| | | | |
|`ShippingCity`|Ship To City|string| |40| | |
|`ShippingCountry`|Ship To Country|string| |80| | |
|`ShippingGeocodeAccuracy`|Ship To Geocode Accuracy|picklist| |40| | |
|`ShippingHandling`|Shipping and Handling|currency| | |18|2|
|`ShippingLatitude`|Ship To Latitude|double| | |18|15|
|`ShippingLongitude`|Ship To Longitude|double| | |18|15|
|`ShippingName`|Ship To Name|string| |255| | |
|`ShippingPostalCode`|Ship To Zip/Postal Code|string| |20| | |
|`ShippingState`|Ship To State/Province|string| |80| | |
|`ShippingStreet`|Ship To Street|textarea| |255| | |
|`StartDate`|Start Date|date| | | | |
|`Status`|Status|picklist| |40| | |
|`Subtotal`|Subtotal|currency| | |18|2|
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Tax`|Tax|currency| | |18|2|
|`TotalPrice`|Total Price|currency| | |18|2|
|`TotalPriceOverride`|Total Price Override|currency| | |18|2|
|`TotalPriceWithTax`|Total Price With Tax|currency| | |18|2|
|`TotalTaxAmount`|Total Tax Amount|currency| | |18|2|
|`TransactionType`|Transaction Type|picklist| |255| | |
|`ValidationResult`|Validation Result|picklist| |255| | |

## QuoteFeed

Feed tracking for Quote.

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

## QuoteHistory

History for tracked fields of Quote.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Quote History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`QuoteId`|Quote ID|reference| |18| | |

## QuoteShare

Sharing for Quote.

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


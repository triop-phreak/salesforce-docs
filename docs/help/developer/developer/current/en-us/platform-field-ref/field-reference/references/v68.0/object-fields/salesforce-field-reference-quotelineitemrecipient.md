---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f87a345b5db6fc17a1ae78e2807347d72b4ba9232224f35fe7dfeb946e38fb99
title: QuoteLineItemRecipient
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-quotelineitemrecipient.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-quotelineitemrecipient.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a92cc0e6b8ee7200d4e52ee0e5ef566f6386ec8db10c791e43424af7e021cad2
products:
  - Salesforce Platform
---

# QuoteLineItemRecipient

Represents a site, employee, or other entity for which services are being quoted. This could include details such as the recipient's name, contact information, associated site or location, and any specific requirements or preferences for the quoted services. This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [QuoteLineItemRecipient](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_quotelineitemrecipient.htm) in the *Communications, Media, Energy and Utilities (CME) Developer Guide* and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Quote Line Item Recipient ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`QuoteId`|Quote ID|reference| |18| | |
|`RecipientType`|Recipient Type|picklist| |255| | |
|`ServiceAccountId`|Account ID|reference| |18| | |
|`ServiceAddrValidationDate`|Service Address Validation Date|datetime| | | | |
|`ServiceAddrValidationMsg`|Service Address Validation Message|string| |255| | |
|`ServiceAddrValidationResult`|Service Address Validation Result|picklist| |255| | |
|`ServiceAddress`|Service Address|address| | | | |
|`ServiceCity`|Service City|string| |40| | |
|`ServiceCountry`|Service Country|string| |80| | |
|`ServiceGeocodeAccuracy`|Service Geocode Accuracy|picklist| |40| | |
|`ServiceLatitude`|Service Latitude|double| | |18|15|
|`ServiceLongitude`|Service Longitude|double| | |18|15|
|`ServicePostalCode`|Service Postal Code|string| |20| | |
|`ServiceState`|Service State|string| |80| | |
|`ServiceStreet`|Service Street|textarea| |255| | |
|`ServiceabilityCheckDate`|Serviceability Check Date|datetime| | | | |
|`ServiceabilityData`|Serviceability Data|textarea| |131072| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## QuoteLineItemRecipientHistory

History for tracked fields of QuoteLineItemRecipient.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Quote Line Item Recipient History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`QuoteLineItemRecipientId`|Quote Line Item Recipient ID|reference| |18| | |


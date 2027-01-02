---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e5c2d8e40840e3a4f01c5ce17ff3c877fe0f954bc43b27592dc567f5b6caf6a8
title: OrderItemRecipient
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-orderitemrecipient.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-orderitemrecipient.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 82b665ecb7c424c7b0d29d18f3fe93e31e96361884ec0a4e68b1f31dcde22516
products:
  - Salesforce Platform
---

# OrderItemRecipient

Represents a site, employee, or other entity for which services are being ordered. This includes essential details such as the recipient's name, contact information, and the specific site or location where the services will be provided. This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [OrderItemRecipient](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderitemrecipient.htm) in the *Communications, Media, Energy and Utilities (CME) Developer Guide* and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Order Product Recipient ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OrderId`|Order ID|reference| |18| | |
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

## OrderItemRecipientHistory

History for tracked fields of OrderItemRecipient.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Order Product Recipient History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`OrderItemRecipientId`|Order Product Recipient ID|reference| |18| | |


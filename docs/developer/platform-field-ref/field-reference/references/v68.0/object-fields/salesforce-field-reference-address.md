---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: da67e0a79d081b3e01a79a6a9b73dd98bd37c3a5f8a8e59f455a9875ddf429cd
title: Address
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-address.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-address.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7634fdca2fb5a97f9d8acb18ce96cde474709db5ee9ce834a4fd9b816b083cd8
products:
  - Salesforce Platform
---

# Address

Represents a mailing, billing, or home address.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Address](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_address.htm) in the *Agentforce Health Developer Guide*, *Agentforce Life Sciences Developer Guide*, *Energy and Utilities Cloud Developer Guide*, *Field Service Developer Guide*, *Object Reference for the Salesforce Platform*, and *Work.com Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Address`|Address|address| | | | |
|`AddressType`|Address Type|picklist| |40| | |
|`City`|City|string| |40| | |
|`Country`|Country|string| |80| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Description`|Description|string| |255| | |
|`DrivingDirections`|Driving Directions|string| |1000| | |
|`Floor`|Floor|string| |50| | |
|`GeocodeAccuracy`|Geocode Accuracy|picklist| |40| | |
|`HouseNumberSupplement`|House Number Supplement|string| |255| | |
|`Id`|Address ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Latitude`|Latitude|double| | |18|15|
|`LocationType`|Location Type|picklist| |40| | |
|`Longitude`|Longitude|double| | |18|15|
|`Name`|Name|string| |255| | |
|`ParentId`|Parent ID|reference| |18| | |
|`PostalCode`|Zip/Postal Code|string| |20| | |
|`State`|State/Province|string| |80| | |
|`Street`|Address|textarea| |255| | |
|`StreetSupplement1`|Street Supplement 1|string| |255| | |
|`StreetSupplement2`|Street Supplement 2|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TimeZone`|Time Zone|picklist| |255| | |
|`UnitNumber`|Unit Number|string| |50| | |

## AddressHistory

History for tracked fields of Address.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AddressId`|Address ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Address History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |


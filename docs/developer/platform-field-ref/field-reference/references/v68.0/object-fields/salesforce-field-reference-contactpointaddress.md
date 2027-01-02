---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 93df866f0eeb3442744f89d9c2bfff45ea790bc317b2dd9d7e10a80c3c46f882
title: ContactPointAddress
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-contactpointaddress.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-contactpointaddress.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c31ec1defeb2e8a26dfc420b664451aa133e050138f966dc9318c1373627379a
products:
  - Salesforce Platform
---

# ContactPointAddress

Represents a contact’s billing or shipping address, which is associated with an individual or person account. This object is available in API version 49.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ContactPointAddress](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contactpointaddress.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActiveFromDate`|Active from Date|date| | | | |
|`ActiveToDate`|Active to Date|date| | | | |
|`Address`|Address|address| | | | |
|`AddressFirstName`|First Name|string| |255| | |
|`AddressLastName`|Last Name|string| |255| | |
|`AddressMiddleName`|Middle Name|string| |255| | |
|`AddressType`|Address Type|picklist| |40| | |
|`BestTimeToContactEndTime`|Best time to contact end time|time| | | | |
|`BestTimeToContactStartTime`|Best time to contact start time|time| | | | |
|`BestTimeToContactTimezone`|Best time to contact time zone|picklist| |255| | |
|`City`|City|string| |40| | |
|`CompanyName`|Company Name|string| |255| | |
|`ContactPointPhoneId`|Contact Point Phone ID|reference| |18| | |
|`Country`|Country|string| |80| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`GeocodeAccuracy`|Shipping Geocode Accuracy|picklist| |40| | |
|`Id`|Contact Point Address ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsDefault`|Is Default Address|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsPrimary`|Is Primary|boolean| | | | |
|`IsThirdPartyAddress`|Is Third-Party Address|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Latitude`|Latitude|double| | |18|15|
|`Longitude`|Longitude|double| | |18|15|
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ParentId`|Parent ID|reference| |18| | |
|`PhoneNumber`|Phone|phone| |40| | |
|`PostalCode`|Zip/Postal Code|string| |20| | |
|`PreferenceRank`|Preference Rank|int|9| | | |
|`SourceSystemIdentifier`|Source System Identifier|string| |40| | |
|`State`|State/Province|string| |80| | |
|`Street`|Address|textarea| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UsageType`|Usage Type|picklist| |40| | |

## ContactPointAddressHistory

History for tracked fields of ContactPointAddress.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ContactPointAddressId`|Contact Point Address ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Contact Point Address History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## ContactPointAddressShare

Sharing for ContactPointAddress.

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


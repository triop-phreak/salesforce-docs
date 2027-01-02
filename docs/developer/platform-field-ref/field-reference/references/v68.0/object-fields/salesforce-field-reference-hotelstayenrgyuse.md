---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5bb3a61e376c0d95797f70953b074f4a9358f275d774572d397d8622134a036c
title: HotelStayEnrgyUse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-hotelstayenrgyuse.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-hotelstayenrgyuse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f83574183d4ddf0047f7b9043f19e8b19fbb41929e4e7b184dcbeec98105c1a
products:
  - Salesforce Platform
---

# HotelStayEnrgyUse

Represents the energy consumption related to hotel stay.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see HotelStayEnrgyUse in the *Net Zero Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CarbonFootprintReportDate`|Carbon Footprint Report Date|date| | | | |
|`CostCenter`|Cost Center|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EmissionFctrKgCo2eRoomPerNight`|Emissions Factor/Room per Night (kg CO2e)|double| | |18|2|
|`EndDate`|End Date|date| | | | |
|`HotelCity`|Hotel City|string| |18| | |
|`HotelCountry`|Hotel Country|picklist| |255| | |
|`HotelName`|Hotel Name|string| |255| | |
|`HotelStayEmssnFctrId`|Hotel Stay Emissions Factor ID|reference| |18| | |
|`Id`|Hotel Stay Energy Use ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRecordLocked`|Record Locked|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`RoomCount`|Number of Rooms|double| | |18|0|
|`RoomType`|Room Type|string| |255| | |
|`Scope3CrbnFtprntId`|Scope 3 Carbon Footprint ID|reference| |18| | |
|`Scope3EmissionsInTco2e`|Scope 3 Emissions (tCO2e)|double| | |18|4|
|`Scope3EmssnSrcId`|Scope 3 Emissions Source ID|reference| |18| | |
|`StartDate`|Start Date|date| | | | |
|`StayNightsCount`|Number of Nights|double| | |18|0|
|`SuplScope3Emissions`|Supplemental Scope 3 Emissions|double| | |18|5|
|`SupplierId`|Supplier ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TravelerName`|Traveler Name|string| |255| | |

## HotelStayEnrgyUseFeed

Feed tracking for HotelStayEnrgyUse.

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
|`LinkUrl`|Link Url|url| |1000| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |

## HotelStayEnrgyUseHistory

History for tracked fields of HotelStayEnrgyUse.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`HotelStayEnrgyUseId`|Hotel Stay Energy Use ID|reference| |18| | |
|`Id`|Hotel Stay Energy Use History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## HotelStayEnrgyUseShare

Sharing for HotelStayEnrgyUse.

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


---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 718b0d0959acc48db23c0a98842833b7b99a2acb9eb3487af5cb41a13d608b83
title: AirTravelEnrgyUse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-airtravelenrgyuse.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-airtravelenrgyuse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4c419d0d93fea8d2c6cefca289153e86e602ba0c35c31d2f78c4a993299b9d69
products:
  - Salesforce Platform
---

# AirTravelEnrgyUse

Represents the energy consumption related to air travel.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see AirTravelEnrgyUse in the *Net Zero Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AirTravelEmssnFctrId`|Air Travel Emissions Factor ID|reference| |18| | |
|`CarbonFootprintReportDate`|Carbon Footprint Report Date|date| | | | |
|`Ch4PassengerKmInKgCo2e`|CH4/Passenger-km (kg CO2e)|double| | |18|7|
|`Ch4PassengerMileInKgCo2e`|CH4/Passenger-mile (kg CO2e)|double| | |18|7|
|`Co2PassengerKmInKg`|CO2/Passenger-km (kg)|double| | |18|7|
|`Co2PassengerMileInKg`|CO2/Passenger-mile (kg)|double| | |18|7|
|`CostCenter`|Cost Center|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DestinationCity`|Destination City|string| |255| | |
|`DestinationCountry`|Destination Country|picklist| |255| | |
|`EndDate`|End Date|date| | | | |
|`HaulLength`|Haul Length|string| |24| | |
|`Id`|Air Travel Energy Use ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRecordLocked`|Record Locked|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`N2oPassengerKmInKgCo2e`|N2O/Passenger-km (kg CO2e)|double| | |18|7|
|`N2oPassengerMileInKgCo2e`|N2O/Passenger-mile (kg CO2e)|double| | |18|7|
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`Scope3CrbnFtprntId`|Scope 3 Carbon Footprint ID|reference| |18| | |
|`Scope3EmissionsInTco2e`|Scope 3 Emissions (tCO2e)|double| | |18|4|
|`Scope3EmssnSrcId`|Scope 3 Emissions Source ID|reference| |18| | |
|`SegmentDistance`|Segment Distance|double| | |18|1|
|`SegmentDistanceInMiles`|Segment Distance (Miles)|double| | |18|1|
|`SegmentDistanceUnit`|Segment Distance Unit|picklist| |255| | |
|`SourceCity`|Source City|string| |255| | |
|`SourceCountry`|Source Country|picklist| |255| | |
|`StartDate`|Start Date|date| | | | |
|`SuplScope3Emissions`|Supplemental Scope 3 Emissions|double| | |18|5|
|`SupplierId`|Supplier ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TravelerBaseCity`|Traveler Base City|string| |255| | |
|`TravelerBaseCountry`|Traveler Base Country|picklist| |255| | |
|`TravelerName`|Traveler Name|string| |255| | |
|`VendorProvidedEmissionsInTco2e`|Vendor-Provided Emissions (tCO2e)|double| | |16|6|

## AirTravelEnrgyUseFeed

Feed tracking for AirTravelEnrgyUse.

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

## AirTravelEnrgyUseHistory

History for tracked fields of AirTravelEnrgyUse.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AirTravelEnrgyUseId`|Air Travel Energy Use ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Air Travel Energy Use History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## AirTravelEnrgyUseShare

Sharing for AirTravelEnrgyUse.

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


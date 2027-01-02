---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d868d2b6be4b7b66f053cb5d395b06d516d4f8fcc671e3b8e9b0e5d47ca87d04
title: AirTravelEmssnFctr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-airtravelemssnfctr.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-airtravelemssnfctr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a024b2ec6f52dbc15cb2565d062974243d1bdd105a224cda1f7aa81683b85508
products:
  - Salesforce Platform
---

# AirTravelEmssnFctr

Represents the emissions factors for scope 3 commercial air travel.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see AirTravelEmssnFctr in the *Net Zero Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Ch4PsgrKmLongHaulInKgCo2e`|CH4/Passenger-km for Long-Haul (kg CO2e)|double| | |18|7|
|`Ch4PsgrKmMediumHaulInKgCo2e`|CH4/Passenger-km for Medium-Haul (kg CO2e)|double| | |18|7|
|`Ch4PsgrKmShortHaulInKgCo2e`|CH4/Passenger-km for Short-Haul (kg CO2e)|double| | |18|7|
|`Ch4PsgrMileLongHaulInKgCo2e`|CH4/Passenger-mile for Long-Haul (kg CO2e)|double| | |18|7|
|`Ch4PsgrMileMediumHaulInKgCo2e`|CH4/Passenger-mile for Medium-Haul (kg CO2e)|double| | |18|7|
|`Ch4PsgrMileShortHaulInKgCo2e`|CH4/Passenger-mile for Short-Haul (kg CO2e)|double| | |18|7|
|`Co2PsgrKmLongHaulInKg`|CO2/Passenger-km for Long-Haul (kg)|double| | |18|7|
|`Co2PsgrKmMediumHaulInKg`|CO2/Passenger-km for Medium-Haul (kg)|double| | |18|7|
|`Co2PsgrKmShortHaulInKg`|CO2/Passenger-km for Short-Haul (kg)|double| | |18|7|
|`Co2PsgrMileLongHaulInKg`|CO2/Passenger-mile for Long-Haul (kg)|double| | |18|7|
|`Co2PsgrMileMediumHaulInKg`|CO2/Passenger-mile for Medium-Haul (kg)|double| | |18|7|
|`Co2PsgrMileShortHaulInKg`|CO2/Passenger-mile for Short-Haul (kg)|double| | |18|7|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DistanceUnit`|Distance Unit|picklist| |255| | |
|`EmissionFactorDataSource`|Emissions Factor Data Source|textarea| |32000| | |
|`EmissionFactorUpdateYear`|Emissions Factor Update Year|picklist| |255| | |
|`ExternalIdentifier`|External Identifier|string| |255| | |
|`Id`|Air Travel Emissions Factor ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LongHaulMinimumDistance`|Long-Haul Minimum Distance|double| | |18|1|
|`MediumHaulMaximumDistance`|Medium-Haul Maximum Distance|double| | |18|1|
|`N2oPsgrKmLongHaulInKgCo2e`|N2O/Passenger-km for Long-Haul (kg CO2e)|double| | |18|7|
|`N2oPsgrKmMediumHaulInKgCo2e`|N2O/Passenger-km for Medium-Haul (kg CO2e)|double| | |18|7|
|`N2oPsgrKmShortHaulInKgCo2e`|N2O/Passenger-km for Short-Haul (kg CO2e)|double| | |18|7|
|`N2oPsgrMileLongHaulInKgCo2e`|N2O/Passenger-mile for Long-Haul (kg CO2e)|double| | |18|7|
|`N2oPsgrMileMediumHaulInKgCo2e`|N2O/Passenger-mile for Medium-Haul (kg CO2e)|double| | |18|7|
|`N2oPsgrMileShortHaulInKgCo2e`|N2O/Passenger-mile for Short-Haul (kg CO2e)|double| | |18|7|
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ReferenceDataLoadLogId`|Reference Data Load Log ID|reference| |18| | |
|`ShortHaulMaximumDistance`|Short-Haul Maximum Distance|double| | |18|1|
|`SystemModstamp`|System Modstamp|datetime| | | | |

## AirTravelEmssnFctrFeed

Feed tracking for AirTravelEmssnFctr.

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

## AirTravelEmssnFctrHistory

History for tracked fields of AirTravelEmssnFctr.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AirTravelEmssnFctrId`|Air Travel Emissions Factor ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Air Travel Emissions Factor History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## AirTravelEmssnFctrShare

Sharing for AirTravelEmssnFctr.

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


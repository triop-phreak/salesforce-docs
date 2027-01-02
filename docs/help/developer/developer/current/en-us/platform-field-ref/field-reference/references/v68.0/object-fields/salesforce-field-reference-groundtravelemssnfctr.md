---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c9f6a3c0543db5c3e9a4808906df8b66088539360a3626b7dc1632928d2e7c6c
title: GroundTravelEmssnFctr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-groundtravelemssnfctr.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-groundtravelemssnfctr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 711d8a73aaf5cb943d408ddb0816d91ae2b32dff8986230e82feed7efb675162
products:
  - Salesforce Platform
---

# GroundTravelEmssnFctr

Represents the emissions factors for scope 3 ground travel.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see GroundTravelEmssnFctr in the *Net Zero Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyCode`|Currency Code|picklist| |255| | |
|`DistanceUnit`|Distance Unit|picklist| |255| | |
|`EmissionFactorDataSource`|Emissions Factor Data Source|textarea| |32000| | |
|`EmissionFactorUpdateYear`|Emissions Factor Update Year|picklist| |255| | |
|`ExternalIdentifier`|External Identifier|string| |255| | |
|`Id`|Ground Travel Emissions Factor ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PersCarEmssnInKgCo2eDstnUnit`|Personal Car Emissions (kg CO2e/Distance Unit)|double| | |18|7|
|`ReferenceDataLoadLogId`|Reference Data Load Log ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TaxiEmssnInKgCo2eDstnUnit`|Taxi Emissions (kg CO2e/Distance Unit)|double| | |18|7|
|`TaxiRateForDstnUnit`|Taxi Rate (Cost/Distance Unit)|double| | |18|2|
|`TrainEmssnInKgCo2eDstnUnit`|Train Emissions (kg CO2e/Distance Unit)|double| | |18|7|
|`TrainRateForDstnUnit`|Train Rate (Cost/Distance Unit)|double| | |18|2|

## GroundTravelEmssnFctrFeed

Feed tracking for GroundTravelEmssnFctr.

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

## GroundTravelEmssnFctrHistory

History for tracked fields of GroundTravelEmssnFctr.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`GroundTravelEmssnFctrId`|Ground Travel Emissions Factor ID|reference| |18| | |
|`Id`|Ground Travel Emissions Factor History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## GroundTravelEmssnFctrShare

Sharing for GroundTravelEmssnFctr.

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


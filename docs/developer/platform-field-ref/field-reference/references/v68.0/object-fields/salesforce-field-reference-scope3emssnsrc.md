---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c00381851acec24092ee97a5b8cbdaa8ef40c3bfedfa7842da4fe3340d1bf660
title: Scope3EmssnSrc
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-scope3emssnsrc.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-scope3emssnsrc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 89c284d8173ab9d3a77728fa4208d8b112c7e35adb3e59a760d3573b5aaefb1e
products:
  - Salesforce Platform
---

# Scope3EmssnSrc

Represents scope 3 activities that are the source of greenhouse gas emissions.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see Scope3EmssnSrc in the *Net Zero Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AirTravelEmssnFctrId`|Air Travel Emissions Factor ID|reference| |18| | |
|`BusinessRegion`|Business Region|picklist| |40| | |
|`City`|City|string| |255| | |
|`Country`|Country|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |32000| | |
|`FrgtHaulingEmssnFctrId`|Freight Hauling Emissions Factor ID|reference| |18| | |
|`GroundTravelEmssnFctrId`|Ground Travel Emissions Factor ID|reference| |18| | |
|`HotelStayEmssnFctrId`|Hotel Stay Emissions Factor ID|reference| |18| | |
|`Id`|Scope 3 Emissions Source ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ParentEmissionSourceId`|Scope 3 Emissions Source ID|reference| |18| | |
|`PostalCode`|Postal Code|string| |20| | |
|`RentalCarEmssnFctrId`|Rental Car Emissions Factor ID|reference| |18| | |
|`Scope3EmissionSourceType`|Scope 3 Emissions Source Type|string| |255| | |
|`State`|State|string| |128| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## Scope3EmssnSrcFeed

Feed tracking for Scope3EmssnSrc.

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

## Scope3EmssnSrcHistory

History for tracked fields of Scope3EmssnSrc.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Scope 3 Emissions Source History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`Scope3EmssnSrcId`|Scope 3 Emissions Source ID|reference| |18| | |

## Scope3EmssnSrcShare

Sharing for Scope3EmssnSrc.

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


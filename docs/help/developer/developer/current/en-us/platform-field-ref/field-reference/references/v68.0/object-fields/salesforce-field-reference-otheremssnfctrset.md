---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7230a884112da1a641c586066f74045b45499fca2ebaa6d22f8d5ab84ad84e5a
title: OtherEmssnFctrSet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-otheremssnfctrset.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-otheremssnfctrset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae9f60e482ae7a299fc7a20e7a8d2c9856404ec5bd3713938d17c4d331ca9dd5
products:
  - Salesforce Platform
---

# OtherEmssnFctrSet

Represents a collection of emissions and conversion factors for various data types and sources that are neither the electricity grid nor scope 3 data types.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see OtherEmssnFctrSet in the *Net Zero Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Ch4GlblWarmingPot`|CH4 Global Warming Potential|double| | |10|0|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EmissionFactorDataSource`|Emissions Factor Data Source|textarea| |32000| | |
|`EmissionFactorUpdateYear`|Emissions Factor Update Year|picklist| |255| | |
|`ExternalIdentifier`|External Identifier|string| |255| | |
|`Id`|Other Emissions Factor Set ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`N2oGlblWarmingPot`|N2O Global Warming Potential|double| | |10|0|
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ReferenceDataLoadLogId`|Reference Data Load Log ID|reference| |18| | |
|`RefrigerantLeakageRtInKgItKwh`|Data Center Refrigerant Leakage Rate (kg/IT kWh)|double| | |18|10|
|`RefrigerantLeakageRtInKgM2`|Refrigerant Leakage Rate (kg/m2)|double| | |18|8|
|`RefrigerantLeakageRtInKgSqft`|Refrigerant Leakage Rate (kg/sqft)|double| | |18|8|
|`SystemModstamp`|System Modstamp|datetime| | | | |

## OtherEmssnFctrSetFeed

Feed tracking for OtherEmssnFctrSet.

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

## OtherEmssnFctrSetHistory

History for tracked fields of OtherEmssnFctrSet.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Other Emissions Factor Set History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`OtherEmssnFctrSetId`|Other Emissions Factor Set ID|reference| |18| | |

## OtherEmssnFctrSetShare

Sharing for OtherEmssnFctrSet.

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


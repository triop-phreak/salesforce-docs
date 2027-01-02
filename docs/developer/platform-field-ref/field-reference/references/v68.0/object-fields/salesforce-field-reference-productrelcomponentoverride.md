---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2108dd2b8a5483028ca8e4a968475cddf7547d6ecf63297258d40601a640f304
title: ProductRelComponentOverride
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-productrelcomponentoverride.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-productrelcomponentoverride.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9c39ff27aeae8999111c12c7883b4c8b0439a4d8cf6d538358a1d0b9f4e3628c
products:
  - Salesforce Platform
---

# ProductRelComponentOverride

Represents the cardinality overrides for product components in a bundle. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ProductRelComponentOverride in the *Product Catalog Management Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DoesBundlePriceIncludeChild`|Price includes component|boolean| | | | |
|`Id`|Product Related Component Override ID|id| |18| | |
|`IsComponentRequired`|Require this component|boolean| | | | |
|`IsDefaultComponent`|Include component by default|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsExcluded`|Exclude|boolean| | | | |
|`IsQuantityEditable`|Allow quantity changes|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MaxQuantity`|Max Quantity|double| | |18|2|
|`MinQuantity`|Min Quantity|double| | |18|2|
|`Name`|Name|string| |255| | |
|`OverrideContextId`|Override Context ID|reference| |18| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ProductRelatedComponentId`|Product Related Component ID|reference| |18| | |
|`Quantity`|Quantity|double| | |18|2|
|`QuantityScaleMethod`|Quantity Scaling Method|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UnitOfMeasureId`|Unit of Measure ID|reference| |18| | |

## ProductRelComponentOverrideFeed

Feed tracking for ProductRelComponentOverride.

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
|`LinkUrl`|Link URL|url| |1000| | |
|`NetworkScope`|Network Scope|picklist| |40| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |
|`Visibility`|Visibility|picklist| |40| | |

## ProductRelComponentOverrideHistory

History for tracked fields of ProductRelComponentOverride.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Product Related Component Override History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ProductRelComponentOverrideId`|Product Related Component Override ID|reference| |18| | |

## ProductRelComponentOverrideShare

Sharing for ProductRelComponentOverride.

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


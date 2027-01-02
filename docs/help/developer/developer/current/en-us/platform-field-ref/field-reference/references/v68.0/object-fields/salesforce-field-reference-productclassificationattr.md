---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d575e8d8fd9fdb9b58e284b3b12a91bc82ec2842ef147b53101035831b1522e7
title: ProductClassificationAttr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-productclassificationattr.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-productclassificationattr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e7ecbbf1a0b383949b293fd9f015a0b9290fbf80066a6beebcee654e63d2867
products:
  - Salesforce Platform
---

# ProductClassificationAttr

Represents the relationship between a product classification and its attributes. This is the default configuration for products based on the product classification. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ProductClassificationAttr in the *Product Catalog Management Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AttributeCategoryId`|Attribute Category ID|reference| |18| | |
|`AttributeDefinitionId`|Attribute Definition ID|reference| |18| | |
|`AttributeNameOverride`|Attribute Name Override|string| |255| | |
|`CategorySequence`|Category Sequence|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DefaultValue`|Default Value|string| |255| | |
|`Description`|Description|textarea| |32000| | |
|`DisplayType`|Display Type|picklist| |255| | |
|`HelpText`|Help Text|textarea| |32000| | |
|`Id`|Product Classification Attribute ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsHidden`|Is Hidden|boolean| | | | |
|`IsPriceImpacting`|Is Price Impacting|boolean| | | | |
|`IsReadOnly`|Is Read Only|boolean| | | | |
|`IsRequired`|Is Required|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MaximumCharacterCount`|Maximum Character Count|int|9| | | |
|`MaximumValue`|Maximum Value|string| |255| | |
|`MinimumCharacterCount`|Minimum Character Count|int|9| | | |
|`MinimumValue`|Minimum Value|string| |255| | |
|`Name`|Name|string| |255| | |
|`OverriddenInheritedAttributeId`|Product Classification Attribute ID|reference| |18| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ProductClassificationId`|Product Classification ID|reference| |18| | |
|`Sequence`|Sequence|int|9| | | |
|`Status`|Status|picklist| |255| | |
|`StepValue`|Step Value|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UnitOfMeasureId`|Unit of Measure ID|reference| |18| | |
|`ValueDescription`|Value Description|textarea| |32000| | |

## ProductClassificationAttrFeed

Feed tracking for ProductClassificationAttr.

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

## ProductClassificationAttrHistory

History for tracked fields of ProductClassificationAttr.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Product Classification Attribute History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ProductClassificationAttrId`|Product Classification Attribute ID|reference| |18| | |

## ProductClassificationAttrShare

Sharing for ProductClassificationAttr.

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


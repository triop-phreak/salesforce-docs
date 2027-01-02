---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 95974e858f3aab3dfb00c807df50d1a6d581acb93e7edada761b8eff0b940aa3
title: DocumentTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-documenttemplate.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-documenttemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ea407decad7d14f2632b366f31a2f2e8ded167890dd68d436de1e2a113ea84b
products:
  - Salesforce Platform
---

# DocumentTemplate

Represents information about dynamic document generation. This object is available in API version 56.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see DocumentTemplate in the *Agentforce Life Sciences Developer Guide* and *Salesforce Contracts Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ContextDefinitionName`|Context Definition Name|string| |255| | |
|`ContextFilterName`|Context Filter Name|string| |255| | |
|`ContextMappingName`|Context Mapping Name|string| |255| | |
|`ContextTransformationName`|Context Transformation Name|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`CustomClassName`|Custom Class Name|string| |80| | |
|`DefaultFontStyle`|Default Font Style|textarea| |32768| | |
|`DocumentConversionResourceName`|Document Conversion Resource Name|string| |255| | |
|`DocumentGenerationMechanism`|Document Generation Mechanism|picklist| |255| | |
|`ExtractOmniDataTransformName`|Extract Omni Data Transform Name|string| |255| | |
|`GlobalKey`|Global Key|string| |255| | |
|`HasBatchableSection`|Batchable Section Available|boolean| | | | |
|`Id`|Document Template ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsSectionProcessed`|Section Processed|boolean| | | | |
|`LastEmbeddedTmplSectionKey`|Last Embedded Template Section Key|string| |4| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MapperOmniDataTransformName`|Mapper Omni Data Transform Name|string| |255| | |
|`Name`|Name|string| |80| | |
|`Namespace`|Namespace|string| |20| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`SectionHeaderFontStyle`|Section Header Font Style|textarea| |32768| | |
|`SectionHeaderFontStyleValue`|Section Header Font Style Value|textarea| |32768| | |
|`ShouldDisplayUnmappedToken`|Display Unmapped Token|boolean| | | | |
|`ShouldExtractEmbeddedTmplToken`|Extract Embedded Template Token|boolean| | | | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TargetTokenItemObject`|Target Token Item Object|multipicklist| |4099|0| |
|`TargetTokenObject`|Target Token Object|multipicklist| |4099|0| |
|`TokenList`|Token List|textarea| |131072| | |
|`TokenMappingMethodType`|Token Mapping Method Type|picklist| |255| | |
|`TokenMappingType`|Token Mapping Type|picklist| |255| | |
|`Type`|Type|picklist| |255| | |
|`UniqueName`|Unique Name|string| |100| | |
|`UsageType`|Usage Type|picklist| |255| | |
|`VersionNumber`|Version|int|9| | | |
|`XmlRelationshipMetadata`|Xml Relationship Metadata|textarea| |131072| | |

## DocumentTemplateFeed

Feed tracking for DocumentTemplate.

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

## DocumentTemplateHistory

History for tracked fields of DocumentTemplate.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`DocumentTemplateId`|Document Template ID|reference| |18| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Document Template History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## DocumentTemplateShare

Sharing for DocumentTemplate.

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


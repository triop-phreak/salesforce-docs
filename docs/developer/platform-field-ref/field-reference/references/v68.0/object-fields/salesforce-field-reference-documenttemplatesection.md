---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dff21de6f15eea10f6deeaaaeace42b9e963d0bb6df350fcb1975cb03778d36c
title: DocumentTemplateSection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-documenttemplatesection.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-documenttemplatesection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 48468239ba56e597a7eb86d0d92c307645a95622c612df1d5854ac7106e9b51c
products:
  - Salesforce Platform
---

# DocumentTemplateSection

Represents a section in a document template. A document template section can be a clause, image, context, embedded template, or signature. This object is available in API version 52.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see DocumentTemplateSection in the *Salesforce Contracts Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessType`|Access Type|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DisplayConditionExpression`|Display Condition Expression|textarea| |131072| | |
|`DocumentTemplateId`|Document Template ID|reference| |18| | |
|`EmbeddedDocumentTemplateId`|Document Template ID|reference| |18| | |
|`EmbeddedKey`|Embedded Key|string| |4| | |
|`HasSectionNumberReset`|Reset Section Number|boolean| | | | |
|`Id`|Document Template Section ID|id| |18| | |
|`IsBatchable`|Batchable|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsDisplayOnNewPage`|Display on New Page|boolean| | | | |
|`IsNewLineAfterSectionEnabled`|Add New Line After Section|boolean| | | | |
|`IsSectionNumberDisplayEnabled`|Section Number Display|boolean| | | | |
|`IsTableHeaderRepeatable`|Table Header Repeatable|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`ReferenceClassName`|Reference Class Name|string| |255| | |
|`SectionContent`|Section Content|textarea| |131072| | |
|`SectionSequenceNumber`|Section Sequence Number|double| | |18|0|
|`SectionType`|Section Type|picklist| |255| | |
|`SectionTypeItemFontStyle`|Section Type Item Font Style|textarea| |32768| | |
|`SectionTypeItemFontValue`|Section Type Item Font Style Value|textarea| |32768| | |
|`SectionTypeSignatureContent`|Section Type Signature Content|textarea| |32768| | |
|`ShouldDisplayHeaderContentInline`|Display Header Content Inline|boolean| | | | |
|`ShouldDisplayHeaderName`|Display Header Name|boolean| | | | |
|`ShouldGenerateEmbeddedKey`|Generate Embedded Key|boolean| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TokenList`|Token List|textarea| |131072| | |
|`TotalSectionConditionCount`|Total Section Condition Count|int|9| | | |

## DocumentTemplateSectionFeed

Feed tracking for DocumentTemplateSection.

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

## DocumentTemplateSectionHistory

History for tracked fields of DocumentTemplateSection.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`DocumentTemplateSectionId`|Document Template Section ID|reference| |18| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Document Template Section History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |


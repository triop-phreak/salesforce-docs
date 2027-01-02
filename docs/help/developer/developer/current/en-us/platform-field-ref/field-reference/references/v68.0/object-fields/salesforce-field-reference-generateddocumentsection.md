---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 026bbdd5f4fecc88b3711f047276242571a694f9c3de376838ca88ca9df82f3d
title: GeneratedDocumentSection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-generateddocumentsection.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-generateddocumentsection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2cce1c1ae2d4747a87e216fc8c9dc2e02a081a5cdd4c5ab6b99805a9afb6c907
products:
  - Salesforce Platform
---

# GeneratedDocumentSection

Represents a section of a generated document. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see GeneratedDocumentSection in the *Salesforce Contracts Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DisplayHeaderFontStyle`|Display Header Font Style|textarea| |131072| | |
|`DocumentTemplateSectionId`|Document Template Section ID|reference| |18| | |
|`GeneratedDocumentId`|Generated Document ID|reference| |18| | |
|`Id`|Generated Document Section ID|id| |18| | |
|`IsBeginSplitSection`|Begin Split Section|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsEndSplitSection`|End Split Section|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`SectionContent`|Section Content|textarea| |131072| | |
|`SectionOrder`|Section Order|double| | |4|0|
|`SectionTypeSignatureContent`|Section Type Signature Content|textarea| |32768| | |
|`SplitSectionSequenceNumber`|Split Section Sequence Number|double| | |18|0|
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TemplateSectionContent`|Template Section Content|textarea| |131072| | |
|`TokenList`|Token List|textarea| |131072| | |
|`XmlContent`|XML Content|textarea| |131072| | |

## GeneratedDocumentSectionFeed

Feed tracking for GeneratedDocumentSection.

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

## GeneratedDocumentSectionHistory

History for tracked fields of GeneratedDocumentSection.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`GeneratedDocumentSectionId`|Generated Document Section ID|reference| |18| | |
|`Id`|Generated Document Section History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |


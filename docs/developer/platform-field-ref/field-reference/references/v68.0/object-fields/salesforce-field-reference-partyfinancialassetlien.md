---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6298d947d0fadc8402d9acb3da58bb3966b24fd7870f5e7b85cd59c5a60fcb69
title: PartyFinancialAssetLien
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-partyfinancialassetlien.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-partyfinancialassetlien.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f7ec0a8236a007982cc05177e400d458b0b6d3fd527d7340bd48bb3b32bbb609
products:
  - Salesforce Platform
---

# PartyFinancialAssetLien

Represents information about the lien of the financial asset owned by an individual or account. This object is available in API version 61.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see PartyFinancialAssetLien in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EstablishmentDate`|Establishment Date|datetime| | | | |
|`ExternalIdentifier`|External Identifier|string| |255| | |
|`Id`|Party Financial Asset Lien ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LienAmount`|Lien Amount|currency| | |18|2|
|`LienHolder`|Lien Holder|string| |255| | |
|`MaturityDate`|Maturity Date|date| | | | |
|`Name`|Name|string| |255| | |
|`PartyFinancialAssetId`|Party Financial Asset ID|reference| |18| | |
|`PerfectionDate`|Perfection Date|datetime| | | | |
|`Position`|Position|picklist| |40| | |
|`ReleaseDate`|Release Date|datetime| | | | |
|`Status`|Status|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## PartyFinancialAssetLienFeed

Feed tracking for PartyFinancialAssetLien.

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
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |

## PartyFinancialAssetLienHistory

History for tracked fields of PartyFinancialAssetLien.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Party Financial Asset Lien History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`PartyFinancialAssetLienId`|Party Financial Asset Lien ID|reference| |18| | |


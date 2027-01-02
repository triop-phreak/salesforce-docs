---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d0bdc54783785e4aab41a3ac6a2403d7de94a34dec90c26b458b1f3019f2cc8
title: ApplicationFormTerm
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-applicationformterm.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-applicationformterm.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb34046761b2eb3967ac2b6d952dc40e4f908e2efa0385754e3fe12e037ba661
products:
  - Salesforce Platform
---

# ApplicationFormTerm

Represents the terms associated with an application form for a loan or a lease. This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ApplicationFormTerm in the *Financial Services Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApplicationFormId`|Application Form ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EffectiveEndDate`|Effective End Date|date| | | | |
|`EffectiveStartDate`|Effective Start Date|date| | | | |
|`Id`|Application Form Term ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`ReferenceRecordId`|Reference Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TermDetail`|Term Detail|textarea| |255| | |
|`TermId`|Term ID|reference| |18| | |

## ApplicationFormTermFeed

Feed tracking for ApplicationFormTerm.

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
|`NetworkScope`|Network Scope|picklist| |40| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |
|`Visibility`|Visibility|picklist| |40| | |

## ApplicationFormTermHistory

History for tracked fields of ApplicationFormTerm.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApplicationFormTermId`|Application Form Term ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Application Form Term History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |


---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a092561394304ca9a16ce1356956e0c62a4b18a051d7368504bf4a4ab0b094bb
title: CoverageBenefitItemLimit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-coveragebenefititemlimit.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-coveragebenefititemlimit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef50dcda3d3b6c5db8391e8a999daa8e69be856f613b6196c3ba2606edec584c
products:
  - Salesforce Platform
---

# CoverageBenefitItemLimit

Allows you to track details associated with a specific benefit as it relates to expenditures, limits, coverage levels, eligibility, and exclusion. This object is available in API version 53.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see CoverageBenefitItemLimit in the *Agentforce Health Developer Guide* and *Agentforce Life Sciences Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AllowedLimit`|Allowed Limit|string| |255| | |
|`AllowedQuantity`|Allowed Quantity|double| | |18|0|
|`AllowedQuantityUnitId`|Unit of Measure ID|reference| |18| | |
|`AppliedLimit`|Applied Limit|string| |255| | |
|`AppliedQuantity`|Applied Quantity|double| | |18|0|
|`AppliedQuantityUnitId`|Unit of Measure ID|reference| |18| | |
|`CareLimitTypeId`|Care Limit Type ID|reference| |18| | |
|`CoverageBenefitItemId`|Coverage Benefit Item ID|reference| |18| | |
|`CoverageLevel`|Coverage Level|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Coverage Benefit Item Limit ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LimitNotes`|Limit Notes|textarea| |32000| | |
|`Name`|Coverage Benefit Item Limit Name|string| |255| | |
|`NetworkType`|Network Type|picklist| |255| | |
|`PriorityOrder`|Priority Order|double| | |18|0|
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TermType`|Term Type|picklist| |40| | |

## CoverageBenefitItemLimitFeed

Feed tracking for CoverageBenefitItemLimit.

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

## CoverageBenefitItemLimitHistory

History for tracked fields of CoverageBenefitItemLimit.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CoverageBenefitItemLimitId`|Coverage Benefit Item Limit ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Coverage Benefit Item Limit History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |


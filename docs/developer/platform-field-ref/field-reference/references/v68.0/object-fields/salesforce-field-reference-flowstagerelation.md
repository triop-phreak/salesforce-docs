---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ed9dfce8912ea3a9fc47e33e26e52bd0006b8238e9217c9af1b974c50b67c41b
title: FlowStageRelation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-flowstagerelation.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-flowstagerelation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1cb55147fe3a12f58dcd11b82a3e1d53ec75d0565316b67e75c8a9348beeac9d
products:
  - Salesforce Platform
---

# FlowStageRelation

Represents a relationship between a paused flow interview and its stages. When a flow interview is paused, Salesforce creates a FlowStageRelation record for each stage that’s set to the $Flow.CurrentStage or $Flow.ActiveStages global variable. Available in API version 43.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [FlowStageRelation](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_flowstagerelation.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`FlexIndex`|Flex Index|string| |255| | |
|`Id`|Flow Interview Stage Relation ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`ParentId`|Flow Interview ID|reference| |18| | |
|`StageLabel`|Stage Label|string| |1000| | |
|`StageOrder`|Stage Order|int|9| | | |
|`StageType`|Stage Type|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |


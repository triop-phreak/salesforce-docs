---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ee4e3c6128fd3889b854610e20f5d79f576472e050277d11ae1bed4fa42c2c0
title: KnowledgeArticleViewStat
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-knowledgearticleviewstat.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-knowledgearticleviewstat.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fb001980b7e160ecef99f680a2e6068f514e8a933a0b1ccd4443babd1574a7ac
products:
  - Salesforce Platform
---

# KnowledgeArticleViewStat

Provides certain statistics related to the number of views for the specified article across all article types. The view count statistics are for published and archived articles only. View counts for draft articles aren’t tracked. This object is read-only and available in API version 20.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [KnowledgeArticleViewStat](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_knowledgearticleviewstat.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Channel`|Channel|picklist| |40| | |
|`Id`|View Stat ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NormalizedScore`|Score|double| | |18|4|
|`ParentId`|Knowledge Article ID|reference| |18| | |
|`ViewCount`|Total Views|int|9| | | |


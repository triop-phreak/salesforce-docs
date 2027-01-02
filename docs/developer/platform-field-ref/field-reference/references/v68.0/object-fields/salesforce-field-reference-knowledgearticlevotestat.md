---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc130cc8c3627f8936e14d6f03414c5210d4577c7e3fd1b0ecbb16586f047e9d
title: KnowledgeArticleVoteStat
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-knowledgearticlevotestat.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-knowledgearticlevotestat.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc6274ab0e5466ffc594302491fcea0741de50a568b4549bcac539ea30c6f2f7
products:
  - Salesforce Platform
---

# KnowledgeArticleVoteStat

Provides the weighted rating for the specified article on a scale of 1 to 5 across all article types. This object is read-only and available in API version 20.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [KnowledgeArticleVoteStat](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_knowledgearticlevotestat.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Channel`|Channel|picklist| |40| | |
|`Id`|Vote Stat ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NormalizedScore`|Score|double| | |18|4|
|`ParentId`|Knowledge Article ID|reference| |18| | |


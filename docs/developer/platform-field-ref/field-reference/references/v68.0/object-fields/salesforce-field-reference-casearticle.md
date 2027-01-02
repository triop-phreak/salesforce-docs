---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cc8b1dec36bbeb0cf16967aa106a2d3cf5417b2fb10a9c9f4885e46a41aa7909
title: CaseArticle
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-casearticle.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-casearticle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16137f884b50e9c4585b52eae9b7da04390f9cc43a69a45f423f36e4bdc3bf79
products:
  - Salesforce Platform
---

# CaseArticle

Represents the association between a Case and a KnowledgeArticle. This object is available in API version 20.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CaseArticle](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_casearticle.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ArticleLanguage`|Language|picklist| |40| | |
|`ArticleVersionNumber`|Version Number|int|6| | | |
|`CaseId`|Case ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Case Article ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsSharedByEmail`|Is Shared by Email|boolean| | | | |
|`KnowledgeArticleId`|Article ID|reference| |18| | |
|`KnowledgeArticleVersionId`|Knowledge Article Version ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |


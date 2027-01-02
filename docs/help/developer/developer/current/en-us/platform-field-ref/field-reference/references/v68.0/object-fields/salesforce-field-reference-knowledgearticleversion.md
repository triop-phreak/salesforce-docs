---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d0cabf3055395ad5f3487f7df849eeaa4ed0e3e54082d8999c4a03904161443
title: KnowledgeArticleVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-knowledgearticleversion.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-knowledgearticleversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 545156ba53aa7b3c8c47f162694c0fc49bdea45157bcb5d4b3a466922e1c635e
products:
  - Salesforce Platform
---

# KnowledgeArticleVersion

Provides a global view of standard article fields across all types of articles depending on their version. This object is available in API version 18.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [KnowledgeArticleVersion](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_knowledgearticleversion.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ArchivedById`|User ID|reference| |18| | |
|`ArchivedDate`|Archived Date|datetime| | | | |
|`ArticleArchivedById`|User ID|reference| |18| | |
|`ArticleArchivedDate`|Article Archived Date|datetime| | | | |
|`ArticleCaseAttachCount`|Article Case Association Count|int|9| | | |
|`ArticleCreatedById`|User ID|reference| |18| | |
|`ArticleCreatedDate`|Article Created Date|datetime| | | | |
|`ArticleMasterLanguage`|Article Primary Language|picklist| |40| | |
|`ArticleNumber`|Article Number|string| |30| | |
|`ArticleTotalViewCount`|Article Total View Count|int|9| | | |
|`ArticleType`|Article Type|picklist| |40| | |
|`AssignedById`|User ID|reference| |18| | |
|`AssignedToId`|Assigned To|reference| |18| | |
|`AssignmentDate`|Assignment Date|datetime| | | | |
|`AssignmentDueDate`|Assignment Due Date|datetime| | | | |
|`AssignmentNote`|Assignment Note|textarea| |1000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ExternalRef`|External Reference|string| |255| | |
|`ExternalSourceId`|External Knowledge Connector ID|reference| |18| | |
|`ExternalUrl`|External URL|url| |2400| | |
|`FirstPublishedDate`|First Published Date|datetime| | | | |
|`Id`|Knowledge Article Version ID|id| |18| | |
|`IsDeleted`|Is Deleted|boolean| | | | |
|`IsExternalData`|Is External Data|boolean| | | | |
|`IsLatestVersion`|Is Latest Version|boolean| | | | |
|`IsVisibleInApp`|Visible In Internal App|boolean| | | | |
|`IsVisibleInCsp`|Visible to Customer|boolean| | | | |
|`IsVisibleInPkb`|Visible In Public Knowledge Base|boolean| | | | |
|`IsVisibleInPrm`|Visible to Partner|boolean| | | | |
|`KnowledgeArticleId`|Knowledge Article ID|reference| |18| | |
|`KnowledgeGenerationSrc`|Knowledge Generation Source|picklist| |40| | |
|`Language`|Language|picklist| |40| | |
|`LargeLanguageModel`|Large Language Model|string| |100| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastPublishedDate`|Last Published Date|datetime| | | | |
|`MigratedToFromArticleVersion`|Mapping info between old Article Version and migrated Article Version|string| |15| | |
|`NextReviewDate`|Next Review Date|datetime| | | | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PublishStatus`|Publication Status|picklist| |40| | |
|`SourceId`|Source|reference| |18| | |
|`Summary`|Summary|textarea| |1000| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`UrlName`|URL Name|string| |255| | |
|`ValidationStatus`|Validation Status|picklist| |255| | |
|`VersionNumber`|Version Number|int|6| | | |

## KnowledgeArticleVersionHistory

Enables read-only access to the full history of an article. This object is available in API version 25.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [KnowledgeArticleVersionHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_knowledgearticleversionhistory.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`EventType`|Event Type|picklist| |40| | |
|`FieldName`|Custom Field Definition ID|picklist| |255| | |
|`Id`|Entity Version History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Language|picklist| |40| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ParentId`|Knowledge Article ID|reference| |18| | |
|`ParentSobjectType`|Parent SObject Type Name|picklist| |40| | |
|`VersionId`|Version ID|reference| |18| | |
|`VersionNumber`|Version Number|int|6| | | |


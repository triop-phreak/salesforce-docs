---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 265d9773126e0b0a9476576951a249c2bb6f15f368f10b8760a5ec026eb764f9
title: Knowledge__kav
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-knowledge__kav.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-knowledge__kav.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df8ec96c945949df1132bdaa63d5b8c60ef571489ae408a1c993bbcb2be2dd49
products:
  - Salesforce Platform
---

# Knowledge__kav

Provides access to the concrete object that represents a Knowledge article version. This object is available in API version 39.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Knowledge__kav](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_knowledge__kav.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Answer__c`|Answer|textarea| |32768| | |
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
|`Details__c`|Details|textarea| |32768| | |
|`ExternalContent__c`|ExternalContent|textarea| |32768| | |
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
|`Question__c`|Question|textarea| |131072| | |
|`RecordTypeId`|Record Type ID|reference| |18| | |
|`SourceId`|Source|reference| |18| | |
|`Summary`|Summary|textarea| |1000| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`UrlName`|URL Name|string| |255| | |
|`ValidationStatus`|Validation Status|picklist| |255| | |
|`VersionNumber`|Version Number|int|6| | | |


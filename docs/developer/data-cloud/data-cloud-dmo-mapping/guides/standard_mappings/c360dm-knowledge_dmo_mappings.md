---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e5c1a79e83495c5f57341df80be6436ab1840fed36248822f0df76566c92a9b7
title: Knowledge DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-knowledge_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-knowledge_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c05862d8248e1975cf39435bb9fccb58c58a82d82824018b2865a797b7a8cb2
products:
  - Data 360
---
# Knowledge DLO Mappings

The Knowledge object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Knowledge](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Knowledge_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the KnowledgeArticleVersion DMO Object
The Knowledge DLO is mapped to the [KnowledgeArticleVersion DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-knowledgearticleversiondmo-dmo.md).


![Mapping diagram for Knowledge DLO to KnowledgeArticleVersion DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Knowledge_to_KnowledgeArticleVersionDmo_def_v3.svg '{"class": "image-lg"}')
* The Knowledge DLO field **CreatedById** maps to the KnowledgeArticleVersion DMO Object **CreatedById** field.
* The Knowledge DLO field **Title** maps to the KnowledgeArticleVersion DMO Object **NameInterfaceField** field.
* The Knowledge DLO field **KnowledgeArticleId** maps to the KnowledgeArticleVersion DMO Object **KnowledgeArticleId** field.
* The Knowledge DLO field **Summary** maps to the KnowledgeArticleVersion DMO Object **Description** field.
* The Knowledge DLO field **ArticleNumber** maps to the KnowledgeArticleVersion DMO Object **ArticleNumber** field.
* The Knowledge DLO field **Language** maps to the KnowledgeArticleVersion DMO Object **Language** field.
* The Knowledge DLO field **DataSource** maps to the KnowledgeArticleVersion DMO Object **DataSourceId** field.
* The Knowledge DLO field **NextReviewDate** maps to the KnowledgeArticleVersion DMO Object **NextReviewDateTime** field.
* The Knowledge DLO field **PublishStatus** maps to the KnowledgeArticleVersion DMO Object **KnowledgePublicationStatus** field.
* The Knowledge DLO field **UrlName** maps to the KnowledgeArticleVersion DMO Object **Url** field.
* The Knowledge DLO field **IsVisibleInPkb** maps to the KnowledgeArticleVersion DMO Object **IsVisibleInPublicKnowledgeBase** field.
* The Knowledge DLO field **DataSourceObject** maps to the KnowledgeArticleVersion DMO Object **DataSourceObjectId** field.
* The Knowledge DLO field **LastModifiedDate** maps to the KnowledgeArticleVersion DMO Object **LastModifiedDate** field.
* The Knowledge DLO field **IsLatestVersion** maps to the KnowledgeArticleVersion DMO Object **IsLatestVersion** field.
* The Knowledge DLO field **IsVisibleInPrm** maps to the KnowledgeArticleVersion DMO Object **IsVisibleToPartner** field.
* The Knowledge DLO field **IsVisibleInApp** maps to the KnowledgeArticleVersion DMO Object **IsVisibleInApp** field.
* The Knowledge DLO field **Id** maps to the KnowledgeArticleVersion DMO Object **Id** field.
* The Knowledge DLO field **IsVisibleInCsp** maps to the KnowledgeArticleVersion DMO Object **IsVisibleToCustomer** field.
* The Knowledge DLO field **FirstPublishedDate** maps to the KnowledgeArticleVersion DMO Object **FirstPublishedDateTime** field.
* The Knowledge DLO field **ArticleMasterLanguage** maps to the KnowledgeArticleVersion DMO Object **PrimaryLanguage** field.
* The Knowledge DLO field **VersionNumber** maps to the KnowledgeArticleVersion DMO Object **VersionNumber** field.
* The Knowledge DLO field **CreatedDate** maps to the KnowledgeArticleVersion DMO Object **CreatedDate** field.

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e2c9472eb6b7a855d04849da9efaf4fed203b70f252972b3aa053edd1767fcee
title: Knowledge__DataCategorySelection DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-knowledge__datacategoryselection_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-knowledge__datacategoryselection_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e7c273d6028d3e474bf104ec4ce5b3dd64cfb332d073862f674a16a48cc624dc
products:
  - Data 360
---
# Knowledge__DataCategorySelection DLO Mappings

The Knowledge__DataCategorySelection object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Knowledge__DataCategorySelection](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Knowledge__DataCategorySelection_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the KnowledgeArticleCategory DMO Object
The Knowledge__DataCategorySelection DLO is mapped to the [KnowledgeArticleCategory DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-knowledgearticlecategorydmo-dmo.md).


![Mapping diagram for Knowledge__DataCategorySelection DLO to KnowledgeArticleCategory DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Knowledge__DataCategorySelection_to_KnowledgeArticleCategoryDmo_def_v3.svg '{"class": "image-lg"}')
* The Knowledge__DataCategorySelection DLO field **Id** maps to the KnowledgeArticleCategory DMO Object **Id** field.
* The Knowledge__DataCategorySelection DLO field **ParentId** maps to the KnowledgeArticleCategory DMO Object **KnowledgeArticleVersionId** field.
* The Knowledge__DataCategorySelection DLO field **DataCategoryId** maps to the KnowledgeArticleCategory DMO Object **CategoryId** field.

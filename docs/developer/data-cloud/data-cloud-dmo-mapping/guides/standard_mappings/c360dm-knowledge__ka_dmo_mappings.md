---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6f8d64853691e72f27a1fd46bfd95cd24e1f062cdef1e84fe0ed09063fd80953
title: Knowledge__ka DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-knowledge__ka_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-knowledge__ka_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 242f5d83d250e3fee020682427e9c2fdde988ae3b15102852a86de015b309e26
products:
  - Data 360
---
# Knowledge__ka DLO Mappings

The Knowledge__ka object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Knowledge__ka](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Knowledge__ka_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the KnowledgeArticle DMO Object
The Knowledge__ka DLO is mapped to the [KnowledgeArticle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-knowledgearticledmo-dmo.md).


![Mapping diagram for Knowledge__ka DLO to KnowledgeArticle DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Knowledge__ka_to_KnowledgeArticleDmo_def_v3.svg '{"class": "image-lg"}')
* The Knowledge__ka DLO field **ArticleNumber** maps to the KnowledgeArticle DMO Object **ArticleNumber** field.
* The Knowledge__ka DLO field **DataSource** maps to the KnowledgeArticle DMO Object **DataSourceId** field.
* The Knowledge__ka DLO field **DataSourceObject** maps to the KnowledgeArticle DMO Object **DataSourceObjectId** field.
* The Knowledge__ka DLO field **FirstPublishedDate** maps to the KnowledgeArticle DMO Object **FirstPublishedDateTime** field.
* The Knowledge__ka DLO field **Id** maps to the KnowledgeArticle DMO Object **Id** field.
* The Knowledge__ka DLO field **LastPublishedDate** maps to the KnowledgeArticle DMO Object **LastPublishedDateTime** field.

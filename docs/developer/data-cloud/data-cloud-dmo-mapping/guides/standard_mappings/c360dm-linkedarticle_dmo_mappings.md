---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0441beb3a41c0d2e2c42ac7664c4397e6dbf8948776a8bdc2723d6c94963b13e
title: LinkedArticle DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-linkedarticle_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-linkedarticle_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d28bb7e679a6d4d82734b650ffe314a81cb3b341166076e20cab580bcc91ae5b
products:
  - Data 360
---
# LinkedArticle DLO Mappings

The LinkedArticle object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for LinkedArticle](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/LinkedArticle_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the LinkedKnowledgeArticle DMO Object
The LinkedArticle DLO is mapped to the [LinkedKnowledgeArticle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-linkedknowledgearticledmo-dmo.md).


![Mapping diagram for LinkedArticle DLO to LinkedKnowledgeArticle DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/LinkedArticle_to_LinkedKnowledgeArticleDmo_def_v3.svg '{"class": "image-lg"}')
* The LinkedArticle DLO field **Id** maps to the LinkedKnowledgeArticle DMO Object **Id** field.
* The LinkedArticle DLO field **KnowledgeArticleId** maps to the LinkedKnowledgeArticle DMO Object **KnowledgeArticleId** field.
* The LinkedArticle DLO field **Name** maps to the LinkedKnowledgeArticle DMO Object **NameInterfaceField** field.
* The LinkedArticle DLO field **CreatedDate** maps to the LinkedKnowledgeArticle DMO Object **CreatedDate** field.
* The LinkedArticle DLO field **KnowledgeArticleVersionId** maps to the LinkedKnowledgeArticle DMO Object **KnowledgeArticleVersionId** field.
* The LinkedArticle DLO field **LinkedEntityId** maps to the LinkedKnowledgeArticle DMO Object **LinkedReferenceId** field.
* The LinkedArticle DLO field **CreatedById** maps to the LinkedKnowledgeArticle DMO Object **CreatedById** field.
* The LinkedArticle DLO field **DataSource** maps to the LinkedKnowledgeArticle DMO Object **DataSourceId** field.
* The LinkedArticle DLO field **Type** maps to the LinkedKnowledgeArticle DMO Object **LinkedReferenceObject** field.
* The LinkedArticle DLO field **DataSourceObject** maps to the LinkedKnowledgeArticle DMO Object **DataSourceObjectId** field.

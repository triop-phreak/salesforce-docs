---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b194c157b194e00c956db13086599dbc2f7613f3ca32c83fb6e99f6dacbe7e0
title: CaseArticle DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-casearticle_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-casearticle_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae4e6ee08dc80c5a0f7ab2d33d8b441105267d84df8d833960a97db4a789b797
products:
  - Data 360
---
# CaseArticle DLO Mappings

The CaseArticle object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for CaseArticle](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/CaseArticle_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the LinkedKnowledgeArticle DMO Object
The CaseArticle DLO is mapped to the [LinkedKnowledgeArticle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-linkedknowledgearticledmo-dmo.md).


![Mapping diagram for CaseArticle DLO to LinkedKnowledgeArticle DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/CaseArticle_to_LinkedKnowledgeArticleDmo_def_v3.svg '{"class": "image-lg"}')
* The CaseArticle DLO field **CaseId** maps to the LinkedKnowledgeArticle DMO Object **LinkedReferenceId** field.
* The CaseArticle DLO field **CreatedById** maps to the LinkedKnowledgeArticle DMO Object **CreatedById** field.
* The CaseArticle DLO field **CreatedDate** maps to the LinkedKnowledgeArticle DMO Object **CreatedDate** field.
* The CaseArticle DLO field **DataSource** maps to the LinkedKnowledgeArticle DMO Object **DataSourceId** field.
* The CaseArticle DLO field **DataSourceObject** maps to the LinkedKnowledgeArticle DMO Object **DataSourceObjectId** field.
* The CaseArticle DLO field **Id** maps to the LinkedKnowledgeArticle DMO Object **Id** field.
* The CaseArticle DLO field **KnowledgeArticleVersionId** maps to the LinkedKnowledgeArticle DMO Object **KnowledgeArticleVersionId** field.
* The CaseArticle DLO field **KnowledgeArticleId** maps to the LinkedKnowledgeArticle DMO Object **KnowledgeArticleId** field.
* The CaseArticle DLO field **LinkedReferenceObject** maps to the LinkedKnowledgeArticle DMO Object **LinkedReferenceObject** field.

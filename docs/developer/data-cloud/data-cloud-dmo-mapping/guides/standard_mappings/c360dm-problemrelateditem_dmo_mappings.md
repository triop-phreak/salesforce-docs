---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a7b07e9422da842b63321c78155bbea325abfda80a408b09a6a77e8a30032ef
title: ProblemRelatedItem DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-problemrelateditem_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-problemrelateditem_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 99fc59de06510327de735d03e84fd391b53f1262d3c096894fa50fed8b0e9bd4
products:
  - Data 360
---
# ProblemRelatedItem DLO Mappings

The ProblemRelatedItem object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for ProblemRelatedItem](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ProblemRelatedItem_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the ProblemRelatedItem DMO Object
The ProblemRelatedItem DLO is mapped to the [ProblemRelatedItem DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-problemrelateditemdmo-dmo.md).


![Mapping diagram for ProblemRelatedItem DLO to ProblemRelatedItem DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ProblemRelatedItem_to_ProblemRelatedItemDmo_def_v3.svg '{"class": "image-lg"}')
* The ProblemRelatedItem DLO field **Comment** maps to the ProblemRelatedItem DMO Object **CommentText** field.
* The ProblemRelatedItem DLO field **Id** maps to the ProblemRelatedItem DMO Object **Id** field.
* The ProblemRelatedItem DLO field **DataSource** maps to the ProblemRelatedItem DMO Object **DataSourceId** field.
* The ProblemRelatedItem DLO field **ProblemId** maps to the ProblemRelatedItem DMO Object **ProblemId** field.
* The ProblemRelatedItem DLO field **AssetId** maps to the ProblemRelatedItem DMO Object **RelatedReferenceId** field.
* The ProblemRelatedItem DLO field **RelatedReferenceObject** maps to the ProblemRelatedItem DMO Object **RelatedReferenceObject** field.
* The ProblemRelatedItem DLO field **Name** maps to the ProblemRelatedItem DMO Object **ProblemRelatedItemNumber** field.
* The ProblemRelatedItem DLO field **ImpactType** maps to the ProblemRelatedItem DMO Object **ProblemItemImpactType** field.
* The ProblemRelatedItem DLO field **ImpactLevel** maps to the ProblemRelatedItem DMO Object **ProblemItemImpact** field.
* The ProblemRelatedItem DLO field **DataSourceObject** maps to the ProblemRelatedItem DMO Object **DataSourceObjectId** field.

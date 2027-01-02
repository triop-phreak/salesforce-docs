---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 18581769903f1b273ba9b5817f54567ca80e8cb9ace4c3f4141a657c3625fef8
title: GenOpPlan DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-genopplan_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-genopplan_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c9b0c89ba0e4da1baa40b7ba302ee322a848e966d788ed74cdb8c1a0f20b281
products:
  - Data 360
---
# GenOpPlan DLO Mappings

The GenOpPlan object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for GenOpPlan](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/GenOpPlan_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the GeneratedOperationPlan DMO Object
The GenOpPlan DLO is mapped to the [GeneratedOperationPlan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-generatedoperationplandmo-dmo.md).


![Mapping diagram for GenOpPlan DLO to GeneratedOperationPlan DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/GenOpPlan_to_GeneratedOperationPlanDmo_def_v3.svg '{"class": "image-lg"}')
* The GenOpPlan DLO field **CreatedDate** maps to the GeneratedOperationPlan DMO Object **CreatedDate** field.
* The GenOpPlan DLO field **DataSource** maps to the GeneratedOperationPlan DMO Object **DataSourceId** field.
* The GenOpPlan DLO field **DataSourceObject** maps to the GeneratedOperationPlan DMO Object **DataSourceObjectId** field.
* The GenOpPlan DLO field **FeedbackKey** maps to the GeneratedOperationPlan DMO Object **FeedbackIdentifier** field.
* The GenOpPlan DLO field **Id** maps to the GeneratedOperationPlan DMO Object **Id** field.
* The GenOpPlan DLO field **ParentId** maps to the GeneratedOperationPlan DMO Object **RelatedReferenceId** field.
* The GenOpPlan DLO field **TopicDescription** maps to the GeneratedOperationPlan DMO Object **TopicDescription** field.
* The GenOpPlan DLO field **TopicName** maps to the GeneratedOperationPlan DMO Object **TopicName** field.
* The GenOpPlan DLO field **Type** maps to the GeneratedOperationPlan DMO Object **GeneratedOperationPlanType** field.

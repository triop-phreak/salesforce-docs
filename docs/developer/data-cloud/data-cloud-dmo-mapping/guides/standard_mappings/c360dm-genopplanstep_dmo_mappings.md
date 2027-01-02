---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9860b2ef29d202685389f024f160473a87f9ec5ede1340e3001bf98aca272c97
title: GenOpPlanStep DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-genopplanstep_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-genopplanstep_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de83a8f27e6e6440846551998d96733c9e93be3069f706b63a1d572cee048147
products:
  - Data 360
---
# GenOpPlanStep DLO Mappings

The GenOpPlanStep object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for GenOpPlanStep](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/GenOpPlanStep_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the GeneratedOperationPlanStep DMO Object
The GenOpPlanStep DLO is mapped to the [GeneratedOperationPlanStep DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-generatedoperationplanstepdmo-dmo.md).


![Mapping diagram for GenOpPlanStep DLO to GeneratedOperationPlanStep DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/GenOpPlanStep_to_GeneratedOperationPlanStepDmo_def_v3.svg '{"class": "image-lg"}')
* The GenOpPlanStep DLO field **CreatedDate** maps to the GeneratedOperationPlanStep DMO Object **CreatedDate** field.
* The GenOpPlanStep DLO field **DataSource** maps to the GeneratedOperationPlanStep DMO Object **DataSourceId** field.
* The GenOpPlanStep DLO field **DataSourceObject** maps to the GeneratedOperationPlanStep DMO Object **DataSourceObjectId** field.
* The GenOpPlanStep DLO field **Id** maps to the GeneratedOperationPlanStep DMO Object **Id** field.
* The GenOpPlanStep DLO field **PlanId** maps to the GeneratedOperationPlanStep DMO Object **GeneratedOperationPlanId** field.
* The GenOpPlanStep DLO field **RelatedActionId** maps to the GeneratedOperationPlanStep DMO Object **RelatedActionReferenceId** field.
* The GenOpPlanStep DLO field **RelatedActionName** maps to the GeneratedOperationPlanStep DMO Object **RelatedActionName** field.
* The GenOpPlanStep DLO field **StepSummary** maps to the GeneratedOperationPlanStep DMO Object **StepSummaryText** field.

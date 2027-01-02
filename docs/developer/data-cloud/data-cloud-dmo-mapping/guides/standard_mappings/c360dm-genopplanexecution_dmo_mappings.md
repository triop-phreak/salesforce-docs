---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5fca506183fffc600cbbb3394fa8904df8744a19c8ef9e510a293832069913ce
title: GenOpPlanExecution DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-genopplanexecution_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-genopplanexecution_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f4504d940f516998519d6c44035e27a7c1313fafd54c89b68cacacae400d4f2a
products:
  - Data 360
---
# GenOpPlanExecution DLO Mappings

The GenOpPlanExecution object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for GenOpPlanExecution](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/GenOpPlanExecution_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the GeneratedOperationPlanExecution DMO Object
The GenOpPlanExecution DLO is mapped to the [GeneratedOperationPlanExecution DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-generatedoperationplanexecutiondmo-dmo.md).


![Mapping diagram for GenOpPlanExecution DLO to GeneratedOperationPlanExecution DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/GenOpPlanExecution_to_GeneratedOperationPlanExecutionDmo_def_v3.svg '{"class": "image-lg"}')
* The GenOpPlanExecution DLO field **CreatedDate** maps to the GeneratedOperationPlanExecution DMO Object **CreatedDate** field.
* The GenOpPlanExecution DLO field **DataSource** maps to the GeneratedOperationPlanExecution DMO Object **DataSourceId** field.
* The GenOpPlanExecution DLO field **DataSourceObject** maps to the GeneratedOperationPlanExecution DMO Object **DataSourceObjectId** field.
* The GenOpPlanExecution DLO field **ExecutionStatus** maps to the GeneratedOperationPlanExecution DMO Object **GeneratedOpPlanExecutionStatus** field.
* The GenOpPlanExecution DLO field **Id** maps to the GeneratedOperationPlanExecution DMO Object **Id** field.
* The GenOpPlanExecution DLO field **PlanId** maps to the GeneratedOperationPlanExecution DMO Object **GeneratedOperationPlanId** field.

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 86c44984e43aee328c490cb0120ca1fc2fe95c06d42f49823f8c2afe287f1477
title: AssessmentTask DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-assessmenttask_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-assessmenttask_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d67ccd8129906c7964beee2b9140f69a5626f31bc6390e3a7c73f1b6cbe4d6a
products:
  - Data 360
---
# AssessmentTask DLO Mappings

The AssessmentTask object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for AssessmentTask](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/AssessmentTask_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the AssessmentTask DMO Object
The AssessmentTask DLO is mapped to the [AssessmentTask DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-assessmenttaskdmo-dmo.md).


![Mapping diagram for AssessmentTask DLO to AssessmentTask DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/AssessmentTask_to_AssessmentTaskDmo_def_v3.svg '{"class": "image-lg"}')
* The AssessmentTask DLO field **Id** maps to the AssessmentTask DMO Object **Id** field.
* The AssessmentTask DLO field **Name** maps to the AssessmentTask DMO Object **NameInterfaceField** field.
* The AssessmentTask DLO field **ReferenceRecord** maps to the AssessmentTask DMO Object **RelatedItemToId** field.
* The AssessmentTask DLO field **PartyReferenceRecord** maps to the AssessmentTask DMO Object **WhoId** field.
* The AssessmentTask DLO field **AssessmentTaskDefinition** maps to the AssessmentTask DMO Object **AssessmentTaskDefinitionId** field.
* The AssessmentTask DLO field **TaskType** maps to the AssessmentTask DMO Object **TaskType** field.
* The AssessmentTask DLO field **Category** maps to the AssessmentTask DMO Object **AssessmentTaskType** field.
* The AssessmentTask DLO field **Status** maps to the AssessmentTask DMO Object **TaskStatus** field.
* The AssessmentTask DLO field **Description** maps to the AssessmentTask DMO Object **Description** field.
* The AssessmentTask DLO field **Subject** maps to the AssessmentTask DMO Object **SubjectText** field.
* The AssessmentTask DLO field **SequenceNumber** maps to the AssessmentTask DMO Object **SequenceNumber** field.
* The AssessmentTask DLO field **StartTime** maps to the AssessmentTask DMO Object **StartDateTime** field.
* The AssessmentTask DLO field **EndTime** maps to the AssessmentTask DMO Object **CompletionDateTime** field.
* The AssessmentTask DLO field **Due_Date_Time** maps to the AssessmentTask DMO Object **DueDateTime** field.
* The AssessmentTask DLO field **DataSource** maps to the AssessmentTask DMO Object **DataSourceId** field.
* The AssessmentTask DLO field **DataSourceObject** maps to the AssessmentTask DMO Object **DataSourceObjectId** field.

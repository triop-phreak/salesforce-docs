---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bafac3d248b5acdabe32b9ac03d965ac53c9cc1bb0b588b69258da381de682b5
title: Visit DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-visit_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-visit_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 29a955f50c2e27ca0cfe45ee5b65b1a035542b3c04f1b9e9f81750c90a81e4d3
products:
  - Data 360
---
# Visit DLO Mappings

The Visit object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Visit](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Visit_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the Visit DMO Object
The Visit DLO is mapped to the [Visit DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-visitdmo-dmo.md).


![Mapping diagram for Visit DLO to Visit DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Visit_to_VisitDmo_def_v3.svg '{"class": "image-lg"}')
* The Visit DLO field **AccountId** maps to the Visit DMO Object **AccountId** field.
* The Visit DLO field **ActualVisitEndTime** maps to the Visit DMO Object **ActualVisitEndTime** field.
* The Visit DLO field **ActualVisitStartTime** maps to the Visit DMO Object **ActualVisitStartTime** field.
* The Visit DLO field **CreatedDate** maps to the Visit DMO Object **CreatedDate** field.
* The Visit DLO field **ContextId** maps to the Visit DMO Object **SourceContextRecordId** field.
* The Visit DLO field **ContextObject** maps to the Visit DMO Object **SourceContextObject** field.
* The Visit DLO field **DataSource** maps to the Visit DMO Object **DataSourceId** field.
* The Visit DLO field **DataSourceObject** maps to the Visit DMO Object **DataSourceObjectId** field.
* The Visit DLO field **Id** maps to the Visit DMO Object **Id** field.
* The Visit DLO field **InstructionDescription** maps to the Visit DMO Object **VisitNoteText** field.
* The Visit DLO field **Name** maps to the Visit DMO Object **NameInterfaceField** field.
* The Visit DLO field **ParentVisitId** maps to the Visit DMO Object **RelatedVisitId** field.
* The Visit DLO field **PlaceId** maps to the Visit DMO Object **PlaceRecordId** field.
* The Visit DLO field **PlaceObject** maps to the Visit DMO Object **PlaceRecordObject** field.
* The Visit DLO field **PlannedVisitEndTime** maps to the Visit DMO Object **PlannedVisitEndTime** field.
* The Visit DLO field **PlannedVisitStartTime** maps to the Visit DMO Object **PlannedVisitStartTime** field.
* The Visit DLO field **StatusRemarks** maps to the Visit DMO Object **StatusReasonText** field.
* The Visit DLO field **Status** maps to the Visit DMO Object **Status** field.
* The Visit DLO field **VisitTypeId** maps to the Visit DMO Object **VisitTypeRecordId** field.
* The Visit DLO field **VisitTypeObject** maps to the Visit DMO Object **VisitTypeRecordObject** field.
* The Visit DLO field **VisitPriority** maps to the Visit DMO Object **Priority** field.
* The Visit DLO field **VisitorId** maps to the Visit DMO Object **VisitorRecordId** field.
* The Visit DLO field **VisitorObject** maps to the Visit DMO Object **VisitorRecordObject** field.
* The Visit DLO field **OwnerId** maps to the Visit DMO Object **OwnerId** field.

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8e3641b1cf365610f191a8d080f41a26c29e26d48a9eaa9a61918fa5d1e1cdc1
title: AssignedResource DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-assignedresource_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-assignedresource_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 487bae5b0868236175f08d9f4d49c59c2a5cbc43ec24ec3285030995ed046dc8
products:
  - Data 360
---
# AssignedResource DLO Mappings

The AssignedResource object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for AssignedResource](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/AssignedResource_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the ServiceAppointmentAssignedResource DMO Object
The AssignedResource DLO is mapped to the [ServiceAppointmentAssignedResource DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-serviceappointmentassignedresourcedmo-dmo.md).


![Mapping diagram for AssignedResource DLO to ServiceAppointmentAssignedResource DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/AssignedResource_to_ServiceAppointmentAssignedResourceDmo_def_v3.svg '{"class": "image-lg"}')
* The AssignedResource DLO field **DataSource** maps to the ServiceAppointmentAssignedResource DMO Object **DataSourceId** field.
* The AssignedResource DLO field **CreatedDate** maps to the ServiceAppointmentAssignedResource DMO Object **CreatedDate** field.
* The AssignedResource DLO field **ServiceResourceId** maps to the ServiceAppointmentAssignedResource DMO Object **WorkResourceId** field.
* The AssignedResource DLO field **CreatedById** maps to the ServiceAppointmentAssignedResource DMO Object **CreatedById** field.
* The AssignedResource DLO field **ServiceAppointmentId** maps to the ServiceAppointmentAssignedResource DMO Object **ServiceAppointmentId** field.
* The AssignedResource DLO field **LastModifiedDate** maps to the ServiceAppointmentAssignedResource DMO Object **LastModifiedDate** field.
* The AssignedResource DLO field **Id** maps to the ServiceAppointmentAssignedResource DMO Object **Id** field.
* The AssignedResource DLO field **EstimatedTravelTime** maps to the ServiceAppointmentAssignedResource DMO Object **EstimatedTravelTimeMinutes** field.
* The AssignedResource DLO field **DataSourceObject** maps to the ServiceAppointmentAssignedResource DMO Object **DataSourceObjectId** field.
* The AssignedResource DLO field **ActualTravelTime** maps to the ServiceAppointmentAssignedResource DMO Object **ActualTravelTimeMinutes** field.

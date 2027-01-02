---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b5f707562771b66838ae93eb527b418bc4dd8f3d92e9012446d41effbdbc24f
title: FlowRecordVersion DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-flowrecordversion_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-flowrecordversion_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b55c3fd5ce6e284f53246a32f5b6eab5dacf9d549106440624ddf152a6a23ab5
products:
  - Data 360
---
# FlowRecordVersion DLO Mappings

The FlowRecordVersion object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for FlowRecordVersion](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/FlowRecordVersion_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the FlowVersion DMO Object
The FlowRecordVersion DLO is mapped to the [FlowVersion DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-flowversiondmo-dmo.md).


![Mapping diagram for FlowRecordVersion DLO to FlowVersion DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/FlowRecordVersion_to_FlowVersionDmo_def_v3.svg '{"class": "image-lg"}')
* The FlowRecordVersion DLO field **DataSource** maps to the FlowVersion DMO Object **DataSourceId** field.
* The FlowRecordVersion DLO field **DataSourceObject** maps to the FlowVersion DMO Object **DataSourceObjectId** field.
* The FlowRecordVersion DLO field **FlowRecordId** maps to the FlowVersion DMO Object **FlowId** field.
* The FlowRecordVersion DLO field **Id** maps to the FlowVersion DMO Object **Id** field.
* The FlowRecordVersion DLO field **ScheduledStartDate** maps to the FlowVersion DMO Object **ScheduledStartDateTime** field.
* The FlowRecordVersion DLO field **VersionNumber** maps to the FlowVersion DMO Object **VersionNumber** field.

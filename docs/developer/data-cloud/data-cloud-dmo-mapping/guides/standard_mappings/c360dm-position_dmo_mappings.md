---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ad624b76ff92eb34303ba36ab740cd036f1ad9e9d20eccff38822f5e88e84b0
title: Position DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-position_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-position_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20599e2c9feebd2d44af15168c4401f9677b56510160c52a40ab058fecc87436
products:
  - Data 360
---
# Position DLO Mappings

The Position object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Position](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Position_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the Position DMO Object
The Position DLO is mapped to the [Position DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-positiondmo-dmo.md).


![Mapping diagram for Position DLO to Position DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Position_to_PositionDmo_def_v3.svg '{"class": "image-lg"}')
* The Position DLO field **Code** maps to the Position DMO Object **CodeText** field.
* The Position DLO field **DataSourceObject** maps to the Position DMO Object **DataSourceObjectId** field.
* The Position DLO field **DataSource** maps to the Position DMO Object **DataSourceId** field.
* The Position DLO field **Description** maps to the Position DMO Object **Description** field.
* The Position DLO field **Id** maps to the Position DMO Object **Id** field.
* The Position DLO field **Name** maps to the Position DMO Object **NameInterfaceField** field.
* The Position DLO field **OccupationId** maps to the Position DMO Object **OccupationId** field.
* The Position DLO field **Status** maps to the Position DMO Object **PositionStatus** field.
* The Position DLO field **ScheduleType** maps to the Position DMO Object **PositionScheduleType** field.
* The Position DLO field **Sensitivity** maps to the Position DMO Object **PositionSensitivity** field.
* The Position DLO field **Type** maps to the Position DMO Object **PositionType** field.
* The Position DLO field **IsInternalApprovalRequiredBoolean** maps to the Position DMO Object **IsInternalApprovalRequired** field.

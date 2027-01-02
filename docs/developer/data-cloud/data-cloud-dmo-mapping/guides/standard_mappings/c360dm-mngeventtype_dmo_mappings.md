---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 03b5c88bd69464db3af3c90488396f8154241a6d2b3dc5c619868bc33cb169d5
title: MngEventType DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-mngeventtype_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-mngeventtype_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d3dca428964deae4c27a528687d38d87c43c39ad60f80f1d1c8a769e3c717e1e
products:
  - Data 360
---
# MngEventType DLO Mappings

The MngEventType object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for MngEventType](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/MngEventType_obj_mappings_v2.svg '{"class": "image-lg"}')

## Mappings to the ManagedEventType DMO Object
The MngEventType DLO is mapped to the [ManagedEventType DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-managedeventtypedmo-dmo.md).


![Mapping diagram for MngEventType DLO to ManagedEventType DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/MngEventType_to_ManagedEventTypeDmo_def_v2.svg '{"class": "image-lg"}')
* The MngEventType DLO field **Id** maps to the ManagedEventType DMO Object **Id** field.
* The MngEventType DLO field **DataSource** maps to the ManagedEventType DMO Object **DataSourceId** field.
* The MngEventType DLO field **DataSourceObject** maps to the ManagedEventType DMO Object **DataSourceObjectId** field.
* The MngEventType DLO field **Subcategory** maps to the ManagedEventType DMO Object **Subcategory** field.
* The MngEventType DLO field **Name** maps to the ManagedEventType DMO Object **NameInterfaceField** field.
* The MngEventType DLO field **Category** maps to the ManagedEventType DMO Object **Category** field.

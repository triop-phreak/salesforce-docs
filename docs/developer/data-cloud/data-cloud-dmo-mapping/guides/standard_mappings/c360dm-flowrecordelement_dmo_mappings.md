---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e47416e0f02820419e026cc8de7e74bc1fbad8c9bb1817187d6d466b7740f54
title: FlowRecordElement DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-flowrecordelement_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-flowrecordelement_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ba1afa0b489bd1d2d4f215958a85022746dd3fc31bd3976cda5adf618a3e78aa
products:
  - Data 360
---
# FlowRecordElement DLO Mappings

The FlowRecordElement object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for FlowRecordElement](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/FlowRecordElement_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the FlowElement DMO Object
The FlowRecordElement DLO is mapped to the [FlowElement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-flowelementdmo-dmo.md).


![Mapping diagram for FlowRecordElement DLO to FlowElement DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/FlowRecordElement_to_FlowElementDmo_def_v3.svg '{"class": "image-lg"}')
* The FlowRecordElement DLO field **DataSource** maps to the FlowElement DMO Object **DataSourceId** field.
* The FlowRecordElement DLO field **DataSourceObject** maps to the FlowElement DMO Object **DataSourceObjectId** field.
* The FlowRecordElement DLO field **ElementName** maps to the FlowElement DMO Object **NameInterfaceField** field.
* The FlowRecordElement DLO field **FlowRecordVersionId** maps to the FlowElement DMO Object **FlowVersionId** field.
* The FlowRecordElement DLO field **Id** maps to the FlowElement DMO Object **Id** field.

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d66fa78376e18ecf533bc0c57c98bee593c3e82e55d4aaab53f661028d5c2229
title: FlowRecord DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-flowrecord_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-flowrecord_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f7a3bf3f4f1fdb79d72231cded1d43cbe1e60a2e4cc346f42fdd57bb635ad822
products:
  - Data 360
---
# FlowRecord DLO Mappings

The FlowRecord object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for FlowRecord](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/FlowRecord_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the Flow DMO Object
The FlowRecord DLO is mapped to the [Flow DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-flowdmo-dmo.md).


![Mapping diagram for FlowRecord DLO to Flow DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/FlowRecord_to_FlowDmo_def_v3.svg '{"class": "image-lg"}')
* The FlowRecord DLO field **AssociatedRecordId** maps to the Flow DMO Object **AssociatedRecordId** field.
* The FlowRecord DLO field **DataSource** maps to the Flow DMO Object **DataSourceId** field.
* The FlowRecord DLO field **DataSourceObject** maps to the Flow DMO Object **DataSourceObjectId** field.
* The FlowRecord DLO field **Description** maps to the Flow DMO Object **Description** field.
* The FlowRecord DLO field **Id** maps to the Flow DMO Object **Id** field.
* The FlowRecord DLO field **Name** maps to the Flow DMO Object **NameInterfaceField** field.

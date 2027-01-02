---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e604cee745ea2f3e82ee040ea669b9dc51db155a94d96f6ec17ce855a1432ff1
title: FlowRecordVersionOccurre DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-flowrecordversionoccurrence_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-flowrecordversionoccurrence_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b4919b11f1c9cd523a608ada22a6b6393cb0d674743902df84340ebfd14bc1dd
products:
  - Data 360
---
# FlowRecordVersionOccurre DLO Mappings

The FlowRecordVersionOccurre object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for FlowRecordVersionOccurre](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/FlowRecordVersionOccurre_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the FlowVersionOccurrence DMO Object
The FlowRecordVersionOccurre DLO is mapped to the [FlowVersionOccurrence DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-flowversionoccurrencedmo-dmo.md).


![Mapping diagram for FlowRecordVersionOccurre DLO to FlowVersionOccurrence DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/FlowRecordVersionOccurre_to_FlowVersionOccurrenceDmo_def_v3.svg '{"class": "image-lg"}')
* The FlowRecordVersionOccurre DLO field **DataSource** maps to the FlowVersionOccurrence DMO Object **DataSourceId** field.
* The FlowRecordVersionOccurre DLO field **DataSourceObject** maps to the FlowVersionOccurrence DMO Object **DataSourceObjectId** field.
* The FlowRecordVersionOccurre DLO field **FlowRecordVersionId** maps to the FlowVersionOccurrence DMO Object **FlowVersionId** field.
* The FlowRecordVersionOccurre DLO field **Id** maps to the FlowVersionOccurrence DMO Object **Id** field.
* The FlowRecordVersionOccurre DLO field **Name** maps to the FlowVersionOccurrence DMO Object **NameInterfaceField** field.
* The FlowRecordVersionOccurre DLO field **CreatedDate** maps to the FlowVersionOccurrence DMO Object **StartDateTime** field.
* The FlowRecordVersionOccurre DLO field **ScheduledDate** maps to the FlowVersionOccurrence DMO Object **ScheduleDateTime** field.

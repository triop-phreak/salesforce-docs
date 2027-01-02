---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf2444ad55173b45777de5a0f31adbe0baf608704314efd6656348a4e77f153a
title: RecordAlert DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-recordalert_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-recordalert_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0685d14abdbcf1bfdf88d7c295a3baeaa55fb7a12931e062b18eeb1f68024088
products:
  - Data 360
---
# RecordAlert DLO Mappings

The RecordAlert object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for RecordAlert](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/RecordAlert_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the RecordAlert DMO Object
The RecordAlert DLO is mapped to the [RecordAlert DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-recordalertdmo-dmo.md).


![Mapping diagram for RecordAlert DLO to RecordAlert DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/RecordAlert_to_RecordAlertDmo_def_v3.svg '{"class": "image-lg"}')
* The RecordAlert DLO field **IsActive** maps to the RecordAlert DMO Object **IsActive** field.
* The RecordAlert DLO field **Description** maps to the RecordAlert DMO Object **Description** field.
* The RecordAlert DLO field **Name** maps to the RecordAlert DMO Object **NameInterfaceField** field.
* The RecordAlert DLO field **Id** maps to the RecordAlert DMO Object **Id** field.
* The RecordAlert DLO field **Severity** maps to the RecordAlert DMO Object **RecordAlertSeverity** field.
* The RecordAlert DLO field **Subject** maps to the RecordAlert DMO Object **MessageText** field.
* The RecordAlert DLO field **WhatId** maps to the RecordAlert DMO Object **AccountId** field.

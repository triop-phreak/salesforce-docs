---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c3e7801f658f0124fde1d40fa80857f1c265bc4ed825e3173649ba805e3b71b
title: TimePeriod DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-timeperiod_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-timeperiod_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e732a6bc605c17c865a4acace867a9ebe8205704e3410b9da069a42768b44e2
products:
  - Data 360
---
# TimePeriod DLO Mappings

The TimePeriod object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for TimePeriod](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/TimePeriod_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the TimePeriod DMO Object
The TimePeriod DLO is mapped to the [TimePeriod DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-timeperioddmo-dmo.md).


![Mapping diagram for TimePeriod DLO to TimePeriod DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/TimePeriod_to_TimePeriodDmo_def_v3.svg '{"class": "image-lg"}')
* The TimePeriod DLO field **EndDate** maps to the TimePeriod DMO Object **EndDateTime** field.
* The TimePeriod DLO field **Id** maps to the TimePeriod DMO Object **Id** field.
* The TimePeriod DLO field **Name** maps to the TimePeriod DMO Object **NameInterfaceField** field.
* The TimePeriod DLO field **StartDate** maps to the TimePeriod DMO Object **StartDateTime** field.

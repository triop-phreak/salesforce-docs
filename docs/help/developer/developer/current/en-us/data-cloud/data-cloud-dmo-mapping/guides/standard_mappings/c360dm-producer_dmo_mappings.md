---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 288f57931e96ef89734ef613348e47a367b66e138eb45fbd0b89a3a598affd92
title: Producer DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-producer_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-producer_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 83cc945b434e8898d5daadf9d3563ec9629b3a9459c0fd251bd09895554ecb3f
products:
  - Data 360
---
# Producer DLO Mappings

The Producer object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Producer](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Producer_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the Producer DMO Object
The Producer DLO is mapped to the [Producer DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-producerdmo-dmo.md).


![Mapping diagram for Producer DLO to Producer DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Producer_to_ProducerDmo_def_v3.svg '{"class": "image-lg"}')
* The Producer DLO field **AccountId** maps to the Producer DMO Object **AccountId** field.
* The Producer DLO field **DataSourceObject** maps to the Producer DMO Object **DataSourceObjectId** field.
* The Producer DLO field **DataSource** maps to the Producer DMO Object **DataSourceId** field.
* The Producer DLO field **Id** maps to the Producer DMO Object **Id** field.
* The Producer DLO field **Name** maps to the Producer DMO Object **NameInterfaceField** field.
* The Producer DLO field **Type** maps to the Producer DMO Object **ProducerType** field.

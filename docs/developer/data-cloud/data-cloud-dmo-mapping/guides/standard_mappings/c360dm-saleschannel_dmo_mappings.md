---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 68ffc73abe9e5472b573c2b1fe6399b4e21ca8efb0edee5f8535d87639c0b91d
title: SalesChannel DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-saleschannel_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-saleschannel_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 927cdf3a035aef4da495812c3752e8f2493acc16e852cce6b5cc093453e4ae34
products:
  - Data 360
---
# SalesChannel DLO Mappings

The SalesChannel object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for SalesChannel](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/SalesChannel_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the SalesChannel DMO Object
The SalesChannel DLO is mapped to the [SalesChannel DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-saleschanneldmo-dmo.md).


![Mapping diagram for SalesChannel DLO to SalesChannel DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/SalesChannel_to_SalesChannelDmo_def_v3.svg '{"class": "image-lg"}')
* The SalesChannel DLO field **SalesChannelName** maps to the SalesChannel DMO Object **NameInterfaceField** field.
* The SalesChannel DLO field **Id** maps to the SalesChannel DMO Object **Id** field.
* The SalesChannel DLO field **ExternalChannelNumber** maps to the SalesChannel DMO Object **SalesChannelNumber** field.
* The SalesChannel DLO field **Description** maps to the SalesChannel DMO Object **Description** field.
* The SalesChannel DLO field **DataSourceObject** maps to the SalesChannel DMO Object **DataSourceObjectId** field.
* The SalesChannel DLO field **DataSource** maps to the SalesChannel DMO Object **DataSourceId** field.
* The SalesChannel DLO field **Type** maps to the SalesChannel DMO Object **SalesChannelType** field.
* The SalesChannel DLO field **TypeCategory** maps to the SalesChannel DMO Object **PrimaryBusinessModel** field.

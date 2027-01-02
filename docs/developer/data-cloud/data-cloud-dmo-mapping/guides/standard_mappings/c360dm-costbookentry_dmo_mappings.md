---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e462b70176dd8d9dfc9b805763100c556fc45d75c6ec867fc18e2175f482a1a
title: CostBookEntry DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-costbookentry_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-costbookentry_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 80a66673e08fdae917f7349eaeb4fbc9c7642df6ff582cd925df538008b1ad18
products:
  - Data 360
---
# CostBookEntry DLO Mappings

The CostBookEntry object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for CostBookEntry](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/CostBookEntry_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the CostBookEntry DMO Object
The CostBookEntry DLO is mapped to the [CostBookEntry DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-costbookentrydmo-dmo.md).


![Mapping diagram for CostBookEntry DLO to CostBookEntry DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/CostBookEntry_to_CostBookEntryDmo_def_v3.svg '{"class": "image-lg"}')
* The CostBookEntry DLO field **CostBookId** maps to the CostBookEntry DMO Object **CostBookId** field.
* The CostBookEntry DLO field **Cost** maps to the CostBookEntry DMO Object **CostAmount** field.
* The CostBookEntry DLO field **DataSource** maps to the CostBookEntry DMO Object **DataSourceId** field.
* The CostBookEntry DLO field **DataSourceObject** maps to the CostBookEntry DMO Object **DataSourceObjectId** field.
* The CostBookEntry DLO field **EffectiveFrom** maps to the CostBookEntry DMO Object **EffectiveFromDateTime** field.
* The CostBookEntry DLO field **EffectiveTo** maps to the CostBookEntry DMO Object **EffectiveToDateTime** field.
* The CostBookEntry DLO field **Id** maps to the CostBookEntry DMO Object **Id** field.
* The CostBookEntry DLO field **ProductId** maps to the CostBookEntry DMO Object **ProductId** field.

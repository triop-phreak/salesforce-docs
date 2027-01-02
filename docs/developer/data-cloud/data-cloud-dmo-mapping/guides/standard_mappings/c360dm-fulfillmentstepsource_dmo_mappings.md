---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 03292951d981102a8cdd64cf60b2569ea0df6dd17d4a3eb677894db4d6eff762
title: FulfillmentStepSource DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-fulfillmentstepsource_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-fulfillmentstepsource_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe38ff716ce01ecca7830f6a96422a8c4b17bace211706e1514c0397939967f0
products:
  - Data 360
---
# FulfillmentStepSource DLO Mappings

The FulfillmentStepSource object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for FulfillmentStepSource](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/FulfillmentStepSource_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the FulfillmentStepSource DMO Object
The FulfillmentStepSource DLO is mapped to the [FulfillmentStepSource DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-fulfillmentstepsourcedmo-dmo.md).


![Mapping diagram for FulfillmentStepSource DLO to FulfillmentStepSource DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/FulfillmentStepSource_to_FulfillmentStepSourceDmo_def_v3.svg '{"class": "image-lg"}')
* The FulfillmentStepSource DLO field **DataSource** maps to the FulfillmentStepSource DMO Object **DataSourceId** field.
* The FulfillmentStepSource DLO field **DataSourceObject** maps to the FulfillmentStepSource DMO Object **DataSourceObjectId** field.
* The FulfillmentStepSource DLO field **Id** maps to the FulfillmentStepSource DMO Object **Id** field.
* The FulfillmentStepSource DLO field **SourceLineItemId** maps to the FulfillmentStepSource DMO Object **SourceOrderProductId** field.
* The FulfillmentStepSource DLO field **StepId** maps to the FulfillmentStepSource DMO Object **FulfillmentStepId** field.

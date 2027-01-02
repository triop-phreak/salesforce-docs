---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ea418f4ba19ab240c0ee20adee06ec79f89f4d8db3c33ff799d919020a3605b
title: ViolationType DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-violationtype_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-violationtype_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c0b6e71e42e7e41115e74765c0d19155a3109f7c599f540cb9b10c1be961991
products:
  - Data 360
---
# ViolationType DLO Mappings

The ViolationType object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for ViolationType](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ViolationType_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the ViolationType DMO Object
The ViolationType DLO is mapped to the [ViolationType DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-violationtypedmo-dmo.md).


![Mapping diagram for ViolationType DLO to ViolationType DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ViolationType_to_ViolationTypeDmo_def_v3.svg '{"class": "image-lg"}')
* The ViolationType DLO field **DataSourceObject** maps to the ViolationType DMO Object **DataSourceObjectId** field.
* The ViolationType DLO field **DataSource** maps to the ViolationType DMO Object **DataSourceId** field.
* The ViolationType DLO field **Description** maps to the ViolationType DMO Object **Description** field.
* The ViolationType DLO field **Id** maps to the ViolationType DMO Object **Id** field.
* The ViolationType DLO field **Severity** maps to the ViolationType DMO Object **ViolationTypeSeverity** field.
* The ViolationType DLO field **OwnerId** maps to the ViolationType DMO Object **OwnerId** field.
* The ViolationType DLO field **Name** maps to the ViolationType DMO Object **ViolationTypeName** field.

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b3d180cf1410d37f921d116292fc8fcb7ddf483b22dc0b32e267a1df9e0d645d
title: ServiceResource DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-serviceresource_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-serviceresource_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f47e0b40efcbe3be56f8a3c43ff85c7350dc4900d499d4bfa17810516102189a
products:
  - Data 360
---
# ServiceResource DLO Mappings

The ServiceResource object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for ServiceResource](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ServiceResource_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the WorkResource DMO Object
The ServiceResource DLO is mapped to the [WorkResource DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-workresourcedmo-dmo.md).


![Mapping diagram for ServiceResource DLO to WorkResource DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ServiceResource_to_WorkResourceDmo_def_v3.svg '{"class": "image-lg"}')
* The ServiceResource DLO field **Description** maps to the WorkResource DMO Object **Description** field.
* The ServiceResource DLO field **Name** maps to the WorkResource DMO Object **NameInterfaceField** field.
* The ServiceResource DLO field **DataSource** maps to the WorkResource DMO Object **DataSourceId** field.
* The ServiceResource DLO field **IsActive** maps to the WorkResource DMO Object **IsActive** field.
* The ServiceResource DLO field **ResourceType** maps to the WorkResource DMO Object **WorkResourceType** field.
* The ServiceResource DLO field **LastKnownLocationDate** maps to the WorkResource DMO Object **LastKnownLocationDateTime** field.
* The ServiceResource DLO field **DataSourceObject** maps to the WorkResource DMO Object **DataSourceObjectId** field.
* The ServiceResource DLO field **OwnerId** maps to the WorkResource DMO Object **OwnerId** field.
* The ServiceResource DLO field **LocationId** maps to the WorkResource DMO Object **PrimaryLocationId** field.
* The ServiceResource DLO field **CreatedDate** maps to the WorkResource DMO Object **CreatedDate** field.
* The ServiceResource DLO field **LastModifiedDate** maps to the WorkResource DMO Object **LastModifiedDate** field.
* The ServiceResource DLO field **RelatedRecordId** maps to the WorkResource DMO Object **ResourceId** field.
* The ServiceResource DLO field **IsOptimizationCapable** maps to the WorkResource DMO Object **IsOptimizationCapable** field.
* The ServiceResource DLO field **AccountId** maps to the WorkResource DMO Object **AccountId** field.
* The ServiceResource DLO field **Id** maps to the WorkResource DMO Object **Id** field.
* The ServiceResource DLO field **CreatedById** maps to the WorkResource DMO Object **CreatedById** field.
* The ServiceResource DLO field **IsCapacityBased** maps to the WorkResource DMO Object **IsCapacityBased** field.

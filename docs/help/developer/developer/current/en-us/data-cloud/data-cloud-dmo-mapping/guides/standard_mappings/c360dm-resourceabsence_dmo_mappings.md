---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f680aa8be7d294ff4e35a00d02f896c9834d9c799ff4cc6682bc30a78bd1ea5
title: ResourceAbsence DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-resourceabsence_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-resourceabsence_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 24bd71565608a7be193503c8d93c77918c4c15fc6ad3fd8c8c71cff447073853
products:
  - Data 360
---
# ResourceAbsence DLO Mappings

The ResourceAbsence object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for ResourceAbsence](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ResourceAbsence_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the Address DMO Object
The ResourceAbsence DLO is mapped to the [Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-addressdmo-dmo.md).


![Mapping diagram for ResourceAbsence DLO to Address DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ResourceAbsence_to_AddressDmo_def_v3.svg '{"class": "image-lg"}')
* The ResourceAbsence DLO field **City** maps to the Address DMO Object **CityName** field.
* The ResourceAbsence DLO field **Country** maps to the Address DMO Object **CountryName** field.
* The ResourceAbsence DLO field **Id** maps to the Address DMO Object **Id** field.
* The ResourceAbsence DLO field **Latitude** maps to the Address DMO Object **Latitude** field.
* The ResourceAbsence DLO field **Longitude** maps to the Address DMO Object **Longitude** field.
* The ResourceAbsence DLO field **PostalCode** maps to the Address DMO Object **PostalCode** field.
* The ResourceAbsence DLO field **State** maps to the Address DMO Object **StateProvinceName** field.
* The ResourceAbsence DLO field **Street** maps to the Address DMO Object **AddressLine1** field.

## Mappings to the WorkResourceAbsence DMO Object
The ResourceAbsence DLO is mapped to the [WorkResourceAbsence DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-workresourceabsencedmo-dmo.md).


![Mapping diagram for ResourceAbsence DLO to WorkResourceAbsence DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ResourceAbsence_to_WorkResourceAbsenceDmo_def_v3.svg '{"class": "image-lg"}')
* The ResourceAbsence DLO field **Street** maps to the WorkResourceAbsence DMO Object **AddressText** field.
* The ResourceAbsence DLO field **Start** maps to the WorkResourceAbsence DMO Object **StartDateTime** field.
* The ResourceAbsence DLO field **CreatedDate** maps to the WorkResourceAbsence DMO Object **CreatedDate** field.
* The ResourceAbsence DLO field **Id** maps to the WorkResourceAbsence DMO Object **Id** field.
* The ResourceAbsence DLO field **End** maps to the WorkResourceAbsence DMO Object **EndDateTime** field.
* The ResourceAbsence DLO field **LastModifiedById** maps to the WorkResourceAbsence DMO Object **LastModifiedById** field.
* The ResourceAbsence DLO field **ResourceId** maps to the WorkResourceAbsence DMO Object **WorkResourceId** field.
* The ResourceAbsence DLO field **DataSource** maps to the WorkResourceAbsence DMO Object **DataSourceId** field.
* The ResourceAbsence DLO field **Type** maps to the WorkResourceAbsence DMO Object **AbsenceType** field.
* The ResourceAbsence DLO field **LastModifiedDate** maps to the WorkResourceAbsence DMO Object **LastModifiedDate** field.
* The ResourceAbsence DLO field **CreatedById** maps to the WorkResourceAbsence DMO Object **CreatedById** field.
* The ResourceAbsence DLO field **DataSourceObject** maps to the WorkResourceAbsence DMO Object **DataSourceObjectId** field.
* The ResourceAbsence DLO field **Description** maps to the WorkResourceAbsence DMO Object **Description** field.

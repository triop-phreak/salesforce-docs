---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6b018e9c339c8f5c9777c32410413ac088565d0f560bd6e1c4a0a824eca742c4
title: ServiceTerritoryMember DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-serviceterritorymember_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-serviceterritorymember_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2838878bf0c25a7918861f14bb9c8d3226c5ab51ed5268cf31d7f0ae46bea62b
products:
  - Data 360
---
# ServiceTerritoryMember DLO Mappings

The ServiceTerritoryMember object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for ServiceTerritoryMember](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ServiceTerritoryMember_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the Address DMO Object
The ServiceTerritoryMember DLO is mapped to the [Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-addressdmo-dmo.md).


![Mapping diagram for ServiceTerritoryMember DLO to Address DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ServiceTerritoryMember_to_AddressDmo_def_v3.svg '{"class": "image-lg"}')
* The ServiceTerritoryMember DLO field **City** maps to the Address DMO Object **CityName** field.
* The ServiceTerritoryMember DLO field **Country** maps to the Address DMO Object **CountryName** field.
* The ServiceTerritoryMember DLO field **Id** maps to the Address DMO Object **Id** field.
* The ServiceTerritoryMember DLO field **Latitude** maps to the Address DMO Object **Latitude** field.
* The ServiceTerritoryMember DLO field **Longitude** maps to the Address DMO Object **Longitude** field.
* The ServiceTerritoryMember DLO field **PostalCode** maps to the Address DMO Object **PostalCode** field.
* The ServiceTerritoryMember DLO field **State** maps to the Address DMO Object **StateProvinceName** field.
* The ServiceTerritoryMember DLO field **Street** maps to the Address DMO Object **AddressLine1** field.

## Mappings to the ServiceTerritoryResource DMO Object
The ServiceTerritoryMember DLO is mapped to the [ServiceTerritoryResource DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-serviceterritoryresourcedmo-dmo.md).


![Mapping diagram for ServiceTerritoryMember DLO to ServiceTerritoryResource DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ServiceTerritoryMember_to_ServiceTerritoryResourceDmo_def_v3.svg '{"class": "image-lg"}')
* The ServiceTerritoryMember DLO field **DataSource** maps to the ServiceTerritoryResource DMO Object **DataSourceId** field.
* The ServiceTerritoryMember DLO field **ServiceTerritoryId** maps to the ServiceTerritoryResource DMO Object **ServiceTerritoryId** field.
* The ServiceTerritoryMember DLO field **LastModifiedById** maps to the ServiceTerritoryResource DMO Object **LastModifiedById** field.
* The ServiceTerritoryMember DLO field **Id** maps to the ServiceTerritoryResource DMO Object **Id** field.
* The ServiceTerritoryMember DLO field **DataSourceObject** maps to the ServiceTerritoryResource DMO Object **DataSourceObjectId** field.
* The ServiceTerritoryMember DLO field **EffectiveEndDate** maps to the ServiceTerritoryResource DMO Object **EndDateTime** field.
* The ServiceTerritoryMember DLO field **ServiceResourceId** maps to the ServiceTerritoryResource DMO Object **WorkResourceId** field.
* The ServiceTerritoryMember DLO field **EffectiveStartDate** maps to the ServiceTerritoryResource DMO Object **StartDateTime** field.
* The ServiceTerritoryMember DLO field **OperatingHoursId** maps to the ServiceTerritoryResource DMO Object **OperatingHoursId** field.
* The ServiceTerritoryMember DLO field **CreatedById** maps to the ServiceTerritoryResource DMO Object **CreatedById** field.
* The ServiceTerritoryMember DLO field **LastModifiedDate** maps to the ServiceTerritoryResource DMO Object **LastModifiedDate** field.
* The ServiceTerritoryMember DLO field **TerritoryType** maps to the ServiceTerritoryResource DMO Object **TerritoryAssociationType** field.
* The ServiceTerritoryMember DLO field **Street** maps to the ServiceTerritoryResource DMO Object **AddressId** field.
* The ServiceTerritoryMember DLO field **CreatedDate** maps to the ServiceTerritoryResource DMO Object **CreatedDate** field.

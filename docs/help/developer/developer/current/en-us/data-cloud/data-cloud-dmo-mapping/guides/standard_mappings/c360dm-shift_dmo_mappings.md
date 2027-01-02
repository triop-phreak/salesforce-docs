---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 76e2ff5fb289b57d526ae5277dfddfe3667f8459aed7474a4db58b80fefd9794
title: Shift DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-shift_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-shift_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 761f2534d07c4b596c7a480bcf74d96dd64df504631f5eb70009a64e5e531c4e
products:
  - Data 360
---
# Shift DLO Mappings

The Shift object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Shift](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Shift_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the ResourceWorkShift DMO Object
The Shift DLO is mapped to the [ResourceWorkShift DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-resourceworkshiftdmo-dmo.md).


![Mapping diagram for Shift DLO to ResourceWorkShift DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Shift_to_ResourceWorkShiftDmo_def_v3.svg '{"class": "image-lg"}')
* The Shift DLO field **TimeSlotType** maps to the ResourceWorkShift DMO Object **ShiftTimeSlotType** field.
* The Shift DLO field **OwnerId** maps to the ResourceWorkShift DMO Object **OwnerId** field.
* The Shift DLO field **StartTime** maps to the ResourceWorkShift DMO Object **StartDateTime** field.
* The Shift DLO field **ServiceTerritoryId** maps to the ResourceWorkShift DMO Object **ServiceTerritoryId** field.
* The Shift DLO field **IsHolidayShift** maps to the ResourceWorkShift DMO Object **IsHolidayShift** field.
* The Shift DLO field **DataSourceObject** maps to the ResourceWorkShift DMO Object **DataSourceObjectId** field.
* The Shift DLO field **Id** maps to the ResourceWorkShift DMO Object **Id** field.
* The Shift DLO field **EndTime** maps to the ResourceWorkShift DMO Object **EndDateTime** field.
* The Shift DLO field **StatusCategory** maps to the ResourceWorkShift DMO Object **ShiftStatusCategory** field.
* The Shift DLO field **DataSource** maps to the ResourceWorkShift DMO Object **DataSourceId** field.
* The Shift DLO field **LastModifiedById** maps to the ResourceWorkShift DMO Object **LastModifiedById** field.
* The Shift DLO field **ServiceResourceId** maps to the ResourceWorkShift DMO Object **WorkResourceId** field.
* The Shift DLO field **CreatedById** maps to the ResourceWorkShift DMO Object **CreatedById** field.
* The Shift DLO field **IsNonStandard** maps to the ResourceWorkShift DMO Object **IsNonStandardShift** field.
* The Shift DLO field **CreatedDate** maps to the ResourceWorkShift DMO Object **CreatedDate** field.
* The Shift DLO field **Status** maps to the ResourceWorkShift DMO Object **ShiftStatus** field.
* The Shift DLO field **LastModifiedDate** maps to the ResourceWorkShift DMO Object **LastModifiedDate** field.

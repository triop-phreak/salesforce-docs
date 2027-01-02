---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 838d1d692ffc91bab4bf6e7fdf7ebc5be09c6be598cbad6931dfb55fbb835ef6
title: BusinessHours DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-businesshours_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-businesshours_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 448a80c054959b24087cf23b9c0434038757c4bd051bab3aab41aaa00a4652db
products:
  - Data 360
---
# BusinessHours DLO Mappings

The BusinessHours object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for BusinessHours](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/BusinessHours_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the OperatingHours DMO Object
The BusinessHours DLO is mapped to the [OperatingHours DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-operatinghoursdmo-dmo.md).


![Mapping diagram for BusinessHours DLO to OperatingHours DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/BusinessHours_to_OperatingHoursDmo_def_v3.svg '{"class": "image-lg"}')
* The BusinessHours DLO field **TimeZoneSidKey** maps to the OperatingHours DMO Object **TimeZone** field.
* The BusinessHours DLO field **IsDefault** maps to the OperatingHours DMO Object **IsDefault** field.
* The BusinessHours DLO field **IsActive** maps to the OperatingHours DMO Object **IsActive** field.
* The BusinessHours DLO field **FridayEndTime** maps to the OperatingHours DMO Object **FridayEndTime** field.
* The BusinessHours DLO field **FridayStartTime** maps to the OperatingHours DMO Object **FridayStartTime** field.
* The BusinessHours DLO field **MondayEndTime** maps to the OperatingHours DMO Object **MondayEndTime** field.
* The BusinessHours DLO field **MondayStartTime** maps to the OperatingHours DMO Object **MondayStartTime** field.
* The BusinessHours DLO field **SaturdayEndTime** maps to the OperatingHours DMO Object **SaturdayEndTime** field.
* The BusinessHours DLO field **SaturdayStartTime** maps to the OperatingHours DMO Object **SaturdayStartTime** field.
* The BusinessHours DLO field **SundayEndTime** maps to the OperatingHours DMO Object **SundayEndTime** field.
* The BusinessHours DLO field **SundayStartTime** maps to the OperatingHours DMO Object **SundayStartTime** field.
* The BusinessHours DLO field **ThursdayEndTime** maps to the OperatingHours DMO Object **ThursdayEndTime** field.
* The BusinessHours DLO field **ThursdayStartTime** maps to the OperatingHours DMO Object **ThursdayStartTime** field.
* The BusinessHours DLO field **TuesdayEndTime** maps to the OperatingHours DMO Object **TuesdayEndTime** field.
* The BusinessHours DLO field **TuesdayStartTime** maps to the OperatingHours DMO Object **TuesdayStartTime** field.
* The BusinessHours DLO field **WednesdayEndTime** maps to the OperatingHours DMO Object **WednesdayEndTime** field.
* The BusinessHours DLO field **WednesdayStartTime** maps to the OperatingHours DMO Object **WednesdayStartTime** field.
* The BusinessHours DLO field **Name** maps to the OperatingHours DMO Object **NameInterfaceField** field.
* The BusinessHours DLO field **Id** maps to the OperatingHours DMO Object **Id** field.
* The BusinessHours DLO field **DataSource** maps to the OperatingHours DMO Object **DataSourceId** field.
* The BusinessHours DLO field **DataSourceObject** maps to the OperatingHours DMO Object **DataSourceObjectId** field.

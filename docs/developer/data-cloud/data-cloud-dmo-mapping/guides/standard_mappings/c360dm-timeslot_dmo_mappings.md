---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a37d51ba3b7b8882178017473ea2612a9b06bfe139c1d0716e177408cb9c6ce5
title: TimeSlot DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-timeslot_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-timeslot_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5709111aa3df4b6af283bacd8edcb9642d2ce70c7bb79046cdb53bdd63fd5e33
products:
  - Data 360
---
# TimeSlot DLO Mappings

The TimeSlot object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for TimeSlot](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/TimeSlot_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the OperatingHoursTimeSlot DMO Object
The TimeSlot DLO is mapped to the [OperatingHoursTimeSlot DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-operatinghourstimeslotdmo-dmo.md).


![Mapping diagram for TimeSlot DLO to OperatingHoursTimeSlot DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/TimeSlot_to_OperatingHoursTimeSlotDmo_def_v3.svg '{"class": "image-lg"}')
* The TimeSlot DLO field **DataSourceObject** maps to the OperatingHoursTimeSlot DMO Object **DataSourceObjectId** field.
* The TimeSlot DLO field **DataSource** maps to the OperatingHoursTimeSlot DMO Object **DataSourceId** field.
* The TimeSlot DLO field **DayOfWeek** maps to the OperatingHoursTimeSlot DMO Object **DayOfWeek** field.
* The TimeSlot DLO field **EndTime** maps to the OperatingHoursTimeSlot DMO Object **EndTimeText** field.
* The TimeSlot DLO field **Id** maps to the OperatingHoursTimeSlot DMO Object **Id** field.
* The TimeSlot DLO field **OperatingHoursId** maps to the OperatingHoursTimeSlot DMO Object **OperatingHoursId** field.
* The TimeSlot DLO field **StartTime** maps to the OperatingHoursTimeSlot DMO Object **StartTimeText** field.
* The TimeSlot DLO field **TimeSlotNumber** maps to the OperatingHoursTimeSlot DMO Object **NameInterfaceField** field.
* The TimeSlot DLO field **Type** maps to the OperatingHoursTimeSlot DMO Object **OperatingHoursTimeSlotType** field.

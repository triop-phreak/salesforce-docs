---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4b56b9ab18d5fce4504712ece8e3fffbe38b4e7c754874eeb0ccde026f165d7e
title: ServiceAppointment DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-serviceappointment_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-serviceappointment_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b54b004bc21840a38a06f2c2ee6ddd174f87ef05ec3f91a3e8e6ebd50f140d53
products:
  - Data 360
---
# ServiceAppointment DLO Mappings

The ServiceAppointment object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for ServiceAppointment](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ServiceAppointment_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the Address DMO Object
The ServiceAppointment DLO is mapped to the [Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-addressdmo-dmo.md).


![Mapping diagram for ServiceAppointment DLO to Address DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ServiceAppointment_to_AddressDmo_def_v3.svg '{"class": "image-lg"}')
* The ServiceAppointment DLO field **City** maps to the Address DMO Object **CityName** field.
* The ServiceAppointment DLO field **Country** maps to the Address DMO Object **CountryName** field.
* The ServiceAppointment DLO field **Id** maps to the Address DMO Object **Id** field.
* The ServiceAppointment DLO field **Latitude** maps to the Address DMO Object **Latitude** field.
* The ServiceAppointment DLO field **Longitude** maps to the Address DMO Object **Longitude** field.
* The ServiceAppointment DLO field **PostalCode** maps to the Address DMO Object **PostalCode** field.
* The ServiceAppointment DLO field **State** maps to the Address DMO Object **StateProvinceName** field.
* The ServiceAppointment DLO field **Street** maps to the Address DMO Object **AddressLine1** field.

## Mappings to the ServiceAppointment DMO Object
The ServiceAppointment DLO is mapped to the [ServiceAppointment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-serviceappointmentdmo-dmo.md).


![Mapping diagram for ServiceAppointment DLO to ServiceAppointment DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ServiceAppointment_to_ServiceAppointmentDmo_def_v3.svg '{"class": "image-lg"}')
* The ServiceAppointment DLO field **AppointmentNumber** maps to the ServiceAppointment DMO Object **ServiceAppointmentNumber** field.
* The ServiceAppointment DLO field **DataSourceObject** maps to the ServiceAppointment DMO Object **DataSourceObjectId** field.
* The ServiceAppointment DLO field **ServiceNote** maps to the ServiceAppointment DMO Object **ServiceNoteText** field.
* The ServiceAppointment DLO field **ArrivalWindowEndTime** maps to the ServiceAppointment DMO Object **ArrivalWindowEndDateTime** field.
* The ServiceAppointment DLO field **ParentRecordId** maps to the ServiceAppointment DMO Object **ParentRecordId** field.
* The ServiceAppointment DLO field **DataSource** maps to the ServiceAppointment DMO Object **DataSourceId** field.
* The ServiceAppointment DLO field **ParentRecordType** maps to the ServiceAppointment DMO Object **ParentRecordObject** field.
* The ServiceAppointment DLO field **AccountId** maps to the ServiceAppointment DMO Object **AccountId** field.
* The ServiceAppointment DLO field **ParentRecordStatusCategory** maps to the ServiceAppointment DMO Object **ParentRecordStatusCategory** field.
* The ServiceAppointment DLO field **Duration** maps to the ServiceAppointment DMO Object **DurationQuantity** field.
* The ServiceAppointment DLO field **LastModifiedDate** maps to the ServiceAppointment DMO Object **LastModifiedDate** field.
* The ServiceAppointment DLO field **DueDate** maps to the ServiceAppointment DMO Object **DueDateTime** field.
* The ServiceAppointment DLO field **DurationInMinutes** maps to the ServiceAppointment DMO Object **DurationInMinutes** field.
* The ServiceAppointment DLO field **ServiceTerritoryId** maps to the ServiceAppointment DMO Object **ServiceTerritoryId** field.
* The ServiceAppointment DLO field **ArrivalWindowStartTime** maps to the ServiceAppointment DMO Object **ArrivalWindowStartDateTime** field.
* The ServiceAppointment DLO field **CreatedById** maps to the ServiceAppointment DMO Object **CreatedById** field.
* The ServiceAppointment DLO field **Description** maps to the ServiceAppointment DMO Object **Description** field.
* The ServiceAppointment DLO field **IsOffsiteAppointment** maps to the ServiceAppointment DMO Object **IsOffsiteAppointment** field.
* The ServiceAppointment DLO field **WorkTypeId** maps to the ServiceAppointment DMO Object **WorkTypeId** field.
* The ServiceAppointment DLO field **DurationType** maps to the ServiceAppointment DMO Object **DurationUomid** field.
* The ServiceAppointment DLO field **Id** maps to the ServiceAppointment DMO Object **Id** field.
* The ServiceAppointment DLO field **GeocodeAccuracy** maps to the ServiceAppointment DMO Object **GeocodeAccuracy** field.
* The ServiceAppointment DLO field **ContactId** maps to the ServiceAppointment DMO Object **AccountContactId** field.
* The ServiceAppointment DLO field **CreatedDate** maps to the ServiceAppointment DMO Object **CreatedDate** field.
* The ServiceAppointment DLO field **StatusCategory** maps to the ServiceAppointment DMO Object **ServiceAppointmentStatusCategory** field.
* The ServiceAppointment DLO field **ActualStartTime** maps to the ServiceAppointment DMO Object **ActualStartDateTime** field.
* The ServiceAppointment DLO field **ActualDuration** maps to the ServiceAppointment DMO Object **ActualDurationNumber** field.
* The ServiceAppointment DLO field **Subject** maps to the ServiceAppointment DMO Object **SubjectText** field.
* The ServiceAppointment DLO field **LastModifiedById** maps to the ServiceAppointment DMO Object **LastModifiedById** field.
* The ServiceAppointment DLO field **SystemModstamp** maps to the ServiceAppointment DMO Object **SystemModstamp** field.
* The ServiceAppointment DLO field **EarliestStartTime** maps to the ServiceAppointment DMO Object **EarliestStartDateTime** field.
* The ServiceAppointment DLO field **Status** maps to the ServiceAppointment DMO Object **ServiceAppointmentStatus** field.
* The ServiceAppointment DLO field **SchedStartTime** maps to the ServiceAppointment DMO Object **ScheduledStartDateTime** field.
* The ServiceAppointment DLO field **ActualEndTime** maps to the ServiceAppointment DMO Object **ActualEndDateTime** field.
* The ServiceAppointment DLO field **SchedEndTime** maps to the ServiceAppointment DMO Object **ScheduledEndDateTime** field.
* The ServiceAppointment DLO field **OwnerId** maps to the ServiceAppointment DMO Object **OwnerId** field.

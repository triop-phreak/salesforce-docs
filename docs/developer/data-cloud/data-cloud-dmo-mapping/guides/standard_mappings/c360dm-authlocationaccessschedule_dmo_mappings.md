---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2535dae358e4b4c293b45146cf32ec052465f7ca43721eb3daa00691e83f596e
title: AuthLocationAccessSchedule DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-authlocationaccessschedule_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-authlocationaccessschedule_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: efe75c4f6aa09533ee7a9536effd307c50325b8f0adef136aba891a228f0dca6
products:
  - Data 360
---
# AuthLocationAccessSchedule DLO Mappings

The AuthLocationAccessSchedule object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for AuthLocationAccessSchedule](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/AuthLocationAccessSchedule_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the AuthLocationPermitSchedule DMO Object
The AuthLocationAccessSchedule DLO is mapped to the [AuthLocationPermitSchedule DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-authlocationpermitscheduledmo-dmo.md).


![Mapping diagram for AuthLocationAccessSchedule DLO to AuthLocationPermitSchedule DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/AuthLocationAccessSchedule_to_AuthLocationPermitScheduleDmo_def_v3.svg '{"class": "image-lg"}')
* The AuthLocationAccessSchedule DLO field **AuthApplPlaceId** maps to the AuthLocationPermitSchedule DMO Object **AuthApplicationPlaceId** field.
* The AuthLocationAccessSchedule DLO field **Mapped_Authorization_Start_Date** maps to the AuthLocationPermitSchedule DMO Object **AuthStartDate** field.
* The AuthLocationAccessSchedule DLO field **Mapped_Authorization_End_Date** maps to the AuthLocationPermitSchedule DMO Object **AuthEndDate** field.
* The AuthLocationAccessSchedule DLO field **DataSource** maps to the AuthLocationPermitSchedule DMO Object **DataSourceId** field.
* The AuthLocationAccessSchedule DLO field **DataSourceObject** maps to the AuthLocationPermitSchedule DMO Object **DataSourceObjectId** field.
* The AuthLocationAccessSchedule DLO field **Id** maps to the AuthLocationPermitSchedule DMO Object **Id** field.
* The AuthLocationAccessSchedule DLO field **Name** maps to the AuthLocationPermitSchedule DMO Object **NameInterfaceField** field.
* The AuthLocationAccessSchedule DLO field **WorkDay** maps to the AuthLocationPermitSchedule DMO Object **AuthLocationPermitWorkDay** field.

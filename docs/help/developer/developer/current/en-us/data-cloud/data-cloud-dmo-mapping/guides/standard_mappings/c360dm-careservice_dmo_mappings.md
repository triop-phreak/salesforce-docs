---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d642fe9e46981a021dd9d2f3e0b12c5efc927ee65e4a26bc40e1f3ab478ccee
title: CareService DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-careservice_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-careservice_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6448b3b63aa897363268d6d4ecc1746696d8769ac93e5f89ebcf3b3a79865d71
products:
  - Data 360
---
# CareService DLO Mappings

The CareService object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for CareService](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/CareService_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the HealthcareService DMO Object
The CareService DLO is mapped to the [HealthcareService DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-healthcareservicedmo-dmo.md).


![Mapping diagram for CareService DLO to HealthcareService DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/CareService_to_HealthcareServiceDmo_def_v3.svg '{"class": "image-lg"}')
* The CareService DLO field **DataSource** maps to the HealthcareService DMO Object **DataSourceId** field.
* The CareService DLO field **DataSourceObject** maps to the HealthcareService DMO Object **DataSourceObjectId** field.
* The CareService DLO field **Description** maps to the HealthcareService DMO Object **Description** field.
* The CareService DLO field **Id** maps to the HealthcareService DMO Object **Id** field.
* The CareService DLO field **Is_Appointment_Required** maps to the HealthcareService DMO Object **IsAppointmentRequired** field.
* The CareService DLO field **Name** maps to the HealthcareService DMO Object **NameInterfaceField** field.
* The CareService DLO field **ReferralMethods** maps to the HealthcareService DMO Object **ReferralMethod** field.
* The CareService DLO field **ServiceProvision** maps to the HealthcareService DMO Object **ServiceProvision** field.

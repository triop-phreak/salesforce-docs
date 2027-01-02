---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 23801c60a03e8a03d5d74ca3e517eeffd3e38f776f62ed76807b8a233fe1889b
title: CarePlan DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-careplan_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-careplan_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 83f735566653e814c7037e2a8f780706b02a7ad9979a78b793c74ff2ba60ed3d
products:
  - Data 360
---
# CarePlan DLO Mappings

The CarePlan object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for CarePlan](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/CarePlan_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the CarePlan DMO Object
The CarePlan DLO is mapped to the [CarePlan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-careplandmo-dmo.md).


![Mapping diagram for CarePlan DLO to CarePlan DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/CarePlan_to_CarePlanDmo_def_v3.svg '{"class": "image-lg"}')
* The CarePlan DLO field **Status** maps to the CarePlan DMO Object **CarePlanStatus** field.
* The CarePlan DLO field **CarePlanTemplateId** maps to the CarePlan DMO Object **CarePlanTemplateId** field.
* The CarePlan DLO field **CaseId** maps to the CarePlan DMO Object **CaseId** field.
* The CarePlan DLO field **EndDate** maps to the CarePlan DMO Object **EndDateTime** field.
* The CarePlan DLO field **Id** maps to the CarePlan DMO Object **Id** field.
* The CarePlan DLO field **Name** maps to the CarePlan DMO Object **NameInterfaceField** field.
* The CarePlan DLO field **ParticipantId** maps to the CarePlan DMO Object **ParticipantId** field.
* The CarePlan DLO field **StartDate** maps to the CarePlan DMO Object **StartDateTime** field.
* The CarePlan DLO field **DataSource** maps to the CarePlan DMO Object **DataSourceId** field.
* The CarePlan DLO field **DataSourceObject** maps to the CarePlan DMO Object **DataSourceObjectId** field.

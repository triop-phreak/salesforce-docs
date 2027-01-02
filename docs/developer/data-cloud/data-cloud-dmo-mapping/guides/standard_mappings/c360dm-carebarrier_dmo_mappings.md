---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 163984f90560240f7c3df028c1496053ae9be34570a26e087ee74f80e0259d87
title: CareBarrier DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-carebarrier_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-carebarrier_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 044f7702620a89c998ff395005304d4577febaa93af5573ee7a9601627624af4
products:
  - Data 360
---
# CareBarrier DLO Mappings

The CareBarrier object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for CareBarrier](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/CareBarrier_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the CareBarrier2 DMO Object
The CareBarrier DLO is mapped to the [CareBarrier2 DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-carebarrier2dmo-dmo.md).


![Mapping diagram for CareBarrier DLO to CareBarrier2 DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/CareBarrier_to_CareBarrier2Dmo_def_v3.svg '{"class": "image-lg"}')
* The CareBarrier DLO field **CareBarrierTypeId** maps to the CareBarrier2 DMO Object **CareBarrierTypeId** field.
* The CareBarrier DLO field **CaseId** maps to the CareBarrier2 DMO Object **CaseId** field.
* The CareBarrier DLO field **DataSource** maps to the CareBarrier2 DMO Object **DataSourceId** field.
* The CareBarrier DLO field **DataSourceObject** maps to the CareBarrier2 DMO Object **DataSourceObjectId** field.
* The CareBarrier DLO field **Description** maps to the CareBarrier2 DMO Object **Description** field.
* The CareBarrier DLO field **Id** maps to the CareBarrier2 DMO Object **Id** field.
* The CareBarrier DLO field **Name** maps to the CareBarrier2 DMO Object **NameInterfaceField** field.
* The CareBarrier DLO field **PatientId** maps to the CareBarrier2 DMO Object **AccountId** field.
* The CareBarrier DLO field **Priority** maps to the CareBarrier2 DMO Object **CareBarrierPriority** field.
* The CareBarrier DLO field **Status** maps to the CareBarrier2 DMO Object **CareBarrierStatus** field.

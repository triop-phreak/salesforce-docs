---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 52d4adc7f1df646114c862fb26a8ba1a075b19f9a92cc28055f9649f0df6bcf3
title: CaseHistory2 DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-casehistory2_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-casehistory2_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 215f694b5cb1ce9c92aa346185a900cf55424a2d0a4db97f4718c05ec9187c69
products:
  - Data 360
---
# CaseHistory2 DLO Mappings

The CaseHistory2 object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for CaseHistory2](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/CaseHistory2_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the CaseUpdate DMO Object
The CaseHistory2 DLO is mapped to the [CaseUpdate DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-caseupdatedmo-dmo.md).


![Mapping diagram for CaseHistory2 DLO to CaseUpdate DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/CaseHistory2_to_CaseUpdateDmo_def_v3.svg '{"class": "image-lg"}')
* The CaseHistory2 DLO field **OwnerId** maps to the CaseUpdate DMO Object **RelatedOwnerId** field.
* The CaseHistory2 DLO field **LastModifiedDate** maps to the CaseUpdate DMO Object **LastModifiedDate** field.
* The CaseHistory2 DLO field **CaseId** maps to the CaseUpdate DMO Object **CaseId** field.
* The CaseHistory2 DLO field **PreviousUpdate** maps to the CaseUpdate DMO Object **PreviousUpdateDateTime** field.
* The CaseHistory2 DLO field **LastModifiedById** maps to the CaseUpdate DMO Object **LastModifiedById** field.
* The CaseHistory2 DLO field **Id** maps to the CaseUpdate DMO Object **Id** field.
* The CaseHistory2 DLO field **DataSourceObject** maps to the CaseUpdate DMO Object **DataSourceObjectId** field.
* The CaseHistory2 DLO field **Status** maps to the CaseUpdate DMO Object **Status** field.
* The CaseHistory2 DLO field **DataSource** maps to the CaseUpdate DMO Object **DataSourceId** field.

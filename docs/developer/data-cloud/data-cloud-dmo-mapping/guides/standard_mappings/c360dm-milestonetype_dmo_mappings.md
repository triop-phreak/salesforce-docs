---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9bb5c7ad314660062edddc67d9734c58ecff00282808ccfc1d6928f526a704cf
title: MilestoneType DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-milestonetype_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-milestonetype_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e2849182f03336aa6071e24e7d6e1dbc5a3ead02adba63ee6a88ba636fd65b0
products:
  - Data 360
---
# MilestoneType DLO Mappings

The MilestoneType object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for MilestoneType](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/MilestoneType_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the CaseMilestoneType DMO Object
The MilestoneType DLO is mapped to the [CaseMilestoneType DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-casemilestonetypedmo-dmo.md).


![Mapping diagram for MilestoneType DLO to CaseMilestoneType DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/MilestoneType_to_CaseMilestoneTypeDmo_def_v3.svg '{"class": "image-lg"}')
* The MilestoneType DLO field **DataSource** maps to the CaseMilestoneType DMO Object **DataSourceId** field.
* The MilestoneType DLO field **DataSourceObject** maps to the CaseMilestoneType DMO Object **DataSourceObjectId** field.
* The MilestoneType DLO field **Description** maps to the CaseMilestoneType DMO Object **Description** field.
* The MilestoneType DLO field **Id** maps to the CaseMilestoneType DMO Object **Id** field.
* The MilestoneType DLO field **Name** maps to the CaseMilestoneType DMO Object **NameInterfaceField** field.
* The MilestoneType DLO field **RecurrenceType** maps to the CaseMilestoneType DMO Object **MilestoneRecurrenceType** field.

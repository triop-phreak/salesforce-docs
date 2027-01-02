---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3da0cd33aa1541347338a515b18190a5f81265a9c318df3d74d4d81a04f592fc
title: Visitor DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-visitor_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-visitor_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a624a3cfd10e98d25af3f04412d84223ca7548db945bc54fdf80ecbf78c37de
products:
  - Data 360
---
# Visitor DLO Mappings

The Visitor object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Visitor](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Visitor_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the Visitor DMO Object
The Visitor DLO is mapped to the [Visitor DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-visitordmo-dmo.md).


![Mapping diagram for Visitor DLO to Visitor DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Visitor_to_VisitorDmo_def_v3.svg '{"class": "image-lg"}')
* The Visitor DLO field **AssigneeId** maps to the Visitor DMO Object **AssigneeId** field.
* The Visitor DLO field **DataSourceObject** maps to the Visitor DMO Object **DataSourceObjectId** field.
* The Visitor DLO field **DataSource** maps to the Visitor DMO Object **DataSourceId** field.
* The Visitor DLO field **Id** maps to the Visitor DMO Object **Id** field.
* The Visitor DLO field **VisitId** maps to the Visitor DMO Object **VisitId** field.

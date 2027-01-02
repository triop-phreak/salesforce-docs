---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5cf3ebb79940758282fd94ec2b3a1b1294d4fb229c679a073d847e4cb970bff0
title: ManagedContent DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-managedcontent_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-managedcontent_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8105f209b54cdfc5c8abffde7fcbb538ddc2910612e2bbdbca2cd26aca7a8316
products:
  - Data 360
---
# ManagedContent DLO Mappings

The ManagedContent object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for ManagedContent](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ManagedContent_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the DigitalContent DMO Object
The ManagedContent DLO is mapped to the [DigitalContent DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-digitalcontentdmo-dmo.md).


![Mapping diagram for ManagedContent DLO to DigitalContent DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ManagedContent_to_DigitalContentDmo_def_v3.svg '{"class": "image-lg"}')
* The ManagedContent DLO field **DataSource** maps to the DigitalContent DMO Object **DataSourceId** field.
* The ManagedContent DLO field **Name** maps to the DigitalContent DMO Object **NameInterfaceField** field.
* The ManagedContent DLO field **Id** maps to the DigitalContent DMO Object **Id** field.
* The ManagedContent DLO field **DataSourceObject** maps to the DigitalContent DMO Object **DataSourceObjectId** field.
* The ManagedContent DLO field **ContentTypeFullyQualifiedName** maps to the DigitalContent DMO Object **DigitalContentType** field.
* The ManagedContent DLO field **TemplateId** maps to the DigitalContent DMO Object **TemplateId** field.
* The ManagedContent DLO field **IsTemplateBoolean** maps to the DigitalContent DMO Object **IsTemplate** field.

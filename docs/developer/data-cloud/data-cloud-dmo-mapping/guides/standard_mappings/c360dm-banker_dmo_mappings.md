---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d3b17686dc2804b018cb124de90ddb44c634cb42c0d25e6508d83c4938993545
title: Banker DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-banker_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-banker_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7cd49c010a4912eb50427d44698acbcc75943eefff56b8750496dd99d0785f5
products:
  - Data 360
---
# Banker DLO Mappings

The Banker object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Banker](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Banker_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the Banker DMO Object
The Banker DLO is mapped to the [Banker DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-bankerdmo-dmo.md).


![Mapping diagram for Banker DLO to Banker DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Banker_to_BankerDmo_def_v3.svg '{"class": "image-lg"}')
* The Banker DLO field **CurrentBranchId** maps to the Banker DMO Object **CurrentBranchId** field.
* The Banker DLO field **CurrentBranchStartTime** maps to the Banker DMO Object **CurrentBranchStartDateTime** field.
* The Banker DLO field **DataSource** maps to the Banker DMO Object **DataSourceId** field.
* The Banker DLO field **DataSourceObject** maps to the Banker DMO Object **DataSourceObjectId** field.
* The Banker DLO field **Description** maps to the Banker DMO Object **Description** field.
* The Banker DLO field **Id** maps to the Banker DMO Object **Id** field.
* The Banker DLO field **JobCode** maps to the Banker DMO Object **ExternalJobIdentifier** field.
* The Banker DLO field **Level** maps to the Banker DMO Object **BankerLevel** field.
* The Banker DLO field **Name** maps to the Banker DMO Object **NameInterfaceField** field.
* The Banker DLO field **ServiceResourceId** maps to the Banker DMO Object **ServiceResourceId** field.
* The Banker DLO field **UserOrContactId** maps to the Banker DMO Object **UserOrContactId** field.

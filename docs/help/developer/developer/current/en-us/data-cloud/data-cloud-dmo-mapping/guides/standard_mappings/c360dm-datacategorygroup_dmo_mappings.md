---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8af41b6a53e235976ad5a39622cee869981603b74ab91774bed8261ca8339500
title: DataCategoryGroup DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-datacategorygroup_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-datacategorygroup_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d03be0c6502d7a6d4cc7878e24cea177a7530f3bd5712654c038e2210538173d
products:
  - Data 360
---
# DataCategoryGroup DLO Mappings

The DataCategoryGroup object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for DataCategoryGroup](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/DataCategoryGroup_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the Category DMO Object
The DataCategoryGroup DLO is mapped to the [Category DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-categorydmo-dmo.md).


![Mapping diagram for DataCategoryGroup DLO to Category DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/DataCategoryGroup_to_CategoryDmo_def_v3.svg '{"class": "image-lg"}')
* The DataCategoryGroup DLO field **DataSourceObject** maps to the Category DMO Object **DataSourceObjectId** field.
* The DataCategoryGroup DLO field **MasterLabel** maps to the Category DMO Object **LabelName** field.
* The DataCategoryGroup DLO field **IsRootCategory** maps to the Category DMO Object **IsRootCategory** field.
* The DataCategoryGroup DLO field **Id** maps to the Category DMO Object **Id** field.
* The DataCategoryGroup DLO field **DataSource** maps to the Category DMO Object **DataSourceId** field.
* The DataCategoryGroup DLO field **Status** maps to the Category DMO Object **CategoryStatus** field.
* The DataCategoryGroup DLO field **IsKnowledgeCategory** maps to the Category DMO Object **IsKnowledgeCategory** field.
* The DataCategoryGroup DLO field **DeveloperName** maps to the Category DMO Object **NameInterfaceField** field.

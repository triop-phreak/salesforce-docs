---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f06869d3a71a93edfdf87420efedb13bfc480ec1f908eaae45af705ffcd56d85
title: DataCategory DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-datacategory_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-datacategory_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2beb43ea03fe652e26ee0273981fa3fe849b3faf76c1852f2c556c490616a77e
products:
  - Data 360
---
# DataCategory DLO Mappings

The DataCategory object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for DataCategory](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/DataCategory_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the Category DMO Object
The DataCategory DLO is mapped to the [Category DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-categorydmo-dmo.md).


![Mapping diagram for DataCategory DLO to Category DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/DataCategory_to_CategoryDmo_def_v3.svg '{"class": "image-lg"}')
* The DataCategory DLO field **Id** maps to the Category DMO Object **Id** field.
* The DataCategory DLO field **ParentCategoryId** maps to the Category DMO Object **ParentCategoryId** field.
* The DataCategory DLO field **DataSource** maps to the Category DMO Object **DataSourceId** field.
* The DataCategory DLO field **DataSourceObject** maps to the Category DMO Object **DataSourceObjectId** field.
* The DataCategory DLO field **MasterLabel** maps to the Category DMO Object **LabelName** field.
* The DataCategory DLO field **DeveloperName** maps to the Category DMO Object **NameInterfaceField** field.
* The DataCategory DLO field **IsKnowledgeCategory** maps to the Category DMO Object **IsKnowledgeCategory** field.
* The DataCategory DLO field **SortOrder** maps to the Category DMO Object **SortOrderNumber** field.

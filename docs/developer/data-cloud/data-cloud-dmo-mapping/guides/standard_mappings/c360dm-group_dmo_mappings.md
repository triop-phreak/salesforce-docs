---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a0300c1aefc8ba171966e40ee77a0e118d7106ffc119710034f97f493f528efb
title: Group DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-group_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-group_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c74c54ab9f9887a113d0e5272988ccaf7ee5843e583e5c7ca8632900e4b2c878
products:
  - Data 360
---
# Group DLO Mappings

The Group object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Group](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Group_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the UserGroup DMO Object
The Group DLO is mapped to the [UserGroup DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-usergroupdmo-dmo.md).


![Mapping diagram for Group DLO to UserGroup DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Group_to_UserGroupDmo_def_v3.svg '{"class": "image-lg"}')
* The Group DLO field **Id** maps to the UserGroup DMO Object **Id** field.
* The Group DLO field **DeveloperName** maps to the UserGroup DMO Object **NameInterfaceField** field.
* The Group DLO field **DataSourceObject** maps to the UserGroup DMO Object **DataSourceObjectId** field.
* The Group DLO field **IsRegularGroup** maps to the UserGroup DMO Object **IsRegularGroup** field.
* The Group DLO field **DataSource** maps to the UserGroup DMO Object **DataSourceId** field.
* The Group DLO field **RelatedId** maps to the UserGroup DMO Object **UserGroupId** field.
* The Group DLO field **hasRoutingConfiguration** maps to the UserGroup DMO Object **HasRoutingConfiguration** field.
* The Group DLO field **Name** maps to the UserGroup DMO Object **Alias** field.
* The Group DLO field **IsQueue** maps to the UserGroup DMO Object **IsQueue** field.
* The Group DLO field **LastModifiedDate** maps to the UserGroup DMO Object **LastModifiedDate** field.

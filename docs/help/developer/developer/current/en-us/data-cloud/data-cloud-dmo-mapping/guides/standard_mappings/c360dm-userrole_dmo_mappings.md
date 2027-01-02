---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c7ab80b1172d1864949eb73140cafe34aa087585610e0652185ef520f8febdbb
title: UserRole DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-userrole_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-userrole_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62339e62b46a8afcd7bd55abf3d5a3dd56e32e199e254b70a6d5a85e0a057e1d
products:
  - Data 360
---
# UserRole DLO Mappings

The UserRole object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for UserRole](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/UserRole_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the UserRole DMO Object
The UserRole DLO is mapped to the [UserRole DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-userroledmo-dmo.md).


![Mapping diagram for UserRole DLO to UserRole DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/UserRole_to_UserRoleDmo_def_v3.svg '{"class": "image-lg"}')
* The UserRole DLO field **ParentRoleId** maps to the UserRole DMO Object **ParentRoleId** field.
* The UserRole DLO field **ForecastUserId** maps to the UserRole DMO Object **ForecastUserId** field.
* The UserRole DLO field **DataSource** maps to the UserRole DMO Object **DataSourceId** field.
* The UserRole DLO field **DataSourceObject** maps to the UserRole DMO Object **DataSourceObjectId** field.
* The UserRole DLO field **Id** maps to the UserRole DMO Object **Id** field.
* The UserRole DLO field **Name** maps to the UserRole DMO Object **NameInterfaceField** field.

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a0bca6d76b7e6fdc6a2efb406cdb04fc4ec6e1ac28f7e6ea71f4281bef3f3d5
title: GroupMember DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-groupmember_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-groupmember_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3aa47de3ec93c6fb005cac9bb66df7198e4c13e255bca0644fd57f362abdb37a
products:
  - Data 360
---
# GroupMember DLO Mappings

The GroupMember object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for GroupMember](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/GroupMember_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the UserGroupRelationship DMO Object
The GroupMember DLO is mapped to the [UserGroupRelationship DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-usergrouprelationshipdmo-dmo.md).


![Mapping diagram for GroupMember DLO to UserGroupRelationship DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/GroupMember_to_UserGroupRelationshipDmo_def_v3.svg '{"class": "image-lg"}')
* The GroupMember DLO field **RelatedUserGroupId** maps to the UserGroupRelationship DMO Object **RelatedUserGroupId** field.
* The GroupMember DLO field **Id** maps to the UserGroupRelationship DMO Object **Id** field.
* The GroupMember DLO field **RelatedUserId** maps to the UserGroupRelationship DMO Object **RelatedUserId** field.
* The GroupMember DLO field **DataSource** maps to the UserGroupRelationship DMO Object **DataSourceId** field.
* The GroupMember DLO field **GroupId** maps to the UserGroupRelationship DMO Object **UserGroupId** field.
* The GroupMember DLO field **DataSourceObject** maps to the UserGroupRelationship DMO Object **DataSourceObjectId** field.

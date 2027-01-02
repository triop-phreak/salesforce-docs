---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4ea447f16c224b1a4cd32b145c9455f775575ba6d5d7d60be83bc5eb08f8500d
title: Location
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/lsc-sforce-api-objects-lsclocation.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/lsc-sforce-api-objects-lsclocation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ee3d32bd49a8d90ce4f0aac804dcec036582d1952343a275193d3373f1d7f8c
products:
  - Life Sciences
---

# Location

Standard and custom fields extend the standard Location object to represent information about a user responsible for the location. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### PrimaryUserId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the primary user responsible for the location.

  This field is a relationship field.

- **Relationship Name**: PrimaryUser
- **Refers To**: User

**See Also**

- [_Object Reference for the Salesforce Platform_: Location](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_location.htm)

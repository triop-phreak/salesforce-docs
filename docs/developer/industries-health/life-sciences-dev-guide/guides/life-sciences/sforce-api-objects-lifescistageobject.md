---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b76e3041e279ad22a0e9b4d07224fbf746cb455378e99fa84ea370bae309d76
title: LifeSciStageObject
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-lifescistageobject.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-lifescistageobject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 94e51ff5aae7f11f2117e3d00c9a28f58152e4785993baf0a415918760d49e68
products:
  - Life Sciences
---

# LifeSciStageObject

Represents an object associated with a workflow. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ChecklistCustomScriptId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The custom script that provides a checklist.

  This field is a relationship field.

- **Relationship Name**: ChecklistCustomScript
- **Relationship Type**: Lookup
- **Refers To**: LifeScienceCustomScript

### CurrencyIsoCode

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The ISO currency code associated with the currency values in the object. Available only for Salesforce orgs with the multicurrency feature enabled.
- **Default value**: `USD`
- **Possible values**:

  - `USD`—U.S. Dollar

### IsControlledByStagePath

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the object permissions are determined by a stage path (`true`) or not (`false`).
- **Default value**: `false`

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: Required. The name of the stage object.

### ObjectName

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Required. The object associated with the record.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the owner of the record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### ParentObjRelaFieldName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The API name of the field that links the object to a parent object.

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: An external ID from the source system for data integrations.

### SourceSystemName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the source system for data integrations.

### ValidationCustomScriptId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The custom script that enforces validation rules.

  This field is a relationship field.

- **Relationship Name**: ValidationCustomScript
- **Relationship Type**: Lookup
- **Refers To**: LifeScienceCustomScript

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [LifeSciStageObjectShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.

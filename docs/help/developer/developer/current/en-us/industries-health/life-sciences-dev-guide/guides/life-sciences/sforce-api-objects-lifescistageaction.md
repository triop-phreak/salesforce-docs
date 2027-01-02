---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b2e2079790fa2c35749486fa36ef51e3a2e920ed8f3824da3afa8e94eb2007de
title: LifeSciStageAction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-lifescistageaction.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-lifescistageaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f219bcfbfc716dbb491655c534289a4fbf8a90cb06c8977cc05365a5da63789c
products:
  - Life Sciences
---

# LifeSciStageAction

Represents the configuration of an action performed as part of a workflow. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### FieldApiName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The API name of the field that the stage action operates on.

### FieldValue

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The value to assign to the field specified for Field API Name.

### Label

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: A custom label to display on the stage action button.

### LifeSciStageObjectId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Required. The stage object associated with the stage action.

  This field is a relationship field.

- **Relationship Name**: LifeSciStageObject
- **Relationship Type**: Lookup
- **Refers To**: LifeSciStageObject

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: Required. The name of the stage action record.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the owner of the record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### Parameters

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: Additional parameters that apply to the stage action.

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: An external ID from the source system for data integrations.

### SourceSystemName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the source system for data integrations.

### Type

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Required. The type of action performed.
- **Possible values**:

  - `Component`
  - `CustomAction`
  - `PlatformEvent`
  - `RecordUpdate`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [LifeSciStageActionShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.

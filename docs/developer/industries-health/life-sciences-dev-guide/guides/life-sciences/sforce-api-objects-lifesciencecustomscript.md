---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1cd359e28e18f796946ee14eeb258cfd111a8cf9fc722882d5e9f9860683e3ba
title: LifeScienceCustomScript
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-lifesciencecustomscript.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-lifesciencecustomscript.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c1484c727bba0e96dd8e9b0696b12bdff0b7a972a9c0704bbdb7c0fd9d6aa858
products:
  - Life Sciences
---

# LifeScienceCustomScript

Represents a custom script associated with a Life Science stage object within a workflow. Use a custom script to implement the validation logic for the stage object. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CodeText

- **Type**: textarea
- **Properties**: Nillable
- **Description**: The JavaScript code associated with a Lightning web component.

### ComponentName

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Required. The name of the Lightning web component that contains the custom script.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the Life Science custom script record.

### ObjectName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: For a Mobile Page Layout Validation script, the name of the object associated with the custom script.

### OperationEventType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: For a Mobile Page Layout Validation script, the type of operation that the custom script supports.
- **Possible values**:

  - `OnCreate`
  - `OnDelete`
  - `OnUpdate`

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the owner of the record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: An external ID from the source system for data integrations.

### SourceSystemName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the source system for data integrations.

### Type

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Required. The type of custom script.
- **Possible values**:

  - `Checklist`
  - `MobilePageLayoutDataValidation`
  - `OrderValidation`
  - `Validation`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [LifeScienceCustomScriptShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.

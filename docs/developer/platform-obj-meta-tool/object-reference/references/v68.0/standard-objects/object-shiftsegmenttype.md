---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a93316e50aa02070403145dbd9ad77f695f02b2ad8aaff8247ec3e4c04e8c191
title: ShiftSegmentType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-shiftsegmenttype.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shiftsegmenttype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3bd7e78db37bb8d4ba45c87e87f0688031b85c5ac27b8612e1c6b7b919c5f2b4
products:
  - Salesforce Platform
---
# ShiftSegmentType

Represents a type of activity scheduled within a shift.

## Version

Introduced in API version 55.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- The org must have the Workforce Engagement license and Workforce Engagement must be enabled. The user requires the Workforce Engagement Planner or Workforce Engagement Admin permission set.

## Fields

### AdherenceThreshold

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** A threshold, in minutes. If the agent starts the scheduled activity within this threshold, the shift segment activity is in adherence.

### Category

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** A category for the type of shift segment.
- **Possible values:**
  - **Break** — Break — Break times, such as a coffee or lunch break.
  - **NonWork** — NonWork — Non-working activities, such as training or meetings.
  - **Work** — Work — Work activities, such as answering calls, responding to chats, or handling cases.

### Color

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Sets a background color when shift activities of this type are displayed in the UI. Use a 3- or 6-digit hexadecimal format, for example #FF00FF.

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** A description of the shift segment type.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object's name in a managed package and the changes are reflected in a subscriber's organization.

When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance slows down while Salesforce generates one for each record.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates if the shift segment type is active (`true`) or not (`false`).

The default value is `true`.
- **Default value:** true

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language of the shift segment type.

Possible values are the languages that Workforce Engagement supports.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The label of the shift segment type.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit 15 characters. You can refer to a component in a managed package by using the namespacePrefix__componentName notation. The namespace prefix can have one of the following values. In Developer Edition orgs, NamespacePrefix is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field's value is the namespace prefix of the Developer Edition org of the package developer. In orgs that are not Developer Edition orgs, NamespacePrefix is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

### ServicePresenceStatusId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The unique ID of the associated service presence status for segments of this type.

This is a relationship field.
- **Relationship name:** ServicePresenceStatus
- **Relationship type:** relationship
- **Refers to:** [ServicePresenceStatus](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicepresencestatus.html)


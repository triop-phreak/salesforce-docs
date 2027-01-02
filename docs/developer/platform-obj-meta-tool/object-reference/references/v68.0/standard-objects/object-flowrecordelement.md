---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f80cebee92d56d7b2926a6e5c368ea6f81007fc90dda48dec1d532569d4fa386
title: FlowRecordElement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-flowrecordelement.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-flowrecordelement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d7377e0f88bbc8872ff99b62bd5328e6b92aa1835e01ab0ea4ac99009d0141f3
products:
  - Salesforce Platform
---
# FlowRecordElement

Represents a single element within a flow version.

## Version

Introduced in API version 58.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### DataSpaceId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 65.0
- **Description:** The ID of the data space for this flow record element.

This field is a relationship field.
- **Relationship name:** DataSpace
- **Relationship type:** relationship
- **Refers to:** DataSpace

### ElementName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The API name of the flow element.

### FlowRecordVersionId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the flow version the flow element is part of.

This field is a relationship field.
- **Relationship name:** FlowRecordVersion
- **Relationship type:** masterdetail
- **Refers to:** [FlowRecordVersion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-flowrecordversion.html)

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The label of the flow element.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [FlowRecordElementChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.


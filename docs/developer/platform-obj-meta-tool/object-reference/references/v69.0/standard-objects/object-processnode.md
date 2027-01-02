---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b0f6399d5b898f1347c7e6db9acc7f98133d195b0d35287f6723186b1fe1eb6
title: ProcessNode
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-processnode.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-processnode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ce86b12e35d7a5c5c0cc80f763ce9d2cdffd936993425f422debbe0b3f2add2
products:
  - Salesforce Platform
---
# ProcessNode

Describes a step in a process definition. Compare to ProcessInstanceNode, which describes a step in a running process.

## Version

Introduced in API version 8.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** A description of this node, no longer than 3,000 bytes.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The external name of the node that’s seen by users.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The unique node name.

### ProcessDefinitionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the object affected by this approval instance.

A relationship field.
- **Relationship name:** ProcessDefinition
- **Relationship type:** relationship
- **Refers to:** [ProcessDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-processdefinition.html)

## Usage

Use this object to get details about the process node or the process definition that it's associated with.


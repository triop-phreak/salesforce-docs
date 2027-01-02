---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ad6ce5f9fa7b222e1195d5f52ee15648975178a5abc36c7df81de0d949007583
title: OmniSupervisorConfigGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-omnisupervisorconfiggroup.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-omnisupervisorconfiggroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5616234b6e1cf4fe29a25278781d3740c91c9b8f5cfe9f3ba770c6899e6bfa01
products:
  - Salesforce Platform
---
# OmniSupervisorConfigGroup

Represents the group of reps who are visible to the supervisors of a Command Center for Service configuration. The group, if visible, appears in the Agents tab of Command Center for Service.

## Version

Introduced in API version 41.0.

## Supported Calls

`create()`, `delete()`, `query()`, `update()`, `retrieve()`

## Special Access Rules
- To access this object, [Omni-Channel](https://help.salesforce.com/articleView?id=omnichannel_intro.htm&type=5) must be enabled.
- As of Spring ’20 and later, only authenticated internal and external users can access this object.

## Fields

### GroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** A unique identifier for the group of reps that’s made visible to the supervisors who are assigned to the Command Center for Service configuration.

This is a relationship field.
- **Relationship name:** Group
- **Relationship type:** relationship
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html)

### OmniSupervisorConfigId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** A unique identifier for the Command Center for Service configuration.

This is a relationship field.
- **Relationship name:** OmniSupervisorConfig
- **Relationship type:** masterdetail
- **Refers to:** [OmniSupervisorConfig](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-omnisupervisorconfig.html)


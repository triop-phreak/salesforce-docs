---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d6aae8569c28c3490d5a5c49d79cae208b0c7191fc84529b1e3c92c0e7ff8cdc
title: OmniSupervisorConfigTab
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-omnisupervisorconfigtab.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-omnisupervisorconfigtab.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c612ca181624c73bd9ea6abf481e3b229feab2671a5358a4584df2b8052d014
products:
  - Salesforce Platform
---
# OmniSupervisorConfigTab

Represents the visible tabs specified in a Command Center for Service configuration.

## Version

Introduced in API version 60.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- To access this object, [Omni-Channel](https://help.salesforce.com/articleView?id=omnichannel_intro.htm&type=5) must be enabled.
- Only authenticated internal and external users can access this object.

## Fields

### DisplayOrder

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The order in which tabs are displayed in Command Center for Service.

### FlexiPageId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Relationship name:** FlexiPage
- **Relationship type:** relationship
- **Refers to:** FlexiPage

### OmniSupervisorConfigId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** A unique identifier for the Command Center for Service configuration.

This is a relationship field.
- **Relationship name:** OmniSupervisorConfig
- **Relationship type:** masterdetail
- **Refers to:** [OmniSupervisorConfig](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-omnisupervisorconfig.html)

### OmniSupervisorTabType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Tabs shown on the Command Center for Service page.
- **Possible values:**
  - **Agents** — Agents — the Agents tab
  - **AssignedWork** — AssignedWork — the Assigned Work tab
  - **FlexiPageType** — FlexiPageType — A custom tab created using Lightning App Builder, with the `OmniSupervisorPageType` value of the `FlexiPage` `Type` field
  - **QueuesBacklog** — QueuesBacklog — the Queues Backlog tab
  - **SkillsBacklog** — SkillsBacklog — the Skills Backlog tab
  - **Wallboard** — Wallboard — the Wallboard tab


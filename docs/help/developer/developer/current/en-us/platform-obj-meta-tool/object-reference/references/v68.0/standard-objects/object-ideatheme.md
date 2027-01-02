---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 584203aca7f0ae9080a89ca418933039dd4026d4ea175331135cf0adac12f89e
title: IdeaTheme
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-ideatheme.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-ideatheme.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d7b4537a2fd1b7ae6d12e238a0da254a1f458a42b7014d1c9d0e0edae40faa05
products:
  - Salesforce Platform
---
# IdeaTheme

Represents an invitation to zone members to submit ideas that are focused on a specific topic.

## Version

Introduced in API version 26.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`

## Fields

### Categories

- **Type:** multipicklist
- **Properties:** Create, Filter, Nillable, Update
- **Description:** Customizable multi-select picklist used to organize ideas and idea themes into logical groupings.

### CommunityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The zone ID associated with the idea theme.
- **Relationship name:** Community
- **Relationship type:** relationship
- **Refers to:** Community

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Description of the idea theme.

### EndDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Date marking the end of the idea theme.

### IdeaCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort

### StartDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Date that the idea theme begins.

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Customizable picklist of values used to specify the status of the idea theme.

### Title

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Title of the idea theme.

## Usage

Use the object to track ideas that are submitted to an idea theme.


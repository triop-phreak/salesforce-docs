---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eeb5f417612f914e09411803118d5e2575fdafd4518669271e6f7376a60af03b
title: AiScheduledWork
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-aischeduledwork.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-aischeduledwork.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6808ae1e6f676ea7a8221ee40a9004d9411e8d37fb44e43fa882a0d722f1b30
products:
  - Salesforce Platform
---
# AiScheduledWork

## Version

Introduced in API version 67.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AgentId

- **Type:** id
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### AiSkillId

- **Type:** id
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### AiWorksheetId

- **Type:** id
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### AutonomyMode

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### CronExpression

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update

### ExpiresDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the AI Scheduled Work.

### ScheduleType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### TargetType

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### Timezone

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update


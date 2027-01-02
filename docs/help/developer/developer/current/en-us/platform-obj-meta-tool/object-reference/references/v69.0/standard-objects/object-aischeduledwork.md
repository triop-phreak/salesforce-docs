---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6f284c91a8eea403c60750cd419c48a3211b1ed060d11907ff61c24f2e65fd8b
title: AiScheduledWork
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-aischeduledwork.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-aischeduledwork.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e4a6700d6ee7b826042941501596b1dbd9c8a7bcd049fbdc0c3930c57bee4bac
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


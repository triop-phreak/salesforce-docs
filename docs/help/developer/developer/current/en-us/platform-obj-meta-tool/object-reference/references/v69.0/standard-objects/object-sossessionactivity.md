---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa28ece5549c11171b7d2b0b5e3d46e1bc31e4f4db12b3c69544700027cc2d4f
title: SOSSessionActivity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-sossessionactivity.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sossessionactivity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fdc1d66c8ccd596b69059a87a9e600b115d21c59e4676439ae7c1dbab89f6450
products:
  - Salesforce Platform
---
# SOSSessionActivity

Captures information about specific events that occur during an SOS video call, such as when an SOS call begins or ends.

## Version

Introduced in API version 34.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActivityTime

- **Type:** dateTime
- **Properties:** Create, Filter, Sort
- **Description:** The time at which the activity occurred.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, idLookup, Filter, Sort
- **Description:** The name of the activity.

### SessionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the SOS session that’s associated with the event.

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** The kind of activity that occurred.

## Usage

Use this object to query and manage SOS session activities.


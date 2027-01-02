---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d7299fa28c78db2f9f2343bfd1fa28af7427a59faddfa5d8b7c439c27c54ca1b
title: MilestoneType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-milestonetype.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-milestonetype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6726c6d28d2e8c9fbb0953d859a274269b1785afdce73eb15e3f4b6e6dc12b5d
products:
  - Salesforce Platform
---
# MilestoneType

Represents a milestone (required step in a customer support process).

## Version

Introduced in API version 18.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- As of Summer ’20 and later, only Salesforce admins, users with access to the Case, Entitlement, or Work Order objects, and users with the View Setup and Configuration permission can access this object.

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A description of the milestone.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the milestone.

### RecurrenceType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 29.0
- **Description:** The type of recurrence for the milestone.

## Usage

Use this object to query and manage the milestone type for CaseMilestone records.


---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4359ee9dbc9d7cef4cce65da81a22cadb0e1b2b9e12d8371f3d0771ebad5eae7
title: Workload
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-workload.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workload.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 479c79d3371bbe3233e509c73fcb129eed7831685c66e224fc5434e2070008cd
products:
  - Salesforce Platform
---
# Workload

Represents the time series for work item volume and average handle time from aggregation and forecasting processes.

## Version

Introduced in API version 49.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- The org must have the Workforce Engagement license. To view, create, edit, or delete records, the user must have the Workforce Engagement Analyst permission set.

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Additional information about the workload

### EndDateTime

- **Type:** dateTime
- **Properties:** Create, Filter, Sort
- **Description:** The end date and time of the time series represented by the Workload object.

### IsOmni

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort
- **Description:** Indicates that the workload is Omni-based.

The default value is 'false'.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The workload name.

### OwnerId

- **Type:** reference
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** The owner of the workload.

This is a polymorphic relationship field.
- **Relationship name:** Owner
- **Relationship type:** relationship
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### StartDateTime

- **Type:** dateTime
- **Properties:** Create, Filter, Sort
- **Description:** The start date and time of the time series represented by the Workload object.

### TimeZone

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 56.0
- **Description:** The time zone associated with the workload. Possible values are the time zones supported by Workforce Engagement.

### WorkloadType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The type of the workload.

The default value is 'H'.
- **Possible values:**
  - **F** — Forecasted
  - **H** — Historical
  - **IH** — Intraday History — This value is available in API version 55.0 and later.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [WorkloadOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [WorkloadShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)


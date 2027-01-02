---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3dcee90a537bf14b8ea7be6caeaa75ff9ff18d799fdd6eb0969d5b58db75bfcf
title: ResourceCallOutRqmtRun
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/standard-objects/sforce-api-objects-resourcecalloutrqmtrun.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-resourcecalloutrqmtrun.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 493b9b2a12e33bcdd967d59ac8ec41215e030c98dcd2e6b9959580fbd189d159
products:
  - Energy and Utilities
---

# ResourceCallOutRqmtRun

Each row represents a single communication run that notifies a set of service resources for an emergency call out. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The last referenced date of the resource call out requirement run.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The last viewed date of the resource call out requirement run.

### Mode

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the mode of the resource call out requirement run.

Possible values are:

- `CallAtOnce`—Call at Once
- `Cascade`

The default value is `Cascade`.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the resource call out requirement run.

### ResourceCallOutRequirementId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The ID of the resource call out requirement assoacited with the resource call out requirement run.

This field is a relationship field.

- **Relationship Name**: ResourceCallOutRequirement
- **Relationship Type**: Master-detail
- **Refers To**: ResourceCallOutRequirement (the master object)

### Status

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the status of the resource call out requirement run.

Possible values are:

- `Completed`
- `NotStarted`—Not Started
- `Paused`
- `Running`
- `Stopped`

The default value is `NotStarted`.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[ResourceCallOutRqmtRunChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.html):** Change events are available for the object.

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ac690dc8d7c6db08f82455ed0479cb08aeddb73c6ded8ebb31c97aa76e3ad38
title: FlexHierVldJobRunItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-flexhiervldjobrunitem.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-flexhiervldjobrunitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fa1741f1fdb5ccf550ad5e99acfe031af83963df4887057164c4236cf3b31f39
products:
  - Financial Services
---

# FlexHierVldJobRunItem

Represents the execution status and results for a specific hierarchy processed in a validation job. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This is a standard object and is available only when you turn on the Flexible Hierarchies setting.

## Fields

### FlexibleHierarchyId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The flexible hierarchy related to the validation job run item.

  This field is a relationship field.

- **Relationship Name**: FlexibleHierarchy
- **Refers To**: FlexibleHierarchy

### FlexibleHierarchyValidationJobRunId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The flexible hierarchy validation job run related to the job run item.

  This field is a relationship field.

- **Relationship Name**: FlexibleHierarchyValidationJobRun
- **Relationship Type**: Master-detail
- **Refers To**: FlexHierVldJobRun (the master object)

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The most recent date when a user referenced this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The most recent date when a user viewed this record.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the flexible hierarchy validation job run item.

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The status of the job run item.
- **Possible values**:

  - `Failed`
  - `InProgress`
  - `InValid`
  - `Valid`

### ValidationError

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The error message that explains the hierarchy validation failure.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [FlexHierVldJobRunItemChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [FlexHierVldJobRunItemFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [FlexHierVldJobRunItemHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [FlexHierVldJobRunItemOwnerSharingRule](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

  - : Sharing rules are available for the object.

- [FlexHierVldJobRunItemShare](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.

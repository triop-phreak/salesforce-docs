---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e4df00bf683719ba8c4cb8ed03473973950e8d4abf8c6e7bdcabd26aa8cedff6
title: CmplValidationProcdVer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/standard-objects/sforce-api-objects-cmplvalidationprocdver.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-cmplvalidationprocdver.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c61f214f7eb8adbfc2ac7d337605530b9a29c31dbb1f9f865a743861289a2d2c
products:
  - Industry Solutions
---

# CmplValidationProcdVer

Represents a Validation Procedure Version that the business process uses. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ApiName

- **Type**: string
- **Properties**: Filter, Group, idLookup, Sort
- **Description**: The unique name of the record in the API.

### AssignedAdminId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The admin assigned to configure the compliance procedure.

  This field is a relationship field.

- **Relationship Name**: AssignedAdmin
- **Refers To**: User

### CmplValidationProcedureId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The ID of the related validation procedure.

  This field is a relationship field.

- **Relationship Name**: CmplValidationProcedure
- **Relationship Type**: Master-detail
- **Refers To**: CmplValidationProcedure (the master object)

### ConfigurationStage

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The configuration stage of the compliance procedure version.
- **Possible values**:

  - `ConfigureControls`—Configure Controls
  - `DefineBusinessContext`—Define Business Context
  - `MapBusinessContext`—Map Business Context
  - `Submit`

### Description

- **Type**: string
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The description of the validation procedure version.

### EffectiveFrom

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The effective start date and time.

### EffectiveTo

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The effective end date and time.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The most recent date on which a user viewed this record.

### Name

- **Type**: string
- **Properties**: Filter, Group, idLookup, Sort
- **Description**: The name of the validation procedure version.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the user who created the record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The status of the validation procedure version.
- **Possible values**:

  - `Active`
  - `Configured`
  - `Draft`
  - `PendingApproval`—Pending Approval
  - `PendingConfiguration`—Pending Configuration
  - `Published`
  - `Retired`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CmplValidationProcdVerChangeEvent](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.





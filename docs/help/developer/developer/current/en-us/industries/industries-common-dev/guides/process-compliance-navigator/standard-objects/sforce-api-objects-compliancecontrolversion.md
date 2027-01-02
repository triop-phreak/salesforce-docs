---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0cf4c60e09df8a900dd525882a7031cdb96c99ae7361c5cb721f2cfdfe1a9d35
title: ComplianceControlVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/standard-objects/sforce-api-objects-compliancecontrolversion.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-compliancecontrolversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5857af0d2cd469070fa2ad4fb3d12738987f25da272a74bb960d36a25d92105d
products:
  - Industry Solutions
---

# ComplianceControlVersion

Represents the version of the compliance control that implements compliance requirements.. This object is available in API version 65.0 and later.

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

### ComplianceControlId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The ID of the related compliance control.

  This field is a relationship field.

- **Relationship Name**: ComplianceControl
- **Relationship Type**: Master-detail
- **Refers To**: ComplianceControl (the master object)

### Description

- **Type**: textarea
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The description of the compliance control version.

### ImplementationContext

- **Type**: textarea
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The implementation context specified for the compliance control version.

### ImplementerReference

- **Type**: textarea
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The identifier of the implementer reference for the control version.

### ImplementerType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The type of implementer for the control version.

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
- **Description**: The name of the compliance control version.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the user who created the record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### RuleProcessorId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the related rule processor.

  This field is a relationship field.

- **Relationship Name**: RuleProcessor
- **Refers To**: ExpressionSet

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The status of the compliance control version.
- **Possible values**:

  - `Active`
  - `Configured`
  - `Draft`
  - `PendingApproval`—Pending Approval
  - `PendingConfiguration`—Pending Configuration
  - `Retired`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ComplianceControlVersionChangeEvent](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [ComplianceControlVersionFeed](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [ComplianceControlVersionHistory](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.


- [ComplianceControlVersionShare](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
